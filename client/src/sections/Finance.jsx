import { useState } from 'react';

export default function Finance() {
  const [carPrice, setCarPrice] = useState(150000);
  const [downPayment, setDownPayment] = useState(30000);
  const [interestRate, setInterestRate] = useState(5.5);
  const [tenure, setTenure] = useState(60);

  const principal = carPrice - downPayment;
  const monthlyInterest = (interestRate / 12) / 100;
  const numberOfPayments = tenure;

  const monthlyPayment = monthlyInterest > 0
    ? (principal * monthlyInterest * Math.pow(1 + monthlyInterest, numberOfPayments)) / 
      (Math.pow(1 + monthlyInterest, numberOfPayments) - 1)
    : principal / numberOfPayments;

  const totalCost = monthlyPayment * numberOfPayments;
  const totalInterest = totalCost - principal;

  return (
    <section id="finance" className="bg-slate-950 py-24 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold tracking-wider text-brandCrimson uppercase">
            Financing
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 tracking-tight">
            Elite Financial Concierge
          </h2>
          <p className="text-base text-slate-400 mt-4">
            Calculate your custom payment plan with our transparent, low-interest luxury auto financing tool.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-brandDark/40 p-8 sm:p-12 rounded-2xl border border-slate-800/60 shadow-xl items-center">
          
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold uppercase tracking-wider">
                <span className="text-slate-400">Vehicle Price</span>
                <span className="text-white">${carPrice.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="50000" 
                max="500000" 
                step="5000"
                value={carPrice} 
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCarPrice(val);
                  if (downPayment > val) setDownPayment(val);
                }}
                className="w-full accent-brandCrimson h-1 bg-slate-900 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold uppercase tracking-wider">
                <span className="text-slate-400">Down Payment</span>
                <span className="text-white">${downPayment.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max={carPrice} 
                step="2000"
                value={downPayment} 
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full accent-brandCrimson h-1 bg-slate-900 rounded-lg cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-slate-400">Interest Rate</span>
                  <span className="text-white">{interestRate}% APR</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="15" 
                  step="0.1"
                  value={interestRate} 
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-brandCrimson h-1 bg-slate-900 rounded-lg cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-slate-400">Tenure</span>
                  <span className="text-white">{tenure} Months</span>
                </div>
                <input 
                  type="range" 
                  min="12" 
                  max="84" 
                  step="12"
                  value={tenure} 
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full accent-brandCrimson h-1 bg-slate-900 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-8 space-y-6 text-center lg:text-left">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estimated Monthly Payment</span>
              <h3 className="text-4xl sm:text-5xl font-black text-brandCrimson mt-1">
                ${Math.round(monthlyPayment).toLocaleString()}
                <span className="text-base font-medium text-slate-400 lowercase"> / mo</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-slate-900 pt-6 text-sm font-semibold">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Total Principal</span>
                <span className="text-white mt-1 block">${principal.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Total Interest</span>
                <span className="text-white mt-1 block">${Math.round(totalInterest).toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-2">
              <a 
                href="#contact" 
                className="block text-center bg-brandCrimson hover:bg-rose-700 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-rose-950/20 uppercase tracking-wider text-xs"
              >
                Get Pre-Approved Now
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}