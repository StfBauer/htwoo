---
title: Icon Button
order: 50
---

A button that shows only an icon: the close button of a dialog, the expand button in the navigation, the menu
button on a quick link. 26 components include it directly and 70 through others (Pattern Dump's graph).

## When to use

- For an action whose icon is widely understood and where there's no room for a label, such as closing a dialog.

## When not to use

- When a word is clearer than the icon: use a button with a label (`atoms/buttons/button-standard`).
- To open a menu of actions: use the overflow button (`atoms/buttons/button-icon-overflow`).

## Accessibility

It's a native `button`, so it takes focus, and Enter and Space activate it (source: `atoms/buttons/button-icon.hbs`).
The icon inside is hidden from assistive technology (`aria-hidden="true"`, source: `atoms/icons/icon.hbs`), so the
button's only name is the `arialabel` in its data, rendered as `aria-label` (source: `atoms/buttons/button-icon.hbs`).
Always give it one. The disabled example passes `disabled` through `props` (source:
`atoms/buttons/button-icon~disabled.json`).

## Known issues

- Without `arialabel` the button has no name. Its own examples have none, and axe reports `button-name` (critical) on
  both (axe on `atoms-buttons-button-icon` and `atoms-buttons-button-icon-disabled`; refactoring list, "120 real axe
  findings").
