import React, { useEffect, useState } from "react";
import axios from "axios";

// Types
interface StudentIntersed {
  id?: string;
  etudiant: string;
  cv?: string;
}

interface StudentListIntersedProps {
  title?: string;
  emptyMessage?: string;
  onViewStudentProfile?: (student: StudentIntersed) => void;
}

const StudentListIntersed: React.FC<StudentListIntersedProps> = ({
 
}) => {
  // const { idoffre } = useParams<{ idoffre: string }>();
  const idoffre = "1"; // Pour la démo
  const url =  (import.meta as any).env?.VITE_HOST ?? '';
  const [students, setStudents] = useState<StudentIntersed[]>([]);
  const [loading, setLoading] = useState(true);

  const handleStudents = async () => {
    try {
      const response = await axios.get(`${url}/offresEtudiant/${idoffre}/` , {
        headers: { 'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`

         }
      });
      console.log(response.data);
      setStudents(response.data);
      
    } catch (error) {
      console.error('Erreur lors de la récupération des étudiants intéressés:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleStudents();
  }, [idoffre]);

  const handleViewCV = (student: StudentIntersed) => {
    if (student.cv) {
      window.open(student.cv, '_blank');
    }
  };

  // const handleViewProfile = (student: StudentIntersed) => {
  //   if (onViewStudentProfile) {
  //     onViewStudentProfile(student);
  //   }
  // };

  // const getInitials = (nom: string) => {
  //   const parts = nom.split(' ');
  //   if (parts.length >= 2) {
  //     return parts[0][0] + parts[1][0];
  //   }
  //   return nom.substring(0, 2).toUpperCase();
  // };

  return (
    <div className="w-full">
      {/* En-tête */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">{}</h2>
        {!loading && students.length > 0 && (
          <p className="text-sm text-slate-600 mt-1">
            {students.length} étudiant{students.length !== 1 ? 's' : ''} intéressé{students.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {/* Tableau */}
      {loading ? (
        <div className="text-center py-12 text-slate-500">
          <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mr-3"></div>
            <span>Chargement des étudiants...</span>
          </div>
        </div>
      ) : students.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          <svg className="mx-auto h-12 w-12 text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          {/* <p className="text-lg font-medium">{emptyMessage}</p> */}
        </div>
      ) : (
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Nom
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  CV
                </th>
                <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {students.map((student, index) => (
                <tr key={student.id || index} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {/* <div className="h-10 w-10 flex-shrink-0"> */}
                        {/* <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {getInitials(student.etudiant)}
                          </span>
                        </div> */}
                      {/* </div> */}
                      <div className="ml-4">
                        <div className="text-sm font-semibold text-slate-900">
                          {student.etudiant}
                        </div>
                        {/* {student.cv && (
                          <div className="text-xs text-green-600 flex items-center mt-0.5">
                            <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            CV disponible
                          </div>
                        )} */}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <div className="flex justify-end gap-2">
                      {/* {student.cv && ( */}
                        <button
                          onClick={() => handleViewCV(student)}
                          className="inline-flex items-center px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium text-sm"
                        >
                          <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          CV
                        </button>
                        </div>
                      {/* )} */}
                      </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => {}}
                        className="inline-flex items-center px-3 py-1.5 bg-slate-600 text-white rounded-md hover:bg-slate-700 transition-colors font-medium text-sm"
                      >
                        <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Profil
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentListIntersed;