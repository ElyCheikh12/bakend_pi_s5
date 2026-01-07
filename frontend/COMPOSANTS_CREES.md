# 📦 Composants Créés - Documentation

## 🎯 Vue d'ensemble

Des composants réutilisables ont été créés dans les dossiers `AdminComponnents/components/` et `EtudiantComponnents/components/` pour améliorer la modularité et la réutilisabilité du code.

## 📁 Structure des Composants

```
frontend/
├── AdminComponnents/
│   └── components/
│       ├── StudentCard.tsx          # Card pour afficher un étudiant
│       ├── StudentTable.tsx         # Table pour liste d'étudiants
│       ├── StudentFilters.tsx       # Composant de filtres
│       └── Pagination.tsx           # Pagination réutilisable
│
└── EtudiantComponnents/
    └── components/
        ├── ProfileSection.tsx       # Section de profil réutilisable
        ├── ExperienceCard.tsx       # Card pour expérience
        └── StageCard.tsx            # Card pour stage
```

## 🔧 Composants Admin

### 1. StudentCard (`AdminComponnents/components/StudentCard.tsx`)

**Description :** Composant Card pour afficher les informations d'un étudiant de manière visuelle.

**Props :**
- `student: Student` - Données de l'étudiant
- `onView?: (student: Student) => void` - Callback pour voir les détails
- `onSelect?: (studentId: string, selected: boolean) => void` - Callback pour sélection
- `isSelected?: boolean` - État de sélection
- `showCheckbox?: boolean` - Afficher la checkbox

**Utilisation :**
```tsx
import StudentCard from './components/StudentCard';

<StudentCard
  student={student}
  onView={(student) => console.log(student)}
  onSelect={(id, selected) => handleSelect(id, selected)}
  isSelected={selectedIds.has(student.id)}
  showCheckbox={true}
/>
```

### 2. StudentTable (`AdminComponnents/components/StudentTable.tsx`)

**Description :** Tableau pour afficher une liste d'étudiants avec tri et sélection.

**Props :**
- `students: Student[]` - Liste des étudiants
- `onView?: (student: Student) => void` - Callback pour voir les détails
- `onSelect?: (studentId: string, selected: boolean) => void` - Callback pour sélection
- `selectedIds?: Set<string>` - IDs sélectionnés
- `sortBy?: string` - Champ de tri actuel
- `sortOrder?: 'asc' | 'desc'` - Ordre de tri
- `onSort?: (field: string) => void` - Callback pour trier

**Utilisation :**
```tsx
import StudentTable from './components/StudentTable';

<StudentTable
  students={students}
  onView={handleViewStudent}
  onSelect={handleSelectStudent}
  selectedIds={selectedIds}
  sortBy={sortBy}
  sortOrder={sortOrder}
  onSort={handleSort}
/>
```

### 3. StudentFilters (`AdminComponnents/components/StudentFilters.tsx`)

**Description :** Composant de filtres pour les étudiants avec recherche, niveau, stage, et spécialité.

**Props :**
- `filters: StudentFilters` - État des filtres
- `onFilterChange: (filters: StudentFilters) => void` - Callback de changement
- `onReset: () => void` - Callback pour réinitialiser
- `specialites?: string[]` - Liste des spécialités disponibles

**Interface StudentFilters :**
```tsx
interface StudentFilters {
  search: string;
  level: string;
  stage: string;
  specialite: string;
}
```

**Utilisation :**
```tsx
import StudentFilters, { StudentFilters as FiltersType } from './components/StudentFilters';

const [filters, setFilters] = useState<FiltersType>({
  search: '',
  level: '',
  stage: '',
  specialite: '',
});

<StudentFilters
  filters={filters}
  onFilterChange={setFilters}
  onReset={() => setFilters({ search: '', level: '', stage: '', specialite: '' })}
  specialites={['GI', 'GL', 'SI']}
/>
```

### 4. Pagination (`AdminComponnents/components/Pagination.tsx`)

**Description :** Composant de pagination réutilisable avec navigation et changement de taille de page.

**Props :**
- `currentPage: number` - Page actuelle
- `totalPages: number` - Nombre total de pages
- `pageSize: number` - Taille de page actuelle
- `totalItems: number` - Nombre total d'éléments
- `onPageChange: (page: number) => void` - Callback de changement de page
- `onPageSizeChange?: (size: number) => void` - Callback de changement de taille
- `pageSizeOptions?: number[]` - Options de taille (défaut: [10, 20, 50, 100])

**Utilisation :**
```tsx
import Pagination from './components/Pagination';

<Pagination
  currentPage={currentPage}
  totalPages={totalPages}
  pageSize={pageSize}
  totalItems={totalItems}
  onPageChange={setCurrentPage}
  onPageSizeChange={setPageSize}
/>
```

