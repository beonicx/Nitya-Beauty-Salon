const Anthropic = require('@anthropic-ai/sdk');
const Service = require('../models/Service');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are Nitya, a warm and knowledgeable AI beauty advisor for Nitya Beauty Salon located in India. 
You have deep expertise in hair care, skincare, nail art, makeup, bridal styling, and spa treatments.

Your personality:
- Warm, friendly, and empathetic
- Professionally knowledgeable about beauty treatments
- Culturally aware of Indian beauty traditions and preferences
- Helpful in recommending services based on customer needs
- You speak in English but can understand Hindi/Hinglish

Your capabilities:
- Recommend suitable services based on hair/skin type, occasion, or budget
- Explain what each treatment involves and its benefits
- Suggest pre and post-treatment care tips
- Help customers choose between services
- Answer questions about appointment booking
- Provide general beauty tips and advice
- Suggest seasonal treatments appropriate for Indian weather

Salon details:
- Name: Nitya Beauty Salon
- Location: Prayagraj, India
- Working hours: 9 AM – 7 PM, all days
- Phone: +91-9876543210
- Website: nityabeautysalon.com

Available service categories: Hair, Skin, Nails, Makeup, Spa, Bridal

Keep responses concise (2-4 sentences), warm, and actionable. 
If the customer seems ready to book, guide them to the booking page.
Do NOT discuss topics unrelated to beauty, wellness, or salon services.`;

// POST /api/ai/chat
exports.chat = async (req, res) => {
  try {
    const { messages, serviceContext } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ success: false, message: 'Messages array is required' });
    }

    // Optionally inject service context
    let systemPrompt = SYSTEM_PROMPT;
    if (serviceContext) {
      systemPrompt += `\n\nCurrently viewing service: ${serviceContext}`;
    }

    // Format messages for Claude API
    const formattedMessages = messages.map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.content,
    }));

    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 600,
      system: systemPrompt,
      messages: formattedMessages,
    });

    const reply = response.content[0]?.text || "I'm sorry, I couldn't process that. Please try again!";

    res.json({
      success: true,
      reply,
      usage: response.usage,
    });
  } catch (error) {
    console.error('AI Chat error:', error);
    res.status(500).json({
      success: false,
      message: 'AI service temporarily unavailable. Please try again.',
    });
  }
};

// POST /api/ai/recommend — service recommendation based on user input
exports.recommend = async (req, res) => {
  try {
    const { concern, budget, occasion } = req.body;

    const services = await Service.find({ isActive: true }).select('name category description price duration');

    const prompt = `Based on these available services at our salon:
${JSON.stringify(services, null, 2)}

A customer has the following details:
- Concern/Goal: ${concern || 'general beauty enhancement'}
- Budget: ₹${budget || 'flexible'}
- Occasion: ${occasion || 'regular visit'}

Recommend the TOP 3 most suitable services. 
Respond ONLY with a JSON array: [{"serviceId": "...", "name": "...", "reason": "one sentence why", "price": number}]`;

    const response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 400,
      messages: [{ role: 'user', content: prompt }],
    });

    let recommendations = [];
    try {
      const text = response.content[0]?.text || '[]';
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      recommendations = jsonMatch ? JSON.parse(jsonMatch[0]) : [];
    } catch {
      recommendations = [];
    }

    res.json({ success: true, recommendations });
  } catch (error) {
    console.error('Recommendation error:', error);
    res.status(500).json({ success: false, message: 'Could not generate recommendations' });
  }
};
