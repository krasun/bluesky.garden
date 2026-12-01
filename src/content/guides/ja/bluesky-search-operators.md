---
title: "Blueskyの検索コマンド：高度な検索の使い方"
description: "Blueskyの検索コマンド（演算子）を例付きで解説。from:、mentions:、domain:、lang:、since:、until:、完全一致、ハッシュタグ、除外ワードの使い方と、高度な検索画面の使い方を紹介します。"
publishedAt: 2026-11-30
relatedTools: ["graze", "bluesky-feed-creator", "sky-feed", "lurk-api"]
---

Blueskyの検索では、検索ボックスに直接入力できる検索コマンド（演算子）が使えます。アカウントの投稿を探す`from:handle`、そのアカウントに言及した投稿を探す`mentions:handle`、`"完全一致フレーズ"`、`#hashtag`、`domain:example.com`、`lang:en`、そして`YYYY-MM-DD`形式の日付で指定する`since:`/`until:`です。単語の前に`-`を付けると、その単語を除外できます。1つのクエリでいくつでも組み合わせられます。

以下では、例付きの全コマンド一覧と、新しい高度な検索画面の使い方を紹介します。

## Bluesky検索コマンド早見表

| コマンド | 検索対象 | 例 |
| --- | --- | --- |
| `word word` | すべての単語を含む投稿 | `coffee roasting` |
| `"phrase"` | 完全一致のフレーズ（画像のALTテキストにも一致） | `"open source"` |
| `-word` | その単語を含む投稿を除外 | `python -snake` |
| `#tag` | そのハッシュタグが付いた投稿 | `#photography` |
| `from:handle` | アカウントによる投稿 | `from:bsky.app` |
| `from:me` | 自分の投稿（ログイン時） | `from:me "release notes"` |
| `mentions:handle` | アカウントに言及した投稿 | `mentions:bsky.app` |
| `to:handle` | `mentions:`と同じ | `to:bsky.app` |
| `@handle` | アカウントに言及した投稿 | `@bsky.app` |
| `mentions:me` | 自分に言及した投稿（ログイン時） | `mentions:me` |
| `domain:` | Webサイトへのリンクを含む投稿 | `domain:npr.org` |
| `url:`またはURLの貼り付け | 特定のリンクを共有した投稿 | `https://example.com/post` |
| `lang:` | 特定の言語の投稿（2文字のISO 639-1コード） | `lang:ja` |
| `since:` | 指定日以降の投稿 | `since:2026-11-01` |
| `until:` | 指定日より前の投稿 | `until:2026-11-30` |

これらの多くは、Bluesky公式のブログ記事[Tips and Tricks for Bluesky Search](https://bsky.social/about/blog/05-31-2024-search)で紹介されているものです。`url:`コマンドと`-word`による除外は、公式アプリの検索クエリパーサーと高度な検索画面でサポートされています（[ソース](https://github.com/bluesky-social/social-app)）。

## 各コマンドの使い方

### 完全一致：`"..."`

単語をダブルクォーテーションで囲むと、その順序どおりに一致する投稿を検索します。Blueskyによると、フレーズ検索は画像のALTテキストにも一致するため、スクリーンショットやミームを探すときに便利です。

実際のメンションかどうかに関係なく、ハンドルの文字列そのものを探すには、引用符で囲みます：`"@jay.bsky.team"`。

### 単語の除外：`-word`

単語の直前に（スペースを入れずに）マイナス記号を付けると、その単語を含む投稿が除外されます。

```
apple -iphone -mac
```

高度な検索の「これらの単語を含まない」（none of these words）欄も、この形式を生成します。除外は単語1つ単位で使うのが最も効果的です。

### ユーザー：`from:`、`mentions:`、`to:`、`@`

- `from:alice.bsky.social`はAliceの投稿だけを表示します。
- `mentions:alice.bsky.social`、`to:alice.bsky.social`、`@alice.bsky.social`は、Aliceをタグ付けした投稿を表示します。
- ログイン中は、ハンドルの代わりに`me`を使えます：`from:me`、`mentions:me`。

ハンドルは検索前にアカウントの永続的なIDに変換されるため、その人の以前のハンドルで投稿されたものも結果に含まれることがあります。

組み合わせることもできます。`from:me to:alice.bsky.social`で、自分がAliceに言及したすべての投稿が見つかります。

### ハッシュタグ：`#tag`

`#bookclub`は、そのハッシュタグが付いた投稿を検索します。投稿の非表示のタグ欄で追加されたタグも含まれます。複数のハッシュタグを指定すると、すべてに一致する投稿が返されます。`#art #wip`なら、両方のタグが付いた投稿が表示されます。

### リンク：`domain:`と`url:`

- `domain:github.com`は、本文またはリンクカードで、そのサイト内のページにリンクしている投稿を検索します。
- 完全なURLを貼り付けるか`url:`を使うと、特定のページを共有している人を探せます。自分の記事について誰が話しているかをすぐに確認できます。

### 言語：`lang:`

2文字のISO 639-1コードを使います：`lang:en`、`lang:de`、`lang:pt`。言語は投稿作成時に設定された言語タグに基づくため、言語の設定が誤っている投稿は、紛れ込んだり漏れたりすることがあります。

### 日付：`since:`と`until:`

日付は`YYYY-MM-DD`、または`2026-11-30T09:00:00Z`のような完全なUTCタイムスタンプで指定します。ローカルのタイムゾーンには対応していません。

- `since:`は指定した日を含みます。
- `until:`は指定した日を含みません。つまり`since:2026-11-01 until:2026-11-02`は、11月1日の投稿のみを返します。

## 検索の例

| 目的 | クエリ |
| --- | --- |
| 今月のブランドへの言及 | `"Bluesky Garden" since:2026-11-01` |
| 自分のブログを共有した人 | `domain:yourblog.com` |
| 見つからない自分の過去の投稿 | `from:me "conference talk"` |
| イベントに関する日本語の投稿 | `lang:ja #worldcup` |
| 先週見逃した返信やメンション | `mentions:me since:2026-11-23` |
| 暗号資産関連を除いた求人投稿 | `#hiring developer -crypto -web3` |

投稿者、ドメイン、ハッシュタグを除外したい場合（たとえばブランドへの言及の検索結果から自分の投稿を隠したい場合）は、後述する高度な検索の**除外**モードを使ってください。検索ボックスでのマイナス記号は、通常の単語向けです。

## Blueskyの高度な検索の使い方

公式アプリには高度な検索画面があるため、構文を覚える必要はありません。Blueskyは2026年7月のアプリバージョン1.127で、新しい"Filters"（フィルター）ボタンとともにこの機能を導入しました（[Blueskyの発表](https://bsky.app/profile/bsky.app/post/3mqafridzgk2e)）。初期の報道ではモバイルアプリに先行して提供されたとされていましたが（[Gigazine](https://gigazine.net/gsc_news/en/20260710-bluesky-search/)）、執筆時点ではWeb版（bsky.app）でも利用できます。

1. **検索**を開いてクエリを実行します。絞り込む対象の検索があると、"Filters"（フィルター）ボタンが表示されます。
2. "Filters"をタップまたはクリックして、高度な検索のオプションを開きます。
3. 次の項目を必要に応じて入力します：**すべての単語を含む**（all of these words）、**完全一致のフレーズ**（exact phrase）、**これらの単語を含まない**（none of these words）、**言語**（language）、**期間**（date range）。
4. 投稿の**投稿者**（from）を選びます：全員、フォロー中のユーザー、自分のみ。
5. 種類（**投稿のみ** / **返信のみ**）や、メディア（**メディア付きの投稿** / **動画のみ**）で絞り込みます。
6. 行を追加して、特定の投稿者、メンション、ドメイン、URL、ハッシュタグを**含める**（include）または**除外する**（exclude）ことができます。
7. フィルターを適用し、**トップ**と**最新**のタブを切り替えます。

検索ボックスにすでに入力したコマンド（`from:`や`since:`など）は、画面を開いたときに入力済みの項目として表示されます。

## トップと最新の違い

- **トップ**は、関連性とエンゲージメントで結果を並べます。人気の意見を探すのに向いています。
- **最新**は、新しい順に並べます。キーワードやイベントをリアルタイムでモニタリングするのに最適です。

"People"（ユーザー）タブと"Feeds"（フィード）タブは、それぞれアカウント名とハンドル、カスタムフィードを検索します。検索コマンドが使えるのは投稿の検索のみです。

## 手動検索の先へ

検索は単発の調べものに最適です。トピックを継続的に追うには、次の方法があります。

- **検索をフィードにする。** [Graze](/ja/tools/graze)、[Bluesky Feed Creator](/ja/tools/bluesky-feed-creator)、[Sky Feed](/ja/tools/sky-feed)などのノーコードツールを使えば、キーワード、ハッシュタグ、アカウントからフィードを作り、ピン留めできます。[Blueskyのカスタムフィードを作る方法](/ja/guides/how-to-create-bluesky-custom-feed)を参照してください。
- **コードから検索する。** 開発者は[`app.bsky.feed.searchPosts`](https://github.com/bluesky-social/atproto/blob/main/packages/api/lexicons/app/bsky/feed/searchPosts.json) APIを利用できます。そのパラメータ（`author`、`mentions`、`domain`、`url`、`lang`、`tag`、`since`、`until`、`sort`）は上記のコマンドに対応しています。[Lurk API](/ja/tools/lurk-api)も、Blueskyの公開投稿をJSONで返します。

ほかの選択肢は[Blueskyアナリティクスツール](/ja/categories/analytics)でご覧いただけます。

## FAQ

### Blueskyで特定の人の投稿を検索するには？

`from:`の後にハンドルを入力します（例：`from:bsky.app climate`）。ログイン中に自分の投稿を検索するには`from:me`を使います。

### Blueskyの検索で単語を除外できますか？

はい。`apple -iphone`のように単語の直前にマイナス記号を付けるか、高度な検索の「これらの単語を含まない」欄を使います。

### Blueskyで日付を指定して検索するには？

クエリに`since:YYYY-MM-DD`と`until:YYYY-MM-DD`のどちらか、または両方を追加します。`since`はその日を含み、`until`はその日を含みません。どちらもUTCで指定します。

### Blueskyで複数のハッシュタグを同時に検索できますか？

はい。`#art #wip`のように、各ハッシュタグをクエリに追加します。結果には、いずれか1つではなく、すべてのハッシュタグを含む投稿が表示されます。

### Blueskyの検索で古い投稿が見つからないのはなぜですか？

検索はBlueskyのインデックスに依存するため、非常に古い投稿、削除された投稿、モデレーションされた投稿は表示されない場合があります。投稿者のハンドルを指定した`from:`と特徴的な完全一致フレーズを組み合わせ、`since:`/`until:`で期間を指定して最新タブに切り替えてみてください。
