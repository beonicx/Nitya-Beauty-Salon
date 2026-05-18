const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: {
    type: String,
    enum: ['Hair', 'Skin', 'Nails', 'Makeup', 'Bridal', 'Spa'],
    required: true,
  },
  imageUrl: { type: String, required: true },
  description: { type: String },
  featured: { type: Boolean, default: false },
}, { timestamps: true });

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  review: { type: String, required: true },
  service: { type: String },
  avatar: { type: String },
  isApproved: { type: Boolean, default: false },
}, { timestamps: true });

const GalleryItem = mongoose.model('GalleryItem', gallerySchema);
const Testimonial = mongoose.model('Testimonial', testimonialSchema);

module.exports = { GalleryItem, Testimonial };
