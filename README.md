# 🍳 CookNote

Application mobile **React Native** pour les étudiants qui cuisinent avec un petit budget :
catalogue de recettes, recettes personnelles, liste de courses et carnet de cuisine avec photos.

> Projet du module **Cross Platform React Native** — application 100 % locale (aucun backend, aucun appel réseau).

## Type de projet et choix techniques

| Élément | Choix | Pourquoi |
|---|---|---|
| Type de projet | **React Native CLI** (TypeScript) | Contrôle direct des projets natifs `android/` et `ios/` (bonifié au barème). |
| Navigation | **React Navigation 7** (native-stack + bottom-tabs) | Vue en cours, fonctionne en CLI, navigateurs déclarés dans le code et typés avec des `ParamList`. Expo Router est réservé aux projets Expo. |
| État global | **Zustand** + middleware `persist` | Stores sous forme de hooks, sans Provider, sélecteurs ciblés. |
| Persistance | **MMKV v4** (`createMMKV`) | Stockage clé-valeur synchrone et rapide, adaptateur `StateStorage` pour Zustand. |
| Thème | **Context API** (`ThemeProvider` / `useTheme`) | Donnée qui change rarement → Context est adapté. Persisté dans MMKV, par utilisateur. |
| Mot de passe | **react-native-quick-crypto** (SHA-256 + sel) | Le mot de passe n'est jamais stocké en clair. |
| Caméra / QR | **VisionCamera v5** + `react-native-vision-camera-barcode-scanner` | Photo (`usePhotoOutput`) et scan QR (`useBarcodeScannerOutput`). |
| Galerie | **react-native-image-picker** | Sélecteur d'images pour un projet CLI. |
| Copie locale des photos | **@react-native-documents/picker** (`keepLocalCopy`) | Copie dans le dossier Documents : les photos survivent au redémarrage. |
| Splash natif | **react-native-bootsplash** | Masqué après la réhydratation des stores. |

## Installation

Prérequis : Node.js LTS (via NVM), JDK 17 (`JAVA_HOME`), Android Studio + SDK, un émulateur ou un téléphone Android.

```bash
git clone <url-du-depot>
cd CookNote
npm install
```

## Lancement

```bash
npm start            # Metro
npm run android      # compile et installe l'application sur l'émulateur / le téléphone
```

Vérifications :

```bash
npx tsc --noEmit     # aucune erreur TypeScript (strict + noUncheckedIndexedAccess)
npm test             # tests unitaires (scaleQuantity, validateurs, QR, statistiques, repository)
```

## Générer l'APK

```bash
cd android
./gradlew assembleRelease        # Windows : .\gradlew assembleRelease
```

L'APK se trouve dans `android/app/build/outputs/apk/release/app-release.apk`.

## Fonctionnalités

- **Espace public** : splash natif pendant la réhydratation, inscription (validation champ par champ, email unique, mot de passe hashé), connexion (message générique, afficher/masquer le mot de passe). Une session existante ouvre directement l'espace privé.
- **Découvrir** : recette du jour (`getRandom`), grille des catégories (FlatList 2 colonnes) avec le nombre de recettes (chargé en parallèle avec `Promise.all`), recherche avec debounce (400 ms) sur titre et ingrédients, filtres difficulté / durée, états chargement / vide / erreur + Réessayer.
- **Détail recette** : sélecteur 1 à 8 personnes avec quantités recalculées, favori ❤️, ajout à la liste de courses.
- **Mes recettes** : segments Favoris / Créées par moi, formulaire de création / modification (listes dynamiques d'ingrédients et d'étapes, photo caméra ou galerie, validation), suppression avec confirmation.
- **Courses** : SectionList par recette, cocher, supprimer les cochés, tout vider, compteur « x / y articles achetés ». Bonus : fusion des ingrédients identiques.
- **Carnet** : entrées avec photo, date, note 1 à 5 et commentaire ; recette choisie dans une liste (Modal) ou par **scan QR** `cooknote://recipe/{id}` (identifiant inconnu → message clair) ; refus de permission caméra géré.
- **Profil** : nom, thème clair / sombre, statistiques (favoris, recettes créées, plats réalisés, note moyenne, recettes par catégorie), « Simuler des erreurs », déconnexion, suppression du compte (bonus).

