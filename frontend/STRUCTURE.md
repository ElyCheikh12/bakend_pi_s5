# 📁 Structure du Frontend - Guide Complet

## 🎯 Nouvelle Architecture

Le frontend a été réorganisé avec une structure modulaire et claire pour faciliter la maintenance et le développement.

## 📂 Structure des Dossiers

```
frontend/
├── src/
│   ├── contexts/              # Contextes React (Auth, etc.)
│   │   └── AuthContext.tsx    # Contexte d'authentification centralisé
│   │
│   ├── components/            # Composants réutilisables
│   │   └── common/            # Composants communs
│   │       ├── ProtectedRoute.tsx    # Route protégée
│   │       └── LoadingSpinner.tsx    # Spinner de chargement
│   │
│   ├── pages/                  # Pages de l'application
│   │   ├── auth/               # Pages d'authentification
│   │   │   └── LoginPage.tsx    # Page de connexion améliorée
│   │   │
│   │   ├── admin/              # Pages administrateur
│   │   │   └── AdminDashboard.tsx    # Dashboard admin
│   │   │
│   │   ├── entreprise/         # Pages entreprise (à créer)
│   │   │
│   │   ├── etudiant/           # Pages étudiant (à créer)
│   │   │
│   │   └── UnauthorizedPage.tsx    # Page 403
│   │
│   ├── services/               # Services API
│   │   └── api.ts              # Service API centralisé
│   │
│   ├── utils/                  # Utilitaires
│   │   └── validation.ts       # Fonctions de validation
│   │
│   └── App.tsx                 # Composant principal avec routing
│
├── AdminComponnents/           # Composants admin (anciens - à migrer)
├── EntrepriseComponnents/      # Composants entreprise (anciens - à migrer)
├── EtudiantComponnents/        # Composants étudiant (anciens - à migrer)
│
├── services/                    # Service API (dupliqué - utiliser src/services)
├── utils/                       # Utilitaires (dupliqué - utiliser src/utils)
│
└── index.tsx                    # Point d'entrée de l'application
```

## 🔄 Migration Progressive

### Phase 1 : ✅ Complétée
- [x] Création du contexte AuthContext
- [x] Création des composants communs
- [x] Amélioration de la page de login
- [x] Nouveau système de routing
- [x] Page Dashboard Admin

### Phase 2 : À Faire
- [ ] Migrer les composants Admin vers `src/pages/admin/`
- [ ] Migrer les composants Entreprise vers `src/pages/entreprise/`
- [ ] Migrer les composants Étudiant vers `src/pages/etudiant/`
- [ ] Créer des layouts réutilisables dans `src/components/layouts/`
- [ ] Créer des hooks personnalisés dans `src/hooks/`

## 🎨 Composants Créés

### 1. AuthContext (`src/contexts/AuthContext.tsx`)
Contexte centralisé pour gérer l'authentification :
- `isAuthenticated` : État d'authentification
- `userType` : Type d'utilisateur (admin, entreprise, etudiant)
- `login()` : Fonction de connexion
- `logout()` : Fonction de déconnexion
- `refreshAuth()` : Rafraîchir l'état d'authentification

**Utilisation :**
```tsx
import { useAuth } from '../contexts/AuthContext';

const MyComponent = () => {
  const { isAuthenticated, userType, login, logout } = useAuth();
  // ...
};
```

### 2. ProtectedRoute (`src/components/common/ProtectedRoute.tsx`)
Composant pour protéger les routes :
- Vérifie l'authentification
- Vérifie le type d'utilisateur autorisé
- Affiche un spinner pendant le chargement
- Redirige vers `/login` si non authentifié
- Redirige vers `/unauthorized` si mauvais type

**Utilisation :**
```tsx
<Route
  path="/admin"
  element={
    <ProtectedRoute allowedTypes={['admin']}>
      <AdminLayout />
    </ProtectedRoute>
  }
/>
```

