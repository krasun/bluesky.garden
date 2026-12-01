---
title: "How to Delete All Bluesky Posts (Bulk & Auto-Delete)"
description: "Bluesky has no delete-all button. Learn how to back up your posts, bulk delete posts, likes and reposts, auto-delete old posts, or delete your account."
publishedAt: 2026-11-30
relatedTools: ["deletem", "bsky-delete", "redact", "postsweep", "skeeter-deleter", "tidy-sky"]
---

Bluesky has no built-in "delete all posts" button. You can delete posts one at a time in the app, bulk delete them with a third-party tool you sign in to, or delete your whole account. To remove old posts automatically, use an auto-delete tool that runs on a schedule. Download a backup of your data first, because deleted posts can't be recovered.

## Your options at a glance

| Goal | Best option | Built into Bluesky? |
| --- | --- | --- |
| Remove a few posts | Delete them one by one in the app | Yes |
| Remove all or most posts, keep the account | Bulk delete tool | No |
| Keep only recent posts (e.g. last 30 days) | Auto-delete tool or script | No |
| Hide everything temporarily | Deactivate account | Yes |
| Remove everything permanently | Delete account | Yes |

## Step 1: Back up your data first

Before you delete anything in bulk, download a copy of your account data.

1. Open **Settings** → **Account**.
2. Tap **Export my data**.
3. Tap **Download profile data**.

You get a `.car` file containing your **account repository**: every public record on your account, including posts, likes, reposts and follows. The app notes that this file "does not include media embeds, such as images, or your private data, which must be fetched separately." The same screen also has **Download chat data**, which exports the DMs *you* sent as a JSONL file.

A CAR file isn't human-readable on its own. The AT Protocol team explains how to parse it in [Download and Parse Repository Exports](https://atproto.com/blog/repo-export). Some bulk delete tools also offer a CSV or JSON export of the posts you're about to delete, which is easier to read later.

## Option 1: Delete posts one at a time

This works if you only have a few posts to remove.

1. Open the post (or find it on your profile).
2. Tap the **⋯** (three dots) menu on the post.
3. Choose **Delete post**.
4. Confirm with **Delete**. The app warns: "If you remove this post, you won't be able to recover it."

To find specific old posts quickly, use Bluesky's search with operators such as filtering by author and date. See the [search operators guide](/guides/bluesky-search-operators).

## Option 2: Bulk delete posts with a third-party tool

Bulk delete tools sign in to your account, list your posts, likes and reposts, and delete the ones you select in one go. Examples available at the time of writing include:

- **[Deletem](/tools/deletem)** deletes posts, likes and reposts, with filters for date range, keywords, post type, media and labels. It has a dry-run preview and a CSV/JSON export. It uses OAuth and works with self-hosted PDS accounts. Manual deletion is free.
- **[BskyDelete](/tools/bsky-delete)** deletes posts, likes and reposts and can bulk unfollow, with date, engagement and keyword filters. It uses OAuth. The free plan is capped at 30 actions per day, and paid plans remove the cap.
- **[Redact](/tools/redact)** is a desktop and mobile app that deletes posts, replies, quotes, reposts and likes. Its Bluesky features are on paid plans.

Compare all of them in [Bluesky cleanup tools](/categories/cleanup). Prices and features change, so check each site before you sign in.

### How to bulk delete safely

1. **Export your data first** (Step 1 above).
2. **Prefer OAuth ("Sign in with Bluesky").** Otherwise, use an [app password](/guides/how-to-schedule-bluesky-posts#how-to-create-a-bluesky-app-password) from **Settings → Privacy and security → App passwords**. Never give a tool your main password.
3. **Run a preview or dry run** and check the selection before you confirm.
4. **Start with a narrow filter** (for example, posts before a certain year) before you widen it.
5. **Revoke access afterwards.** Delete the app password, or sign out of the tool.

### Why big accounts take longer

Every deletion is a write to your account, and Bluesky-hosted accounts have write rate limits. Bluesky's [rate-limit documentation](https://bsky.network/docs/rate-limits) lists 5,000 points per hour and 35,000 points per day, with a delete costing 1 point. At the time of writing, that's an upper bound of about 35,000 deletions per day. Accounts with years of posts and likes may need more than one day, and good tools pace themselves to stay under the limit.

## Option 3: Auto-delete old Bluesky posts

Bluesky has no native setting for posts that expire. To keep only recent posts, use a tool that runs on a schedule and deletes anything older than a set age:

- **[Postsweep](/tools/postsweep)** runs recurring rules, such as "delete posts older than X". It's a paid subscription.
- **[Redact](/tools/redact)** has a "Disappearing Mode" and scheduled cleanups on paid plans.
- **[skeeter-deleter](/tools/skeeter-deleter)** is an open-source command-line tool you can run as a GitHub Action. It archives your data (CAR file plus media), then removes likes and deletes posts by age or by repost count. To keep a post, like it yourself. Its README warns: "THIS CODE IS VERY DESTRUCTIVE."

If you write your own script, it needs to list your records and then call `com.atproto.repo.deleteRecord` for each post (`app.bsky.feed.post`), like (`app.bsky.feed.like`) and repost (`app.bsky.feed.repost`) you want gone. Run it in a dry-run mode first.

## Option 4: Deactivate or delete your account

If you want everything gone, the account options in **Settings → Account** may be simpler:

- **Deactivate account** hides your profile, posts, feeds and lists from other users. You can reactivate at any time by logging in, and there is no time limit.
- **Delete account** removes the account permanently. Bluesky emails you a confirmation code, then asks for the code and your password before it deletes. The app warns that this "will irreversibly delete your Bluesky account."

If you're thinking of moving rather than leaving, note that you can also run your own server and migrate your account. See [how to self-host a Bluesky PDS](/guides/how-to-host-bluesky-pds).

## What deletion does not remove

Bluesky posts are public data on an open network, so deletion has limits:

- **Copies elsewhere.** Bluesky's [Terms of Service](https://bsky.social/about/support/tos) say that when you delete your account, Bluesky notifies other services on the AT Protocol. However, "some posts may continue to exist on these services that are outside our control" and "complete deletion across the network may not always be possible." The same applies in practice to screenshots, quote posts others wrote, and third-party archives.
- **Other people's replies and quotes.** Deleting your post doesn't delete the replies or quote posts other people made. Those just lose the original they referred to.
- **Follows and lists.** Deleting posts doesn't touch who you follow. To clean that up, a tool like [TidySky](/tools/tidy-sky) offers bulk unfollow with undo.

## FAQ

### Is there a way to delete all Bluesky posts at once?

Not in the official app. You need a third-party bulk delete tool, or you can delete your account, which removes everything.

### Can I recover a deleted Bluesky post?

No. Deletion is permanent, which is why you should download your data from **Settings → Account → Export my data** before deleting in bulk.

### Can I make Bluesky posts auto-delete after a few days?

Not natively. Tools such as Postsweep, Redact or the open-source skeeter-deleter can delete posts older than an age you choose, on a recurring schedule.

### Does deleting posts also delete my likes and reposts?

No. Likes and reposts are separate records on your account. Most bulk delete tools let you choose which types to remove.

### Is it safe to give a deletion tool access to my account?

Only use tools that sign in with Bluesky OAuth or an app password, never your main password. Run a dry run first, and revoke access when you're done.
