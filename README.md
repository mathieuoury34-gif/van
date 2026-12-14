# Atelier van

Modèle 3D et 2D **paramétrique** du van aménagé de Mathieu (Fiat Ducato L3H2), consultable sur téléphone, tablette et ordinateur.

Site : https://mathieuoury34-gif.github.io/van/

## Principe
Le van n'est pas dessiné à la main : il est **généré à partir de `projets/van-mathieu.json`** (cotes du porteur, couches d'isolation, liste des objets avec position, dimensions, masse, prix, consommation). Modifier une cote met à jour la 3D, le plan 2D, la nomenclature, les bilans de masse et d'énergie et le budget.

**Repère commun** (mm) : X vers l'arrière depuis la cloison cabine, Y vers la gauche (côté conducteur), Z vers le haut depuis le plancher tôle. Détails : `docs/contexte/01-porteurs-structure-poids.md` §0.

## Fonctions (v0.1)
- Navigation tactile : 1 doigt orbite autour du point touché, 2 doigts zoom et déplacement, double tap pour centrer, appui long pour le menu (masquer, isoler, tout afficher). Souris : clic gauche orbite, clic droit déplacement, molette zoom.
- Cube de vue, arbre produit avec calques par système (électricité, plomberie, éclairage…), recherche.
- Plan 2D orthographique (dessus, côtés, face), style « traits ».
- Visite à hauteur d'yeux, mesure point à point, coupes X / Y / Z.
- Ambiances : jour, soir 3 000 K (chaque LED est une source), nuit ambre, cinéma.
- Bilans : masse et charge par essieu, énergie (Wh/jour), budget par phase, alertes (collisions, hors caisse, PTAC).
- Compte Google (Firebase Auth) facultatif : notes et réglages synchronisés sous `users/{uid}/van/etat`.

## Développement
```bash
npm ci
npm run dev      # http://localhost:5173/van/
npm test         # bilans, collisions, cohérence du modèle
npm run build
```
Le déploiement se fait par GitHub Actions (`.github/workflows/publier.yml`) à chaque push sur `main`.

## Firebase
Collez la configuration web dans `src/firebase-config.ts`. Règles Firestore : `firestore.rules` (chaque compte n'accède qu'à `users/{son uid}`).

## Documentation
- `docs/cahier-des-charges-v1.md` : choix et conflits à trancher.
- `docs/plan-technique-appli.md` : architecture et jalons.
- `docs/contexte/` : base de connaissance (porteurs, isolation, électricité, plomberie, chauffage, mobilier, réglementation, éclairage, extérieur, budget).
