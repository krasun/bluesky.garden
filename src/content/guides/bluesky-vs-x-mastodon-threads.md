---
title: "Bluesky vs X vs Mastodon vs Threads: 2026 Comparison"
description: "Compare Bluesky, X, Mastodon and Threads: post and video limits, feeds, moderation, editing, decentralization and portability, so you can pick the right one."
publishedAt: 2026-11-30
relatedTools: ["sky-follower-bridge", "statuz", "post-flow", "typefully", "graze"]
---

**Bluesky** is an open, decentralized network built on the AT Protocol, with user-chosen custom feeds and stackable moderation. **X** is the largest centralized option, with paid tiers that unlock longer posts and video. **Mastodon** is a federation of independently run servers with chronological timelines. **Threads** is Meta's Instagram-linked network with a large audience and optional fediverse sharing.

The right choice depends on what you care about most: audience size, control over your feed, data portability, or creator features. The details are below.

## Side-by-side comparison

Limits were checked against official documentation at the time of writing. Mastodon limits depend on the server; the figures shown are mastodon.social's defaults.

| | Bluesky | X | Mastodon | Threads |
| --- | --- | --- | --- | --- |
| Owner / model | Bluesky Social PBC, open protocol | X Corp., centralized | Nonprofit software, independent servers | Meta, centralized |
| Protocol | AT Protocol | Proprietary | ActivityPub | Proprietary, with ActivityPub sharing |
| Post length | 300 characters | 280 (25,000 with Premium) | 500 by default | 500, plus a 10,000-character text attachment |
| Images per post | Up to 10 (2 MB each) | 4 | 4 | Up to 20 in a carousel |
| Max video length | 10 minutes | 2 min 20 s (longer with Premium) | Set by server (about 99 MB file cap on mastodon.social) | 5 minutes |
| Edit posts | No | Yes, with a paid subscription such as Premium (1 hour, up to 5 edits) | Yes | Yes, within 15 minutes |
| Main feed | Following plus any custom feed you choose | Algorithmic "For You" plus Following | Chronological | Algorithmic plus Following |
| Custom feeds | Yes, anyone can build and share them | No | No (lists and hashtags only) | Limited |
| Moderation | Bluesky's own plus subscribable labelers | Centralized | Per-server rules and admins | Centralized |
| Custom domain as username | Yes | No | Only by running your own server | No |
| Move account and keep followers | Yes, including posts | No | Followers yes, posts no | No |
| Ads | None at the time of writing | Yes | Generally none | Yes |

