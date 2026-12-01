---
title: "How to Create a Bluesky Custom Feed (and Embed It)"
description: "Create a Bluesky custom feed with no-code builders like Graze or SkyFeed, or code your own feed generator, then publish it and embed it on a website."
publishedAt: 2026-11-30
relatedTools: ["graze", "sky-feed", "goodfeeds", "bluesky-feed-creator"]
---

The easiest way to create a Bluesky custom feed is with a no-code builder such as [Graze](/tools/graze) or [SkyFeed](/tools/sky-feed). You sign in with your Bluesky account, set rules (keywords, hashtags, accounts, likes and so on), and publish. The feed then appears on your profile, and anyone can pin it. Developers can instead run their own **feed generator**, a small web service that returns a list of posts, using Bluesky's [open-source starter kit](https://github.com/bluesky-social/feed-generator).

Below are both approaches, plus how to embed a feed on your website.

## How custom feeds work

A custom feed has two parts:

1. **A feed record** published in your account's repository (`app.bsky.feed.generator`). It holds the feed's name, description and avatar, and points to a service.
2. **A feed generator service**, which answers `app.bsky.feed.getFeedSkeleton` requests with a list of post URIs.

When someone opens your feed, the Bluesky app asks your service for that list, then fills in the full posts, authors and like counts itself. Your service only has to decide *which* posts appear and in what order. It usually builds that list from the network's live stream of posts (the firehose or Jetstream).

No-code builders run the service for you. If you write code, you host it yourself.

## Option 1: Create a feed without code

