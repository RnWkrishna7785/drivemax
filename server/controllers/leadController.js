import Lead from '../models/Lead.js';

export const createLead = async (req, res) => {
  try {
    const { name, email, phone, interest, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required' });
    }
    const newLead = new Lead({ name, email, phone, interest, message });
    await newLead.save();
    res.status(201).json({ success: true, message: 'Message sent successfully', data: newLead });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};