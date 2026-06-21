import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: String, required: true },
  hp: { type: String, required: true },
  speed: { type: String, required: true },
  tag: { type: String, required: true },
  type: { type: String, required: true },
  image: { type: String, required: true }
}, { timestamps: true });

const Car = mongoose.model('Car', carSchema);
export default Car;