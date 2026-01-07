/**
 * Composant Card pour afficher une expérience
 */
import React from 'react';
import { Briefcase, Calendar, MapPin, Edit2, Trash2 } from 'lucide-react';

export interface Experience {
  id?: number;
  titre: string;
  description: string;
  date_debut: string;
  date_fin?: string | null;
  current?: boolean;
  entreprise?: string;
}

interface ExperienceCardProps {
  experience: Experience;
  onEdit?: (experience: Experience) => void;
  onDelete?: (experienceId?: number) => void;
  showActions?: boolean;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  onEdit,
  onDelete,
  showActions = true,
}) => {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            <h4 className="text-lg font-semibold text-gray-900">
              {experience.titre}
            </h4>
            {experience.current && (
              <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                En cours
              </span>
            )}
          </div>

          {experience.entreprise && (
            <div className="flex items-center gap-2 mb-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{experience.entreprise}</span>
            </div>
          )}

          <p className="text-gray-700 mb-4">{experience.description}</p>

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>
                {formatDate(experience.date_debut)}
                {experience.date_fin && !experience.current
                  ? ` - ${formatDate(experience.date_fin)}`
                  : experience.current
                  ? ' - Présent'
                  : ''}
              </span>
            </div>
          </div>
        </div>

        {showActions && (onEdit || onDelete) && (
          <div className="flex items-center gap-2 ml-4">
            {onEdit && (
              <button
                onClick={() => onEdit(experience)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Modifier"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(experience.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Supprimer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceCard;
