import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

// Theme keys, not hex: the band follows whatever Claude Code theme is active.
const BACKGROUND = 'claude'
const FOREGROUND = 'inverseText'

declare module 'claude-code' {
  interface PluginState {
    'prompt-light': { times: Record<string, string> }
  }
}

// prompt uuid -> "HH:MM", kept with the conversation so a reopened session still shows it.
const times = atom({ plugin: 'prompt-light', key: 'times' } as const, {})

// After a phone message with 2+ images, Remote Control draws some rows with the id's last group
// zeroed (…-8c60-000000000000 for …-8c60-592095479db6): match those by the first 24 characters.
const ZEROED = /-0{12}$/
const sameRow = (stored: string | undefined, drawn: string) =>
  stored === drawn || (stored !== undefined && ZEROED.test(drawn) && stored.startsWith(drawn.slice(0, 24)))
const find = <T,>(map: Record<string, T>, drawn: string): T | undefined =>
  map[drawn] ?? Object.entries(map).find(([k]) => k !== drawn && sameRow(k, drawn))?.[1]

const showTimes = async ($: EngineInterface) => (await $.store.get('timestamps')) !== 'off'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'prompt-light',
      description: 'Show or hide the time on your prompts',
      argumentHint: 'timestamps on|off',
    })
    return next(e)
  })

  on('command.run', { command: 'prompt-light' }, async ($, e) => {
    const [what, value] = e.args.trim().split(/\s+/)

    if (what !== 'timestamps' || (value !== 'on' && value !== 'off')) {
      return { text: `Usage: /prompt-light timestamps on|off (now ${(await showTimes($)) ? 'on' : 'off'})` }
    }

    await $.store.set('timestamps', value)
    $.ui.invalidate('ui.render')
    return { text: `timestamps ${value}` }
  })

  on('session.append', async ($, e, next) => {
    const stored = await next(e)

    if (e.agentId === undefined && e.message.type === 'user' && e.origin.kind === 'composer') {
      const hhmm = new Date().toTimeString().slice(0, 5)
      await update($, times, t => ({ ...t, [e.uuid]: hhmm }), { lasts: 'transcript' })
    }

    return stored
  })

  on('ui.render', { component: 'UserMessage', props: { origin: { kind: 'composer' } } }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const time = (await showTimes($)) ? find(await read($, times), e.requestId) : undefined

    return (
      <Box backgroundColor={BACKGROUND} paddingX={2} paddingY={1} marginY={1} width="100%" justifyContent="space-between">
        <Text color={FOREGROUND}>{e.props.text}</Text>
        {time !== undefined && (
          <Box marginLeft={2} flexShrink={0}>
            <Text color={FOREGROUND}>{time}</Text>
          </Box>
        )}
      </Box>
    )
  })
}
