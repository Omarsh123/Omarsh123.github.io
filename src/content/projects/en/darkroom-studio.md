---
title: Darkroom Studio
summary: A browser kiosk that makes double exposure portraits the way an analogue darkroom would, with AI subject segmentation and no server code.
group: graduation
order: 2
kind: Browser kiosk · Senior project
role: "[PLACEHOLDER: role]"
status: Senior project, Near East University
platform: Any modern browser, kiosk mode
year: "[PLACEHOLDER: year]"
stack: ["HTML5", "CSS3", "Vanilla JavaScript", "Canvas", "MediaPipe SelfieSegmentation", "Web Workers", "OffscreenCanvas", "Ably Realtime", "ImgBB"]
art: darkroom
cover: ../../../assets/projects/darkroom-studio.png
coverAlt: Darkroom Studio with a portrait and a landscape loaded as two layers and the double exposure result
gallery:
  - { src: ../../../assets/projects/darkroom-studio-controls.png, alt: "Darkroom Studio controls: seven presets, opacity, contrast, sepia, grain, light leak and halation sliders, and ten blend mode buttons", caption: "Presets, film sliders and the ten blend modes." }
  - { src: ../../../assets/projects/darkroom-studio-presets.png, alt: "The same portrait and landscape rendered with four presets: Classic, Noir, Golden and Dusk", caption: "One pair of photos, four presets: Classic, Noir, Golden, Dusk." }
demo: darkroom
metrics:
  - { value: "10", label: "blend modes" }
  - { value: "7", label: "presets" }
  - { value: "0", label: "lines of server code" }
  - { value: "[PLACEHOLDER]", label: "seconds to develop an exposure", todo: true }
todos:
  - "Year and role"
  - "Rights to publish the sample portrait in the screenshots"
  - "How long one exposure takes to develop on the kiosk"
---

## The problem

Double exposure is one of the most striking techniques in analogue photography, and one of the hardest to get right: two negatives, a darkroom and a lot of practice. The project asked whether a browser could give anyone the same result in seconds, standing at a kiosk, without losing the character of film.

## What I built

Darkroom Studio is a browser-based photo kiosk. A visitor takes a portrait with the webcam, uploads one, or sends one from their phone, and the studio blends it with a second image, such as a landscape or a texture, the way a darkroom printer would.

- **Subject segmentation** with Google MediaPipe SelfieSegmentation separates the person from the background, so the second image fills the silhouette. The mask edge is feathered for a film-like fade, and if the AI model can't run, a brightness-based mask takes over.
- **Ten blend modes** (Screen, Multiply, Overlay, Hard Light, Soft Light, Lighten, Dodge, Burn, Difference, Exclusion) and **seven presets** (Classic, Forest, Ghost, Noir, Golden, Cosmic, Dusk) for quick, good-looking results.
- **Film controls**: opacity, contrast, brightness, sepia, grain, light leaks and halation, layered like real darkroom artefacts, with a before/after slider to compare.
- **Phone as a remote**: pair a phone with the kiosk and send it a photo or a selfie, relayed in real time through **Ably Realtime**.
- **Take it home**: download the result as JPG, PNG or WEBP, or scan a QR code to get it on your phone (the image is hosted on **ImgBB**).
- **Kiosk mode**: the studio resets itself for the next visitor when left idle.
- **No server code.** It is a static web page; the image processing runs in the browser, and the phone link and sharing use Ably and ImgBB.

## Keeping it fast

Blending two full-size photos pixel by pixel is heavy work for a kiosk browser. When the visitor presses *Develop*, the blend runs in a **Web Worker** on an **OffscreenCanvas**, so the page and its controls never freeze. Photos are scaled down before segmentation, since a 4K image costs memory without giving a better mask. <mark class="todo">PLACEHOLDER: add how long one exposure takes to develop.</mark>

## Outcome

<mark class="todo">PLACEHOLDER: how it was received at the senior project showcase, how many portraits visitors made, and any feedback.</mark>

The demo above is a small reconstruction of the idea using CSS blend modes, so you can try it without a camera. The real kiosk does the same on canvas, with the subject segmented first.