## Architecture

```
src/
├── components/
│   ├── atoms/        AppText, Button, Input, Badge, Chip, Icon, IconButton, Separator, CaptureButton
│   ├── molecules/    FormField, SearchBar, SegmentedControl, RatingStars, Stepper, RecipeCard,
│   │                 CategoryCard, ShoppingItemRow, IngredientRow, StepRow, JournalEntryCard
│   ├── organisms/    Header, StatusView, RecipeList, FilterBar, IngredientsEditor, StepsEditor,
│   │                 PhotoPicker, RecipePickerModal, CameraPermissionGate, CameraCapture, QrScanner
│   └── templates/    AppLayout
├── screens/          un fichier par écran
├── navigation/       RootNavigator, AuthStack, AppTabs, DiscoverStack, MyRecipesStack, JournalStack, types.ts
├── repositories/     recipeRepository.ts (seul accès au JSON), errors.ts (RecipeNotFoundError)
├── services/media/   pickImage (galerie), persistPhoto (copie dans Documents)
├── store/            storage.ts (MMKV + adaptateur), useAuthStore, useRecipesStore, useFavoritesStore,
│                     useShoppingStore, useJournalStore, useSettingsStore, session.ts
├── hooks/            useDebounce, useStoresHydrated, useDeleteAccount
├── theme/            couleurs clair / sombre, espacements, typographie, ThemeContext
├── types/            Recipe, Ingredient, Category, Difficulty, User, ShoppingItem, JournalEntry
└── utils/            scaleQuantity, validators, guards (isRecipe), qr, recipeMeta, recipeImages...
assets/data/recipes.json   catalogue : 23 recettes, 5 catégories
```

**Flux des données** : `écran → store (sélecteurs / actions) → repository (Promises) ou persist → MMKV`.
Les écrans n'importent jamais le JSON ni MMKV.

**Données séparées par utilisateur** : chaque store range ses données dans `byUser[userId]`
(ou `personalByUser[userId]`). Les actions écrivent dans la case de l'utilisateur connecté
(`requireUserId()`), les sélecteurs ne lisent que cette case. Le thème est enregistré sous la clé `theme.{userId}`.

## QR codes de test

Contenu attendu : `cooknote://recipe/r-001` … `cooknote://recipe/r-023`.
Un QR `cooknote://recipe/r-999` doit afficher « Recette inconnue ».

## Captures d'écran

| Connexion | Inscription | Découvrir | Détail |
|---|---|---|---|
| <img src="docs/captures/01-connexion.png" width="180" alt="Connexion"> | <img src="docs/captures/02-inscription.png" width="180" alt="Inscription"> | <img src="docs/captures/03-decouvrir.png" width="180" alt="Découvrir"> | <img src="docs/captures/04-detail.png" width="180" alt="Détail"> |

| Courses | Formulaire | Mes recettes | Scan QR |
|---|---|---|---|
| <img src="docs/captures/05-courses.png" width="180" alt="Courses"> | <img src="docs/captures/06-formulaire.png" width="180" alt="Formulaire"> | <img src="docs/captures/07-mes-recettes.png" width="180" alt="Mes recettes"> | <img src="docs/captures/08-scan-qr.png" width="180" alt="Scan QR"> |

| Carnet | Profil | Thème sombre |   |
|---|---|---|---|
| <img src="docs/captures/09-carnet.png" width="180" alt="Carnet"> | <img src="docs/captures/10-profil.png" width="180" alt="Profil"> | <img src="docs/captures/11-theme-sombre.png" width="180" alt="Thème sombre"> |   |

## Répartition des tâches

| Membre | Réalisations |
|---|---|
| **Fedi Chaari** | Parties 1, 3 et 5 : configuration du projet et TypeScript strict, thème et design system, catalogue et repository, stores (recettes, favoris, courses, carnet), écrans Découvrir, Catégorie et Détail recette, icône et bootsplash, caméra et scan QR, carnet, profil et statistiques, tests unitaires. |
| **Ahmed Sellami** | Parties 2 et 4 : authentification (hash du mot de passe, validation, session), navigation (flux public / privé, onglets, stacks), écrans Connexion, Inscription et Profil (première version), formulaire de recette (listes dynamiques, galerie, validation), Mes recettes, liste de courses. |
