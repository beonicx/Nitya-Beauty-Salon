const Booking = require('../models/Booking');
const Service = require('../models/Service');

// POST /api/bookings
exports.createBooking = async (req, res) => {
  try {
    const { serviceId, date, timeSlot } = req.body;

    // Validate service exists
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ success: false, message: 'Service not found' });

    // Check slot availability
    const existingBooking = await Booking.findOne({
      date: new Date(date),
      timeSlot,
      stylist: req.body.stylist !== 'Any' ? req.body.stylist : undefined,
      status: { $nin: ['cancelled'] },
    });

    if (existingBooking && req.body.stylist !== 'Any') {
      return res.status(409).json({
        success: false,
        message: 'This time slot is already booked for the selected stylist.',
      });
    }

    const booking = await Booking.create({
      ...req.body,
      serviceName: service.name,
      totalPrice: service.price,
    });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully! We will confirm shortly.',
      data: booking,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET /api/bookings/slots?date=2024-12-01&stylist=Any
exports.getAvailableSlots = async (req, res) => {
  try {
    const { date, stylist } = req.query;
    const allSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

    const booked = await Booking.find({
      date: new Date(date),
      stylist: stylist !== 'Any' ? stylist : { $exists: true },
      status: { $nin: ['cancelled'] },
    }).select('timeSlot');

    const bookedSlots = booked.map((b) => b.timeSlot);
    const available = allSlots.filter((s) => !bookedSlots.includes(s));

    res.json({ success: true, available, booked: bookedSlots });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/bookings/:id
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('service');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PATCH /api/bookings/:id/cancel
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, message: 'Booking cancelled', data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
