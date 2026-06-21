import ReviewCard from '../components/ReviewCard';

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: 'Alexandre Dubois',
      role: 'Venture Capitalist',
      comment: 'Booking the Porsche 911 GTS track session was seamless. The vehicle condition was immaculate, and the track instructor provided incredible technical insights. A true 5-star VIP experience.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 2,
      name: 'Sarah Jenkins',
      role: 'Tech Entrepreneur',
      comment: 'I tested the Urus Performante before making my purchase decision. DRIVEMAX offers an unparalleled fleet. The absolute professionalism of the team made the entire session memorable.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 3,
      name: 'Vikram Malhotra',
      role: 'Managing Director',
      comment: 'The Rolls-Royce Ghost experience exceeded all lofty expectations. Quiet luxury at its finest. If you appreciate performance combined with unmatched prestige, this service is unmatched.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-brandDark relative overflow-hidden border-t border-slate-900/60">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-brandCrimson tracking-widest uppercase">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white uppercase">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-300 to-slate-500">Drivers Say</span>
          </h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Discover why elite auto enthusiasts choose DRIVEMAX for their premium track experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

      </div>
    </section>
  );
}