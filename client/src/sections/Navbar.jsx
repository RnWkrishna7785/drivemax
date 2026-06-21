import { useState } from 'react';

export default function Navbar({ onBookClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-brandDark/90 backdrop-blur-md border-b border-slate-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-brandCrimson rounded-xl flex items-center justify-center shadow-lg shadow-rose-600/30 group-hover:rotate-12 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-2xl font-black tracking-wider text-white">
                DRIVE<span className="text-brandCrimson">MAX</span>
              </span>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            <a href="#" className="text-sm font-semibold text-slate-300 hover:text-brandCrimson tracking-wide transition-colors duration-200 relative group py-2">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brandCrimson transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#inventory" className="text-sm font-semibold text-slate-300 hover:text-brandCrimson tracking-wide transition-colors duration-200 relative group py-2">
              Inventory
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brandCrimson transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#finance" className="text-sm font-semibold text-slate-300 hover:text-brandCrimson tracking-wide transition-colors duration-200 relative group py-2">
              Finance
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brandCrimson transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#reviews" className="text-sm font-semibold text-slate-300 hover:text-brandCrimson tracking-wide transition-colors duration-200 relative group py-2">
              Reviews
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brandCrimson transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#contact" className="text-sm font-semibold text-slate-300 hover:text-brandCrimson tracking-wide transition-colors duration-200 relative group py-2">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brandCrimson transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          <div className="hidden md:block">
            <button 
              onClick={onBookClick}
              className="bg-brandCrimson hover:bg-rose-700 text-white text-sm font-bold px-6 py-3 rounded-xl shadow-lg shadow-rose-900/40 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Book Test Drive
            </button>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 focus:outline-none border border-slate-800 transition-colors"
            >
              <svg className="h-6 w-6 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-brandDark/95 backdrop-blur-lg border-b border-slate-800 animate-fadeIn">
          <div className="px-4 pt-3 pb-6 space-y-2">
            <a 
              href="#" 
              onClick={() => setIsMenuOpen(false)} 
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:bg-slate-800/50 hover:text-white transition-all"
            >
              Home
            </a>
            <a 
              href="#inventory" 
              onClick={() => setIsMenuOpen(false)} 
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:bg-slate-800/50 hover:text-white transition-all"
            >
              Inventory
            </a>
            <a 
              href="#finance" 
              onClick={() => setIsMenuOpen(false)} 
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:bg-slate-800/50 hover:text-white transition-all"
            >
              Finance
            </a>
            <a 
              href="#reviews" 
              onClick={() => setIsMenuOpen(false)} 
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:bg-slate-800/50 hover:text-white transition-all"
            >
              Reviews
            </a>
            <a 
              href="#contact" 
              onClick={() => setIsMenuOpen(false)} 
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:bg-slate-800/50 hover:text-white transition-all"
            >
              Contact
            </a>
            
            <div className="pt-4 px-2">
              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  onBookClick();
                }}
                className="w-full bg-brandCrimson hover:bg-rose-700 text-white text-sm font-bold py-3.5 rounded-xl shadow-md transition-colors duration-200"
              >
                Book Test Drive
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}