import Booking from '../models/Booking.js';

export const createBooking = async (req, res) => {
  try {
    const { name, phone, car, date } = req.body;
    if (!name || !phone || !car || !date) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const newBooking = new Booking({ name, phone, car, date });
    await newBooking.save();
    res.status(201).json({ success: true, message: 'Booking confirmed', data: newBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};