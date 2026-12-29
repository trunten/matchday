# Matchday

A remote-friendly football highlights browser for Samsung Tizen TVs. Browse the Premier League, Championship, League One, League Two and Women's Super League. The app groups related uploads, hides scores by default and lets you pick a channel when multiple cuts exist.

[Try the interactive demo](https://trunten.github.io/matchday/) with sample fixtures and both club channels. Run `python3 preview.py` to refresh preview.html after layout changes.

## Samsung installation

[Download version 4.2.0](https://raw.githubusercontent.com/trunten/matchday/main/samsung/PL-Extended-Highlights-v4.2.wgt) for Tizen 5.5 or later. In Apps2Samsung TV-Store, open Settings → Install your own app and follow the upload instructions on the TV. Use the same author certificate for updates. The distributed widget is unsigned.

## Controls

Use the arrow keys to move, OK to select or play and Back to dismiss a picker or exit. Move up from the first row to reach filters, home team, spoiler settings and refresh. Move up again to choose a league. Colour buttons are optional.

## Development

The widget source lives in `app/`. Run `python3 build.py` to build locally. The packaged release and its metadata live in `samsung/`. Keep the application and package IDs unchanged. Bump the version in config.xml before publishing a new build. Keep existing release files intact.

Playback tries TizenTube, the TV's YouTube service and then the YouTube TV web player. Internet access and local playback support are required. The extended filter uses title patterns, so it may miss long videos. Fixtures are inferred from titles and publication dates. League memberships and channel IDs are maintained manually.

Club marks belong to their owners. See [badge sources](app/crest-sources.txt). Matchday is an independent project and does not host the match videos.
