import { env } from 'cloudflare:workers'

function isBotBlock(content: string): boolean {
  const signals = [
    'security verification',
    'performing security',
    'verifies you are not a bot',
    'captcha',
    'just a moment',
    'enable javascript',
    'access denied',
  ]
  return signals.filter((s) => content.toLowerCase().includes(s)).length >= 2
}

export async function extractUrl(url: string): Promise<string> {
  const res = await fetch(`https://r.jina.ai/${url}`, {
    headers: {
      'X-Return-Format': 'text',
      'X-Remove-Selector':
        'nav, footer, header, aside, [class*="sidebar"], [class*="recommend"]',
      Authorization: `Bearer ${env.JINA_API_KEY}`,
    },
  })

  if (!res.ok) throw new Error(`Failed to extract URL: ${res.status}`)
  const text = await res.text()
  if (isBotBlock(text)) throw new Error('BOT_BLOCK')

  return text
}