| Tool | What it's good for |
| --- | --- |
| [Graze](/tools/graze) | Visual feed editor with reusable logic, website embeds and feed sponsorships for creators. Free to start. Owned by Flipboard since August 2026 ([TechCrunch](https://techcrunch.com/2026/08/26/flipboard-acquires-graze-the-feed-builder-working-to-monetize-the-open-social-web/)). |
| [SkyFeed](/tools/sky-feed) | Long-running feed builder inside an alternative Bluesky web client. Powerful, with a learning curve. |
| [goodfeeds](/tools/goodfeeds) | Feed directory and builder. |
| [Bluesky Feed Creator](/tools/bluesky-feed-creator) | No-code feed design and customisation. |

The general steps are similar in each tool:

1. **Sign in with your Bluesky account.** Use OAuth if the tool offers it, or an [App Password](https://bsky.app/settings/app-passwords) (never your main password). The feed gets published under your account.
2. **Choose your sources.** For example: all posts on the network, posts from a list of accounts, or posts with certain hashtags.
3. **Add filters.** Include or exclude keywords or regular expressions, require images or links, filter by language, or set a minimum number of likes.
4. **Set the ordering.** Common choices are newest first, or ranked by engagement.
5. **Name and publish.** Give it a short ID (this appears in the feed URL), a display name, a description and an avatar.
6. **Test it.** Open the feed in the Bluesky app, check the results, and adjust the rules.

Your feed then shows up on your profile's **Feeds** tab. People can pin it or save it, and you can share its link (`https://bsky.app/profile/<handle>/feed/<feed-id>`).

Tip: be specific. A feed for "posts with #gardening that have an image, excluding sale keywords" works better than one that matches the word "garden" anywhere.

## Option 2: Build a feed generator with code

Choose this if you need custom ranking, personalised feeds, or full control.

### What you need

- Node.js and TypeScript skills (community templates exist for [Python](https://github.com/MarshalX/bluesky-feed-generator) and [Ruby](https://github.com/mackuba/bluesky-feeds-rb))
- A server reachable over **HTTPS on port 443** with a hostname
- A Bluesky account to publish the feed under

### Steps using the official starter kit

1. **Clone the repo** at [github.com/bluesky-social/feed-generator](https://github.com/bluesky-social/feed-generator) and run `yarn` to install dependencies.
2. **Configure `.env`.** Set `FEEDGEN_HOSTNAME` to your server's hostname and `FEEDGEN_PUBLISHER_DID` to your account's DID. Set `FEEDGEN_SQLITE_LOCATION` to a file such as `db.sqlite` so data persists (the default is in-memory).
3. **Write your indexing logic** in `src/subscription.ts`. It reads the network firehose and decides which posts to store. The example keeps posts that mention "alf".
4. **Write your feed logic** in `src/algos`. It returns stored post URIs, newest first or in any order you choose, with a cursor for pagination.
5. **Run it** with `yarn start` (port 3000 by default), and test locally at `/xrpc/app.bsky.feed.getFeedSkeleton?feed=...`.
6. **Deploy** behind HTTPS at your `FEEDGEN_HOSTNAME`.
7. **Publish** by running `yarn publishFeed`. It asks for your handle, an App Password, a short record name, a display name, a description and an avatar, then writes the feed record to your account. Run it again to update those details, or run `yarn unpublishFeed` to remove the feed.

Bluesky's newer [custom feed tutorial on atproto.com](https://atproto.com/guides/custom-feed-tutorial) builds a feed from scratch with the `@atproto/lex` tools. It consumes [Jetstream](https://bsky.network/docs/jetstream/), a lighter, JSON-encoded version of the firehose, instead of the raw firehose. It still recommends the starter kit's publish script for publishing.

### Practical tips

- **Only keep recent data.** The starter kit README notes that most feeds can delete posts older than about 48 hours.
- **Check auth only for personalised feeds.** If the feed is the same for everyone, you don't need to verify the requesting user's JWT. If it depends on the viewer's follows or likes, verify it.
- **Use a unique cursor per item.** For example, a timestamp plus a CID, so pagination doesn't skip or repeat posts.

## How to embed a Bluesky feed on a website

Bluesky's official embed tool ([embed.bsky.app](https://embed.bsky.app)) embeds single posts. For a whole feed, use one of these:

- **Graze embeds.** Graze says its feeds can be added to any website with one line of code. If you built the feed in Graze, this is the simplest route.
- **bsky-embed** ([GitHub](https://github.com/Vincenius/bsky-embed)), an open-source web component that works with any feed:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/bsky-embed@0.3.1/dist/bsky-embed.es.js" async></script>
<bsky-embed
  feed="at://did:plc:yourdid/app.bsky.feed.generator/your-feed-id"
  limit="10"
  load-more="true"
  link-target="_blank">
</bsky-embed>
```

The `feed` value is the feed's AT-URI: `at://` + the creator's DID + `/app.bsky.feed.generator/` + the feed ID from the feed URL. If you only know the creator's handle, look up their DID at `https://public.api.bsky.app/xrpc/com.atproto.identity.resolveHandle?handle=<handle>`. The component also accepts `username` (to show one account's posts) and options such as `mode="dark"`.

Embeds load posts in the visitor's browser, so they show the same public content as the app and stay up to date automatically.

## Get people to find your feed

- Pin it to your own profile and share the link in a post. Feed links show as a card.
- List it in feed directories such as [goodfeeds](/tools/goodfeeds).
- Write a clear description, and mention what the feed includes and excludes.
- Browse more feed and utility tools in [Bluesky tools](/categories/tools).

## FAQ

### Is it free to create a Bluesky custom feed?

Publishing a feed record on Bluesky is free. No-code builders such as Graze and SkyFeed have free options at the time of writing. If you code your own, you pay for the server that hosts your feed generator.

### Do I need my own server to make a feed?

Not with no-code tools, which host the feed generator for you. If you write your own, you need an HTTPS server on port 443. A [self-hosted PDS](/guides/how-to-host-bluesky-pds) isn't required.

### Can a custom feed show only posts from specific accounts?

Yes. Most builders let you start from a list of accounts, and in code you can filter the stream by author DID. Jetstream can even filter by DID for you.

### How do I delete or rename my feed?

Use the builder's edit and delete options. With the starter kit, re-run `yarn publishFeed` with the same record name to update the name, description or avatar, or run `yarn unpublishFeed` to remove the feed.

### Can I embed a feed on WordPress or another CMS?

Yes. Any site that accepts custom HTML can use the `bsky-embed` snippet above or Graze's embed code.
