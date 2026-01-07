# Composants Communs Réutilisables

Cette documentation décrit les composants réutilisables créés pour uniformiser le style et améliorer l'expérience utilisateur.

## 📊 DataTable

Composant tableau réutilisable avec filtres, tri et pagination.

### Utilisation

```tsx
import DataTable, { Column } from '@/components/common/DataTable';

const columns: Column<YourType>[] = [
  {
    key: 'name',
    label: 'Nom',
    sortable: true,
    filterable: true,
    render: (value, row) => <span>{value}</span>
  },
  // ...
];

<DataTable
  data={data}
  columns={columns}
  loading={loading}
  pagination={{
    currentPage: 1,
    totalPages: 10,
    totalItems: 100,
    pageSize: 10,
    onPageChange: (page) => setPage(page),
    onPageSizeChange: (size) => setPageSize(size)
  }}
  searchable={true}
  searchPlaceholder="Rechercher..."
  emptyMessage="Aucune donnée"
  stickyHeader={true}
  striped={true}
  hoverable={true}
/>
```

### Props

- `data`: Tableau de données
- `columns`: Configuration des colonnes
- `loading`: État de chargement
- `pagination`: Configuration de la pagination (optionnel)
- `searchable`: Activer la recherche globale
- `stickyHeader`: En-tête fixe lors du scroll
- `striped`: Lignes alternées
- `hoverable`: Effet hover sur les lignes

## 🔄 États (Loading, Error, Empty)

### LoadingState

```tsx
import LoadingState from '@/components/common/LoadingState';

<LoadingState 
  message="Chargement..." 
  size="md" 
  fullScreen={false} 
/>
```

### ErrorState

```tsx
import ErrorState from '@/components/common/ErrorState';

<ErrorState
  title="Erreur"
  message="Une erreur est survenue"
  onRetry={() => refetch()}
  retryLabel="Réessayer"
/>
```

### EmptyState

```tsx
import EmptyState from '@/components/common/EmptyState';
import { Users } from 'lucide-react';

<EmptyState
  icon={Users}
  title="Aucune donnée"
  message="Il n'y a pas de données à afficher"
  actionLabel="Créer"
  onAction={() => handleCreate()}
/>
```

## 🎯 ActionButton

Bouton d'action avec couleurs cohérentes selon le type d'action.

```tsx
import ActionButton from '@/components/common/ActionButton';
import { Eye, Edit, Trash } from 'lucide-react';

<ActionButton
  type="view"
  icon={Eye}
  label="Voir"
  onClick={() => handleView()}
  loading={false}
  size="md"
/>

<ActionButton
  type="edit"
  icon={Edit}
  onClick={() => handleEdit()}
/>

<ActionButton
  type="delete"
  icon={Trash}
  onClick={() => handleDelete()}
/>
```

### Types d'actions

- `view`: Bleu (primary)
- `edit`: Vert (secondary)
- `delete`: Rouge (danger)
- `assign`: Vert émeraude (success)
- `repair`: Ambre (warning)
- `approve`: Vert (success)
- `reject`: Rouge (danger)

## 📝 FormField

Champ de formulaire avec validation.

```tsx
import FormField from '@/components/common/FormField';
import { Mail } from 'lucide-react';

<FormField
  label="Email"
  name="email"
  type="email"
  value={formData.email}
  onChange={handleChange}
  placeholder="email@exemple.com"
  required={true}
  error={errors.email}
  icon={<Mail className="w-5 h-5 text-gray-400" />}
/>
```

## 📋 CenteredForm

Formulaire centré avec validation.

```tsx
import CenteredForm from '@/components/common/CenteredForm';
import FormField from '@/components/common/FormField';

<CenteredForm
  title="Créer un utilisateur"
  subtitle="Remplissez les informations"
  onSubmit={handleSubmit}
  onCancel={() => navigate(-1)}
  submitLabel="Créer"
  loading={loading}
  maxWidth="lg"
>
  <FormField
    label="Nom"
    name="name"
    value={formData.name}
    onChange={handleChange}
    required
  />
  {/* Autres champs */}
</CenteredForm>
```

## 🎨 Thème

Configuration centralisée des couleurs et styles.

```tsx
import { theme, actionColors } from '@/components/common/theme';

// Utilisation dans les composants
const primaryColor = theme.colors.primary[600];
```

## 🎯 Bonnes pratiques

1. **Utilisez DataTable** pour tous les tableaux de données
2. **Utilisez les composants d'état** (Loading, Error, Empty) pour une expérience cohérente
3. **Utilisez ActionButton** pour tous les boutons d'action avec les types appropriés
4. **Utilisez FormField** pour tous les champs de formulaire avec validation
5. **Respectez le thème** pour maintenir la cohérence visuelle

## 🚀 Améliorations futures

- [ ] Support des actions en lot dans DataTable
- [ ] Export CSV/Excel depuis DataTable
- [ ] Composant de modal réutilisable
- [ ] Composant de notification toast amélioré
- [ ] Support du drag & drop dans les formulaires
