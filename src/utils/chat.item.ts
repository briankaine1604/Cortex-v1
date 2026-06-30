import { createGoogleGenerativeAI } from '@ai-sdk/google'
import { generateText } from 'ai'
import { env } from 'cloudflare:workers'

export async function chatWithItem(
  content: string,
  question: string,
  history: { role: 'user' | 'ai'; text: string }[],
): Promise<string> {
  const google = createGoogleGenerativeAI({ apiKey: env.GEMINI_API_KEY })

  const historyText = history
    .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`)
    .join('\n')

  const { text } = await generateText({
    model: google('gemini-2.5-flash'),
    prompt: `You are a helpful assistant. The user saved the following content:

---
${content.slice(0, 3000)}
---

${historyText ? `Previous conversation:\n${historyText}\n` : ''}
Now answer this:
${question}

Be concise and helpful.`,
  })

  return text
}
