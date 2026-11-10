# Section pin

Holds a section in place for a while before the page carries on. Live site only (not the editor preview).

### Use
Add to **Custom CSS**:

```css
section[data-section-id="YOUR-SECTION-ID"] { --pin: 1; }
```

`--pin` is how many screens of scrolling it holds for (`1` = one screen). Also sets `--header-bottom`, which other effects use to sit below the header.

### Install

Paste into **Settings → Developer tools → Code injection → Footer**:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sq-assets/section-pin@main/effect.css">
<script src="https://cdn.jsdelivr.net/gh/sq-assets/section-pin@main/effect.js"></script>
```

After changing a file here, jsDelivr can take up to 12 hours to update the live site. To force it straight away, purge it at https://www.jsdelivr.com/tools/purge

Made by [Kill Vanilla Studio](https://www.killvanillastudio.com)
