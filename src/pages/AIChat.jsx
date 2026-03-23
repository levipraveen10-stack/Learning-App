import { useState, useRef, useEffect } from 'react';
import './AIChat.css';

const API_URL = '/api/chat';

function MessageBubble({ role, content }) {
  const isUser = role === 'user';
  return (
    <div className={`chat-bubble chat-bubble--${isUser ? 'user' : 'assistant'}`}>
      <div className="chat-bubble__inner">
        <span className="chat-bubble__role">{isUser ? 'You' : 'Assistant'}</span>
        <p className="chat-bubble__content">{content}</p>
      </div>
    </div>
  );
}

export default function AIChat() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! I\'m your engineering study assistant. Ask me anything about maths, physics, circuits, programming, or any engineering topic.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function getDemoReply(question) {
    const q = question.toLowerCase();
    if (q.includes('calculus') || q.includes('derivative')) {
      return 'In calculus, the derivative measures how a function changes as its input changes. For example, the derivative of f(x) = x² is f\'(x) = 2x, meaning the slope of the tangent line at any point x is 2x.';
    }
    if (q.includes('circuit') || q.includes('ohm') || q.includes('voltage')) {
      return 'Ohm\'s Law states V = I × R, where V is voltage (volts), I is current (amperes), and R is resistance (ohms). In a series circuit, resistances add up. In parallel, 1/R_total = 1/R1 + 1/R2 + ...';
    }
    if (q.includes('algorithm') || q.includes('data structure')) {
      return 'Algorithms are step-by-step procedures. Common data structures include arrays, linked lists, stacks, queues, and trees. Big O notation describes time/space complexity: O(1) constant, O(n) linear, O(n²) quadratic.';
    }
    if (q.includes('physics') || q.includes('newton') || q.includes('force')) {
      return 'Newton\'s Second Law: F = ma (force equals mass times acceleration). For engineering problems, draw a free-body diagram, identify forces, and apply ΣF = ma in each direction.';
    }
    return `Thanks for your question about "${question}". In demo mode, I give sample answers. Add your OpenAI API key to .env as VITE_OPENAI_API_KEY for real AI responses. Meanwhile, try asking about calculus, circuits, algorithms, or physics for sample explanations!`;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setInput('');
    setError('');
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            ...messages.map((m) => ({ role: m.role, content: m.content })),
            { role: 'user', content: text },
          ],
        }),
      });

      const data = await res.json().catch(() => ({}));

      let reply;
      if (res.ok && data.reply) {
        reply = data.reply;
      } else {
        if (res.status === 503) {
          reply = await getDemoReply(text);
        } else {
          throw new Error(data.error || data.message || `API error: ${res.status}`);
        }
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      setError(err.message || 'Failed to get response.');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Sorry, I couldn't process that. ${err.message || 'Please try again.'}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="ai-chat">
      <div className="ai-chat__inner">
        <h1>AI Assistant</h1>
        <p className="text-muted ai-chat__subtitle">
          Ask questions about engineering concepts, get explanations, or practice problems
        </p>

        <div className="ai-chat__panel">
          <div className="ai-chat__messages">
            {messages.map((m, i) => (
              <MessageBubble key={i} role={m.role} content={m.content} />
            ))}
            {loading && (
              <div className="chat-bubble chat-bubble--assistant">
                <div className="chat-bubble__inner">
                  <span className="chat-bubble__role">Assistant</span>
                  <p className="chat-bubble__content chat-bubble__typing">Thinking…</p>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {error && <p className="ai-chat__error text-warning">{error}</p>}

          <form onSubmit={handleSubmit} className="ai-chat__form">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="ai-chat__input"
              disabled={loading}
              autoComplete="off"
            />
            <button type="submit" className="ai-chat__send" disabled={loading || !input.trim()}>
              Send
            </button>
          </form>
        </div>

        <p className="ai-chat__hint text-muted">
          Add OPENAI_API_KEY to .env and restart for real ChatGPT-style responses. Otherwise, demo mode is used.
        </p>
      </div>
    </main>
  );
}
