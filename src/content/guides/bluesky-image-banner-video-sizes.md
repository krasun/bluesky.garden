---
title: "Bluesky Image, Banner, Avatar and Video Sizes (2026)"
description: "Current Bluesky media specs: post image size and file limits, banner and avatar dimensions, and video length, file size and caption limits for 2026."
publishedAt: 2026-11-30
relatedTools: ["blue-sky-image-bg-framer", "longpost", "updrift-link"]
---

Bluesky posts can include up to **10 images of up to 2 MB each**, resized to a maximum of 4000 px on the longest side, or **one video up to 10 minutes and 300 MB**. Profile banners use a **3:1** ratio and avatars are square. Both are limited to 1 MB in PNG or JPEG.

These limits changed several times in 2026, so many older guides are out of date. The details are below.

## Quick reference

| Media | Size / ratio | File limit | Formats |
| --- | --- | --- | --- |
| Post images | Up to 10 per post, longest side resized to 4000 px | 2 MB each | JPEG, PNG and other common image types |
| Post video | 1 per post, up to 10 minutes | 300 MB | MP4, MOV, WebM, MPEG, GIF (app upload) |
| Avatar (profile picture) | Square, shown as a circle | 1 MB | PNG, JPEG |
| Banner (header) | 3:1 | 1 MB | PNG, JPEG |
| Link card thumbnail | Set from the page's preview image | 1 MB | Images |
| Feed and list avatars | Square | 1 MB | PNG, JPEG |
| Video captions | Up to 20 caption files | 20 KB each | WebVTT (`.vtt`) |