Sources: [Bluesky lexicons](https://github.com/bluesky-social/atproto) and [app source](https://github.com/bluesky-social/social-app); [X counting characters](https://docs.x.com/fundamentals/counting-characters), [X Premium help](https://help.x.com/en/using-x/x-premium), [X longer videos help](https://help.x.com/en/using-x/premium-longer-videos) and [X edit help](https://help.x.com/en/using-x/edit-post); the mastodon.social instance API (`/api/v2/instance`); [Threads API post docs](https://developers.facebook.com/docs/threads/posts/); [Threads edit help](https://help.instagram.com/2077634329258229); [Threads text attachments](https://about.fb.com/news/2025/09/attach-text-threads-posts-share-longer-perspectives/).

## Bluesky

**Best for:** people who want control over what they see, a Twitter-like experience without ads, and an open protocol.

- **Custom feeds.** Anyone can create a feed (for example, "science papers" or "posts from my mutuals") and anyone can pin it. You aren't stuck with one algorithm. See [how to create a Bluesky custom feed](/guides/how-to-create-bluesky-custom-feed).
- **Composable moderation.** On top of Bluesky's own moderation, you can subscribe to independent *labelers* that tag content, and to shared block and mute lists.
- **Starter packs.** Curated lists of accounts and feeds that help new users follow a community in one tap. Browse them in [starter pack tools](/categories/starter-packs).
- **Your domain as your handle.** You can verify a domain you own and use it as your username. See [Bluesky custom domain handles](/guides/bluesky-custom-domain-handle).
- **Portability.** Your data lives on a personal data server (PDS). You can move to another server, or [host your own](/guides/how-to-host-bluesky-pds), without losing followers or posts.

**Trade-offs:** a smaller audience than X or Threads, a short 300-character limit (see [Bluesky character limit](/guides/bluesky-character-limit)), and no native post editing at the time of writing. Video now runs up to 10 minutes, and posts can carry up to 10 images of up to 2 MB each, a big improvement in 2026 (see [Bluesky image and video sizes](/guides/bluesky-image-banner-video-sizes)).

## X (formerly Twitter)

**Best for:** reaching the broadest existing audience, especially in news, tech, sports and politics.

- **Reach.** X remains a central venue for real-time public conversation, with a large established audience.
- **Paid tiers.** X Premium unlocks longer posts (up to 25,000 characters), editing, longer video uploads and other features.
- **Monetization.** X offers creator revenue programs for eligible accounts.

**Trade-offs:** the free tier is limited (280 characters, 2 min 20 s videos, no editing). It's fully centralized, so your account, followers and reach depend on one company's policies and algorithm, and you can't move your followers elsewhere.

## Mastodon

**Best for:** people who want community-run spaces, chronological timelines and no algorithm.

- **Federation.** You join a server (an *instance*) run by an individual or organization. Each server sets its own rules and limits, and they all talk to each other through ActivityPub.
- **Chronological by default.** No engagement-ranked feed. You see posts from people you follow in order.
- **Editing and quote posts.** You can edit posts, and since Mastodon 4.5 ([November 2025](https://blog.joinmastodon.org/2025/11/mastodon-4.5)) quote posts are supported, with authors able to control who can quote them.
- **Account migration.** You can move to another server and take your followers, but not your old posts.

**Trade-offs:** choosing a server can confuse newcomers, discovery is harder without algorithmic feeds, and if your server shuts down, you depend on its admin to give notice.

## Threads

**Best for:** creators and brands already on Instagram who want a large text-first audience fast.

- **Instagram integration.** Sign up with an Instagram account and bring your audience with you.
- **Generous media.** Up to 20 items in a carousel, 5-minute videos, and text attachments of up to 10,000 characters for longer pieces.
- **Fediverse sharing.** You can opt in to sharing posts to ActivityPub networks like Mastodon.

**Trade-offs:** it's owned and ranked by Meta, it shows ads, and your account is tied to Meta's ecosystem with no way to move followers off the platform.

## Which one should you choose?

| If you want... | Choose |
| --- | --- |
| The biggest existing audience for news and public debate | X |
| A large audience and an existing Instagram following | Threads |
| A Twitter-like feel, open protocol and control over your feed | Bluesky |
| Community-run spaces and a purely chronological timeline | Mastodon |
| To own your identity (custom domain) and data | Bluesky |

Many people don't pick just one. A common setup is to post on two or three networks with a cross-posting tool.

## Moving to Bluesky from X, Mastodon or Threads

1. **Create an account** at [bsky.app](https://bsky.app), or on another PDS host.
2. **Find people you already follow.** [Sky Follower Bridge](/tools/sky-follower-bridge) matches your X follows to Bluesky accounts.
3. **Follow a starter pack** in your field to fill your timeline quickly.
4. **Pin a few custom feeds.** Feed builders like [Graze](/tools/graze) make topic feeds easy.
5. **Cross-post while you transition.** Tools like [Statuz](/tools/statuz), [Post Flow](/tools/post-flow) and [Typefully](/tools/typefully) post to Bluesky alongside other networks. See the [scheduling category](/categories/scheduling) and [how to schedule Bluesky posts](/guides/how-to-schedule-bluesky-posts).

## FAQ

### Is Bluesky decentralized like Mastodon?

Both are open and decentralized, but in different ways. Mastodon is a federation of independent servers using ActivityPub. Bluesky uses the AT Protocol, where your data lives on a personal data server that you can move, while shared services like relays and app views build the network-wide view. Bluesky also lets you move accounts with your posts intact.

### Can Bluesky and Mastodon users follow each other?

Not natively, since they use different protocols. Third-party bridges can connect them, and Threads can share posts to the fediverse if you opt in.

### Which has the longest post limit?

X Premium allows up to 25,000 characters. Threads allows 500 characters plus a 10,000-character text attachment. Mastodon defaults to 500 (some servers allow more), and Bluesky allows 300.

### Can you edit posts on Bluesky?

Not at the time of writing. You can delete and repost, and the official app supports drafts so you can review a post before publishing.

### Is Bluesky owned by Twitter?

No. Bluesky started as a project funded by Twitter in 2019 but has been an independent public benefit corporation since 2021. It has no ownership connection to X.
