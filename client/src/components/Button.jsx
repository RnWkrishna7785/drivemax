export default function Button({ children, onClick, className = '', type = 'button', variant = 'primary' }) {
  const baseStyles = "text-sm font-bold px-6 py-3 rounded-xl transition-all duration-300 uppercase tracking-wider active:scale-95";
  const variants = {
    primary: "bg-brandCrimson hover:bg-rose-700 text-white shadow-lg shadow-rose-900/40 hover:scale-105",
    secondary: "bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 hover:border-slate-700"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}