Sources: the AT Protocol lexicons in [bluesky-social/atproto](https://github.com/bluesky-social/atproto) and the official [Bluesky app source](https://github.com/bluesky-social/social-app), checked at the time of writing.

## Post image sizes

- **Number:** up to 10 images per post, up from 4 in June 2026 (app version 1.123, [announced by Bluesky](https://bsky.app/profile/bsky.app/post/3mnslrkd6ok2g)).
- **File size:** up to 2 MB per image. This was raised from 1 MB in April 2026 (app version 1.121, [announced by Bluesky](https://bsky.app/profile/bsky.app/post/3mk4lzkrnk22d) and [reported by TechCrunch](https://techcrunch.com/2026/04/23/bluesky-now-supports-better-quality-photos/)).
- **Resolution:** the official app resizes images so the longest side is at most 4000 px (Bluesky describes the limit as 4000×4000), up from 2000 px before the same update.
- **Compression:** if a photo is larger than the limits, the app scales and recompresses it before upload. You don't need to resize it yourself, but doing so gives you control over the final quality.

**Recommended:** export photos at 4000 px or less on the longest side and under 2 MB. For sharp text in screenshots, PNG often looks better. For photos, a high-quality JPEG keeps the size down.

### Aspect ratio

Bluesky stores each image's aspect ratio, so a single image displays in its original shape, whether it's landscape, square or portrait. When you attach two to four images, the feed shows them in a grid and crops the previews. Posts with five or more images appear as a swipeable carousel. Tapping opens the full images.

### Alt text

Every image and video has an alt text field. At the time of writing, the official app allows up to 2,000 characters (set in its [source code](https://github.com/bluesky-social/social-app/blob/main/src/lib/constants.ts)). See the [Bluesky character limit guide](/guides/bluesky-character-limit) for all text limits.

## Profile banner size

- **Ratio:** 3:1 (the app's cropper locks to 3:1).
- **File size:** up to 1 MB, PNG or JPEG.
- **Resolution:** the app resizes banners to at most 2000 px on the longest side before upload.

**Recommended banner size: 1500 × 500 px, or up to 3000 × 1000 px.** Both are 3:1. Larger images are scaled down to 2000 px wide anyway.

Keep important content away from the bottom-left area, where your avatar overlaps the banner, and away from the far edges, which can be cut off on narrow phone screens.

To change it: open your profile, tap **Edit Profile**, tap the banner, then choose and crop an image.

## Avatar (profile picture) size

- **Shape:** uploaded square and displayed as a circle.
- **File size:** up to 1 MB, PNG or JPEG.
- **Resolution:** the app resizes avatars to at most 2000 px on a side.

**Recommended avatar size: 1000 × 1000 px.** That's sharp on high-density screens and easily fits under 1 MB. Keep faces and logos centered, because the corners are cropped by the circle.

The same 1 MB limit applies to avatars for custom feeds and lists. If you're building a feed, see [how to create a Bluesky custom feed](/guides/how-to-create-bluesky-custom-feed).

## Video specs

- **Length:** up to 10 minutes. The cap went from 3 minutes to 10 minutes for all accounts in late August 2026 ([Bluesky's announcement](https://bsky.app/profile/bsky.app/post/3mtwf7gxkwc2r), [Engadget](https://engadget.com/2244638/bluesky-now-supports-10-minute-videos-larger-file-sizes/)).
- **File size:** up to 300 MB, up from 100 MB in June 2026 ([announced by Bluesky](https://bsky.app/profile/bsky.app/post/3mni6hmaff22u)).
- **Per post:** one video. A video can't be combined with images in the same post.
- **Formats:** the official app accepts MP4, MOV (QuickTime), WebM, MPEG and GIF files. Bluesky's video service processes them for streaming.
- **Captions:** up to 20 WebVTT (`.vtt`) caption files per video, one per language, each up to 20 KB.
- **Daily quota:** Bluesky's video service limits how many videos, and how many total bytes, each account can upload per day. If you hit the limit, the app shows an error and you can try again later.
- **Account requirements:** you need a confirmed email address to upload video, and very new accounts may have to wait before uploading.

**Recommended:** MP4 (H.264 video, AAC audio) at 1080p. Vertical (9:16), square and landscape (16:9) videos all display in their native shape. Add captions, because many people watch with the sound off.

## GIFs

There are two ways to add a GIF:

1. **GIF picker:** the composer's GIF button lets you search a built-in GIF library. These are embedded as links, so they don't count against image limits.
2. **Upload your own:** the official app accepts GIF files through the video upload, so they follow the video rules above.

## Link previews

When you paste a link, Bluesky fetches the page's title, description and preview image (`og:image`) to build a card. The card's thumbnail must be 1 MB or less. A 1200 × 630 px (about 1.91:1) Open Graph image works well. If you see an old preview, it was fetched when you pasted the link. Update the page's Open Graph tags and paste the link again.

## Tools for Bluesky images

- [Bluesky Image Background Framer](/tools/blue-sky-image-bg-framer) adds gradient backgrounds to images you post.
- [Longpost](/tools/longpost) turns code snippets into shareable images.
- [Updrift Link](/tools/updrift-link) gives you a link-in-bio page at your Bluesky handle.

Find more in [Bluesky tools](/categories/tools) and [extensions](/categories/extensions).

## FAQ

### What is the best image size for Bluesky posts?

Use up to 4000 px on the longest side and keep each file under 2 MB. Any aspect ratio works for a single image. For posts with two to four images, keep the subject centered, since the feed crops grid previews.

### What size should a Bluesky banner be?

Use a 3:1 image such as 1500 × 500 px or 3000 × 1000 px, as a PNG or JPEG under 1 MB. The app crops to 3:1 and scales banners to 2000 px wide at most.

### How long can a Bluesky video be?

Since August 2026, videos can be up to 10 minutes long, and since June 2026 they can be up to 300 MB. Each post can contain one video.

### Why does my Bluesky photo look blurry?

The app resizes images larger than 4000 px and recompresses files over 2 MB, which can soften detail. Export at or below those limits yourself, and use PNG for screenshots with text.

### Can I post more than 4 images on Bluesky?

Yes. Since June 2026 (app version 1.123), the official app lets you attach up to 10 images to a post, and posts with five or more images appear as a carousel. To share more than 10, add images to follow-up posts in a thread.
