const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function apiFetch(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`;
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || 'API error');
  return data;
}

export const api = {
  // Services
  getServices: (params) => apiFetch(`/services?${new URLSearchParams(params)}`),
  getService: (id) => apiFetch(`/services/${id}`),

  // Bookings
  createBooking: (body) => apiFetch('/bookings', { method: 'POST', body: JSON.stringify(body) }),
  getAvailableSlots: (date, stylist) => apiFetch(`/bookings/slots?date=${date}&stylist=${stylist}`),

  // Gallery
  getGallery: (params) => apiFetch(`/gallery?${new URLSearchParams(params)}`),

  // Contact
  sendContact: (body) => apiFetch('/contact', { method: 'POST', body: JSON.stringify(body) }),
  getTestimonials: () => apiFetch('/contact/testimonials'),

  // AI
  chat: (messages, serviceContext) =>
    apiFetch('/ai/chat', { method: 'POST', body: JSON.stringify({ messages, serviceContext }) }),
  recommend: (body) =>
    apiFetch('/ai/recommend', { method: 'POST', body: JSON.stringify(body) }),
};

export default api;
