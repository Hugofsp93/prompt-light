<div align="center">

# prompt-light

**Your prompts, lit up in the transcript.**

*"Fear is the mind-killer."* So is scrolling through a long session looking for the thing you asked.

<img src="assets/preview.gif" alt="prompt-light in Claude Code: each prompt sits on a band in the theme's accent color" width="760">

</div>

---

## What it does

Claude Code draws your prompts in almost the same color as the rest of the conversation. **prompt-light** puts each one on a band in your theme's accent color, with a line of space above and below, so you spot your own messages at a glance while you scroll.

- **Follows your theme.** The band uses your Claude Code theme's `claude` color and the text uses `inverseText`. Change the theme and the band changes with it.
- **Shows the time.** Each prompt carries the time you sent it on the band's right edge, kept with the conversation so it is still there when you reopen it.
- **Only your prompts.** Notifications, plugin messages and subagent prompts keep the normal look.
- **Tiny.** One file, no dependencies.

## Install

Inside Claude Code:

```
/plugin marketplace add Hugofsp93/prompt-light
/plugin install prompt-light@prompt-light
```

Then start a new session.

## Make it yours

Hide or show the time:

```
/prompt-light timestamps off
/prompt-light timestamps on
```

The choice is kept across sessions.

The colors are at the top of [`hooks/index.tsx`](hooks/index.tsx):

```ts
const BACKGROUND = 'claude'      // any theme key, or a hex like '#c86a24'
const FOREGROUND = 'inverseText'
```

For a quieter band, try `'suggestion'` with `'text'`.

## Uninstall

```
/plugin uninstall prompt-light@prompt-light
```

## Pairs well with

[fold-answers](https://github.com/Hugofsp93/fold-answers): fold long answers away and keep only your prompts.

<div align="center">

<sub>Made on Arrakis. The spice must flow.</sub>

</div>
