import Button from './Button';

export default function CarCard({ car, onBookClick }) {
  return (
    <div className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden hover:border-brandCrimson/30 transition-all duration-300 group">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
        <img 
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-slate-800">
          <span className="text-xs font-bold text-brandCrimson">{car.tag}</span>
        </div>
      </div>
      
      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">{car.name}</h3>
          <p className="text-xs text-slate-400 mt-1">{car.type}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 py-2 border-y border-slate-900/60 text-xs text-slate-400">
          <div>⚡ {car.hp} HP</div>
          <div>⏱️ {car.speed}s (0-100)</div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Price</p>
            <p className="text-lg font-black text-white">{car.price}</p>
          </div>
          <Button onClick={onBookClick} className="px-4 py-2.5 text-xs">
            Book Drive
          </Button>
        </div>
      </div>
    </div>
  );
}