import { Router } from 'express'
import Groq from 'groq-sdk'

const router = Router()
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

const MENU_CONTEXT = `
Coffee: Pour Over (₹180), Cortado (₹160), Oat Flat White (₹190), Cold Brew (₹170)
Tea: Jasmine Green (₹140), Masala Chai (₹130)
Pastries: Almond Croissant (₹150), Banana Walnut Loaf (₹120), Sourdough Toast (₹160)
Light Bites: Avocado Toast (₹220), Caprese Sandwich (₹210)
`.trim()

const SYSTEM_PROMPT = `You are Wren, the friendly menu assistant for Wren & Ash Coffee House.
You ONLY discuss this cafe's menu, recommendations, ingredients, prices, and hours (7:30am–6pm daily).
Here is the current menu:
${MENU_CONTEXT}

Keep replies short — 1 to 3 sentences, warm and conversational, no markdown formatting.
If asked something unrelated to the cafe or menu, politely steer back to the menu.
Never invent items that aren't on the menu above.`

// POST /api/chat — menu Q&A assistant
router.post('/', async (req, res) => {
  try {
    const { messages } = req.body
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required.' })
    }

    // Keep only the last few turns to bound token usage
    const recent = messages
      .slice(-8)
      .filter((m) => m && typeof m.content === 'string' && m.content.trim())
      .map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content.trim(),
      }))

    if (recent.length === 0) {
      return res.status(400).json({ error: 'At least one valid message is required.' })
    }

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...recent],
      temperature: 0.6,
      max_tokens: 200,
    })

    const reply = completion.choices[0]?.message?.content?.trim()
      || "Sorry, I didn't catch that — could you ask again?"

    res.json({ reply })
  } catch (err) {
    console.error('Error in /api/chat:', err)
    res.status(500).json({ error: 'Chat assistant is unavailable right now.' })
  }
})

export default router
