---
title: "Bluesky Character Limit: Posts, Bio, Name, Alt Text"
description: "Bluesky's character limits for posts (300), bios (256), display names (64), alt text, DMs, lists and feeds, plus how links and emoji are counted."
publishedAt: 2026-11-30
relatedTools: ["typefully", "post-flow", "monadsky"]
---

The Bluesky character limit for a post is **300 characters**. Profile bios allow 256 characters, display names 64, and image alt text up to 2,000 characters in the official app. Bluesky counts *graphemes* (what you see as one character), so an emoji counts as one, and long links are shortened before they're counted.

Below is the full list of limits, how counting works, and what to do when you need more room.

## Bluesky character limits at a glance

These numbers come from the AT Protocol lexicons (the schemas every Bluesky record must follow) in the [bluesky-social/atproto](https://github.com/bluesky-social/atproto) repository and the constants used by the official [Bluesky app](https://github.com/bluesky-social/social-app), checked at the time of writing.

| Field | Limit |
| --- | --- |
| Post text | 300 characters |
| Profile bio (description) | 256 characters |
| Display name | 64 characters |
| Pronouns | 20 characters |
| Image and video alt text | 2,000 characters (official app) |
| Direct message | 1,000 characters |
| Group chat name | 50 characters |
| List name | 64 characters |
| List description | 300 characters |
| Custom feed name | 24 characters |
| Custom feed description | 300 characters |
| Starter pack name | 50 characters |
| Starter pack description | 300 characters |
| Extra hashtags (tags field) | 8 tags, 64 characters each |
| Handle (bsky.social) | 3–18 characters before `.bsky.social` |
| Handle (any domain) | 253 characters total |

A few notes on the table:

- The 300-character post limit applies to the text only. Images, video, link cards and quoted posts don't eat into it.
- A post can have empty text if it has an image, video or other embed attached.
- Alt text has no hard cap in the protocol schema. The 2,000 figure is what the official app enforces at the time of writing (the `MAX_ALT_TEXT` constant in its [source code](https://github.com/bluesky-social/social-app/blob/main/src/lib/constants.ts)); other apps may differ.
- The custom-domain handle limit follows the [atproto handle spec](https://atproto.com/specs/handle). See [how to use your own domain as your Bluesky handle](/guides/bluesky-custom-domain-handle).

## How Bluesky counts characters

### Graphemes, not bytes

Bluesky limits text by *graphemes*: user-perceived characters. One emoji, including combined ones like a family emoji or a flag, counts as one character. Accented letters count as one. Chinese, Japanese and Korean characters each count as one, too.

That differs from X, where emoji and CJK characters count as two (see the [X counting rules](https://docs.x.com/fundamentals/counting-characters)).

There is also a hidden byte limit: post text can't exceed 3,000 bytes of storage. In practice you only hit it with very long runs of complex emoji, since 300 graphemes almost always fit in 3,000 bytes.

### Links are shortened before counting

When you paste a URL into the official app, it's displayed and stored in a shortened form: the domain plus the first 13 characters of the path, followed by `...`. The full URL is kept behind the link, so it still works. A 120-character tracking URL might only use around 30 characters of your 300.

If the link is the only thing you want to share, you can delete the URL text after the link card preview appears. The card stays attached and costs zero characters.

### Mentions and hashtags count as text

`@handle.bsky.social` and `#hashtag` are counted like any other text. Long handles add up quickly, which is one reason people use short [custom domain handles](/guides/bluesky-custom-domain-handle).

## What happens when you go over 300

The composer's counter turns red and the Post button is disabled. You have three options:

1. **Trim the post.** Cut filler words, swap a long URL for a link card, or move details into alt text if they describe an image.
2. **Write a thread.** In the composer, use the "+" (add post) button to add another post below the first. Each one gets its own 300 characters, and they publish together as a thread.
3. **Use a thread formatter.** Some third-party tools split long text into a numbered thread for you.

There is no paid tier that raises the limit. Everyone gets 300 characters.

## Tips for writing within the limit

- **Lead with the point.** People skim feeds quickly, and in a thread most readers decide whether to keep going based on the first post.
- **Use alt text for description.** With 2,000 characters available, alt text can carry the detail of a chart or screenshot. That makes the post more accessible and frees up the main text.
- **Number long threads.** "1/5" costs four characters but tells readers there's more.
- **Draft before you post.** The official app supports drafts, and scheduling tools let you write and review long threads ahead of time. See [how to schedule Bluesky posts](/guides/how-to-schedule-bluesky-posts).

## Tools that help with long posts and threads

If you post threads often, a writing or scheduling tool can count characters and split text for you:

- [Typefully](/tools/typefully) is a writing and scheduling app with thread support.
- [Post Flow](/tools/post-flow) and [MonadSky](/tools/monadsky) schedule posts and threads.

Browse more in the [scheduling category](/categories/scheduling).

## How Bluesky compares

| Platform | Default post limit |
| --- | --- |
| Bluesky | 300 characters |
| X | 280 characters (longer for paid Premium accounts) |
| Mastodon | 500 characters by default (each server can change it) |
| Threads | 500 characters |

For a wider comparison of features and media limits, see [Bluesky vs X vs Mastodon vs Threads](/guides/bluesky-vs-x-mastodon-threads). For file sizes and dimensions, see [Bluesky image, banner and video sizes](/guides/bluesky-image-banner-video-sizes).

## FAQ

### What is the Bluesky character limit?

A Bluesky post can contain up to 300 characters of text. Attached images, video, link cards and quoted posts don't count toward that limit.

### Do emoji count as more than one character on Bluesky?

No. Bluesky counts graphemes, so each emoji, including combined emoji like flags, counts as one character. There's a separate 3,000-byte storage limit, but normal posts don't come close to it.

### How long can a Bluesky bio be?

Your profile bio can be up to 256 characters, and your display name up to 64. Pronouns have their own 20-character field.

### How long can alt text be on Bluesky?

At the time of writing, the official Bluesky app allows up to 2,000 characters of alt text per image or video. The protocol itself doesn't set a maximum, so other apps may allow different lengths.

### Can I pay to get a longer character limit on Bluesky?

No. Bluesky has no paid tier that raises the 300-character limit. To say more, write a thread by adding posts in the composer.
