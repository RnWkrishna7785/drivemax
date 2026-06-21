export default function Services() {
  const services = [
    {
      id: 1,
      title: "Elite Detailing & Coating",
      price: "From $299",
      description: "Preserve your vehicle's showroom shine with our multi-layer ceramic coating and precision interior detailing services.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Masterclass Maintenance",
      price: "Scheduled",
      description: "Our certified master technicians ensure your sports car runs at peak performance with state-of-the-art diagnostics.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Hassle-Free Trade-In",
      price: "Instant Valuation",
      description: "Upgrade your ride effortlessly. Get a highly competitive, transparent market valuation for your current car in 15 minutes.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      )
    },
    {
      id: 4,
      title: "Enclosed Home Delivery",
      price: "Nationwide",
      description: "Experience the ultimate convenience. We deliver your newly purchased vehicle right to your doorstep in a secured showroom truck.",
      icon: (
        <svg className="w-6 h-6 text-brandCrimson" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="bg-slate-950 py-24 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-sm font-extrabold tracking-wider text-brandCrimson uppercase">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 tracking-tight">
              Premium Ownership Services
            </h2>
          </div>
          <p className="text-base text-slate-400 max-w-md mt-4 md:mt-0">
            We don't just sell luxury vehicles; we maintain and protect them to deliver an unparalleled automotive lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group bg-brandDark/40 border border-slate-800/50 p-8 rounded-2xl flex flex-col sm:flex-row gap-6 transition-all duration-300 hover:border-slate-700 hover:bg-brandDark/80"
            >
              <div className="flex-shrink-0 w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800 group-hover:bg-brandCrimson/10 group-hover:border-brandCrimson/20 transition-colors">
                {service.icon}
              </div>
              
              <div className="flex-grow">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-brandCrimson transition-colors">
                    {service.title}
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-slate-800 text-slate-400 rounded-md group-hover:bg-brandCrimson/20 group-hover:text-brandCrimson transition-colors">
                    {service.price}
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}