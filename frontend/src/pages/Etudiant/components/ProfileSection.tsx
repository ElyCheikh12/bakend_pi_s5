/**
 * Composant de section de profil réutilisable pour les étudiants
 */
import React from 'react';
import { Edit2, Save, X, User, Mail, GraduationCap, Briefcase } from 'lucide-react';

interface ProfileSectionProps {
  title: string;
  icon?: React.ReactNode;
  isEditing?: boolean;
  onEdit?: () => void;
  onSave?: () => void;
  onCancel?: () => void;
  children: React.ReactNode;
  className?: string;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({
  title,
  icon,
  isEditing = false,
  onEdit,
  onSave,
  onCancel,
  children,
  className = '',
}) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {icon && <div className="text-gray-600">{icon}</div>}
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
        <div className="flex items-center gap-2">
          {!isEditing && onEdit && (
            <button
              onClick={onEdit}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Modifier"
            >
              <Edit2 className="w-5 h-5" />
            </button>
          )}
          {isEditing && (
            <>
              {onSave && (
                <button
                  onClick={onSave}
                  className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  title="Enregistrer"
                >
                  <Save className="w-5 h-5" />
                </button>
              )}
              {onCancel && (
                <button
                  onClick={onCancel}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Annuler"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </>
          )}
        </div>
      </div>
      <div className={isEditing ? 'space-y-4' : ''}>{children}</div>
    </div>
  );
};

export default ProfileSection;
