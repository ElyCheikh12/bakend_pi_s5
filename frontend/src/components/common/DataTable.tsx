// /**
//  * Composant Tableau de données réutilisable avec filtres, tri et pagination
//  * Utilise Material UI et Tailwind CSS pour un style moderne et responsive
//  */
// import React, { useState, useMemo, useCallback } from 'react';
// import {
//   Search,
//   ChevronUp,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   ChevronsLeft,
//   ChevronsRight,
//   X,
//   Filter,
//   ArrowUpDown,
// } from 'lucide-react';

// export interface Column<T> {
//   key: string;
//   label: string;
//   sortable?: boolean;
//   filterable?: boolean;
//   render?: (value: any, row: T) => React.ReactNode;
//   width?: string;
//   align?: 'left' | 'center' | 'right';
// }

// export interface DataTableProps<T extends Record<string, any>> {
//   data: T[];
//   columns: Column<T>[];
//   loading?: boolean;
//   pagination?: {
//     currentPage: number;
//     totalPages: number;
//     totalItems: number;
//     pageSize: number;
//     onPageChange: (page: number) => void;
//     onPageSizeChange?: (size: number) => void;
//   };
//   onRowClick?: (row: T) => void;
//   emptyMessage?: string;
//   searchable?: boolean;
//   searchPlaceholder?: string;
//   onSearch?: (query: string) => void;
//   className?: string;
//   stickyHeader?: boolean;
//   striped?: boolean;
//   hoverable?: boolean;
// }

// function DataTable<T extends Record<string, any>>({
//   data,
//   columns,
//   loading = false,
//   pagination,
//   onRowClick,
//   emptyMessage = 'Aucune donnée disponible',
//   searchable = true,
//   searchPlaceholder = 'Rechercher...',
//   onSearch,
//   className = '',
//   stickyHeader = true,
//   striped = true,
//   hoverable = true,
// }: DataTableProps<T>) {
//   const [sortConfig, setSortConfig] = useState<{
//     key: string;
//     direction: 'asc' | 'desc';
//   } | null>(null);

//   const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
//   const [showFilters, setShowFilters] = useState<Record<string, boolean>>({});
//   const [globalSearch, setGlobalSearch] = useState('');

//   // Fonction de tri
//   const handleSort = useCallback((key: string) => {
//     setSortConfig((prev) => {
//       if (prev?.key === key) {
//         return {
//           key,
//           direction: prev.direction === 'asc' ? 'desc' : 'asc',
//         };
//       }
//       return { key, direction: 'asc' };
//     });
//   }, []);

//   // Fonction de filtrage par colonne
//   const handleFilterChange = useCallback((key: string, value: string) => {
//     setColumnFilters((prev) => ({
//       ...prev,
//       [key]: value,
//     }));
//   }, []);

//   // Fonction pour afficher/masquer le filtre d'une colonne
//   const toggleColumnFilter = useCallback((key: string) => {
//     setShowFilters((prev) => ({
//       ...prev,
//       [key]: !prev[key],
//     }));
//   }, []);

//   // Fonction de recherche globale
//   const handleGlobalSearch = useCallback(
//     (query: string) => {
//       setGlobalSearch(query);
//       if (onSearch) {
//         onSearch(query);
//       }
//     },
//     [onSearch]
//   );

//   // Données filtrées et triées
//   const processedData = useMemo(() => {
//     let result = [...data];

//     // Application des filtres par colonne
//     Object.entries(columnFilters).forEach(([key, value]) => {
//       if (value) {
//         result = result.filter((row) => {
//           const cellValue = row[key];
//           if (cellValue === null || cellValue === undefined) return false;
//           return String(cellValue)
//             .toLowerCase()
//             .includes(value.toLowerCase());
//         });
//       }
//     });

//     // Application de la recherche globale
//     if (globalSearch) {
//       result = result.filter((row) => {
//         return columns.some((col) => {
//           const cellValue = row[col.key];
//           if (cellValue === null || cellValue === undefined) return false;
//           return String(cellValue)
//             .toLowerCase()
//             .includes(globalSearch.toLowerCase());
//         });
//       });
//     }

//     // Application du tri
//     if (sortConfig) {
//       result.sort((a, b) => {
//         const aValue = a[sortConfig.key];
//         const bValue = b[sortConfig.key];

//         if (aValue === null || aValue === undefined) return 1;
//         if (bValue === null || bValue === undefined) return -1;

//         const aStr = String(aValue).toLowerCase();
//         const bStr = String(bValue).toLowerCase();

