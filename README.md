# 💄 Nitya Beauty Salon — Full Stack Website

A modern, luxury hair & beauty parlour website built with **Next.js 14**, **Tailwind CSS**, **Node.js**, and an **AI Agent powered by Claude**.

---

## 📁 Project Structure

```
nityabeautysalon/
├── frontend/                  # Next.js 14 App Router
│   ├── app/
│   │   ├── layout.js          # Root layout (fonts, metadata)
│   │   ├── page.js            # Home page
│   │   ├── services/page.js   # Services with pagination
│   │   ├── gallery/page.js    # Gallery with pagination
│   │   ├── booking/page.js    # Appointment booking
│   │   ├── contact/page.js    # Contact form
│   │   ├── about/page.js      # About us
│   │   └── ai-assistant/page.js # Claude AI beauty advisor
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── Pagination.jsx
│   │   ├── GalleryGrid.jsx
│   │   ├── BookingForm.jsx
│   │   ├── AiChat.jsx
│   │   ├── TestimonialSlider.jsx
│   │   └── StatsBar.jsx
│   ├── lib/
│   │   └── api.js             # API helper functions
│   ├── tailwind.config.js
│   ├── next.config.js
│   └── package.json
│
└── backend/                   # Node.js + Express API
    ├── server.js              # Entry point
    ├── config/
    │   └── db.js              # MongoDB connection
    ├── models/
    │   ├── Booking.js
    │   ├── Service.js
    │   ├── GalleryItem.js
    │   └── Testimonial.js
    ├── controllers/
    │   ├── bookingController.js
    │   ├── serviceController.js
    │   ├── galleryController.js
    │   ├── contactController.js
    │   └── aiController.js
    ├── routes/
    │   ├── bookings.js
    │   ├── services.js
    │   ├── gallery.js
    │   ├── contact.js
    │   └── ai.js
    ├── middleware/
    │   ├── auth.js
    │   ├── errorHandler.js
    │   └── rateLimiter.js
    └── package.json
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Anthropic API Key

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in your .env values
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.local.example .env.local
# Fill in your .env.local values
npm run dev
```

### Environment Variables

**Backend `.env`:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nityabeautysalon
ANTHROPIC_API_KEY=your_anthropic_api_key
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

**Frontend `.env.local`:**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
ANTHROPIC_API_KEY=your_anthropic_api_key
```

---

## ✨ Features

- 🎨 **Luxury editorial design** with Playfair Display typography
- 📄 **Pagination** on Services & Gallery pages
- 🤖 **AI Beauty Advisor** powered by Claude (chat-based)
- 📅 **Appointment Booking** with date/time picker
- 🖼️ **Masonry Gallery** with categories
- 💬 **Testimonials Slider**
- 📱 **Fully Responsive** (mobile-first)
- 🔒 **Rate limiting & CORS** on backend
- 🗄️ **MongoDB** with Mongoose models
