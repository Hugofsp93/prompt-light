<img src="https://sorcerers.app/icon.png" alt="Sorcerer logo" width="48" align="right">

# prompt-light

<div align="left">

**Your prompts, lit up in the transcript.**

Each prompt sits on a band in your theme's accent color, with the time you sent it.

<img src="assets/preview.gif" alt="prompt-light in Claude Code: each prompt sits on a band in the theme's accent color" width="800">

</div>

---

## Install

Inside Claude Code:

```
/plugin marketplace add Hugofsp93/prompt-light
/plugin install prompt-light@prompt-light
```

Then start a new session.

## Timestamps

```
/prompt-light timestamps off
/prompt-light timestamps on
```

On by default. The choice is kept across sessions.

## Colors

The colors are at the top of [`hooks/index.tsx`](hooks/index.tsx):

```ts
const BACKGROUND = 'claude'      // any theme key, or a hex like '#c86a24'
const FOREGROUND = 'inverseText'
```

For a quieter band, try `'suggestion'` with `'text'`.

## Good to know

- The band follows your Claude Code theme. Change the theme and the band changes with it.
- Only your own prompts get the band. Notifications and plugin messages keep the normal look.

## Uninstall

```
/plugin uninstall prompt-light@prompt-light
```

## More mods

Part of [sorcerer-mods](https://github.com/Hugofsp93/sorcerer-mods): small mods that make Claude Code cooler to work in.