//         if (sortConfig.direction === 'asc') {
//           return aStr.localeCompare(bStr);
//         } else {
//           return bStr.localeCompare(aStr);
//         }
//       });
//     }

//     return result;
//   }, [data, columnFilters, globalSearch, sortConfig, columns]);

//   // Rendu de l'icône de tri
//   const renderSortIcon = (columnKey: string) => {
//     if (!sortConfig || sortConfig.key !== columnKey) {
//       return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
//     }
//     return sortConfig.direction === 'asc' ? (
//       <ChevronUp className="w-4 h-4 text-blue-600" />
//     ) : (
//       <ChevronDown className="w-4 h-4 text-blue-600" />
//     );
//   };

//   return (
//     <div className={`bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden ${className}`}>
//       {/* Barre de recherche globale */}
//       {searchable && (
//         <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//             <input
//               type="text"
//               placeholder={searchPlaceholder}
//               value={globalSearch}
//               onChange={(e) => handleGlobalSearch(e.target.value)}
//               className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all hover:border-gray-400"
//               disabled={loading}
//             />
//           </div>
//         </div>
//       )}

//       {/* Tableau */}
//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead
//             className={`bg-gray-50 ${
//               stickyHeader ? 'sticky top-0 z-10' : ''
//             }`}
//           >
//             <tr>
//               {columns.map((column) => (
//                 <th
//                   key={column.key}
//                   className={`px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider ${
//                     column.sortable ? 'cursor-pointer hover:bg-gray-100' : ''
//                   }`}
//                   style={{ width: column.width }}
//                   onClick={() => column.sortable && handleSort(column.key)}
//                 >
//                   <div className="flex items-center justify-between gap-2">
//                     <span>{column.label}</span>
//                     <div className="flex items-center gap-1">
//                       {column.sortable && renderSortIcon(column.key)}
//                       {column.filterable && (
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             toggleColumnFilter(column.key);
//                           }}
//                           className={`p-1 rounded hover:bg-gray-200 transition-colors ${
//                             showFilters[column.key] || columnFilters[column.key]
//                               ? 'text-blue-600'
//                               : 'text-gray-400'
//                           }`}
//                           title="Filtrer cette colonne"
//                         >
//                           <Filter className="w-3.5 h-3.5" />
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                   {/* Champ de filtre pour cette colonne */}
//                   {column.filterable && showFilters[column.key] && (
//                     <div className="mt-2">
//                       <div className="relative">
//                         <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-3.5 h-3.5" />
//                         <input
//                           type="text"
//                           placeholder={`Filtrer ${column.label.toLowerCase()}...`}
//                           value={columnFilters[column.key] || ''}
//                           onChange={(e) =>
//                             handleFilterChange(column.key, e.target.value)
//                           }
//                           className="w-full pl-8 pr-8 py-1.5 text-xs bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent outline-none"
//                           onClick={(e) => e.stopPropagation()}
//                         />
//                         {columnFilters[column.key] && (
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               handleFilterChange(column.key, '');
//                             }}
//                             className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                           >
//                             <X className="w-3.5 h-3.5" />
//                           </button>
//                         )}
//                       </div>
//                     </div>
//                   )}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {loading ? (
//               <tr>
//                 <td
//                   colSpan={columns.length}
//                   className="px-6 py-12 text-center"
//                 >
//                   <div className="flex flex-col items-center justify-center">
//                     <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4"></div>
//                     <p className="text-gray-600">Chargement des données...</p>
//                   </div>
//                 </td>
//               </tr>
//             ) : processedData.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={columns.length}
//                   className="px-6 py-12 text-center"
//                 >
//                   <div className="flex flex-col items-center justify-center">
//                     <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
//                       <Search className="w-8 h-8 text-gray-400" />
//                     </div>
//                     <h3 className="text-lg font-semibold text-gray-700 mb-2">
//                       Aucune donnée trouvée
//                     </h3>
//                     <p className="text-gray-500 max-w-md">
//                       {emptyMessage}
//                     </p>
//                   </div>
//                 </td>
//               </tr>
//             ) : (
//               processedData.map((row, index) => (
//                 <tr
//                   key={index}
//                   className={`
//                     ${striped && index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
//                     ${hoverable ? 'hover:bg-blue-50 transition-colors duration-150' : ''}
//                     ${onRowClick ? 'cursor-pointer' : ''}
//                   `}
//                   onClick={() => onRowClick && onRowClick(row)}
//                 >
//                   {columns.map((column) => {
//                     const value = row[column.key];
//                     const align = column.align || 'left';
//                     return (
//                       <td
//                         key={column.key}
//                         className={`px-6 py-4 whitespace-nowrap text-sm text-gray-900`}
//                         style={{ textAlign: align }}
//                       >
//                         {column.render
//                           ? column.render(value, row)
//                           : value !== null && value !== undefined
//                           ? String(value)
//                           : '-'}
//                       </td>
//                     );
//                   })}
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       {pagination && pagination.totalPages > 1 && (
//         <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//             <div className="flex items-center gap-4">
//               <div className="text-sm text-gray-700">
//                 <span className="font-medium">Résultats :</span>{' '}
//                 {(pagination.currentPage - 1) * pagination.pageSize + 1} -{' '}
//                 {Math.min(
//                   pagination.currentPage * pagination.pageSize,
//                   pagination.totalItems
//                 )}{' '}
//                 sur {pagination.totalItems}
//               </div>
//               {pagination.onPageSizeChange && (
//                 <div className="flex items-center gap-2">
//                   <span className="text-sm text-gray-600">Par page:</span>
//                   <select
//                     value={pagination.pageSize}
//                     onChange={(e) =>
//                       pagination.onPageSizeChange?.(Number(e.target.value))
//                     }
//                     className="px-2 py-1 bg-white border border-gray-300 rounded text-gray-900 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
//                     disabled={loading}
//                   >
//                     <option value="5">5</option>
//                     <option value="10">10</option>
//                     <option value="20">20</option>
//                     <option value="50">50</option>
//                     <option value="100">100</option>
//                   </select>
//                 </div>
//               )}
//             </div>

//             <div className="flex items-center gap-1">
//               {/* Première page */}
//               <button
//                 onClick={() => pagination.onPageChange(1)}
//                 disabled={pagination.currentPage === 1 || loading}
//                 className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
//                 title="Première page"
//               >
//                 <ChevronsLeft className="w-4 h-4" />
//               </button>

//               {/* Page précédente */}
//               <button
//                 onClick={() =>
//                   pagination.onPageChange(pagination.currentPage - 1)
//                 }
//                 disabled={pagination.currentPage === 1 || loading}
//                 className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
//                 title="Page précédente"
//               >
//                 <ChevronLeft className="w-4 h-4" />
//               </button>

//               {/* Numéros de page */}
//               {(() => {
//                 const pages = [];
//                 const maxVisible = 5;
//                 let start = Math.max(
//                   1,
//                   pagination.currentPage - Math.floor(maxVisible / 2)
//                 );
//                 let end = Math.min(
//                   pagination.totalPages,
//                   start + maxVisible - 1
//                 );

//                 if (end - start + 1 < maxVisible) {
//                   start = Math.max(1, end - maxVisible + 1);
//                 }

//                 for (let i = start; i <= end; i++) {
//                   pages.push(
//                     <button
//                       key={i}
//                       onClick={() => pagination.onPageChange(i)}
//                       disabled={loading}
//                       className={`min-w-[40px] px-3 py-2 border text-sm transition-colors ${
//                         pagination.currentPage === i
//                           ? 'bg-blue-600 text-white border-blue-600'
//                           : 'border-gray-300 hover:bg-gray-50'
//                       }`}
//                     >
//                       {i}
//                     </button>
//                   );
//                 }

//                 if (start > 1) {
//                   pages.unshift(
//                     <span key="start-ellipsis" className="px-2 text-gray-500">
//                       ...
//                     </span>
//                   );
//                 }

//                 if (end < pagination.totalPages) {
//                   pages.push(
//                     <span key="end-ellipsis" className="px-2 text-gray-500">
//                       ...
//                     </span>
//                   );
//                 }

//                 return pages;
//               })()}

//               {/* Page suivante */}
//               <button
//                 onClick={() =>
//                   pagination.onPageChange(pagination.currentPage + 1)
//                 }
//                 disabled={
//                   pagination.currentPage === pagination.totalPages || loading
//                 }
//                 className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
//                 title="Page suivante"
//               >
//                 <ChevronRight className="w-4 h-4" />
//               </button>

//               {/* Dernière page */}
//               <button
//                 onClick={() => pagination.onPageChange(pagination.totalPages)}
//                 disabled={
//                   pagination.currentPage === pagination.totalPages || loading
//                 }
//                 className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
//                 title="Dernière page"
//               >
//                 <ChevronsRight className="w-4 h-4" />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default DataTable;


/**
 * Composant Tableau de données réutilisable avec filtres, tri et pagination
 * Utilise Material UI et Tailwind CSS pour un style moderne et responsive
 */
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  Search,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X,
  Filter,
  ArrowUpDown,
  ChevronDown as ChevronDownIcon,
} from 'lucide-react';

export interface Column<T> {
  key: string;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  filterType?: 'text' | 'select' | 'date' | 'number';
  filterOptions?: { value: string; label: string }[];
  render?: (value: any, row: T) => React.ReactNode;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export interface DataTableProps<T extends Record<string, any>> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onPageSizeChange?: (size: number) => void;
  };
  onRowClick?: (row: T) => void;
  emptyMessage?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  onColumnFilter?: (filters: Record<string, string>) => void;
  className?: string;
  stickyHeader?: boolean;
  striped?: boolean;
  hoverable?: boolean;
}

