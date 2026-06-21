import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Unable to submit the request');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', interest: 'General Inquiry', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section id="contact" className="bg-brandDark py-24 border-t border-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold tracking-wider text-brandCrimson uppercase">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 tracking-tight">
            Schedule A VIP Appointment
          </h2>
        </div>

        <div className="bg-slate-950 p-8 sm:p-12 rounded-2xl border border-slate-800/60 shadow-xl">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Message Sent Successfully!</h3>
              <p className="text-sm text-slate-400 max-w-sm mx-auto">
                Our luxury concierge team will review your request and get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-brandDark border border-slate-800 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brandCrimson transition-colors placeholder-slate-600"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-brandDark border border-slate-800 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brandCrimson transition-colors placeholder-slate-600"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-brandDark border border-slate-800 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brandCrimson transition-colors placeholder-slate-600"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nature of Inquiry</label>
                  <div className="relative">
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full bg-brandDark border border-slate-800 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brandCrimson transition-colors appearance-none cursor-pointer"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Book a Test Drive">Book a Test Drive</option>
                      <option value="Trade-In Valuation">Trade-In Valuation</option>
                      <option value="Financing Options">Financing Options</option>
                    </select>
                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-500">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Your Message</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-brandDark border border-slate-800 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brandCrimson transition-colors placeholder-slate-600 resize-none"
                  placeholder="Tell us about your dream vehicle or preferred schedule..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-brandCrimson hover:bg-rose-700 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-rose-950/20 uppercase tracking-wider text-xs"
              >
                Submit VIP Request
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}