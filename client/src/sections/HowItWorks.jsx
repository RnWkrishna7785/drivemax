export default function HowItWorks() {
  const steps = [
    {
      id: "01",
      title: "Discover Your Fleet",
      description: "Explore our ultra-premium collection of verified sports cars and luxury SUVs to find your absolute match.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    {
      id: "02",
      title: "Tailor Financial Plan",
      description: "Get instant custom low-interest rate pre-approvals within minutes through our elite banking network.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      id: "03",
      title: "Enclosed Home Delivery",
      description: "Your newly acquired vehicle is transported via a secured enclosed showroom truck right to your doorstep.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )
    }
  ];

  return (
    <section id="process" className="bg-slate-950 py-24 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm font-extrabold tracking-wider text-brandCrimson uppercase">
            The Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 tracking-tight">
            Three Steps To Perfection
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {steps.map((step, index) => (
            <div key={step.id} className="relative flex flex-col items-center text-center group">
              
              <div className="w-16 h-16 bg-brandDark border border-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:border-brandCrimson/30 group-hover:bg-brandCrimson/5 transition-all duration-300 relative z-10">
                {step.icon}
                <span className="absolute -top-2.5 -right-2.5 text-[10px] font-black bg-slate-900 border border-slate-800 text-slate-500 w-5 h-5 rounded-md flex items-center justify-center group-hover:border-brandCrimson/20 group-hover:text-brandCrimson">
                  {step.id}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brandCrimson transition-colors duration-200">
                {step.title}
              </h3>
              
              <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                {step.description}
              </p>

              {index < 2 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[1px] bg-gradient-to-r from-slate-800 via-slate-900 to-transparent z-0"></div>
              )}
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}