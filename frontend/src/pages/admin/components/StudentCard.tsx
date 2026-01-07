/**
 * Composant Card pour afficher un étudiant
 * Réutilisable dans différentes vues
 */
import React from 'react';
import { Eye, Mail, User, Building, GraduationCap } from 'lucide-react';
import type { Student } from '../types';

interface StudentCardProps {
  student: Student;
  onView?: (student: Student) => void;
  onSelect?: (studentId: string, selected: boolean) => void;
  isSelected?: boolean;
  showCheckbox?: boolean;
}

const StudentCard: React.FC<StudentCardProps> = ({
  student,
  onView,
  onSelect,
  isSelected = false,
  showCheckbox = false,
}) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-2 ${
        isSelected ? 'border-blue-500 bg-blue-50' : 'border-transparent'
      }`}
    >
      <div className="flex items-start justify-between">
        {/* Checkbox si nécessaire */}
        {showCheckbox && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={(e) => onSelect?.(student.id.toString(), e.target.checked)}
            className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
        )}

        <div className="flex-1 ml-4">
          {/* Nom et Prénom */}
          <div className="flex items-center gap-2 mb-2">
            <User className="w-5 h-5 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900">
              {student.nom} {student.prenom}
            </h3>
          </div>

          {/* Matricule */}
          <div className="flex items-center gap-2 mb-2 text-sm text-gray-600">
            <GraduationCap className="w-4 h-4" />
            <span>Matricule: {student.matricule}</span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-2 mb-2 text-sm text-gray-600">
            <Mail className="w-4 h-4" />
            <span>{student.email}</span>
          </div>

          {/* Niveau et Spécialité */}
          <div className="flex items-center gap-4 mt-3">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
              {student.niveau}
            </span>
            {student.specialite && (
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                {student.specialite}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        {onView && (
          <button
            onClick={() => onView(student)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Voir les détails"
          >
            <Eye className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default StudentCard;
