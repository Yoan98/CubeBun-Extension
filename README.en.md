# CubeBun Browser Extension

<p align="center">
  <img src="./store-assets/source/logo/cubebun-logo.svg" alt="CubeBun Browser Extension" width="108" />
</p>

![Copy bookmark URLs](./store-assets/chrome/en/marquee-1400x560.png)

[简体中文](./README.md) · **English**

Copy all your bookmark URLs in one click. Paste them into a note, spreadsheet, or document, one URL per line and in their original order.

[Organize research with CubeBun Desktop](#organize-research-with-cubebun-desktop) · [Download the app](https://github.com/Yoan98/CubeBun/releases)

## Features

The browser extension is a lightweight bookmark utility for your information-organizing workflow:

- View bookmark titles, folder paths, and URLs, including nested folders.
- Copy every bookmarked URL in one click, one URL per line, while preserving browser order.
- Requests only the `bookmarks` permission and never creates, changes, or deletes bookmarks.
- Processes bookmark data locally in the browser. It does not upload, track, or exchange bookmark data with the desktop app.

<p>
  <a href="https://chromewebstore.google.com/detail/jdlfflbeekclkgcckcfombmfojmcdeio?hl=en">Install for Chrome</a> ·
  <a href="https://microsoftedge.microsoft.com/addons/detail/hkdfdbpkmkpooopbkdghecbaipeoijpj">Install for Microsoft Edge</a>
</p>

## Organize research with CubeBun Desktop

[CubeBun Desktop](https://github.com/Yoan98/CubeBun/blob/main/README.en.md) helps you work on documents, edit videos, and write code. If you’ve just collected research links, paste the ones you want into the desktop app and try this prompt.

> Group these links by topic in a table. Keep each URL once. Put links with an unclear topic under “To review”.

Select **Learn more** at the bottom of the extension popup to explore the desktop app.

## Local development

```bash
git clone https://github.com/Yoan98/CubeBun-Extension.git
cd CubeBun-Extension
npm install
npm run dev
```

In Chrome, enable Developer mode on the extensions page and load `.output/chrome-mv3`. For Edge:

```bash
npm run dev:edge
```

Then load `.output/edge-mv3`.

## Verify and build

```bash
npm run check
npm run zip:stores
```

More development documentation:

- [Browser extension architecture](./docs/architecture.md)
- [Chrome and Edge store release](./docs/release.md)
