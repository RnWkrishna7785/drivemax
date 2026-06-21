import heroCar from '../assets/car-hero.avif'; 

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center bg-brandDark overflow-hidden py-12 md:py-0">
      
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brandCrimson/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-brandBlue/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6 text-center md:text-left">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brandCrimson/10 text-brandCrimson border border-brandCrimson/20 tracking-wide uppercase">
              Premium Certified Collection
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Find Your Absolute <br />
              <span className="text-brandCrimson">Dream Ride</span> Today.
            </h1>
            
            <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto md:mx-0">
              Explore certified luxury vehicles with 1-year elite warranty coverage, 150+ strict checkpoint inspection, and instant online financing.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
              <a href="#inventory" className="w-full sm:w-auto text-center bg-brandCrimson hover:bg-rose-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-rose-900/30 transition-all duration-300 hover:scale-105">
                Explore Inventory
              </a>
              <a href="#finance" className="w-full sm:w-auto text-center bg-transparent border-2 border-slate-700 hover:border-brandCrimson text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:bg-slate-800">
                Instant Financing
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800 max-w-md mx-auto md:mx-0">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">500+</p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Cars Sold</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">150+</p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">In Stock</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">4.9/5</p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Rating</p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            <div className="w-full max-w-[500px] md:max-w-none transition-transform duration-700 hover:scale-105">
              <img 
                src={heroCar} 
                alt="DriveMax Premium Sports Car" 
                className="w-full h-auto drop-shadow-[0_35px_35px_rgba(225,29,72,0.2)]"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}