import React from 'react';
import { X } from 'lucide-react';

export const Button: React.FC<{
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'small' | 'medium' | 'large';
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}> = ({ onClick, children, variant = 'primary', size = 'medium', className = '', type = "button", disabled }) => {
  const baseStyles = "rounded-xl font-semibold transition-all duration-200 focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm";

  const sizeStyles = {
    small: "px-3 py-1.5 text-xs",
    medium: "px-5 py-2.5 text-sm",
    large: "px-8 py-4 text-base"
  };

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary: "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    ghost: "text-slate-700 hover:bg-slate-100 hover:text-blue-600 focus:ring-slate-300",
    outline: "border-2 border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-blue-600 focus:ring-slate-400"
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${sizeStyles[size]} ${variants[variant]} ${className}`} disabled={disabled}>
      {children}
    </button>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = 'blue' }) => {
  const colors: Record<string, string> = {
    blue: "bg-blue-50 text-blue-700 border border-blue-100",
    green: "bg-emerald-50 text-emerald-700 border border-emerald-100",
    yellow: "bg-amber-50 text-amber-700 border border-amber-100",
    red: "bg-red-50 text-red-700 border border-red-100",
    slate: "bg-slate-50 text-slate-700 border border-slate-100",
    purple: "bg-purple-50 text-purple-700 border border-purple-100",
    indigo: "bg-indigo-50 text-indigo-700 border border-indigo-100",
  };
  return (
    <span className={`px-3 py-1 rounded-md text-xs font-bold ${colors[color] || colors.slate}`}>
      {children}
    </span>
  );
};

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  title?: string | React.ReactNode;
}> = ({ children, className = '', title }) => (
  <div className={`bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow-md ${className}`}>
    {title && (
      <div className="px-6 py-4 border-b border-slate-100 bg-gray-50">
        {typeof title === 'string' ? (
          <h3 className="font-bold text-slate-800 text-lg">{title}</h3>
        ) : (
          title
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
  onKeyDown?: (e: React.KeyboardEvent) => void;
}> = ({ label, type = 'text', value, onChange, placeholder, className = '', multiline, disabled, onKeyDown }) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    {label && <label className="text-sm font-medium text-slate-700">{label}</label>}

    {multiline ? (
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="px-4 py-3 border border-slate-200 rounded-lg
                   focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500
                   disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200
                   placeholder:text-slate-400 min-h-[100px]"
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        onKeyDown={onKeyDown}
        className="px-4 py-3 border border-slate-200 rounded-lg
                   focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500
                   disabled:bg-slate-50 disabled:text-slate-500 transition-all duration-200
                   placeholder:text-slate-400"
      />
    )}
  </div>
);

export const Modal: React.FC<{ isOpen: boolean; onClose: () => void; children: React.ReactNode; title: string }> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-center justify-between p-5 border-b sticky top-0 bg-white z-10">
          <h2 className="text-lg font-bold text-slate-800">{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};
