import { useState } from 'react';

export default function BookingModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    car: 'Porsche 911 Carrera GTS',
    date: ''
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Unable to submit the booking');
      }

      setSuccess(true);
      setFormData({ name: '', phone: '', car: 'Porsche 911 Carrera GTS', date: '' });
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 4000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-md w-full relative">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white">Drive Confirmed!</h3>
            <p className="text-sm text-slate-400">
              Your VIP test drive session is scheduled. Our team will call you shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-200 px-4 py-3 text-sm">
                {error}
              </div>
            )}
            <div>
              <h3 className="text-2xl font-black text-white tracking-tight">Book A Test Drive</h3>
              <p className="text-xs text-slate-400 mt-1">Enter your details to secure an exclusive track session.</p>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Your Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-brandDark border border-slate-800 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brandCrimson transition-colors placeholder-slate-600"
                placeholder="John Doe"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone Number</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-brandDark border border-slate-800 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brandCrimson transition-colors placeholder-slate-600"
                placeholder="+91 98765 43210"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Vehicle</label>
              <div className="relative">
                <select
                  value={formData.car}
                  onChange={(e) => setFormData({ ...formData, car: e.target.value })}
                  className="w-full bg-brandDark border border-slate-800 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brandCrimson transition-colors appearance-none cursor-pointer"
                >
                  <option value="Porsche 911 Carrera GTS">Porsche 911 Carrera GTS</option>
                  <option value="Lamborghini Urus Performante">Lamborghini Urus Performante</option>
                  <option value="Rolls-Royce Ghost">Rolls-Royce Ghost</option>
                  <option value="Audi R8 V10 Performance">Audi R8 V10 Performance</option>
                  <option value="Mercedes-AMG G63">Mercedes-AMG G63</option>
                  <option value="BMW M8 Competition">BMW M8 Competition</option>
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-500">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Preferred Date</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full bg-brandDark border border-slate-800 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brandCrimson transition-colors text-slate-300"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brandCrimson hover:bg-rose-700 text-white font-bold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-rose-950/20 uppercase tracking-wider text-xs pt-4"
            >
              Confirm VIP Booking
            </button>
          </form>
        )}

      </div>
    </div>
  );
}