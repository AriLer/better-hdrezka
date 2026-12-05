# Better HDRezka

A small Chrome/Edge extension that runs only on https://rezka.ag (and its
pages) and removes the big black branding frame around the page content.

## Install

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose this folder (the one with `manifest.json`).
3. Open or reload https://rezka.ag.

## Tweaking

`src/content.js` adds the classes `bhd-body` to `<body>` and `bhd-wrapper`
to `#wrapper`; `src/rezka.css` styles them (the repeated class names raise
the specificity so they beat the site's own `!important` rules). After a change, click the reload
icon on the extension in `chrome://extensions`, then reload the site.
