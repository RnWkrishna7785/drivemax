import { useEffect, useState } from 'react';
import CarCard from '../components/CarCard';

export default function Inventory({ onBookClick }) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCars = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/cars`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to load cars');
        }

        setCars(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const defaultCars = [
    {
      id: 1,
      name: 'Porsche 911 Carrera GTS',
      price: '$150,900',
      hp: '473',
      speed: '3.2',
      tag: 'Track Ready',
      type: 'Supercar',
      image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 2,
      name: 'Lamborghini Urus Performante',
      price: '$260,000',
      hp: '657',
      speed: '3.3',
      tag: 'Hyper SUV',
      type: 'Super SUV',
      image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 3,
      name: 'Rolls-Royce Ghost',
      price: '$348,000',
      hp: '563',
      speed: '4.6',
      tag: 'Pure Luxury',
      type: 'Ultra Luxury Sedan',
      image: 'https://images.unsplash.com/photo-1632245889027-ea226db1c810?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 4,
      name: 'Audi R8 V10 Performance',
      price: '$161,300',
      hp: '602',
      speed: '3.1',
      tag: 'V10 Beast',
      type: 'Supercar',
      image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 5,
      name: 'Mercedes-AMG G63',
      price: '$179,000',
      hp: '577',
      speed: '4.5',
      tag: 'Iconic',
      type: 'Luxury Off-roader',
      image: 'https://images.unsplash.com/photo-1520050206274-a1ae446cb3cc?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 6,
      name: 'BMW M8 Competition',
      price: '$134,100',
      hp: '617',
      speed: '3.0',
      tag: 'Top Speed',
      type: 'Luxury Coupe',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800'
    }
  ];

  const displayCars = cars.length ? cars : defaultCars;

  return (
    <section id="inventory" className="py-24 bg-brandDark relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brandCrimson/5 blur-[150px] pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-brandCrimson tracking-widest uppercase">The Garage</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase">
            Explore Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500">Elite Fleet</span>
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            Select from the world’s most refined engineering marvels. Available for exclusive track sessions and VIP test drives.
          </p>
        </div>

        {loading ? (
          <div className="text-center text-slate-300 py-12">Loading inventory...</div>
        ) : error ? (
          <div className="text-center text-rose-400 py-12">{error}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayCars.map((car) => (
              <CarCard key={car._id || car.id} car={car} onBookClick={onBookClick} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}