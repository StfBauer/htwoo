---
title: Standard Icon
order: 3
---

An icon from htwoo's SVG sprite, `images/icons.svg`, which holds 33 icons. It's the icon inside most htwoo controls:
25 components include it directly and 107 through others (Pattern Dump's graph).

## When to use

- Next to text, or inside a control that has a name of its own, such as a button with a label.

## When not to use

- As the only content of a button: use the icon button (`atoms/buttons/button-icon`), which takes the button's name.
- As the picture of a quick link: use the quick-link icons (`atoms/icons/ql-icon-svg`, `atoms/icons/ql-icon`), which
  only the quick-link layouts include (Pattern Dump's graph).

## Accessibility

The icon is hidden from assistive technology: its `svg` carries `aria-hidden="true"` (source:
`atoms/icons/icon.hbs`). Its meaning has to come from the text or the control around it. It takes no focus and
handles no keys of its own (source: `atoms/icons/icon.hbs`; no script in `src/ts` handles keys for it).

## Known issues

- A `title` in the data renders a `<title>` inside the `aria-hidden` `svg`, so no screen reader announces it (source:
  `atoms/icons/icon.hbs`; refactoring list, "icon `<title>` inside `aria-hidden`").
