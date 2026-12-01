---
title: "Blueskyカスタムフィードの作り方と埋め込み方法"
description: "GrazeやSkyFeedなどのノーコードツール、または自作のフィードジェネレーターでBlueskyのカスタムフィードを作成し、公開してWebサイトに埋め込むまでの手順を解説します。"
publishedAt: 2026-11-30
relatedTools: ["graze", "sky-feed", "goodfeeds", "bluesky-feed-creator"]
---

Bluesky のカスタムフィードを作るいちばん簡単な方法は、[Graze](/ja/tools/graze) や [SkyFeed](/ja/tools/sky-feed) などのノーコードのフィードビルダーを使うことです。Bluesky アカウントでサインインし、ルール（キーワード、ハッシュタグ、アカウント、いいね数など）を設定して公開するだけです。フィードはプロフィールに表示され、誰でもピン留めできます。開発者であれば、Bluesky の[オープンソースのスターターキット](https://github.com/bluesky-social/feed-generator)を使って、投稿の一覧を返す小さな Web サービスである**フィードジェネレーター**を自分で運用することもできます。

以下では両方の方法と、フィードを Web サイトに埋め込む方法を紹介します。

## カスタムフィードの仕組み

カスタムフィードは2つの要素で構成されています。

1. **フィードレコード。** アカウントのリポジトリ（`app.bsky.feed.generator`）に公開されるレコードです。フィードの名前、説明、アバターを持ち、サービスを指し示します。
2. **フィードジェネレーターサービス。** `app.bsky.feed.getFeedSkeleton` リクエストに対して、投稿 URI の一覧を返します。

誰かがあなたのフィードを開くと、Bluesky アプリはあなたのサービスにその一覧を問い合わせ、投稿の本文、投稿者、いいね数などはアプリ側で補完します。サービスが決めるのは、*どの*投稿をどの順番で表示するかだけです。この一覧は通常、ネットワーク上の投稿のリアルタイムストリーム（firehose または Jetstream）から作られます。

ノーコードのビルダーはサービスを代わりに運用してくれます。コードを書く場合は、自分でホストします。

## 方法1: コードを書かずにフィードを作る

| ツール | 得意なこと |
| --- | --- |
| [Graze](/ja/tools/graze) | 再利用できるロジックを備えたビジュアルなフィードエディター。Web サイトへの埋め込みや、クリエイター向けのフィードスポンサー機能もあります。無料で始められます。2026年8月から Flipboard の傘下です（[TechCrunch](https://techcrunch.com/2026/08/26/flipboard-acquires-graze-the-feed-builder-working-to-monetize-the-open-social-web/)）。 |
| [SkyFeed](/ja/tools/sky-feed) | Bluesky の代替 Web クライアントに組み込まれた、古くからあるフィードビルダー。高機能ですが、慣れが必要です。 |
| [goodfeeds](/ja/tools/goodfeeds) | フィードのディレクトリ兼ビルダー。 |
| [Bluesky Feed Creator](/ja/tools/bluesky-feed-creator) | ノーコードでフィードを設計・カスタマイズできます。 |

基本的な手順はどのツールでもほぼ同じです。

1. **Bluesky アカウントでサインインする。** ツールが対応していれば OAuth を、そうでなければ[アプリパスワード](https://bsky.app/settings/app-passwords)を使います（メインのパスワードは絶対に使わないでください）。フィードはあなたのアカウント名義で公開されます。
2. **ソースを選ぶ。** たとえば、ネットワーク上のすべての投稿、特定のアカウントリストの投稿、特定のハッシュタグが付いた投稿などです。
3. **フィルターを追加する。** キーワードや正規表現で含めたり除外したり、画像やリンクを必須にしたり、言語で絞り込んだり、最低いいね数を設定したりできます。
4. **並び順を設定する。** 新しい順、またはエンゲージメント順がよく使われます。
5. **名前を付けて公開する。** 短い ID（フィードの URL に表示されます）、表示名、説明、アバターを設定します。
6. **テストする。** Bluesky アプリでフィードを開いて結果を確認し、ルールを調整します。

公開したフィードはプロフィールの **フィード** タブに表示されます。ほかの人がピン留めや保存をでき、リンク（`https://bsky.app/profile/<handle>/feed/<feed-id>`）を共有することもできます。

ヒント: 条件は具体的にしましょう。「どこかに garden という単語を含む投稿」よりも、「#gardening が付いていて画像があり、セール関連のキーワードを除外した投稿」というフィードのほうがうまく機能します。

## 方法2: コードでフィードジェネレーターを作る

独自のランキング、パーソナライズされたフィード、完全なコントロールが必要な場合はこちらを選びます。

### 必要なもの

- Node.js と TypeScript のスキル（[Python](https://github.com/MarshalX/bluesky-feed-generator) や [Ruby](https://github.com/mackuba/bluesky-feeds-rb) のコミュニティ製テンプレートもあります）
- ホスト名があり、**ポート443で HTTPS** 接続できるサーバー
- フィードを公開するための Bluesky アカウント

### 公式スターターキットを使った手順

1. [github.com/bluesky-social/feed-generator](https://github.com/bluesky-social/feed-generator) の**リポジトリをクローン**し、`yarn` を実行して依存関係をインストールします。
2. **`.env` を設定します。** `FEEDGEN_HOSTNAME` にサーバーのホスト名を、`FEEDGEN_PUBLISHER_DID` にアカウントの DID を設定します。データを永続化するため、`FEEDGEN_SQLITE_LOCATION` に `db.sqlite` などのファイルを指定します（デフォルトはインメモリです）。
3. `src/subscription.ts` に**インデックス処理を書きます。** ネットワークの firehose を読み取り、どの投稿を保存するかを決める部分です。サンプルでは「alf」に言及した投稿を保存しています。
4. `src/algos` に**フィードのロジックを書きます。** 保存した投稿 URI を、新しい順または任意の順番で、ページネーション用のカーソルとともに返します。
5. `yarn start` で**起動し**（デフォルトはポート3000）、ローカルで `/xrpc/app.bsky.feed.getFeedSkeleton?feed=...` にアクセスしてテストします。
6. `FEEDGEN_HOSTNAME` で HTTPS を有効にして**デプロイ**します。
7. `yarn publishFeed` を実行して**公開**します。ハンドル、アプリパスワード、短いレコード名、表示名、説明、アバターを尋ねられ、フィードレコードがアカウントに書き込まれます。内容を更新するにはもう一度実行し、フィードを削除するには `yarn unpublishFeed` を実行します。

[atproto.com にある Bluesky の新しいカスタムフィードチュートリアル](https://atproto.com/guides/custom-feed-tutorial)では、`@atproto/lex` ツールを使ってゼロからフィードを作ります。生の firehose の代わりに、firehose を軽量化して JSON 形式にした [Jetstream](https://bsky.network/docs/jetstream/) を利用します。公開については、引き続きスターターキットの公開スクリプトの使用が推奨されています。

### 実践的なヒント

- **新しいデータだけを保持する。** スターターキットの README によると、ほとんどのフィードでは約48時間より古い投稿は削除してかまいません。
- **認証チェックはパーソナライズされたフィードのときだけ。** 誰に対しても同じ内容のフィードなら、リクエストしたユーザーの JWT を検証する必要はありません。閲覧者のフォローやいいねによって内容が変わる場合は検証してください。
- **アイテムごとに一意のカーソルを使う。** たとえばタイムスタンプと CID を組み合わせれば、ページネーションで投稿が抜けたり重複したりしません。

## Bluesky のフィードを Web サイトに埋め込む方法

Bluesky 公式の埋め込みツール（[embed.bsky.app](https://embed.bsky.app)）が埋め込めるのは単一の投稿です。フィード全体を埋め込むには、次のいずれかを使います。

- **Graze の埋め込み。** Graze によると、Graze のフィードは1行のコードでどの Web サイトにも追加できます。Graze でフィードを作ったなら、これがいちばん簡単です。
- **bsky-embed**（[GitHub](https://github.com/Vincenius/bsky-embed)）。どのフィードにも使える、オープンソースの Web コンポーネントです。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/bsky-embed@0.3.1/dist/bsky-embed.es.js" async></script>
<bsky-embed
  feed="at://did:plc:yourdid/app.bsky.feed.generator/your-feed-id"
  limit="10"
  load-more="true"
  link-target="_blank">
</bsky-embed>
```

`feed` の値はフィードの AT-URI で、`at://` ＋ 作成者の DID ＋ `/app.bsky.feed.generator/` ＋ フィード URL に含まれるフィード ID という形式です。作成者のハンドルしかわからない場合は、`https://public.api.bsky.app/xrpc/com.atproto.identity.resolveHandle?handle=<handle>` で DID を調べられます。このコンポーネントは `username`（特定アカウントの投稿を表示）や、`mode="dark"` などのオプションにも対応しています。

埋め込みは訪問者のブラウザで投稿を読み込むため、アプリと同じ公開コンテンツが表示され、常に自動で最新の状態に保たれます。

## フィードを見つけてもらうには

- 自分のプロフィールにピン留めし、投稿でリンクを共有しましょう。フィードのリンクはカードとして表示されます。
- [goodfeeds](/ja/tools/goodfeeds) などのフィードディレクトリに掲載しましょう。
- わかりやすい説明を書き、フィードに何を含め、何を除外しているかを明記しましょう。
- その他のフィード関連ツールや便利ツールは [Bluesky ツール](/ja/categories/tools)で探せます。

## FAQ

### Bluesky のカスタムフィードは無料で作れますか？

Bluesky でフィードレコードを公開するのは無料です。Graze や SkyFeed などのノーコードビルダーには、執筆時点で無料プランがあります。自分でコードを書く場合は、フィードジェネレーターをホストするサーバーの費用がかかります。

### フィードを作るのに自分のサーバーは必要ですか？

ノーコードツールなら不要です。フィードジェネレーターをツール側でホストしてくれます。自作する場合は、ポート443で HTTPS を提供するサーバーが必要です。[セルフホストの PDS](/ja/guides/how-to-host-bluesky-pds) は必要ありません。

### カスタムフィードに特定のアカウントの投稿だけを表示できますか？

はい。ほとんどのビルダーはアカウントリストを起点にでき、コードの場合は投稿者の DID でストリームを絞り込めます。Jetstream なら DID による絞り込みも代わりに行ってくれます。

### フィードを削除したり名前を変えたりするには？

ビルダーの編集・削除機能を使います。スターターキットの場合は、同じレコード名で `yarn publishFeed` を再実行すると名前、説明、アバターを更新でき、`yarn unpublishFeed` を実行するとフィードを削除できます。

### WordPress などの CMS にフィードを埋め込めますか？

はい。カスタム HTML を追加できるサイトであれば、上記の `bsky-embed` のコードや Graze の埋め込みコードを使えます。
