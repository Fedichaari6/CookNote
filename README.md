# 🍳 CookNote

Application mobile **React Native** (CLI, TypeScript) : recettes, liste de courses et carnet de cuisine.
Application 100 % locale : aucun backend, aucun appel réseau.

## Type de projet

- **React Native CLI** en TypeScript strict (`strict`, `noUncheckedIndexedAccess`), alias `@/` vers `src/`.
- **Navigation** : React Navigation 7 (choix justifié : vu en cours, compatible CLI, écrans typés par `ParamList`).
- **État** : Zustand + MMKV.

## Installation

```bash
npm install
npm start
npm run android
```

## Avancement

- [x] Semaine 1 — Mise en place, TypeScript strict, thème, design system (atomes, molécules, AppLayout)
- [ ] Semaine 1 — Navigation complète, inscription / connexion locales
- [ ] Semaine 2 — Catalogue, Découvrir, favoris, recettes personnelles, liste de courses
- [ ] Semaine 3 — Carnet, caméra, QR, icône, bootsplash, statistiques, APK
