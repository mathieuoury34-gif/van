---
document: Plan technique de l'application de visualisation du van
version: 1.0 (14/12/2026)
statut: proposition à valider ; aucun dépôt créé
---
# Plan technique — appli « Van » (nom de code provisoire : **Atelier**)

## 1. Résumé
Une appli web **installable (PWA)**, sur le même modèle que PEAnalyze, Sémaphore et Apogée : site statique sur **GitHub Pages** déployé par **GitHub Actions**, **Firebase Authentication (Google)** et **Firestore** dans un projet Firebase dédié, offre gratuite Spark, aucun serveur.
Le van n'est pas dessiné à la main dans un logiciel 3D : il est **généré par le code à partir d'un fichier de paramètres** (le cahier des charges devenu JSON). Changer une cote, la position d'une LED ou le volume du frigo régénère la 3D, les plans 2D, la nomenclature, le budget, le bilan de masse et le bilan énergétique.

**Forme recommandée : site seul (PWA), pas d'APK.** Aucune fonction n'a besoin du téléphone natif (pas de capteur comme la montre d'Apogée). La PWA s'installe sur l'écran d'accueil d'une tablette ou d'un téléphone, plein écran, avec gestes tactiles complets. Un APK pourra venir plus tard via la même page `auth.html` si un besoin apparaît (ex. réalité augmentée dans le vrai fourgon).

## 2. Architecture (identique à tes applis)

| Élément | Choix |
|---|---|
| Dépôt | `mathieuoury34-gif/van` (public, comme les autres), branche `main` |
| Build | Vite + TypeScript |
| 3D | Three.js (version figée), rendu WebGL2 |
| UI | TypeScript sans framework lourd (ou Preact si l'UI grossit) |
| Hébergement | GitHub Pages en mode « GitHub Actions » → `mathieuoury34-gif.github.io/van/` |
| CI | `publier.yml` : install → tests (vitest) → build → déploiement Pages |
| Compte | Firebase Auth, fournisseur Google, popup puis redirection, choix du compte, bouton « Continuer sans compte » (mêmes fonctions que tes applis) |
| Données | Firestore région eur3, `users/{uid}/van/{projetId}` ; mêmes règles (chacun n'accède qu'à son uid) |
| Fichiers lourds | Modèles GLB (fourgon, appareils) **dans le dépôt** (`public/assets/`). Firebase Storage évité : les nouveaux buckets demandent l'offre payante Blaze. |
| Hors ligne | Service worker (cache des assets), sauvegarde locale puis synchro différée « la plus récente gagne » (comme tes applis) |
| Config | `src/firebase-config.ts` (clé web publique, comme d'habitude) |

## 3. Modèle de données (cœur de l'appli)
Un projet = un document JSON versionné :

```ts
Projet {
  id, nom, version, majLe,
  porteur: { modele: "Ducato L3H2 X290", cotes: { Lpl:3705, lmax:1870, lPdR:1422, Hint:1932, ... },
             essieuAV_X, essieuAR_X, profilParois: [[Z, demiLargeur]...], masseVide, CdG },
  couches: { isolation, plancher, habillage },        // épaisseurs, matériaux → volume habitable
  objets: Objet[],                                    // tout ce qui est posé dans le van
  circuits: { elec: Circuit[], eau: Circuit[], gaz?, air? }, // cheminements (polylignes 3D)
  variantes: { [nom]: Patch }                          // ex. « phase 1 », « avec chauffe-eau »
}
Objet {
  id, nom, categorie: "mobilier"|"electricite"|"plomberie"|"chauffage"|"eclairage"|"multimedia"|"structure"|...,
  parent?,                         // arbre produit (meuble cuisine > tiroir 2 > coulisse)
  forme: { type:"boite"|"panneau"|"profil"|"glb", dims|fichier, chanfreins, rayons },
  position:{X,Y,Z}, rotation, materiau, couleur,
  masse, CdG?, prix?, reference?, lien?, fiabilite:"V"|"E"|"C",
  elec?: { tension, puissanceW, heuresJour, circuit }, eau?: {...},
  zonesService?: [boîtes à garder libres], notes
}
```
Le repère est celui de la base de connaissance (01 §0) : X arrière depuis la cloison, Y gauche, Z haut, mm ; conversion Three.js x=X, y=Z, z=Y.
Les **générateurs** (`src/generateurs/`) fabriquent les objets à partir de règles : « meuble cuisine 1 200 × 450 × 900, 3 tiroirs, plan chêne 27 » → caissons en CP 15, façades, coulisses, poignées découpées, avec masses et prix.

## 4. Fonctions

### 4.1 Vue 3D (façon 3DEXPERIENCE)
- **Gestes tactiles** : 1 doigt = orbite autour du point touché ; 2 doigts = pincer pour zoomer vers le point, glisser pour déplacer ; double tap = centrer sur l'objet ; appui long = menu contextuel (masquer, isoler, propriétés, mesurer). Souris et clavier équivalents sur ordinateur.
- **Cube de vue** cliquable (dessus, face, côtés, isométrie) avec transitions animées.
- **Arbre produit** latéral repliable, comme l'arbre de spécification CATIA : afficher / masquer / isoler par branche.
- **Calques par système** : structure, isolation, mobilier, électricité, plomberie, gaz, éclairage, multimédia. Exemple : n'afficher que l'électricité pour voir le câble de la batterie au frigo.
- **Coupe** : plans de section déplaçables au doigt (X, Y, Z).
- **Vue éclatée** des meubles.
- **Mesure** point à point et distance minimale entre objets ; alertes de collision et de zones de service empiétées.
- **Visite à la première personne** à hauteur d'yeux réglable (182 / 169 cm), assis ou debout, pour tester les gardes au plafond, la vue depuis le lit, etc.
- **Ambiances lumineuses** : jour, soir 3 000 K, nuit ambre, RGB corniche ; chaque LED du plan est une vraie source lumineuse (aperçu de rendu, pas une simulation photométrique certifiée).
- **Aperçu projection** : cône du vidéoprojecteur et taille d'image sur la toile selon le throw ratio.
- Portes, tiroirs, lit et table animés (ouvrir / fermer).

### 4.2 Plans 2D
- Vues orthogonales générées depuis le même modèle : dessus, côtés gauche et droit, face avant et arrière, coupes.
- **Cotation automatique** des meubles et des emplacements clés ; cotation manuelle au doigt.
- Plans par système : plan électrique (unifilaire + implantation), plan de plomberie, plan d'éclairage, plan de perçage (lanterneaux, baies, passe-câbles) avec rappel des zones interdites du guide carrossier.
- **Plans de débit** : chaque panneau de meuble aplati avec ses cotes, puis optimisation de calepinage sur panneaux 2 500 × 1 220.
- Exports **SVG / PDF** (impression A4/A3 à l'échelle) et **DXF** (pour CNC ou découpe).

### 4.3 Tableaux de bord
- **Masse** : total, charge par essieu, écart gauche/droite, marge sous 3,5 t, CdG affiché en 3D ; alerte si une règle constructeur est dépassée.
- **Énergie** : bilan Wh/jour par profil (été, hiver, télétravail), autonomie, production solaire par mois.
- **Nomenclature et budget** : par poste, par phase (1 et 2), lien d'achat, statut acheté / posé.
- **Conformité VASP** : checklist de la base 07 cochée automatiquement quand c'est vérifiable (couchage, table, cuisine, ventilations, issue de secours…).
- **Comparateur de variantes** côte à côte (ex. gaz contre induction).

### 4.4 Collaboration avec Claude
- Le projet est un JSON lisible dans le dépôt (`projets/van-mathieu.json`) : je peux le modifier par pull request, tu vois le résultat sur le site après déploiement.
- Mode « planches » : galerie de visuels d'ambiance avec boutons oui / non, enregistrés dans Firestore (répond à ta demande Q17).
- Commentaires épinglés sur un objet 3D (« ce tiroir est trop bas »).

## 5. Organisation du dépôt
```
van/
├─ .github/workflows/publier.yml
├─ public/ (manifest.webmanifest, icônes, auth.html si APK un jour, assets/glb/)
├─ projets/van-mathieu.json            ← source de vérité du modèle
├─ docs/ (base de connaissance .md, cahier des charges)
├─ src/
│  ├─ firebase-config.ts, auth.ts, sync.ts
│  ├─ modele/ (types, repère, conversions, validation)
│  ├─ generateurs/ (caisse, isolation, meubles, lit, cuisine, élec, plomberie, LED…)
│  ├─ vue3d/ (scène, gestes, cube de vue, coupe, mesure, lumières, visite)
│  ├─ vue2d/ (projection ortho, cotation, exports SVG/PDF/DXF)
│  ├─ calculs/ (masse, essieux, énergie, budget, conformité)
│  └─ ui/ (arbre produit, panneaux, tableaux de bord)
└─ tests/ (calculs de masse, énergie, collisions, cotes)
```

## 6. Jalons
| # | Livrable | Contenu |
|---|---|---|
| J0 | Socle | Dépôt, Vite + TS, Pages, Firebase Auth Google + Firestore, PWA, « Continuer sans compte » |
| J1 | Caisse et repère | Ducato L3H2 paramétrique (parois en dépouille, passages de roue, portes), gestes tactiles, cube de vue |
| J2 | Aménagement v1 | Générateurs lit, cuisine, dînette, frigo, penderie depuis le cahier des charges ; arbre produit et calques |
| J3 | Plans 2D | Vues ortho, cotation, export SVG/PDF |
| J4 | Systèmes | Électricité, plomberie, chauffage, éclairage avec cheminements ; bilans masse et énergie |
| J5 | Ambiance | Matériaux bois, lumières LED réelles, visite première personne, aperçu projection |
| J6 | Fabrication | Plans de débit, DXF, nomenclature et budget par phase, checklist VASP |

## 7. Ce qu'il faut créer (avec ton accord)
1. Le dépôt GitHub `van` (public) et son activation Pages en mode GitHub Actions.
2. Le projet Firebase (Google activé, domaine `mathieuoury34-gif.github.io` autorisé, Firestore eur3, règles users/{uid}). Cette partie se fait dans la console Firebase : soit tu la fais en 5 minutes et tu me donnes la config, soit tu me guides vers l'accès.
3. J'attache le dépôt à ce projet, puis je livre J0 et J1 par pull requests.
