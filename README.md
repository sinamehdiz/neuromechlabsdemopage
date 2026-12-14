# Static movement demo

Plain HTML, CSS, and JavaScript. No build, packages, or running API required.
Only the four approved scaled-policy videos and their twelve original plot
images are exported; no research code runs in the browser.

From the repository root:

```bash
bash backend/services/export_demo.sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory frontend/web
```

Open <http://127.0.0.1:8000>. Serve over HTTP rather than opening `index.html`
directly, because the page fetches its media catalog.
Python's basic server is for preview only; it does not support byte-range
requests, so video seeking may be unavailable locally. Use a range-capable static
host for publishing.

The exporter reads only `data/terra/results/scaled-policy/D02-{150,180}-{ascend,descend}`.
It checks all sixteen source assets before copying, leaves originals unchanged,
and creates `media/catalog.json` with public labels and relative media URLs.
Rerun it after replacing a saved video or plot. Generated media is Git-ignored.
Missing source files cause the export to fail explicitly.

## Publishing

After exporting, deploy `index.html`, `styles.css`, `app.js`, and `media/`
together to any static host. Relative URLs support hosting under a subdirectory.
Use a host with MP4 support and HTTP byte-range requests for efficient seeking.
Confirm permission to redistribute these recordings and plots before publishing.
Do not deploy the repository root or the full results directory.

You can link to the deployed page or embed it in an existing website:

```html
<iframe src="/movement-demo/" title="Movement Digital Twins demo"
  width="100%" height="1000" style="border: 0" allow="autoplay; fullscreen"
  allowfullscreen></iframe>
```

Height and task changes select a different saved rollout. Plot changes leave the
video running and show the original images, with links to full-size versions.
The layout uses the available page width, with a widescreen video below the
dropdowns and the plots stacked beneath it on both desktop and mobile.
Muted video playback is requested automatically; browser autoplay restrictions
may require pressing Play. Images are not synchronized to the video playhead.
There is no arbitrary height interpolation, live inference, or new validation.
The page footer credits MyoSuite, MyoFullBody/MuscleMimic, the pinned TERRA-4B
checkpoint, and the Darmstadt dataset with paper and source links.