function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  pagination,
  onRowClick,
  emptyMessage = 'Aucune donnée disponible',
  searchable = true,
  searchPlaceholder = 'Rechercher...',
  onSearch,
  onColumnFilter,
  className = '',
  stickyHeader = true,
  striped = true,
  hoverable = true,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: 'asc' | 'desc';
  } | null>(null);

  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
  const [showFilters, setShowFilters] = useState<Record<string, boolean>>({});
  const [globalSearch, setGlobalSearch] = useState('');

  // Fonction de tri
  const handleSort = useCallback((key: string) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        return {
          key,
          direction: prev.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      return { key, direction: 'asc' };
    });
  }, []);

  // Fonction de filtrage par colonne
  const handleFilterChange = useCallback((key: string, value: string) => {
    const newFilters = {
      ...columnFilters,
      [key]: value,
    };
    
    // Si la valeur est vide, supprimer le filtre
    if (!value.trim()) {
      delete newFilters[key];
    }
    
    setColumnFilters(newFilters);
    
    // Notifier le parent si nécessaire
    if (onColumnFilter) {
      onColumnFilter(newFilters);
    }
  }, [columnFilters, onColumnFilter]);

  // Fonction pour afficher/masquer le filtre d'une colonne
  const toggleColumnFilter = useCallback((key: string) => {
    setShowFilters(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  // Fermer tous les filtres
  const closeAllFilters = useCallback(() => {
    setShowFilters({});
  }, []);

  // Réinitialiser tous les filtres
  const resetAllFilters = useCallback(() => {
    setColumnFilters({});
    setGlobalSearch('');
    if (onSearch) onSearch('');
    if (onColumnFilter) onColumnFilter({});
  }, [onSearch, onColumnFilter]);

  // Fermer les filtres quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.data-table-filter')) {
        closeAllFilters();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [closeAllFilters]);

  // Fonction de recherche globale
  const handleGlobalSearch = useCallback(
    (query: string) => {
      setGlobalSearch(query);
      if (onSearch) {
        onSearch(query);
      }
    },
    [onSearch]
  );

  // Obtenir les options de filtre uniques pour une colonne
  const getFilterOptions = useCallback((columnKey: string): { value: string; label: string }[] => {
    const uniqueValues = new Set<string>();
    
    data.forEach(row => {
      const value = row[columnKey];
      if (value !== null && value !== undefined && value !== '') {
        uniqueValues.add(String(value));
      }
    });
    
    return Array.from(uniqueValues).sort().map(value => ({
      value,
      label: value,
    }));
  }, [data]);

  // Données filtrées et triées
  const processedData = useMemo(() => {
    let result = [...data];

    // Application des filtres par colonne
    Object.entries(columnFilters).forEach(([key, value]) => {
      if (value && value.trim()) {
        result = result.filter((row) => {
          const cellValue = row[key];
          if (cellValue === null || cellValue === undefined) return false;
          
          // Pour les valeurs booléennes
          if (typeof cellValue === 'boolean') {
            return String(cellValue) === value;
          }
          
          return String(cellValue)
            .toLowerCase()
            .includes(value.toLowerCase());
        });
      }
    });

    // Application de la recherche globale
    if (globalSearch) {
      result = result.filter((row) => {
        return columns.some((col) => {
          const cellValue = row[col.key];
          if (cellValue === null || cellValue === undefined) return false;
          return String(cellValue)
            .toLowerCase()
            .includes(globalSearch.toLowerCase());
        });
      });
    }

    // Application du tri
    if (sortConfig) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        const aStr = String(aValue).toLowerCase();
        const bStr = String(bValue).toLowerCase();

        if (sortConfig.direction === 'asc') {
          return aStr.localeCompare(bStr);
        } else {
          return bStr.localeCompare(aStr);
        }
      });
    }

    return result;
  }, [data, columnFilters, globalSearch, sortConfig, columns]);

  // Rendu de l'icône de tri
  const renderSortIcon = (columnKey: string) => {
    if (!sortConfig || sortConfig.key !== columnKey) {
      return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ChevronUp className="w-4 h-4 text-blue-600" />
    ) : (
      <ChevronDown className="w-4 h-4 text-blue-600" />
    );
  };

  // Rendu du filtre pour une colonne
  const renderColumnFilter = (column: Column<T>) => {
    if (!column.filterable || !showFilters[column.key]) return null;

    const filterValue = columnFilters[column.key] || '';
    const filterOptions = column.filterOptions || getFilterOptions(column.key);

    return (
      <div className="mt-2 absolute left-0 right-0 z-20 bg-white shadow-lg rounded-md border border-gray-200 p-3 data-table-filter">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Filtrer par {column.label}
          </span>
          <button
            onClick={() => toggleColumnFilter(column.key)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        {column.filterType === 'select' && filterOptions.length > 0 ? (
          <div className="space-y-2">
            <select
              value={filterValue}
              onChange={(e) => handleFilterChange(column.key, e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="">Tous</option>
              {filterOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {filterValue && (
              <button
                onClick={() => handleFilterChange(column.key, '')}
                className="w-full px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
              >
                Effacer le filtre
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder={`Rechercher dans ${column.label.toLowerCase()}...`}
                value={filterValue}
                onChange={(e) => handleFilterChange(column.key, e.target.value)}
                className="w-full pl-10 pr-10 py-2 text-sm bg-white border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent outline-none"
              />
              {filterValue && (
                <button
                  onClick={() => handleFilterChange(column.key, '')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Compter les filtres actifs
  const activeFilterCount = Object.keys(columnFilters).filter(key => columnFilters[key]).length;

  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden ${className}`}>
      {/* Barre de recherche et filtres */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Barre de recherche globale */}
          {searchable && (
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={globalSearch}
                  onChange={(e) => handleGlobalSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all hover:border-gray-400"
                  disabled={loading}
                />
              </div>
            </div>
          )}

          {/* Boutons d'action pour les filtres */}
          <div className="flex items-center gap-2">
            {/* Bouton pour réinitialiser tous les filtres */}
            {(globalSearch || activeFilterCount > 0) && (
              <button
                onClick={resetAllFilters}
                className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all disabled:opacity-50"
                disabled={loading}
                title="Réinitialiser tous les filtres"
              >
                <X className="w-4 h-4" />
                Réinitialiser
                {(globalSearch || activeFilterCount > 0) && (
                  <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">
                    {activeFilterCount + (globalSearch ? 1 : 0)}
                  </span>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Indicateurs de filtres actifs */}
        {(globalSearch || activeFilterCount > 0) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {globalSearch && (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-100 text-blue-800 rounded-md">
                <span className="font-medium">Recherche:</span>
                <span className="truncate max-w-xs">{globalSearch}</span>
                <button
                  onClick={() => handleGlobalSearch('')}
                  className="ml-1 text-blue-600 hover:text-blue-800"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            
            {Object.entries(columnFilters).map(([key, value]) => {
              if (!value) return null;
              const column = columns.find(col => col.key === key);
              if (!column) return null;
              
              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-sm bg-green-100 text-green-800 rounded-md"
                >
                  <span className="font-medium">{column.label}:</span>
                  <span className="truncate max-w-xs">{value}</span>
                  <button
                    onClick={() => handleFilterChange(key, '')}
                    className="ml-1 text-green-600 hover:text-green-800"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead
            className={`bg-gray-50 ${
              stickyHeader ? 'sticky top-0 z-10' : ''
            }`}
          >
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider relative ${
                    column.sortable ? 'cursor-pointer hover:bg-gray-100' : ''
                  }`}
                  style={{ width: column.width }}
                  onClick={(e) => {
                    if (column.sortable) {
                      handleSort(column.key);
                    }
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span>{column.label}</span>
                    <div className="flex items-center gap-1">
                      {column.sortable && renderSortIcon(column.key)}
                      {column.filterable && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleColumnFilter(column.key);
                          }}
                          className={`p-1.5 rounded hover:bg-gray-200 transition-colors data-table-filter ${
                            showFilters[column.key] || columnFilters[column.key]
                              ? 'text-blue-600 bg-blue-50'
                              : 'text-gray-400'
                          }`}
                          title={`Filtrer par ${column.label}`}
                        >
                          <div className="relative">
                            <Filter className="w-4 h-4" />
                            {columnFilters[column.key] && (
                              <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-600 rounded-full"></div>
                            )}
                          </div>
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {/* Filtre pour cette colonne */}
                  {showFilters[column.key] && (
                    <div className="absolute top-full left-0 right-0 mt-1 z-30">
                      {renderColumnFilter(column)}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-12 text-center"
                >
                  <div className="flex flex-col items-center justify-center">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4"></div>
                    <p className="text-gray-600">Chargement des données...</p>
                  </div>
                </td>
              </tr>
            ) : processedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-12 text-center"
                >
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                      <Search className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      Aucune donnée trouvée
                    </h3>
                    <p className="text-gray-500 max-w-md mb-4">
                      {emptyMessage}
                    </p>
                    {(globalSearch || activeFilterCount > 0) && (
                      <button
                        onClick={resetAllFilters}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Réinitialiser les filtres
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              processedData.map((row, index) => (
                <tr
                  key={index}
                  className={`
                    ${striped && index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                    ${hoverable ? 'hover:bg-blue-50 transition-colors duration-150' : ''}
                    ${onRowClick ? 'cursor-pointer' : ''}
                  `}
                  onClick={() => onRowClick && onRowClick(row)}
                >
                  {columns.map((column) => {
                    const value = row[column.key];
                    const align = column.align || 'left';
                    return (
                      <td
                        key={column.key}
                        className={`px-6 py-4 whitespace-nowrap text-sm text-gray-900`}
                        style={{ textAlign: align }}
                      >
                        {column.render
                          ? column.render(value, row)
                          : value !== null && value !== undefined
                          ? String(value)
                          : '-'}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-700">
                <span className="font-medium">Résultats :</span>{' '}
                {(pagination.currentPage - 1) * pagination.pageSize + 1} -{' '}
                {Math.min(
                  pagination.currentPage * pagination.pageSize,
                  pagination.totalItems
                )}{' '}
                sur {pagination.totalItems}
              </div>
              {pagination.onPageSizeChange && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Par page:</span>
                  <select
                    value={pagination.pageSize}
                    onChange={(e) =>
                      pagination.onPageSizeChange?.(Number(e.target.value))
                    }
                    className="px-2 py-1 bg-white border border-gray-300 rounded text-gray-900 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                    disabled={loading}
                  >
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1">
              {/* Première page */}
              <button
                onClick={() => pagination.onPageChange(1)}
                disabled={pagination.currentPage === 1 || loading}
                className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                title="Première page"
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>

              {/* Page précédente */}
              <button
                onClick={() =>
                  pagination.onPageChange(pagination.currentPage - 1)
                }
                disabled={pagination.currentPage === 1 || loading}
                className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                title="Page précédente"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Numéros de page */}
              {(() => {
                const pages = [];
                const maxVisible = 5;
                let start = Math.max(
                  1,
                  pagination.currentPage - Math.floor(maxVisible / 2)
                );
                let end = Math.min(
                  pagination.totalPages,
                  start + maxVisible - 1
                );

                if (end - start + 1 < maxVisible) {
                  start = Math.max(1, end - maxVisible + 1);
                }

                for (let i = start; i <= end; i++) {
                  pages.push(
                    <button
                      key={i}
                      onClick={() => pagination.onPageChange(i)}
                      disabled={loading}
                      className={`min-w-[40px] px-3 py-2 border text-sm transition-colors ${
                        pagination.currentPage === i
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {i}
                    </button>
                  );
                }

                if (start > 1) {
                  pages.unshift(
                    <span key="start-ellipsis" className="px-2 text-gray-500">
                      ...
                    </span>
                  );
                }

                if (end < pagination.totalPages) {
                  pages.push(
                    <span key="end-ellipsis" className="px-2 text-gray-500">
                      ...
                    </span>
                  );
                }

                return pages;
              })()}

              {/* Page suivante */}
              <button
                onClick={() =>
                  pagination.onPageChange(pagination.currentPage + 1)
                }
                disabled={
                  pagination.currentPage === pagination.totalPages || loading
                }
                className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                title="Page suivante"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Dernière page */}
              <button
                onClick={() => pagination.onPageChange(pagination.totalPages)}
                disabled={
                  pagination.currentPage === pagination.totalPages || loading
                }
                className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
                title="Dernière page"
              >
                <ChevronsRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataTable;