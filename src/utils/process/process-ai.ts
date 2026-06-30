import { createGoogleGenerativeAI } from '@ai-sdk/google'
import { generateText } from 'ai'
import { env } from 'cloudflare:workers'

export type AiOutput = {
  title: string
  summary: string
  tags: string[]
}

export async function processAi(
  text: string,
  type: 'URL' | 'NOTE' | 'PDF',
): Promise<AiOutput> {
  console.log('[processAi] starting, type:', type)

  const google = createGoogleGenerativeAI({
    apiKey: env.GEMINI_API_KEY,
  })

  const truncated = text.slice(0, 2000)

  const typeContext = {
    URL: 'a web page or article',
    NOTE: 'a personal note or idea',
    PDF: 'a document or report',
  }[type]

  console.log('[processAi] calling gemini...')

  const { text: raw } = await generateText({
    model: google('gemini-2.5-flash'),
    prompt: `You are a knowledge assistant. The following is ${typeContext}.

Respond with ONLY a JSON object, no markdown, no backticks, no explanation.

{
  "title": "short descriptive title (max 10 words)",
  "summary": "2-3 sentence summary",
  "tags": ["tag1", "tag2"]
}

Text:
${truncated}`,
  })

  console.log('[processAi] raw response:', raw)

  const object = JSON.parse(raw) as AiOutput
  return object
}
