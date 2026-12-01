---
title: "How to Schedule Bluesky Posts (2026 Guide)"
description: "Bluesky has no built-in scheduler. Learn how to schedule posts and threads with third-party tools, connect them safely, and avoid failed posts."
publishedAt: 2026-11-30
relatedTools: ["typefully", "monadsky", "post-flow", "updrift", "postpone"]
---

To schedule a post on Bluesky you need a third-party tool, because at the time of writing the official Bluesky app has no scheduling feature. You connect the tool to your account, write the post, pick a date and time, and the tool publishes it for you then. Bluesky's Drafts feature saves a post for later, but it never publishes on its own.

## Does Bluesky have a built-in scheduler?

No. The official app (iOS, Android and bsky.app on the web) lets you write a post and publish it right away. It has no option to pick a future time. Native scheduling has been requested on GitHub since July 2024 ([social-app issue #4810](https://github.com/bluesky-social/social-app/issues/4810)), and the issue was still open when this guide was written.

What Bluesky did add, in app version 1.116 in February 2026, is **Drafts**. If you press **Cancel** while writing a post, the app asks whether you want to save it as a draft. You can find saved drafts again with the **Drafts** button in the composer. A draft has no time attached, though. You still have to open it and press **Post** yourself.

So if you want a post to go out at 9:00 tomorrow while you're asleep or busy, you need a scheduler.

## How scheduling tools work

Schedulers use the same open API as every other Bluesky app ([AT Protocol](https://atproto.com/)). When you schedule a post, the tool stores it on its own servers. At the time you chose, it creates the post on your account, just as if you had pressed Post in the app.

That has two practical consequences:

- **The tool needs permission to post as you.** You give it that permission with Bluesky's OAuth sign-in or with an app password (both explained below).
- **The post doesn't exist on Bluesky until it publishes.** Nobody can see it early. If the tool has an outage or its connection to your account expires, the post may not go out at all.

## Step by step: schedule a Bluesky post

1. **Choose a scheduler.** Browse the [scheduling category](/categories/scheduling) or use the table below. Check whether it supports threads, images, video and alt text if you need them.
2. **Connect your Bluesky account.** Many newer tools offer a "Sign in with Bluesky" button (OAuth). You approve access on your own Bluesky server and never give the tool your password. If the tool asks for an app password instead, create one as described in the next section. Never enter your main password.
3. **Write the post.** Keep it within Bluesky's limits: see the [character limit guide](/guides/bluesky-character-limit) and the [image and video size guide](/guides/bluesky-image-banner-video-sizes). A good tool will warn you before you schedule something too long.
4. **Pick a date, time and time zone.** Make sure the tool uses the time zone you expect. That's the most common reason a post goes out an hour (or a day) off.
5. **Schedule it and check the queue.** Most tools show a calendar or list of upcoming posts where you can edit, reschedule or delete them.
6. **Check the first post after it publishes.** Open your profile and confirm it appeared, with images, alt text and links intact.

## How to create a Bluesky app password

If a tool doesn't support OAuth, it will ask for an app password. This is a separate password that only works for signing in to other apps, and you can revoke it at any time.

1. In the Bluesky app, open **Settings**.
2. Go to **Privacy and security** → **App passwords**.
3. Tap **Add App Password**, give it a name you'll recognise (for example the tool's name), and copy the generated password.
4. Paste it into the scheduling tool along with your handle.

The app describes them like this: "Use app passwords to sign in to other Bluesky clients without giving full access to your account or password." Create a separate app password for each tool. Then, if you stop using one tool, you can delete its password without breaking the others.

## Bluesky scheduling tools in the directory

These tools list Bluesky scheduling as a feature. Features and prices change often, so confirm the details on each tool's site.

| Tool | What it's described as |
| --- | --- |
| [Typefully](/tools/typefully) | Write and schedule posts on Bluesky and other platforms |
| [Monadsky](/tools/monadsky) | Schedule posts, threads and images in advance |
| [PostFlow](/tools/post-flow) | Bluesky scheduler with cross-posting |
| [Updrift](/tools/updrift) | Analytics plus a planner that posts at your best hours |
| [Postpone](/tools/postpone), [OneUp](/tools/one-up) | Multi-platform social media management |
| [Influence](/tools/influence), [TheBlue.social](/tools/the-blue-social) | Scheduling combined with analytics |

### What to compare

- **Threads:** can you schedule a multi-post thread, not just single posts?
- **Media:** images, video, GIFs, and whether you can add alt text.
- **Multiple accounts:** if you manage several handles or a team.
- **Cross-posting:** whether the same post can also go to X, Threads, Mastodon or LinkedIn.
- **Failure alerts:** whether the tool emails you if a post fails to publish.
- **Sign-in method:** OAuth is preferable to an app password, and either is far better than your main password.
- **Price and limits:** free tiers often cap the number of queued posts.

## Can I schedule posts with my own script?

Yes. If you're comfortable with code, you can schedule posts yourself. A script signs in with an app password (or OAuth) and creates a post record through the API's `com.atproto.repo.createRecord` endpoint. Then you run it on a schedule with cron, GitHub Actions or a serverless function.

The catch is reliability. If your machine sleeps, the job runner skips a run or your credentials stop working, the post simply doesn't go out and nothing tells you. You also have to handle image uploads, link cards and threading yourself. Bluesky's PDS also has write rate limits (see [Bluesky's rate-limit docs](https://bsky.network/docs/rate-limits)), though normal posting volume won't come near them.

## Tips for scheduling well

- **Schedule for your audience's time zone, not yours.** If most of your followers are in another region, plan your posts for when they're awake. The [best time to post guide](/guides/best-time-to-post-on-bluesky) explains how to find that from your own data.
- **Don't schedule everything.** Bluesky is conversational, and replies usually come soon after a post goes out. Try to be around for a while after important posts publish.
- **Review the queue before news events.** A cheerful scheduled post can land badly during breaking news. Most tools let you pause the queue.
- **Revoke access you no longer use.** Delete old app passwords in **Settings → Privacy and security → App passwords**.

## FAQ

### Can you schedule posts in the Bluesky app?

No, not at the time of writing. The official app can save drafts (added in February 2026) but cannot publish a post at a future time. You need a third-party scheduler.

### Are Bluesky scheduling tools safe to use?

They're as safe as the tool you trust with posting access. Prefer tools that use Bluesky's OAuth sign-in, or give them an app password rather than your main password, so you can revoke access at any time.

### Can I schedule a Bluesky thread?

Many schedulers support threads, including several in the [scheduling category](/categories/scheduling), but not all do. Check the tool's features before you pay.

### Will a scheduled post show the time I scheduled it or the time it was posted?

It shows the time the tool actually published it, because the post is only created on Bluesky at that moment.

### Do Bluesky drafts show up in scheduling tools?

Usually not. Bluesky stores drafts through its own API (`app.bsky.draft`), but scheduling tools normally keep their own separate drafts and queue. Unless a tool says it imports Bluesky drafts, expect to copy the text across yourself.
