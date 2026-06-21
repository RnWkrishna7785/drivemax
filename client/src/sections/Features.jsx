export default function Features() {
  const features = [
    {
      id: 1,
      title: "Top-Tier Quality",
      description: "Every vehicle undergoes a rigorous 150+ multi-point inspection by certified elite mechanics.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Elite Warranty",
      description: "Drive with absolute peace of mind with our complimentary 1-year comprehensive warranty.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Instant Financing",
      description: "Get pre-approved in minutes with customized low-interest rates from our trusted banking partners.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      id: 4,
      title: "24/7 Roadside Care",
      description: "No matter where you are, our dedicated emergency roadside assistance is just one call away.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    }
  ];

  return (
    <section className="bg-brandDark py-24 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold tracking-wider text-brandCrimson uppercase">
            Why Choose DriveMax
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 tracking-tight">
            We Define The Premium Experience
          </h2>
          <p className="text-base text-slate-400 mt-4">
            Our commitment to luxury, transparency, and elite customer care sets us apart from ordinary dealerships.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="group relative bg-slate-900/40 border border-slate-800/60 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:bg-slate-900/80 hover:border-brandCrimson/30"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-brandCrimson rounded-t-2xl transition-all duration-300"></div>
              
              <div className="w-12 h-12 bg-slate-800/80 rounded-xl flex items-center justify-center border border-slate-700/50 mb-6 group-hover:bg-brandCrimson/10 group-hover:border-brandCrimson/20 transition-colors duration-300">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brandCrimson transition-colors duration-200">
                {feature.title}
              </h3>
              
              <p className="text-sm text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}