## 🎓 Composants Étudiant

### 1. ProfileSection (`EtudiantComponnents/components/ProfileSection.tsx`)

**Description :** Section de profil réutilisable avec mode édition.

**Props :**
- `title: string` - Titre de la section
- `icon?: React.ReactNode` - Icône optionnelle
- `isEditing?: boolean` - Mode édition
- `onEdit?: () => void` - Callback pour éditer
- `onSave?: () => void` - Callback pour sauvegarder
- `onCancel?: () => void` - Callback pour annuler
- `children: React.ReactNode` - Contenu de la section
- `className?: string` - Classes CSS additionnelles

**Utilisation :**
```tsx
import ProfileSection from './components/ProfileSection';
import { User } from 'lucide-react';

<ProfileSection
  title="Informations Personnelles"
  icon={<User className="w-5 h-5" />}
  isEditing={isEditing}
  onEdit={() => setIsEditing(true)}
  onSave={handleSave}
  onCancel={() => setIsEditing(false)}
>
  {/* Contenu de la section */}
</ProfileSection>
```

### 2. ExperienceCard (`EtudiantComponnents/components/ExperienceCard.tsx`)

**Description :** Card pour afficher une expérience professionnelle.

**Props :**
- `experience: Experience` - Données de l'expérience
- `onEdit?: (experience: Experience) => void` - Callback pour éditer
- `onDelete?: (experienceId?: number) => void` - Callback pour supprimer
- `showActions?: boolean` - Afficher les actions (défaut: true)

**Interface Experience :**
```tsx
interface Experience {
  id?: number;
  titre: string;
  description: string;
  date_debut: string;
  date_fin?: string | null;
  current?: boolean;
  entreprise?: string;
}
```

**Utilisation :**
```tsx
import ExperienceCard from './components/ExperienceCard';

<ExperienceCard
  experience={experience}
  onEdit={handleEditExperience}
  onDelete={handleDeleteExperience}
/>
```

### 3. StageCard (`EtudiantComponnents/components/StageCard.tsx`)

**Description :** Card pour afficher un stage avec statut, documents et notes.

**Props :**
- `stage: Stage` - Données du stage
- `onView?: (stage: Stage) => void` - Callback pour voir les détails
- `onUploadDocument?: (stageId: number, type: 'convention' | 'attestation') => void` - Callback pour uploader

**Interface Stage :**
```tsx
interface Stage {
  id: number;
  entreprise_nom: string;
  statut: 'En attente' | 'En cours' | 'Terminé' | 'Archivé';
  date_debut?: string;
  date_fin?: string;
  noteEntreprise?: number;
  noteJury?: number;
  noteFinale?: number;
  convention?: { fichier: string; estSignee: boolean };
  attestation?: { fichier: string; dateDepot: string };
}
```

**Utilisation :**
```tsx
import StageCard from './components/StageCard';

<StageCard
  stage={stage}
  onView={handleViewStage}
  onUploadDocument={handleUploadDocument}
/>
```

## 🎨 Styles et Design

Tous les composants utilisent :
- **Tailwind CSS** pour le styling
- **Lucide React** pour les icônes
- **Design responsive** (mobile-first)
- **Transitions** et **hover effects**
- **Couleurs cohérentes** avec le thème de l'application

## 📝 Exemple d'Intégration Complète

### Page Admin avec tous les composants :

```tsx
import React, { useState } from 'react';
import StudentFilters, { StudentFilters as FiltersType } from './components/StudentFilters';
import StudentTable from './components/StudentTable';
import Pagination from './components/Pagination';

const AdminStudentsPage = () => {
  const [filters, setFilters] = useState<FiltersType>({
    search: '',
    level: '',
    stage: '',
    specialite: '',
  });
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const handleSelect = (id: string, selected: boolean) => {
    const newSelected = new Set(selectedIds);
    if (selected) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedIds(newSelected);
  };

  return (
    <div className="p-6">
      <StudentFilters
        filters={filters}
        onFilterChange={setFilters}
        onReset={() => setFilters({ search: '', level: '', stage: '', specialite: '' })}
      />
      
      <StudentTable
        students={students}
        onSelect={handleSelect}
        selectedIds={selectedIds}
      />
      
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalItems={totalItems}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
};
```

## ✅ Avantages

1. **Réutilisabilité** : Composants utilisables dans plusieurs pages
2. **Maintenabilité** : Code centralisé et facile à modifier
3. **Cohérence** : Design uniforme dans toute l'application
4. **TypeScript** : Typage fort pour éviter les erreurs
5. **Performance** : Composants optimisés et légers

## 🚀 Prochaines Étapes

Ces composants peuvent être utilisés pour refactoriser les pages existantes et améliorer la cohérence de l'interface utilisateur.
