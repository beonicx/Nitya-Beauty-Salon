'use client';
import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, User, Bot, RotateCcw, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const QUICK_PROMPTS = [
  'What treatment is best for dry and frizzy hair?',
  'I have oily skin — which facial do you recommend?',
  'What\'s included in the bridal package?',
  'Which nail art designs are trending?',
  'Best treatment for hair fall under ₹1500?',
  'I want glowing skin for a wedding next week',
];

const INITIAL_MESSAGE = {
  role: 'assistant',
  content: `Namaste! 🌸 I'm **Nitya**, your personal AI beauty advisor from Nitya Beauty Salon.

I'm here to help you choose the perfect treatments for your hair, skin, and beauty goals. Whether it's a bridal look, a quick refresh, or a specific concern — I've got you covered!

How can I assist you today?`,
};

function MessageBubble({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div className={`w-8 h-8 shrink-0 flex items-center justify-center border ${
        isUser ? 'bg-burgundy border-burgundy text-white' : 'bg-rose-pale border-rose-light text-rose-gold'
      }`}>
        {isUser ? <User size={14} /> : <Sparkles size={14} />}
      </div>
      <div className={`max-w-[75%] px-4 py-3 font-sans text-sm leading-relaxed ${
        isUser
          ? 'bg-burgundy text-white'
          : 'bg-white border border-cream-deep text-salon-charcoal'
      }`}>
        {msg.content.split('**').map((part, i) =>
          i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>
        )}
        {msg.loading && (
          <span className="inline-flex gap-1 ml-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-rose-gold animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </span>
        )}
      </div>
    </div>
  );
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => { scrollToBottom(); }, [messages]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;

    const userMsg = { role: 'user', content: userText };
    const loadingMsg = { role: 'assistant', content: '', loading: true };

    setMessages((prev) => [...prev, userMsg, loadingMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = [...messages, userMsg].map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });

      const data = await res.json();
      const reply = data.reply || "I'm sorry, I couldn't process that. Please try again!";

      setMessages((prev) => [
        ...prev.slice(0, -1),
        { role: 'assistant', content: reply },
      ]);
    } catch {
      // Fallback response when API is unavailable
      const fallbacks = [
        'For dry, frizzy hair I recommend our **Keratin Smoothening Treatment** (₹3,999) — it lasts 3-4 months and gives silky smooth results! We also have a nourishing **Hair Spa** (₹999) for a quick moisture boost. Would you like to book either of these?',
        'Great question! For oily skin, our **Deep Cleansing Facial** (₹999) works wonders — it unclogs pores and controls excess oil. We also recommend monthly **D-Tan treatments** to keep your skin fresh. Shall I book a session for you?',
        'Our **Full Bridal Package** (₹18,000) includes: bridal makeup, hair styling, pre-bridal facials, mehendi, draping, and more. We recommend starting pre-bridal treatments 2-3 months before the wedding. When is your big day?',
      ];
      const reply = fallbacks[Math.floor(Math.random() * fallbacks.length)];
      setMessages((prev) => [...prev.slice(0, -1), { role: 'assistant', content: reply }]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput('');
  };

  return (
    <div className="min-h-screen bg-cream pt-24 pb-10">
      {/* Header */}
      <div className="bg-luxury-gradient py-16 px-6 text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 mb-4 font-sans text-xs uppercase tracking-widest text-salon-gold-light">
          <Sparkles size={12} /> Powered by Claude AI
        </div>
        <h1 className="font-display text-5xl text-white mt-2">AI Beauty Advisor</h1>
        <div className="w-16 h-[2px] bg-salon-gold mx-auto mt-4" />
        <p className="font-body text-lg text-cream-warm/70 mt-4 max-w-xl mx-auto">
          Get personalized beauty recommendations, treatment advice, and instant answers — 24/7.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-6 grid lg:grid-cols-[1fr_300px] gap-6">
        {/* Chat window */}
        <div className="flex flex-col bg-white border border-cream-deep shadow-soft" style={{ height: '600px' }}>
          {/* Chat header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-cream-deep">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-rose-pale border border-rose-light flex items-center justify-center">
                <Sparkles size={16} className="text-rose-gold" />
              </div>
              <div>
                <div className="font-display text-base text-burgundy-deep">Nitya AI Advisor</div>
                <div className="flex items-center gap-1.5 font-sans text-xs text-green-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" /> Online now
                </div>
              </div>
            </div>
            <button onClick={handleReset} className="p-2 text-gray-400 hover:text-burgundy transition-colors" title="Reset chat">
              <RotateCcw size={15} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg, i) => (
              <MessageBubble key={i} msg={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-cream-deep">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder="Ask about services, treatments, or beauty tips..."
                className="input-field flex-1 text-sm py-2.5"
                disabled={loading}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className="btn-primary py-2.5 px-4 disabled:opacity-40"
              >
                <Send size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Quick prompts */}
          <div className="bg-white border border-cream-deep p-5">
            <h3 className="font-display text-base text-burgundy-deep mb-4">Quick Questions</h3>
            <div className="space-y-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  disabled={loading}
                  className="w-full text-left font-sans text-xs text-gray-600 hover:text-burgundy border border-cream-deep hover:border-burgundy px-3 py-2.5 transition-all duration-200 disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-luxury-gradient p-5 text-center">
            <div className="font-display text-base text-white mb-2">Ready to Book?</div>
            <p className="font-sans text-xs text-cream-warm/70 mb-4">Got your recommendation? Reserve your slot now.</p>
            <Link href="/booking" className="btn-gold text-sm py-2.5 w-full justify-center">
              Book Appointment <ArrowRight size={13} />
            </Link>
          </div>

          {/* Features */}
          <div className="bg-cream-warm border border-cream-deep p-5">
            <h3 className="font-sans text-xs uppercase tracking-widest text-gray-400 mb-3">What I Can Help With</h3>
            <ul className="space-y-1.5 font-sans text-xs text-gray-600">
              {['Hair type & treatment advice', 'Skincare routine guidance', 'Bridal planning tips', 'Budget-friendly options', 'Seasonal treatment picks', 'Pre/post care instructions'].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-rose-gold mt-0.5">✦</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
