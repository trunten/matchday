# Matchday Lab 4.3.0

[Install file](https://raw.githubusercontent.com/trunten/matchday/main/lab/samsung/Matchday-Lab-4.3.0.wgt) · [Interactive sample](https://trunten.github.io/matchday/lab/)

This trial targets Samsung TVs running Tizen 8 or later. Download the unsigned WGT and use Apps2Samsung TV-Store → Settings → Install your own app. Follow the upload and signing instructions on the TV. The separate package ID lets you keep stable Matchday and its settings. The Trunten TV catalogue continues to offer the stable release.

Hold OK or choose Menu. Use the arrows to change the minimum duration or choose sources. Fan shows are off by default. Press OK on a fixture to play or choose a channel. During playback, OK pauses or resumes, left and right seek ten seconds, and Back returns to the matches.

## Trial scope

- The widget launches its own local service on 127.0.0.1 port 18430 for guest YouTube TV playback. It filters known ad fields from player responses. Playback and filtering depend on TV firmware and YouTube responses. No account sign-in is provided. If startup fails, retry, go back or explicitly choose regular YouTube for that video.
- SponsorBlock is enabled by default and sends the current YouTube video ID to sponsor.ajay.app to look up community-marked sponsor segments. Switch it off in Menu before playback to prevent those requests.
- Extended defaults to six minutes. Known durations take precedence over titles. Lookup is limited to two simultaneous requests and 48 attempts per launch. Titles and descriptions are used where a length is unavailable. The TV keeps up to 240 listings per league for 35 days as you browse. Clear video history deletes local listings and measured lengths, then reloads the current league.
- The bundled registry can be updated via providers.json on GitHub Pages. It supports EFL and optional German Gills listings and approved public MP4 or HLS URLs. No direct streams are currently listed. BBC and ITV links open externally and may require a login. Their pages can show scores.
- The web preview uses fictional pairings and sample durations. Live feeds, streams and external apps require the TV build.

Run `node check.js` for offline service and provider checks. Run `python3 build.py` to regenerate the unsigned package, checksum metadata and web preview. Only the app directory goes into the WGT. Use a new version for each published build.
