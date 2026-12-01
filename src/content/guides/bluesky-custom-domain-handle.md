---
title: "How to Use Your Own Domain as Your Bluesky Handle"
description: "Set a domain you own as your Bluesky handle: the exact DNS TXT record, subdomain and HTTPS options, how to check it works, and fixes for common errors."
publishedAt: 2026-11-30
relatedTools: ["vanity-blue", "bluesky-handle-directory", "bluesky-bot"]
---

To use your own domain as your Bluesky handle, open **Settings → Account → Handle** in the Bluesky app and choose **I have my own domain**. Then add a DNS TXT record named `_atproto` with the value `did=did:plc:…` (your account's DID, which the app shows you) at your DNS provider, and tap **Verify DNS Record**. Once it verifies, your handle changes from `name.bsky.social` to `yourdomain.com`. You keep all your posts and followers.

This works on any account, including ones hosted by Bluesky. You don't need to run your own server.

## Why use a domain handle?

- **Proof of identity.** A domain handle shows you control that website. Bluesky's [verification announcement](https://bsky.social/about/blog/04-21-2025-verification) says domain handles "continue to be an important part of verification" alongside the blue check, which is a separate feature.
- **Portability.** Your handle belongs to your domain, not to a server, so it stays the same if you [move your account to another PDS](/guides/how-to-host-bluesky-pds).
- **Works across atproto apps.** The same handle identifies you in every app built on the AT Protocol.

Organisations often use subdomains to verify staff, such as `@name.newsroom.com`.

## What you need

- A domain you own, or a subdomain of one, from any registrar.
- Access to the DNS settings for that domain. If your DNS is managed by another service (Cloudflare, for example), add the record there, not at your registrar.

## Step-by-step: set your domain as your handle

These steps follow [Bluesky's official tutorial](https://bsky.social/about/blog/4-28-2023-domain-handle-tutorial). Menu labels can differ slightly between app versions.

1. In the Bluesky app (web or mobile), go to **Settings → Account → Handle**.
2. Choose **I have my own domain**.
3. Type the domain you want to use, for example `example.com`.
4. Keep the **DNS Panel** option selected. The app shows the record you need to add, including your DID. The DID is public, so it's safe to share.
5. At your DNS provider, add a TXT record:

| Field | Value |
| --- | --- |
| Host / Name | `_atproto` |
| Type | `TXT` |
| Value / Data | `did=did:plc:yourdidhere` |

6. Wait a few minutes for the record to propagate, then tap **Verify DNS Record**.
7. Once it verifies, confirm the change if the app asks. Your profile should show the new handle.

### Using a subdomain

To use `me.example.com`, add the subdomain to the record name: set the host to `_atproto.me` (the full record is `_atproto.me.example.com`). The value is the same `did=…` string.

### No DNS access? Use the HTTPS method

If you can't add DNS records but you control a website on that domain, choose **No DNS Panel** in the app. Then serve your DID as plain text at:

```
https://example.com/.well-known/atproto-did
```

The response body should be just the DID (for example `did:plc:abc123…`), with no `did=` prefix, served over HTTPS on port 443 with an HTTP 200 status. The [handle spec](https://atproto.com/specs/handle) calls DNS TXT the preferred method for individual handles. The HTTPS method is meant mainly for services that manage many handles. If the two methods return different DIDs, DNS wins.

## Check that it's working

You can confirm the record yourself before you tap verify:

```bash
dig +short TXT _atproto.example.com
# expected: "did=did:plc:yourdidhere"
```

Or ask Bluesky's public API which DID your handle resolves to:

```
https://public.api.bsky.app/xrpc/com.atproto.identity.resolveHandle?handle=example.com
```

If it returns your DID, the setup is correct.

## Troubleshooting

| Problem | Likely cause and fix |
| --- | --- |
| "Unable to verify" right after adding the record | DNS hasn't propagated yet. Wait a few minutes (longer with some providers) and try again. |
| Record shows up as `_atproto.example.com.example.com` | Your DNS panel adds the domain automatically. Enter only `_atproto` as the host. |
| Value missing the prefix | The value must start with `did=`, for example `did=did:plc:…`. |
| Two `_atproto` TXT records | Delete the old one. If there are several records with different DIDs, resolution fails. |
| Handle later shows as "Invalid Handle" | The record was removed or changed, or the domain expired. Restore the record, then re-verify the handle in Settings. |
| Domain rejected | Handles must follow [hostname rules](https://atproto.com/specs/handle): ASCII letters, digits and hyphens, at least two parts. TLDs like `.local`, `.onion`, `.arpa` and `.internal` are not allowed. |

## What happens to your old handle?

Your posts, followers and mentions all stay with your account, because Bluesky identifies accounts by their DID, not by their handle. Mentions of your old handle still point to you.

According to Bluesky's tutorial (updated December 12, 2024), when you switch from a `.bsky.social` handle to a domain, your most recent `.bsky.social` handle is reserved for you and the reservation doesn't expire. You can switch back at any time in the same Handle settings.

Bluesky's [rate limits](https://bsky.network/docs/rate-limits) allow 10 handle changes per 5 minutes and 50 per day per account at the time of writing, so avoid switching back and forth.

## Don't own a domain?

Buy one from any domain registrar. You don't need a website on it, only DNS access. Some community services also give out handles on their own domains. For example, [Vanity Blue](/tools/vanity-blue) offers custom handles, and [Bluesky.bot](/tools/bluesky-bot) offers free handles for bot accounts. With these the handle belongs to the provider's domain, so it lasts only as long as the service keeps it. Browse more options in [Bluesky tools](/categories/tools), or see who already uses which domains in the [Bluesky Handle Directory](/tools/bluesky-handle-directory).

## FAQ

### Does a custom domain handle give me a blue check?

No. A domain handle is its own form of verification, and Bluesky's blue verification badge is a separate system. Bluesky still encourages organisations and public figures to use domain handles.

### Will I lose followers if I change my handle?

No. Followers, posts and likes are tied to your DID, which doesn't change when your handle does. Existing mentions of your old handle still point to your account.

### How long does DNS verification take?

Often a few minutes, but DNS changes can take longer to propagate depending on your provider and the record's TTL. If verification fails, check the record with `dig` and try again later.

### Can I use a subdomain like me.example.com?

Yes. Add a TXT record at `_atproto.me` (meaning `_atproto.me.example.com`) with your `did=` value, then enter `me.example.com` in the app.

### Do I need my own PDS to use a domain handle?

No. Domain handles work on Bluesky-hosted accounts. Running your own server is a separate, optional step covered in [how to self-host a Bluesky PDS](/guides/how-to-host-bluesky-pds).