### 3. LoginPage (`src/pages/auth/LoginPage.tsx`)
Page de connexion améliorée avec :
- Validation des champs
- Gestion des erreurs améliorée
- Redirection automatique après connexion
- "Se souvenir de moi"
- Messages d'erreur/succès

### 4. AdminDashboard (`src/pages/admin/AdminDashboard.tsx`)
Dashboard pour l'administrateur avec :
- Statistiques rapides
- Actions rapides
- Navigation vers les différentes sections

## 🔧 Améliorations Apportées

### 1. Navigation Après Login
**Problème résolu :** La navigation après login fonctionne maintenant correctement grâce à :
- Le contexte AuthContext qui met à jour l'état global
- Le useEffect dans LoginPage qui surveille les changements
- La redirection automatique basée sur le type d'utilisateur

### 2. Structure Modulaire
- Séparation claire des responsabilités
- Composants réutilisables
- Pages organisées par type d'utilisateur

### 3. Gestion d'État
- Contexte React pour l'authentification
- État centralisé et accessible partout
- Pas besoin de prop drilling

## 📝 Prochaines Étapes

### Pour Migrer les Anciens Composants

1. **Admin Components :**
   ```bash
   # Créer les nouvelles pages
   src/pages/admin/
     ├── StudentsPage.tsx      # Depuis AdminStudnets.tsx
     ├── CompaniesPage.tsx    # Depuis AdminCompany.tsx
     ├── OffersPage.tsx        # Depuis AdminOffre.tsx
     ├── StagiairesPage.tsx    # Depuis AdminStagaire.tsx
     └── StudentsSpecialitePage.tsx  # Depuis AdminStudentsSpecialtite.tsx
   ```

2. **Entreprise Components :**
   ```bash
   src/pages/entreprise/
     ├── OffersPage.tsx
     ├── StagiairesPage.tsx
     ├── ProfilePage.tsx
     └── StudentsOffrePage.tsx
   ```

3. **Étudiant Components :**
   ```bash
   src/pages/etudiant/
     ├── OffersPage.tsx
     ├── StagesPage.tsx
     └── ProfilePage.tsx
   ```

## 🚀 Utilisation

### Démarrage
```bash
cd frontend
npm install
npm run dev
```

### Variables d'Environnement
Créer un fichier `.env` :
```
VITE_API_URL=http://127.0.0.1:8000/api
```

## 📚 Documentation des Composants

### AuthContext
Le contexte d'authentification doit être utilisé au niveau racine de l'application (déjà fait dans `App.tsx`).

### ProtectedRoute
Protège les routes en vérifiant :
1. Si l'utilisateur est authentifié
2. Si le type d'utilisateur correspond aux types autorisés

### LoginPage
- Gère la connexion via le contexte
- Valide les entrées
- Gère les erreurs
- Redirige automatiquement après connexion

## ⚠️ Notes Importantes

1. **Anciens Composants :** Les anciens composants dans `AdminComponnents/`, `EntrepriseComponnents/`, et `EtudiantComponnents/` sont toujours utilisés mais devraient être migrés progressivement vers la nouvelle structure.

2. **Service API :** Utiliser `src/services/api.ts` au lieu de `services/api.ts` (le fichier dans `src/` est la version à jour).

3. **Routing :** Le routing utilise maintenant `BrowserRouter` au lieu de `HashRouter` pour des URLs plus propres.

4. **Redirection :** Après login, la redirection se fait automatiquement selon le type d'utilisateur.

## 🔍 Dépannage

### Problème : La navigation ne fonctionne pas après login
**Solution :** Vérifier que :
- Le contexte AuthContext est bien utilisé dans App.tsx
- Le service API retourne bien `user_type` dans la réponse
- Les routes sont correctement configurées

### Problème : Erreur "useAuth must be used within an AuthProvider"
**Solution :** S'assurer que le composant est bien à l'intérieur du `<AuthProvider>` dans App.tsx

### Problème : Redirection infinie
**Solution :** Vérifier que le `LoginRoute` ne crée pas de boucle de redirection
