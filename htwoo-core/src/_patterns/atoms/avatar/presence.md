---
title: Presence
---

A person's availability, shown as a coloured dot on their avatar, as Teams and SharePoint show it. It has five states:
`online`, `away`, `dnd` (do not disturb), `invisible` and `oof` (out of office) (source: `_data/htwoo-avatar.json`).
The avatars with presence include it, 10 components directly (Pattern Dump's graph).

## When to use

- On a person's avatar, when their availability matters for what the reader does next, such as starting a chat.

## When not to use

- On its own, without the avatar: use the avatar with presence (`molecules/avatar-with-presence/avatar-presence`).

## Accessibility

The status is a colour and a `title` attribute on a `div` with no role and no text (source:
`atoms/avatar/presence.hbs`). A mouse user sees the `title` as a tooltip. Screen readers and keyboard users don't
get the status, so the page has to say it in text where it matters. It takes no focus and handles no keys.

## Known issues

- The status reaches assistive technology only through `title` (source: `atoms/avatar/presence.hbs`; refactoring
  list, "presence by colour and `title` only").
