---
title: "Bluesky Search Operators: Advanced Search Syntax Guide"
description: "Bluesky search operators with examples: from:, mentions:, domain:, lang:, since:, until:, exact phrases, hashtags and excluding words, plus advanced search."
publishedAt: 2026-11-30
relatedTools: ["graze", "bluesky-feed-creator", "sky-feed", "lurk-api"]
---

Bluesky search supports operators you type straight into the search box: `from:handle` for posts by an account, `mentions:handle` for posts that mention it, `"exact phrase"`, `#hashtag`, `domain:example.com`, `lang:en`, and `since:`/`until:` dates in `YYYY-MM-DD` format. Put `-` in front of a word to exclude it. You can combine as many operators as you like in one query.

Below is a full reference with examples, followed by how to use the newer advanced search screen.

## Bluesky search operators cheat sheet

| Operator | What it finds | Example |
| --- | --- | --- |
| `word word` | Posts containing all the words | `coffee roasting` |
| `"phrase"` | The exact phrase (also matches image alt text) | `"open source"` |
| `-word` | Excludes posts containing the word | `python -snake` |
| `#tag` | Posts with that hashtag | `#photography` |
| `from:handle` | Posts by an account | `from:bsky.app` |
| `from:me` | Your own posts (logged in) | `from:me "release notes"` |
| `mentions:handle` | Posts that mention an account | `mentions:bsky.app` |
| `to:handle` | Same as `mentions:` | `to:bsky.app` |
| `@handle` | Posts mentioning the account | `@bsky.app` |
| `mentions:me` | Posts that mention you (logged in) | `mentions:me` |
| `domain:` | Posts linking to a website | `domain:npr.org` |
| `url:` or a pasted URL | Posts that shared a specific link | `https://example.com/post` |
| `lang:` | Posts in a language (two-letter ISO 639-1 code) | `lang:ja` |
| `since:` | Posts on or after a date | `since:2026-11-01` |
| `until:` | Posts before a date | `until:2026-11-30` |

