---
title: "Bluesky PDSをセルフホストする方法【手順解説】"
description: "BlueskyのPDS（パーソナルデータサーバー）をセルフホストする手順を解説。サーバー要件、DNS設定、公式インストーラー、アカウント作成、SMTP、アップデート、リレーの制限までまとめています。"
publishedAt: 2026-11-30
relatedTools: ["bluesky-handle-directory", "vanity-blue", "bluesky-bot"]
---

Bluesky の PDS をセルフホストするには、小さな Linux サーバー（Ubuntu または Debian）を借り、ドメインとワイルドカードサブドメインをそのサーバーに向け、ポート80と443を開放して、[github.com/bluesky-social/pds](https://github.com/bluesky-social/pds) にある Bluesky 公式のインストーラーを実行します。インストーラーは Docker、PDS、そして TLS を自動で設定する Caddy Web サーバーをセットアップします。稼働したら、通常の Bluesky アプリでホスティングプロバイダーとしてサーバーの URL を入力すればサインインできます。

このガイドは2026年11月時点の公式 README に基づいています。内容は変わることがあるため、始める前にリポジトリを確認してください。

## PDS とは（そして必要かどうか）

パーソナルデータサーバー（PDS）は、あなたのアカウント、つまり投稿、いいね、フォロー、メディア、署名鍵を保存するサーバーです。ほとんどの人のアカウントは Bluesky 自身の PDS サーバー上にあります。AT Protocol では、フォロワーやハンドルを変えることなく、自分で運用するものも含め、任意の PDS にアカウントを移行できます。

セルフホストが向いているのは、自分のデータを自分で管理したい場合、小さなグループや組織のアカウントをホストしたい場合、あるいはプロトコルを試してみたい場合です。独自ドメインのハンドルを使うだけなら PDS は不要です。それについては [Bluesky で独自ドメインをハンドルにする方法](/ja/guides/bluesky-custom-domain-handle)を参照してください。

## サーバー要件

[公式 README](https://github.com/bluesky-social/pds) には次の要件が記載されています。

- パブリック IPv4 アドレス
- パブリック DNS 名（自分で管理しているドメイン）
- ポート **80/tcp** と **443/tcp** へのインターネットからの受信アクセス

推奨されるサーバーのスペックは次のとおりです。

| リソース | 推奨 |
| --- | --- |
| OS | Ubuntu 24.04（インストーラーは Ubuntu 22.04/24.04/26.04 と Debian 11/12/13 に対応） |
| メモリ | 1 GB |
| CPU | 1コア |
| ストレージ | 20 GB SSD |
| アーキテクチャ | amd64 または arm64 |
| ユーザー数 | 1〜20 |

新しい VPS を使いましょう。インストーラーはポート80と443を他に何も使っていない前提で動くため、すでに Web サイトをホストしているサーバーでは実行しないでください。README では、SSH（ポート22）へのアクセスを自分の IP アドレスに制限することも推奨されています。

## PDS のインストール手順

### 1. ファイアウォールを開放する

クラウドプロバイダーのファイアウォール設定で、次のポートへの受信トラフィックをすべての送信元から許可します。

- **80/tcp**: TLS 証明書の発行にのみ使われます
- **443/tcp**: すべてのアプリケーション通信に使われます

HTTPS を自分で設定する必要はありません。同梱の Caddy サーバーが証明書とリダイレクトを処理します。

### 2. DNS レコードを追加する

DNS プロバイダーで、サーバーの IP を指す `A` レコードを2つ作成します。

| 名前 | タイプ | 値 | TTL |
| --- | --- | --- | --- |
| `example.com` | A | `12.34.56.78` | 600 |
| `*.example.com` | A | `12.34.56.78` | 600 |

PDS 上でアカウントを作成する場合は、ワイルドカードレコードが必要です。各アカウントには `alice.example.com` のようなサブドメインのハンドルが割り当てられるためです。先に進む前に、`example.com` と、`test123.example.com` のような適当なサブドメインの両方が自分の IP に解決されることを確認してください。[DNS Checker](https://dnschecker.org/) などのツールで確認できます。

### 3. インストーラーを実行する

サーバーに SSH で接続して、次を実行します。

```bash
curl https://raw.githubusercontent.com/bluesky-social/pds/main/installer.sh > installer.sh
sudo bash installer.sh
```

インストーラーは、パブリック DNS 名、管理者のメールアドレス（どのドメインのものでもかまいません）、そしてオプションで最初のユーザーアカウントを尋ねます。完了すると、そのアカウントのハンドル、DID、パスワードが表示されます。パスワードは二度と表示されないので、必ず保存してください。

すべてのデータは `/pds` に、設定は `/pds/pds.env` に保存されます。このディレクトリをバックアップしておきましょう。

### 4. 稼働を確認する

- `https://example.com/xrpc/_health` を開きます。バージョン番号を含む JSON が返ってくるはずです。
- `sudo systemctl status pds` でサービスの状態を、`sudo docker logs -f pds` でログを確認します。
- ネットワーク上の他のサービスがあなたのデータを読み取るのに必要な WebSocket をテストします。

```bash
wsdump "wss://example.com/xrpc/com.atproto.sync.subscribeRepos?cursor=0"
```

誰かが投稿するまで何も表示されませんが、それで正常です。

README によると、接続トラブルの多くは Caddy の構成を Nginx や Apache などのリバースプロキシに置き換えたことが原因です。Bluesky はそうした構成をサポートしていません。

### 5. アカウントを作成する

サーバーには `pdsadmin` が含まれ、Docker イメージには [`goat`](https://github.com/bluesky-social/goat) CLI が含まれています。よく使うコマンドは次のとおりです。

```bash
# Create an account
sudo pdsadmin account create alice@example.com alice.example.com

# List accounts
sudo pdsadmin account list

# Create an invite code (invites are required by default)
sudo pdsadmin create-invite-code

# See all commands
sudo pdsadmin help
```

`goat` を直接使うこともできます（例: `docker exec pds goat pds admin account create ...`）。コマンドで管理者パスワードが必要な場合は、`/pds/pds.env` の `PDS_ADMIN_PASSWORD` を使います。

### 6. Bluesky アプリでサインインする

Web、iOS、Android の Bluesky アプリでサインインを選び、ホスティングプロバイダーを自分の PDS の URL（例: `https://example.com`）に変更します。各サブドメインの証明書は初回アクセス時に発行されるため、新しいハンドルが使えるようになるまで10〜30秒かかることがあります。

## メール（SMTP）を設定する

PDS は、メールアドレスの確認やパスワードのリセットのためにメールを送信する必要があります。`/pds/pds.env` に SMTP の設定を追加します。README にある次の例では Resend を使っています。

```
PDS_EMAIL_SMTP_URL=smtps://resend:<your api key here>@smtp.resend.com:465/
PDS_EMAIL_FROM_ADDRESS=admin@your.domain
```

その後、`sudo systemctl restart pds` で再起動します。ユーザー名やパスワードに `@` などの特殊文字が含まれる場合は、[パーセントエンコード](https://en.wikipedia.org/wiki/Percent-encoding)してください。

## 最新の状態に保つ

インストーラーは Watchtower をセットアップし、PDS コンテナを自動で更新します。手動で更新するには次を実行します。

```bash
sudo pdsadmin update
```

リポジトリの `monitoring/` フォルダには、オプションの Prometheus と Grafana による監視スタックも含まれています。

## フェデレーションとリレーの制限

新しい PDS は、Bluesky のリレー（`bsky.network`、`PDS_CRAWLERS` で設定）へのイベント送信を自動で開始します。投稿がアプリに表示されない場合は、`sudo pdsadmin request-crawl` を実行して、リレーにサーバーのクロールを依頼してください。

Bluesky の[レート制限ドキュメント](https://bsky.network/docs/rate-limits)には、執筆時点で新しい PDS インスタンスに適用されるリレーのデフォルト制限として、次の値が記載されています。

| 制限 | デフォルト |
| --- | --- |
| リポジトリイベント | 毎秒50件、毎時2,600件、1日21,000件 |
| アカウント | 最大100件、作成は毎秒5件まで |

Bluesky によると、成長しているインスタンスはこれらの制限の引き上げを依頼できます。

## 既存のアカウントを自分の PDS に移行する

新しいアカウントを作る必要はありません。AT Protocol は[アカウント移行](https://atproto.com/guides/account-migration)に対応しています。DID、フォロワー、ハンドルはそのまま引き継がれ、リポジトリとメディアはコピーされます。atproto のドキュメントでは、`goat`（アカウント移行コマンド）か、コミュニティ製の [PDS MOOver](https://pdsmoover.com/) が推奨されています。移行に失敗すると、新規アカウントよりも修復が難しいため、事前にデータをバックアップし、移行ガイドを読んでおきましょう。

各アカウントを正しく移行しないまま、同じホスト名で PDS を消去して再インストールしたり、ホスト名を変更したりしないでください。どちらも PDS とリレーの同期がずれる原因になります。万一そうなった場合のために、README にはリレーとの同期ずれを直す方法についてのセクションがあります。

## FAQ

### Bluesky の PDS のホスティング費用はどれくらいですか？

PDS のソフトウェアは無料のオープンソース（MIT/Apache 2.0）です。費用がかかるのは小さな VPS（推奨は RAM 1 GB、CPU 1コア、SSD 20 GB）とドメイン名です。料金はプロバイダーによって異なります。

### 自宅のパソコンや Raspberry Pi で PDS を動かせますか？

公式インストーラーは、パブリック IPv4 アドレスを持ち、インターネットからポート80/443にアクセスできる VPS 向けに作られています。arm64 には対応していますが、家庭のネットワークには固定のパブリック IP がないことがよくあります。コミュニティによるデプロイ方法は [atproto のセルフホスティングドキュメント](https://atproto.com/guides/self-hosting)にまとめられています。

### bsky.social のユーザーに自分の投稿は表示されますか？

はい。リレーが PDS をクロールすれば、投稿は他の人と同じように Bluesky アプリに表示されます。表示されない場合は、WebSocket が動作しているか確認し、`pdsadmin request-crawl` を実行してください。

### 独自ドメインのハンドルを使うのに PDS は必要ですか？

いいえ。Bluesky がホストするアカウントを含め、どのアカウントでも DNS の TXT レコードを追加すればドメインをハンドルにできます。[Bluesky で独自ドメインをハンドルにする方法](/ja/guides/bluesky-custom-domain-handle)を参照してください。

### 1つの PDS で何人のユーザーを扱えますか？

README では、最小構成のサーバーは1〜20ユーザー向けとされています。また、Bluesky のリレーは新しい PDS インスタンスをデフォルトで100アカウントまでに制限していますが、Bluesky に依頼して上限を引き上げてもらうことができます。
