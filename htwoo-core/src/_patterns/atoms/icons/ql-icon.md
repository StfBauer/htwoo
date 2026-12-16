---
title: Quick Links Icons
order: 10
---

The picture of a quick link, as an image file. Only the quick-link layouts include it: 18 components directly and
40 through others (Pattern Dump's graph).

## When to use

- In a quick link whose picture is a photo or another image file.

## When not to use

- For an icon from htwoo's sprite: use the SVG quick-link icon (`atoms/icons/ql-icon-svg`).
- Outside a quick link: use the image (`atoms/images/image`) or the icon (`atoms/icons/icon`).

## Accessibility

The image always has an empty `alt` (source: `atoms/icons/ql-icon.hbs`), so screen readers skip it as decoration.
The quick link's name comes from its title text, next to the picture. It takes no focus and handles no keys.
