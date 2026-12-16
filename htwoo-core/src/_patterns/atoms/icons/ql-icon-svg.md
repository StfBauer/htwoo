---
title: Quick Links Icons - SVG
order: 15
---

The picture of a quick link, as an icon from htwoo's SVG sprite. Only the quick-link layouts include it: 18
components directly and 40 through others (Pattern Dump's graph).

## When to use

- In a quick link whose picture is an icon rather than a photo.

## When not to use

- For a photo or another image file: use the image quick-link icon (`atoms/icons/ql-icon`).
- Outside a quick link: use the icon (`atoms/icons/icon`).

## Accessibility

The `svg` carries `aria-hidden="true"` (source: `atoms/icons/ql-icon-svg.hbs`), so screen readers skip it. The
quick link's name comes from its title text. It takes no focus and handles no keys.

## Known issues

- A `title` in the data renders a `<title>` inside the `aria-hidden` `svg`, so no screen reader announces it (source:
  `atoms/icons/ql-icon-svg.hbs`; refactoring list, "icon `<title>` inside `aria-hidden`").
