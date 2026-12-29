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

[Download version 4.3.1](https://raw.githubusercontent.com/trunten/matchday/main/samsung/Matchday-4.3.1.wgt) for Tizen 8 or later. In Apps2Samsung TV-Store, open Settings → Install your own app and follow the upload instructions on the TV. Use the same author certificate for updates. The distributed widget is unsigned.

## Controls

Use the arrow keys to move, OK to select or play and Back to dismiss a picker or exit. Move up from the first row to reach filters, home team, spoiler settings and refresh. Move up again to choose a league. Colour buttons are optional.

## Development

The widget source lives in `app/`. Run `python3 build.py` to build locally. The packaged release and its metadata live in `samsung/`. Keep the application and package IDs unchanged. Bump the version in config.xml before publishing a new build. Keep existing release files intact.

## Playback and fallback

Hold OK or select Menu → Video player to save Matchday, TizenTube or Samsung YouTube as your preferred player. On a startup error choose a different player for that video only. YouTube can show adverts. TizenTube uses either TizenBrew or the standalone edition. For older TVs the [4.2.1 package](https://raw.githubusercontent.com/trunten/matchday/main/samsung/Matchday-4.2.1.wgt) is still available.

Version 4.3.1 resets the video player choice once to Matchday. The packaged app embeds a single video using the YouTube IFrame API hosted in watch/ on GitHub Pages. No local guest service or external app is required for this path. YouTube ads may appear. Some publishers, regions or devices can restrict embedding. Where available, try the other channel for the same fixture from the error screen. TizenTube requires an active DIAL receiver. SponsorBlock is on by default and sends the selected video ID to sponsor.ajay.app for sponsor timestamps. Disable it in Menu before playing to opt out. OK pauses or resumes, left and right seek ten seconds, and Back returns to the fixture. Public direct streams have a separate native path. None are currently listed.

Extended defaults to six minutes and falls back to titles or descriptions when durations are unknown. The local listing cache covers up to 35 days as you browse. Fan shows are optional. Catch-up links open external sites that can show results.

## Disabling the embedded player

Set internalPlayer to false in the root providers.json on main. After Pages publishes it, the next successful settings fetch on app launch removes the Matchday route and directs its users to TizenTube. YouTube remains selectable. Saved preferences survive re-enabling. Offline users retain the last cached setting. The switch is independent of Lab and the shared store.

Run node check.js and python3 test.py with Playwright installed to check the player integration, filters and player choices.

Club marks belong to their owners. See [badge sources](app/crest-sources.txt). Matchday is an independent project and does not host the match videos.
