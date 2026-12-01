---
title: "Blueskyのユーザー数は？確認する方法"
description: "Blueskyの登録ユーザー数は約4,800万人。リアルタイムのユーザー数、1日のアクティビティ、自分のアカウントの統計を確認する方法を、コードなし・ありの両方で解説します。"
publishedAt: 2026-12-01
relatedTools: ["bcounter", "stats-for-bluesky-by-jaz", "bluesky-stats", "bluesky-by-the-second", "realtime-bluesky-metrics"]
---

**2026年12月1日時点で、Blueskyの登録ユーザー数は47,948,492人**、**2026年11月には1日平均約57万4,000のアカウントが投稿**していました。最新の数字をすばやく確認するには、[Blueskyの統計ページ](/ja/bluesky-statistics)か、[Bcounter](/ja/tools/bcounter)のようなリアルタイムのカウンターを使うのが簡単です。

Blueskyは公式のリアルタイムユーザー数を公開していないため、目にする数字はすべて、オープンなネットワーク上のアカウントを数えるツールによるものです。以下では、総数の確認方法、数字の正しい読み方、自分のアカウントの数字を確認する方法を説明します。

## Blueskyのユーザー数を確認できる場所

| 知りたいこと | 確認できる場所 |
| --- | --- |
| 登録ユーザー数と月別の推移 | [Blueskyの統計](/ja/bluesky-statistics) |
| リアルタイムで増えるユーザー数カウンター | [Bcounter](/ja/tools/bcounter) |
| 1日の投稿数・いいね数・投稿者数 | [Stats for Bluesky by Jaz](/ja/tools/stats-for-bluesky-by-jaz) |
| ランキングとネットワーク全体の統計 | [Bluesky Stats](/ja/tools/bluesky-stats) |
| リアルタイムのアクティビティ（1秒あたりの投稿数） | [Bluesky by the second](/ja/tools/bluesky-by-the-second) |

Bluesky自身は大きな節目を[公式ブログ](https://bsky.social/about/blog)や[@bsky.app](https://bsky.app/profile/bsky.app)アカウントで発表していますが、公開のカウンターは提供していません。

## カウンターの仕組み

Blueskyは[AT Protocol](https://atproto.com)上で動いており、すべてのアカウントと投稿はオープンなネットワーク上の公開データです。独立したサービスがネットワークのリアルタイムのイベントの流れ（「ファイアホース」）を読み取り、次のような数を集計しています。

- **登録ユーザー数：**これまでに作成されたすべてのアカウント。使われていないアカウントや放置されたアカウントも含まれるため、実際にBlueskyを使っている人の数よりずっと多くなります。
- **1日の投稿者数：**その日に1件以上投稿したアカウントの数。実際に活動している人数に最も近い公開指標です。
- **1日あたりの投稿数・いいね数・フォロー数：**全体の活動量です。

カウンターごとに元データや定義が違うため、同じ時点でもツールによって数字が少し異なることがあります。複数のソースを混ぜず、同じソースの数字を時系列で比べるようにしましょう。

## 登録ユーザー数とアクティブユーザー数の違い

登録ユーザー数は増える一方です。一方、アクティビティは違う動きをしています。[統計ページ](/ja/bluesky-statistics)のデータによると、1日平均の投稿者数は、米大統領選後に登録が急増した2024年11月に約102万でピークとなり、2026年11月は約57万4,000でした。

「何人がBlueskyを使っているか」を知りたいときは、登録ユーザー数だけでなく1日の投稿者数を見ましょう（閲覧やいいねだけのユーザーはここに含まれない点に注意してください）。

## 自分のBlueskyの統計を確認する方法

### フォロワー数・フォロー数・投稿数

Blueskyアプリのプロフィールで、フォロワー数とフォロー数を確認できます。公開アカウントであれば、ログインせずに次のURLをブラウザで開くだけで正確な数も取得できます（`bsky.app`の部分を任意のハンドルに置き換えてください）。

```
https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=bsky.app
```

レスポンスには`followersCount`、`followsCount`、`postsCount`が含まれます。

### 投稿のパフォーマンス

各投稿には、いいね・リポスト・引用・返信の数が表示されます。執筆時点では、Blueskyアプリにはインプレッション数やフォロワー数の推移は表示されないため、時系列の傾向を見るには[Blueskyアナリティクスツール](/ja/categories/analytics)にある[Realtime Bluesky Metrics](/ja/tools/realtime-bluesky-metrics)などのサードパーティツールが必要です。そのデータの活用方法は[Blueskyに投稿するベストな時間](/ja/guides/best-time-to-post-on-bluesky)のガイドで解説しています。

## コードでBlueskyの統計を確認する

開発者は同じ公開データを利用できます。

- `public.api.bsky.app`の`app.bsky.actor.getProfile`は、ログインなしで任意のアカウントのプロフィールの数値を返します。
- [Jetstream](https://bsky.network/docs/jetstream/)は、新しい投稿・いいね・フォローをすべてJSONでストリーミングするサービスで、リアルタイムのカウンターはこれを使って作られています。

APIやその他のツールは[Blueskyの開発者向けツール](/ja/categories/developer)をご覧ください。

## FAQ

### Blueskyのユーザー数は何人ですか？

2026年12月1日時点で、登録アカウント数は47,948,492でした。最新の数字は[Blueskyの統計ページ](/ja/bluesky-statistics)で確認できます。

### 毎日Blueskyを使っている人は何人ですか？

2026年11月には、1日平均約57万4,000のアカウントが1件以上投稿しました。閲覧やいいねだけのユーザーは含まれないため、実際の1日の利用者数はこれより多くなります。

### Blueskyの公式ユーザー数カウンターはありますか？

ありません。Blueskyはブログや公式アカウントで節目を発表していますが、リアルタイムのユーザー数はオープンなネットワーク上のアカウントを数える独立したツールによるものです。

### カウンターによって数字が違うのはなぜですか？

ネットワークを読み取るタイミングや、削除・無効化されたアカウントを含めるかどうかなど、数え方が少しずつ異なるためです。同じソースの数字を時系列で比べましょう。

### Blueskyアカウントのフォロワー数を確認するには？

Blueskyアプリでプロフィールを開くか、ブラウザで`https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=HANDLE`を開いて`followersCount`を確認します。
