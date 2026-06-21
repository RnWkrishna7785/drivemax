export default function Footer() {
  return (
    <footer className="bg-brandDark border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="text-2xl font-black tracking-wider text-white">
              DRIVE<span className="text-brandCrimson">MAX</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Experience the pinnacle of automotive luxury. We offer an elite collection of certified pre-owned sports cars and luxury vehicles.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#inventory" className="hover:text-brandCrimson transition-colors">Our Inventory</a></li>
              <li><a href="#services" className="hover:text-brandCrimson transition-colors">Services</a></li>
              <li><a href="#reviews" className="hover:text-brandCrimson transition-colors">Testimonials</a></li>
              <li><a href="#finance" className="hover:text-brandCrimson transition-colors">Financing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Showroom Hours</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex justify-between"><span>Mon - Fri:</span> <span className="text-white">9:00 AM - 8:00 PM</span></li>
              <li className="flex justify-between"><span>Saturday:</span> <span className="text-white">10:00 AM - 6:00 PM</span></li>
              <li className="flex justify-between"><span>Sunday:</span> <span className="text-brandCrimson font-semibold">Closed</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-brandCrimson flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>S.G. Highway, Ahmedabad, Gujarat</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-brandCrimson flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-brandCrimson flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@drivemax.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-900/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
          <p>© 2026 DRIVEMAX. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}