Most of these come from Bluesky's own [Tips and Tricks for Bluesky Search](https://bsky.social/about/blog/05-31-2024-search) post. The `url:` operator and `-word` exclusion are supported by the official app's search query parser and advanced search screen ([source](https://github.com/bluesky-social/social-app)).

## How each operator works

### Exact phrases: `"..."`

Wrap words in double quotes to match them in that order. Bluesky says phrase matches also include image alt text, which helps when searching for screenshots or memes.

To find the literal text of a handle, whether or not it was a real mention, quote it: `"@jay.bsky.team"`.

### Excluding words: `-word`

A minus sign right before a word (no space) removes posts that contain it:

```
apple -iphone -mac
```

This is what the "none of these words" field in advanced search produces. Exclusion works best on single words.

### People: `from:`, `mentions:`, `to:`, `@`

- `from:alice.bsky.social` shows only Alice's posts.
- `mentions:alice.bsky.social`, `to:alice.bsky.social` and `@alice.bsky.social` show posts that tag her.
- `me` works in place of a handle when you're signed in: `from:me`, `mentions:me`.

Handles are resolved to the account's permanent ID before searching, so results can include posts made under someone's previous handle.

Combine them. `from:me to:alice.bsky.social` finds every post where you mentioned Alice.

### Hashtags: `#tag`

`#bookclub` finds posts tagged with that hashtag, including tags added in the post's hidden tags field. If you use several hashtags, results must match all of them: `#art #wip` returns posts tagged with both.

### Links: `domain:` and `url:`

- `domain:github.com` finds posts that link to anything on that site, either in the text or as a link card.
- Paste a full URL, or use `url:`, to find people sharing one specific page. This is a quick way to see who's talking about your article.

### Language: `lang:`

Use the two-letter ISO 639-1 code: `lang:en`, `lang:de`, `lang:pt`. Language comes from the language tag set when the post was written, so mislabeled posts can slip through or be missed.

### Dates: `since:` and `until:`

Dates use `YYYY-MM-DD`, or a full UTC timestamp like `2026-11-30T09:00:00Z`. Local time zones aren't supported.

- `since:` includes the date you give.
- `until:` excludes it, so `since:2026-11-01 until:2026-11-02` returns posts from November 1 only.

## Example searches

| Goal | Query |
| --- | --- |
| Brand mentions this month | `"Bluesky Garden" since:2026-11-01` |
| Who shared your blog | `domain:yourblog.com` |
| Old post of yours you can't find | `from:me "conference talk"` |
| Japanese posts about an event | `lang:ja #worldcup` |
| Replies and mentions you missed last week | `mentions:me since:2026-11-23` |
| Job posts without crypto | `#hiring developer -crypto -web3` |

To exclude an author, domain or hashtag (for example, to hide your own posts from brand-mention results), use the **exclude** mode in advanced search, described below. A minus sign in the search box is meant for plain words.

## Using Bluesky advanced search

The official app includes an advanced search screen, so you don't need to remember syntax. Bluesky introduced it with a new **Filters** button in app version 1.127 in July 2026 ([Bluesky's announcement](https://bsky.app/profile/bsky.app/post/3mqafridzgk2e)). Early reports said it reached the mobile apps first ([Gigazine](https://gigazine.net/gsc_news/en/20260710-bluesky-search/)), but at the time of writing it is also available on the web at bsky.app.

1. Open **Search** and run a query. The **Filters** button appears once there's a search to refine.
2. Tap or click **Filters** to open the advanced search options.
3. Fill in any of: **all of these words**, **exact phrase**, **none of these words**, **language** and **date range**.
4. Choose who the posts are **from**: anyone, people you follow, or just you.
5. Filter by type: **only posts** or **only replies**, and by media: **posts with media** or **only videos**.
6. Add rows to **include** or **exclude** specific authors, mentions, domains, URLs or hashtags.
7. Apply the filters, then switch between the **Top** and **Latest** tabs.

Operators you've already typed in the search box (like `from:` or `since:`) appear as filled-in fields when you open the screen.

## Top vs Latest

- **Top** ranks results by relevance and engagement. It's good for finding popular takes.
- **Latest** sorts newest first. It's best for monitoring a keyword or event in real time.

The **People** and **Feeds** tabs search account names and handles, and custom feeds, respectively. Operators apply to post search only.

## Going beyond manual search

Search is great for one-off lookups. To track a topic continuously:

- **Turn the search into a feed.** No-code builders like [Graze](/tools/graze), [Bluesky Feed Creator](/tools/bluesky-feed-creator) and [Sky Feed](/tools/sky-feed) let you build a feed from keywords, hashtags and accounts that you can pin. See [how to create a Bluesky custom feed](/guides/how-to-create-bluesky-custom-feed).
- **Query from code.** Developers can call the [`app.bsky.feed.searchPosts`](https://github.com/bluesky-social/atproto/blob/main/packages/api/lexicons/app/bsky/feed/searchPosts.json) API, whose parameters (`author`, `mentions`, `domain`, `url`, `lang`, `tag`, `since`, `until`, `sort`) mirror the operators above. [Lurk API](/tools/lurk-api) also returns public Bluesky posts as JSON.

More options are in [Bluesky analytics tools](/categories/analytics).

## FAQ

### How do I search for posts from a specific person on Bluesky?

Type `from:` followed by their handle, for example `from:bsky.app climate`. Use `from:me` to search your own posts while logged in.

### Can I exclude words in Bluesky search?

Yes. Put a minus sign right before the word, like `apple -iphone`, or use the "none of these words" field in advanced search.

### How do I search Bluesky by date?

Add `since:YYYY-MM-DD` and/or `until:YYYY-MM-DD` to your query. `since` includes that day, `until` excludes it, and both use UTC.

### Can I search multiple hashtags at once on Bluesky?

Yes. Add each hashtag to the query, like `#art #wip`. Results must contain all of the hashtags, not just one of them.

### Why doesn't Bluesky search find an old post?

Search depends on Bluesky's index, so very old, deleted or moderated posts may not appear. Try `from:` with the author's handle plus a distinctive exact phrase, and switch to the Latest tab with a `since:`/`until:` range.
