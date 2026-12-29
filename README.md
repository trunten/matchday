# Matchday

A remote-friendly football highlights browser for Samsung Tizen TVs. Browse the Premier League, Championship, League One, League Two and Women's Super League. The app groups related uploads, hides scores by default and lets you pick a channel when multiple cuts exist.

[Try the interactive demo](https://trunten.github.io/matchday/) with sample fixtures and both club channels. Run `python3 preview.py` to refresh preview.html after layout changes.

## Samsung installation

Use the shared **Trunten TV** source in Apps2Samsung. If you have already added the Koma TV source, refresh it in TV-Store. Both addresses use the original source ID and key.

```text
https://koma.trunten-atp.workers.dev/k.signed
```

Check the public key fingerprint before adding a new source.

```text
9235bf34d5fb419ed37ed3c8706d132bb6110677fed18ed85efbde1702d55fb3
```

The catalogue service lives in [samsung/store.mjs](https://github.com/trunten/lg-anime/blob/main/samsung/store.mjs). For a new release commit the new Matchday-X.Y.Z.wgt with updated samsung/latest.json, using the exact byte count and SHA-256 digest. Check both signed catalogue URLs and download the published package before announcing a release. Do not replace a published version.

### Manual installation

[Download version 4.2.1](https://raw.githubusercontent.com/trunten/matchday/main/samsung/Matchday-4.2.1.wgt) for Tizen 5.5 or later. In Apps2Samsung TV-Store, open Settings → Install your own app and follow the upload instructions on the TV. Use the same author certificate for updates. The distributed widget is unsigned.

## Controls

Use the arrow keys to move, OK to select or play and Back to dismiss a picker or exit. Move up from the first row to reach filters, home team, spoiler settings and refresh. Move up again to choose a league. Colour buttons are optional.

## Development

The widget source lives in `app/`. Run `python3 build.py` to build locally. The packaged release and its metadata live in `samsung/`. Keep the application and package IDs unchanged. Bump the version in config.xml before publishing a new build. Keep existing release files intact.

Playback prefers TizenTube via TizenBrew or the standalone app. Install and open TizenTube first, and enable its ad blocker. SponsorBlock is optional. If neither player responds, choose Retry or explicitly allow regular YouTube for this video only. Sending a launch request does not verify ad blocking. Internet access and local playback support are required. The extended filter uses title patterns, so it may miss long videos. Fixtures are inferred from titles and publication dates. League memberships and channel IDs are maintained manually.

Club marks belong to their owners. See [badge sources](app/crest-sources.txt). Matchday is an independent project and does not host the match videos.
