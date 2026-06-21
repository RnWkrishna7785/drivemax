import Car from '../models/Car.js';

export const getCars = async (req, res) => {
  try {
    const cars = await Car.find({});
    res.status(200).json({ success: true, data: cars });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addCar = async (req, res) => {
  try {
    const { name, price, hp, speed, tag, type, image } = req.body;
    const newCar = new Car({ name, price, hp, speed, tag, type, image });
    await newCar.save();
    res.status(201).json({ success: true, data: newCar });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};