require('dotenv').config()

const express = require('express')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

// API key lives here — never in the frontend
const apiKey = process.env.OPENROUTER_API_KEY

app.post('/chat', async (req, res) => {
  try {
    if (!apiKey) {
      return res.status(500).json({
        error: 'Server misconfiguration: OPENROUTER_API_KEY is not set',
      })
    }

    const { messages } = req.body
    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: 'Request body must include messages: [...]' })
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini',
        messages,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      const msg =
        data?.error?.message || data?.message || `OpenRouter returned ${response.status}`
      return res.status(response.status >= 400 && response.status < 600 ? response.status : 502).json({
        error: msg,
        details: data?.error,
      })
    }

    const choice = data.choices?.[0]
    const reply = choice?.message?.content
    if (reply == null) {
      return res.status(502).json({ error: 'Unexpected response from OpenRouter' })
    }

    res.json({ reply, message: choice.message })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message || 'Internal server error' })
  }
})

app.get('/health', (_req, res) => {
  res.json({ ok: true })
})

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})
