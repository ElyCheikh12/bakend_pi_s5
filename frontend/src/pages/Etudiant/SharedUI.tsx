
import React from 'react';

export const Button: React.FC<{
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}> = ({ onClick, children, variant = 'primary', className = '', type = "button", disabled }) => {
  const baseStyles = "px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm";
  const variants = {
    primary: "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 focus:ring-indigo-500 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40",
    secondary: "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 focus:ring-emerald-500 shadow-lg shadow-emerald-500/30", // Correction ici
    danger: "bg-gradient-to-r from-red-500 to-rose-600 text-white hover:from-red-600 hover:to-rose-700 focus:ring-red-500 shadow-lg shadow-red-500/30",
    ghost: "text-slate-700 hover:bg-slate-100 hover:text-indigo-600 focus:ring-slate-300",
    outline: "border-2 border-slate-300 text-slate-700 hover:bg-gradient-to-r hover:from-slate-50 hover:to-indigo-50 hover:border-indigo-300 hover:text-indigo-600 focus:ring-indigo-400"
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`} disabled={disabled}>
      {children}
    </button>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = 'blue' }) => {
  const colors: Record<string, string> = {
    blue: "bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 border border-blue-200/50",
    green: "bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border border-emerald-200/50",
    yellow: "bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-700 border border-amber-200/50",
    red: "bg-gradient-to-r from-red-100 to-rose-100 text-red-700 border border-red-200/50",
    slate: "bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 border border-slate-200/50",
    purple: "bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-200/50",
    indigo: "bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border border-indigo-200/50",
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${colors[color] || colors.slate}`}>
      {children}
    </span>
  );
};

export const Card: React.FC<{ 
  children: React.ReactNode; 
  className?: string; 
  title?: string | React.ReactNode; // Correction ici pour accepter ReactNode
}> = ({ children, className = '', title }) => (
  <div className={`bg-white/80 backdrop-blur-sm border border-slate-200/50 rounded-2xl shadow-slate-200/50 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-slate-300/50 ${className}`}>
    {title && (
      <div className="px-6 py-4 border-b border-slate-100/50 bg-gradient-to-r from-slate-50 to-white">
        {typeof title === 'string' ? (
          <h3 className="font-bold text-slate-800 text-lg">{title}</h3>
        ) : (
          title // Si ce n'est pas une string, on rend le composant directement
        )}
      </div>
    )}
    <div className="p-6">
      {children}
    </div>
  </div>
);

export const Input: React.FC<{
  label?: string;
  type?: string;
  value: string;
  disabled?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  className?: string;
  multiline?: boolean;
}> = ({ label, type = 'text', value, onChange, placeholder, className = '', multiline, disabled }) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    {label && <label className="text-sm font-medium text-slate-700">{label}</label>}

    {multiline ? (
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="px-4 py-3 border-2 border-slate-200 rounded-xl
                   focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500
                   disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200
                   placeholder:text-slate-400"
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="px-4 py-3 border-2 border-slate-200 rounded-xl
                   focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500
                   disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200
                   placeholder:text-slate-400"
      />
    )}
  </div>
);

export const Modal: React.FC<{ isOpen: boolean; onClose: () => void; children: React.ReactNode; title: string }> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold">{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <i className="fas fa-times text-slate-500"></i>
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};
