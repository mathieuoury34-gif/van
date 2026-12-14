---
domaine: index
version: 1.0 (14/12/2026)
---
# Base de connaissance du projet Van — index

Projet : modéliser au millimètre le van aménagé idéal de Mathieu, puis le visualiser dans une appli web (3D, 2D, navigation tactile). Ces fichiers fixent le contexte commun ; les dossiers bruts et sourcés sont dans `../recherche/`.

| # | Fichier | Contenu |
|---|---|---|
| 01 | [01-porteurs-structure-poids.md](01-porteurs-structure-poids.md) | Fourgons de base, cotes intérieures, structure, perçages, bilan de masse, **repère 3D commun (§0)** |
| 02 | [02-isolation-ventilation-habillage.md](02-isolation-ventilation-habillage.md) | Isolants, condensation, plancher, habillage, lanterneaux, baies, cotes à retrancher |
| 03 | [03-electricite-energie.md](03-electricite-energie.md) | 12 V, LiFePO4, booster, solaire, convertisseur, câblage, bilan énergétique type |
| 04 | [04-plomberie-eau-sanitaires.md](04-plomberie-eau-sanitaires.md) | Réservoirs, pompes, eau chaude, douche, WC, hivernage |
| 05 | [05-chauffage-gaz-cuisine-froid.md](05-chauffage-gaz-cuisine-froid.md) | Chauffage diesel/gaz, GPL et EN 1949, cuisson, frigo, clim |
| 06 | [06-mobilier-ergonomie-layouts.md](06-mobilier-ergonomie-layouts.md) | 10 implantations, cotes ergonomiques, matériaux de meubles, sièges |
| 07 | [07-reglementation-homologation.md](07-reglementation-homologation.md) | VASP / RTI en DREAL, normes, places assises, malus, permis |
| 08 | [08-eclairage-multimedia-connectivite.md](08-eclairage-multimedia-connectivite.md) | Plan d'éclairage LED, vidéoprojecteur, son, 4G/Starlink, domotique |
| 09 | [09-exterieur-equipements.md](09-exterieur-equipements.md) | Toit relevable, store, vélos, attelage, suspension, 4x4, sécurité |
| 10 | [10-budget-planning.md](10-budget-planning.md) | Budget par gamme et par poste, planning DIY, outillage |

## Conventions communes
- **Unités** : mm, kg, W, Wh. **Fiabilité** : [V] vérifié sur source · [C] calculé · [E] estimé · [T] lu dans un titre seulement · [A] à confirmer.
- **Repère 3D** (détail dans 01 §0) : X = 0 face arrière de la cloison cabine, X vers l'arrière ; Y = 0 axe médian, Y vers la gauche (côté conducteur) ; Z = 0 dessus du plancher tôle, Z vers le haut. Trièdre indirect : pour Three.js/glTF, x₃ = X, y₃ = Z, z₃ = Y.
- **Sol fini** : Z ≈ +30 à +50 selon la composition du plancher (06 prend +30 par défaut, 02 donne 33 à 48). À figer après le choix du plancher.
- **Véhicule de référence par défaut** : Fiat Ducato L3H2 (X290), tant que Mathieu n'a pas choisi.
- Les plans DREAL sont cotés depuis l'essieu avant : l'appli stockera X_essieu_AV pour convertir.

## Constats transverses
1. Seule la famille Ducato/Jumper/Boxer/Movano permet un lit transversal (largeur ≈ 1 870 mm tôle, ≈ 1 790 habillé), pour des dormeurs ≤ 1,78–1,80 m sans extensions latérales.
2. La marge de masse est le premier facteur limitant à 3,5 t (≈ 570 kg pour un L3H2 aménagé, avant passagers, eau et bagages).
3. Le choix d'énergie (gaz / tout électrique avec induction / diesel) conditionne batterie, convertisseur, poids, budget et certificat gaz.
4. Un DIY confort sur fourgon neuf coûte autant qu'un fourgon aménagé de série ; l'économie vient de l'occasion ou de la personnalisation.
5. Beaucoup de prix et de points réglementaires sont estimés (quota web épuisé pendant la recherche) : voir la §7 de chaque fichier avant de figer un choix.
