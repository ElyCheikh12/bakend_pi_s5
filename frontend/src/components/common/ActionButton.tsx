/**
 * Composant de bouton d'action réutilisable avec styles cohérents
 */
import React from 'react';
import { LucideIcon, Loader2 } from 'lucide-react';

export type ActionType = 'view' | 'edit' | 'delete' | 'assign' | 'repair' | 'approve' | 'reject' | 'custom';

interface ActionButtonProps {
  type?: ActionType;
  icon?: LucideIcon;
  label?: string;
  onClick: (e?: React.MouseEvent) => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  type = 'custom',
  icon: Icon,
  label,
  onClick,
  loading = false,
  disabled = false,
  variant,
  size = 'md',
  className = '',
}) => {
  // Déterminer la variante basée sur le type si non spécifiée
  const getVariant = (): 'primary' | 'secondary' | 'danger' | 'success' | 'warning' => {
    if (variant) return variant;
    
    switch (type) {
      case 'view':
        return 'primary';
      case 'edit':
        return 'secondary';
      case 'delete':
        return 'danger';
      case 'assign':
      case 'approve':
        return 'success';
      case 'repair':
        return 'warning';
      case 'reject':
        return 'danger';
      default:
        return 'primary';
    }
  };

  const variantStyles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 hover:text-white',
    secondary: 'bg-green-600 text-white hover:bg-green-700 hover:text-white',
    danger: 'bg-red-600 text-white hover:bg-red-700 hover:text-white',
    success: 'bg-emerald-600 text-white hover:bg-emerald-700 hover:text-white',
    warning: 'bg-amber-600 text-white hover:bg-amber-700 hover:text-white',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const iconSize = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const currentVariant = getVariant();

  return (
    <button
      onClick={onClick}
      disabled={loading || disabled}
      className={`
        inline-flex items-center gap-2 rounded-lg font-medium
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantStyles[currentVariant]}
        ${sizeStyles[size]}
        ${className}
      `}
      title={label}
    >
      {loading ? (
        <Loader2 className={`${iconSize[size]} animate-spin`} />
      ) : Icon ? (
        <Icon className={iconSize[size]} />
      ) : null}
      {label && <span>{label}</span>}
    </button>
  );
};

export default ActionButton;
