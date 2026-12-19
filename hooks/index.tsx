import type { Register } from 'claude-code'

// Theme keys, not hex: the band follows whatever Claude Code theme is active.
const BACKGROUND = 'claude'
const FOREGROUND = 'inverseText'

export const register: Register = on => {
  on('ui.render', { component: 'UserMessage', props: { origin: { kind: 'composer' } } }, ($, e) => {
    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box backgroundColor={BACKGROUND} paddingX={2} paddingY={1} marginY={1} width="100%">
        <Text color={FOREGROUND}>{e.props.text}</Text>
      </Box>
    )
  })
}
