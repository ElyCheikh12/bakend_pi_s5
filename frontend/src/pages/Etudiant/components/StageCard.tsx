/**
 * Composant Card pour afficher un stage
 */
import React from 'react';
import {
  Briefcase,
  Calendar,
  Building2,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react';

export interface Stage {
  id: number;
  entreprise_nom: string;
  statut: 'En attente' | 'En cours' | 'Terminé' | 'Archivé';
  date_debut?: string;
  date_fin?: string;
  noteEntreprise?: number;
  noteJury?: number;
  noteFinale?: number;
  convention?: {
    fichier: string;
    estSignee: boolean;
  };
  attestation?: {
    fichier: string;
    dateDepot: string;
  };
}

interface StageCardProps {
  stage: Stage;
  onView?: (stage: Stage) => void;
  onUploadDocument?: (stageId: number, type: 'convention' | 'attestation') => void;
}

const StageCard: React.FC<StageCardProps> = ({
  stage,
  onView,
  onUploadDocument,
}) => {
  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'En attente':
        return 'bg-yellow-100 text-yellow-800';
      case 'En cours':
        return 'bg-blue-100 text-blue-800';
      case 'Terminé':
        return 'bg-green-100 text-green-800';
      case 'Archivé':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (statut: string) => {
    switch (statut) {
      case 'En attente':
        return <Clock className="w-4 h-4" />;
      case 'En cours':
        return <Clock className="w-4 h-4" />;
      case 'Terminé':
        return <CheckCircle className="w-4 h-4" />;
      case 'Archivé':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <XCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-blue-500">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              {stage.entreprise_nom}
            </h3>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(
                stage.statut
              )}`}
            >
              {getStatusIcon(stage.statut)}
              {stage.statut}
            </span>
          </div>
        </div>

        {onView && (
          <button
            onClick={() => onView(stage)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Voir les détails"
          >
            <FileText className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Documents */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Convention:</span>
          {stage.convention ? (
            <span className="flex items-center gap-1 text-green-600">
              <CheckCircle className="w-4 h-4" />
              {stage.convention.estSignee ? 'Signée' : 'Déposée'}
            </span>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-red-600">Manquante</span>
              {onUploadDocument && (
                <button
                  onClick={() => onUploadDocument(stage.id, 'convention')}
                  className="text-blue-600 hover:text-blue-800 text-xs underline"
                >
                  Uploader
                </button>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Attestation:</span>
          {stage.attestation ? (
            <span className="flex items-center gap-1 text-green-600">
              <CheckCircle className="w-4 h-4" />
              Déposée
            </span>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-red-600">Manquante</span>
              {onUploadDocument && (
                <button
                  onClick={() => onUploadDocument(stage.id, 'attestation')}
                  className="text-blue-600 hover:text-blue-800 text-xs underline"
                >
                  Uploader
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Notes */}
      {(stage.noteEntreprise || stage.noteJury || stage.noteFinale) && (
        <div className="border-t pt-4 mt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Notes:</h4>
          <div className="grid grid-cols-3 gap-2 text-sm">
            {stage.noteEntreprise !== undefined && (
              <div>
                <span className="text-gray-600">Entreprise:</span>
                <span className="ml-2 font-semibold">{stage.noteEntreprise}/20</span>
              </div>
            )}
            {stage.noteJury !== undefined && (
              <div>
                <span className="text-gray-600">Jury:</span>
                <span className="ml-2 font-semibold">{stage.noteJury}/20</span>
              </div>
            )}
            {stage.noteFinale !== undefined && (
              <div>
                <span className="text-gray-600">Finale:</span>
                <span className="ml-2 font-semibold text-blue-600">
                  {stage.noteFinale}/20
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StageCard;
