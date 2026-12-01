---
title: "How Many Users Does Bluesky Have? How to Check"
description: "Bluesky has about 48 million registered users. Here's how to check the live user count, daily activity and your own account's stats, with or without code."
publishedAt: 2026-12-01
relatedTools: ["bcounter", "stats-for-bluesky-by-jaz", "bluesky-stats", "bluesky-by-the-second", "realtime-bluesky-metrics"]
---

Bluesky had **47,948,492 registered users on December 1, 2026**, and about **574,000 accounts posted on an average day in November 2026**. The fastest way to check the current number is our [Bluesky statistics page](/bluesky-statistics) or a live counter such as [Bcounter](/tools/bcounter).

Bluesky doesn't publish an official live user count, so every number you see comes from tools that count accounts on the open network. Below is how to check the total, how to read it correctly, and how to check the numbers for your own account.

## Where to check the Bluesky user count

| What you want | Where to check |
| --- | --- |
| Total registered users and monthly activity history | [Bluesky statistics](/bluesky-statistics) |
| A live, ticking user counter | [Bcounter](/tools/bcounter) |
| Daily posts, likes and active posters | [Stats for Bluesky by Jaz](/tools/stats-for-bluesky-by-jaz) |
| Top lists and network stats | [Bluesky Stats](/tools/bluesky-stats) |
| Real-time activity (posts per second) | [Bluesky by the second](/tools/bluesky-by-the-second) |

Bluesky itself announces big milestones on its [blog](https://bsky.social/about/blog) and its [@bsky.app](https://bsky.app/profile/bsky.app) account, but it doesn't keep a public counter.

## How these counters work

Bluesky runs on the [AT Protocol](https://atproto.com), where every account and post is public data on an open network. Independent services read the network's real-time stream of events (the "firehose") and count:

- **Registered users:** every account ever created. This includes inactive, abandoned and deleted-but-still-indexed accounts, so it's always much higher than the number of people actually using Bluesky.
- **Daily posters:** accounts that published at least one post that day. This is the closest public measure of how many people are active.
- **Posts, likes and follows per day:** the overall volume of activity.

Because counters start from different data and use different definitions, two tools can show slightly different totals at the same moment. Compare numbers from the same source over time rather than mixing sources.

## Registered users vs active users

The registered total only goes up. Activity tells a different story: according to the data on our [statistics page](/bluesky-statistics), average daily posters peaked at about 1.02 million in November 2024, during the big wave of sign-ups after the US election, and were around 574,000 in November 2026.

So when you ask "how many people use Bluesky?", look at daily posters (and remember that people who only read or like posts aren't counted there), not just the registered total.

## How to check your own Bluesky stats

### Followers, following and posts

Your profile in the Bluesky app shows your follower and following counts. For any public account you can also get exact numbers without logging in, by opening this URL in a browser (replace `bsky.app` with any handle):

```
https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=bsky.app
```

The response includes `followersCount`, `followsCount` and `postsCount`.

### Post performance

Each post shows its likes, reposts, quotes and replies. At the time of writing, the Bluesky app doesn't show impressions or a follower history, so to see trends over time you need a third-party tool from the [Bluesky analytics category](/categories/analytics), such as [Realtime Bluesky Metrics](/tools/realtime-bluesky-metrics). Our guide on the [best time to post on Bluesky](/guides/best-time-to-post-on-bluesky) explains how to use that data.

## Check Bluesky statistics with code

Developers can use the same public data:

- `app.bsky.actor.getProfile` on `public.api.bsky.app` returns profile counts for any account, with no login needed.
- The [Jetstream](https://bsky.network/docs/jetstream/) service streams every new post, like and follow as JSON, which is how real-time counters are built.

See [Bluesky developer tools](/categories/developer) for APIs and other utilities.

## FAQ

### How many users does Bluesky have?

Bluesky had 47,948,492 registered accounts on December 1, 2026. See the [Bluesky statistics page](/bluesky-statistics) for the latest figure.

### How many people use Bluesky every day?

In November 2026 an average of about 574,000 accounts posted at least once a day. People who only read or like posts aren't included, so the real number of daily users is higher.

### Is there an official Bluesky user counter?

No. Bluesky announces milestones on its blog and social account, but live user counts come from independent tools that count accounts on the open network.

### Why do different counters show different numbers?

They read the network at different times and count accounts in slightly different ways, for example whether deleted or deactivated accounts are included. Compare numbers from one source over time.

### How do I see how many followers a Bluesky account has?

Open the profile in the Bluesky app, or request `https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=HANDLE` in a browser and read `followersCount`.
