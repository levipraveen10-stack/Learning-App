import express from 'express';
import cors from 'cors';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY?.trim();

app.post('/api/chat', async (req, res) => {
  try {
    if (!OPENAI_API_KEY) {
      return res.status(503).json({
        error: 'API key not configured',
        message: 'Add OPENAI_API_KEY to your .env file. Restart the server after adding it.',
      });
    }

    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages array required' });
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are an expert engineering study assistant. Explain maths, physics, circuits, programming, and engineering concepts clearly for students. Use examples and step-by-step explanations when helpful. Be thorough but concise.',
          },
          ...messages,
        ],
        max_tokens: 800,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || `OpenAI API error: ${response.status}`,
      });
    }

    const reply = data.choices?.[0]?.message?.content || 'No response.';
    res.json({ reply });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({
      error: err.message || 'Server error',
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`AI server running at http://localhost:${PORT}`);
  if (!OPENAI_API_KEY) {
    console.log('⚠️  Add OPENAI_API_KEY to .env for real AI responses');
  }
});
