const { body, validationResult } = require('express-validator');

exports.validateContact = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
];

exports.sendContact = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ success: false, errors: errors.array() });
  }

  const { name, email, phone, subject, message } = req.body;

  // In production: use nodemailer to send email
  console.log('📧 Contact form submission:', { name, email, subject });

  // Simulate email send
  res.json({
    success: true,
    message: `Thank you ${name}! We've received your message and will get back to you within 24 hours.`,
  });
};

exports.getTestimonials = async (req, res) => {
  // Static testimonials (replace with DB query in production)
  const testimonials = [
    { _id: '1', name: 'Priya Sharma', rating: 5, review: 'Amazing bridal makeup! The team made me feel like a queen on my special day.', service: 'Bridal Package', avatar: null },
    { _id: '2', name: 'Sunita Verma', rating: 5, review: 'Best hair color I\'ve ever had. Ritu understood exactly what I wanted!', service: 'Hair Coloring', avatar: null },
    { _id: '3', name: 'Meera Gupta', rating: 5, review: 'The deep conditioning treatment transformed my damaged hair. Highly recommend!', service: 'Keratin Treatment', avatar: null },
    { _id: '4', name: 'Anita Singh', rating: 4, review: 'Very hygienic and professional staff. Love the relaxing ambience of the salon.', service: 'Facial', avatar: null },
    { _id: '5', name: 'Kavya Joshi', rating: 5, review: 'The nail art was absolutely stunning. Got so many compliments!', service: 'Nail Art', avatar: null },
  ];
  res.json({ success: true, data: testimonials });
};
