---
domaine: porteurs-structure-poids
version: 1.0 (14/12/2026)
sources_recherche: /mnt/project-files/van/recherche/01-porteurs-structure-poids.md
---
# 01 — Porteurs, structure de caisse, bilan de masse et repère 3D commun

Fiabilité : **[V]** lu dans la source citée · **[C]** calculé à partir d'un [V] · **[E]** estimé (ordre de grandeur, à confirmer) · **[A]** à vérifier (sources contradictoires ou génération non précisée).
Cotes en mm, masses en kg. Les cotes « commerciales » varient de 10 à 100 mm selon les sources : la 3D au millimètre exige le **guide carrossier du millésime exact** et un **relevé sur le véhicule réel**.

## 0. Repère de coordonnées 3D commun (utilisé par TOUS les domaines)

| Élément | Définition |
|---|---|
| Unité | millimètre, nombres entiers sauf besoin. Masses en kg. |
| Origine O | **X = 0** : face arrière de la cloison cabine (si pas de cloison : plan tangent à l'arrière des dossiers des sièges cabine en position de conduite, dossier réglé à 100°–105°, siège reculé au cran de conduite retenu). **Y = 0** : plan médian longitudinal du véhicule. **Z = 0** : dessus du plancher tôle d'origine (crête des nervures). |
| Axe X | vers l'**arrière** (X > 0 = zone habitable ; X < 0 = cabine). |
| Axe Y | vers la **gauche** = côté conducteur en France (Y > 0 gauche, Y < 0 droite = côté porte coulissante sur la plupart des fourgons FR). |
| Axe Z | vers le **haut**. |
| Attention | Ce trièdre (X arrière, Y gauche, Z haut) est **indirect (main gauche)**. Conversion vers Three.js / glTF (main droite, Y haut) : **x₃ = X, y₃ = Z, z₃ = Y** (simple permutation, pas de signe à inverser). Conversion vers le repère véhicule ISO 8855 (X avant) : X_iso = X_ref_iso − X, Y et Z inchangés. |
| Description d'un objet | boîte englobante par (Xmin, Xmax, Ymin, Ymax, Zmin, Zmax) + masse + **centre de gravité (Xg, Yg, Zg)** dans ce repère. Dimensions nommées L (selon X), l (selon Y), H (selon Z). |
| Niveaux usuels | Z = 0 tôle ; **Z_sol_fini ≈ +35 à +50** (plancher isolé, voir 02) ; Z_plafond_fini ≈ H_int − 50 à 60. |
| Parois | face intérieure de la tôle à la largeur max : Y = ± l_max/2 (ex. Ducato : ± 935). Les parois sont en **dépouille** (se rapprochent en montant) : relever le profil à Z = 0, 500, 900, 1300, 1700. |
| Paramètres porteur à saisir | X_essieu_AV (négatif, sous la cabine), X_essieu_AR, empattement E = X_AR − X_AV, X/Y/Z des passages de roue, X des arceaux de pavillon, X/Z des baies de porte, longueur plancher L_pl (plancher de X = 0 à X = L_pl). |
| Charges par essieu | R_AR = Σ mᵢ·(Xgᵢ − X_essieu_AV) / E ; R_AV = Σ mᵢ − R_AR (inclure le véhicule à vide avec son propre CdG). Écart G/D = Σ mᵢ sur Y > 0 − Σ mᵢ sur Y < 0 (approx. par moment : Σ mᵢ·Ygᵢ / demi-voie). |

## 1. L'essentiel en 10 points

1. **Familles clones** : Ducato = Jumper = Boxer = Movano (2021+) = Proace Max ; Crafter = TGE ; Transit Custom = Transporter T7 ; Master 4 = Interstar. Un plan de l'un vaut pour l'autre [V/E].
2. **Couchage transversal** : seul le **Ducato & clones** le permet sans élargisseurs (1870 mm max, 1422 entre passages de roue ; ≈ 1800–1850 habillé à hauteur matelas) [V][1] / [E].
3. **Hauteur debout** : Sprinter H2 = 2009 mm sous pavillon (≈ 1900 après isolation) [V][2] ; Ducato H2 1932 ; Transit H3 2125 ; Crafter H3 1961.
4. **Charge utile** au permis B : Master 4 ≈ 1,9 t [V/A][6] ; Ducato 1310–1475 kg [V][1] ; Transit 1265–1469 [V][4] ; Sprinter ≈ 950–1180 [V][2]. Les **électriques (500–710 kg)** sont quasi incompatibles avec un aménagement complet [V][1][2].
5. Aménagement sec typique **350–700 kg** ; un L3H2 Ducato en ordre de marche ≈ 2 930 kg → marge ≈ 570 kg sous 3,5 t [E].
6. Le **bilan doit être fait par essieu**, pas seulement au total : Ducato AV 40–70 %, AR 30–60 %, écart G/D ≤ 100 kg [V][5].
7. Sur **traction**, les masses lourdes à l'arrière délestent l'essieu moteur : placer réservoirs et batteries **entre les essieux, bas, près de Y = 0** [E][15].
8. **Fixer dans les raidisseurs et trous existants** (rivnuts M6 Ø9 / M8 Ø11), jamais dans un panneau de tôle seul ; reprendre les anneaux d'arrimage d'origine [V][5][23] / [E].
9. **Interdits** : couper un arceau de pavillon, percer/souder l'acier au bore (Transit), percer en zone no-drill (réservoir, conduites, batteries HT) [V][5][15].
10. Tout perçage/découpe : ébavurer, aspirer les copeaux, primaire zinc, mastic, cire de corps creux [V/E][5][15].

## 2. Valeurs de référence pour la modélisation 3D

### 2.1 Grands fourgons — cotes intérieures (mm)

| Porteur / version | L plancher | H int. | l max | Entre PdR | Empattement | Porte lat. (l) | Ouv. AR l × h | Fiab. |
|---|---|---|---|---|---|---|---|---|
| Ducato L1H1 | 2670 | 1662 | 1870 | 1422 | 3000 | 1250 | 1562 × 1520 | [E] |
| Ducato L2H1 | 3120 | 1662 | 1870 | 1422 | 3450 | 1250 | 1562 × 1520 | [V][1] |
| Ducato L2H2 | 3120 | 1932 | 1870 | 1422 | 3450 | 1250 | 1562 × 1790 | [V][1] |
| **Ducato L3H2** | **3705** | **1932** | **1870** | **1422** | **4035** | 1250 | 1562 × 1790 | [V][1] |
| Ducato L3H3 | 3705 | 2172 | 1870 | 1422 | 4035 | 1250 | 1562 × 2030 | [V][1] |
| Ducato L4H2 / L4H3 | 4070 | 1932 / 2172 | 1870 | 1422 | 4035 (PàF long) | 1250 | 1562 × 1790/2030 | [V][1] |
| Sprinter L2H2 | 3375 | 2009 | 1787 | 1350 | 3665 | 1260 | 1555 × 1846 | [V][2] |
| Sprinter L3H2 / L4H2 | 4410 / 4810 (autres sources ≈ 4300/4700) | 2009 | 1787 | 1350 | 4325 | 1260 | 1555 × 1846 | [A] |
| Crafter/TGE L3H2 / L3H3 | 3450 | 1726 / 1961 | 1832 | 1380 | 3640 | 1311 | ≈ 1552 × 1840 (H3) | [V][3] / [E] |
| Crafter L4H3 / L4H4 | 4300 | 1961 / 2196 | 1832 | 1380 | 4490 | 1311 | — | [V][3] |
| Crafter L5H3 / L5H4 | 4855 | 1961 / 2196 | 1832 | 1380 | 4490 | 1311 | — | [V][3] |
| Transit L2H2 / L2H3 | 3083 | 1886 / 2125 | 1784 | 1392 | 3300 | 1300 | 1565 × 1748/1987 | [V][4] |
| Transit L3H2 / L3H3 | 3533 | 1886 / 2125 | 1784 | 1392 | 3750 | 1300 | 1565 × 1748/1987 | [V][4] |
| Transit L4H3 (propulsion) | 4256 | 2025 | 1784 | 1392 | 3750 | 1300 | 1565 × 1887 | [V][4] |
| Master 4 L2H2 | 3225 | 1885 | 1760 | 1380 | 3585 | 1312 | 1537 × 1755 | [V/A][6] |
| Master 4 L3H2 / L3H3 | 3857 | 1885 / 2138 | 1760 | 1380 | 4213 | 1312 | 1537 × 1755 | [V/A][6] |
| Daily 3520 L3H2 / L4H3 | 3130 / 3540 | 1900 / 2100 | 1800 | 1317 | 3520 | 1100–1200 | 1530 × 1800/2000 | [V][8] |
| Daily 4100 L4H2 / L5H3 | 4680 / 5125 | 1900 / 2100 | 1800 | 1317 | 4100 | 1100–1200 | 1530 × 1800/2000 | [V][8] |

Nomenclature L/H **non normalisée** entre marques (VW France : L3/L4/L5, H2/H3/H4 [A][17]). Hauteur porte latérale Ducato ≈ 1485 (H2) / 1755 (H3) [E].

### 2.2 Fourgons compacts (mm)

| Modèle | L plancher | H int. | l max | Entre PdR | Empattement | Porte lat. | Ouv. AR | Fiab. |
|---|---|---|---|---|---|---|---|---|
| Trafic 3 L1/L2 H1 | 2537 / 2937 | 1387 | 1662 | 1268 | 3098 / 3498 | 1030 | 1391 × 1320 | [V][9] |
| Trafic 3 L1/L2 H2 | 2537 / 2937 | 1898 | 1662 | 1268 | 3098 / 3498 | 1030 | 1391 × 1820 | [V][9] |
| Transit Custom / T7 | 2602 / 3002 | 1267 | 1777 | 1392 | 3100 / 3500 | 1030 | 1400 (T7 1335) × 1314 | [V][10][11] |
| Proace / Jumpy / Expert | 2512 / 2862 | 1397 | 1636 | 1258 | 3275 ? | 935 | 1220 × 1241 | [V][7] / [A] |
| Transporter T5/T6/T6.1 (occasion) | ≈ 2572 / 2975 | — | ≈ 1700 | ≈ 1244 | — | — | — | [E] |

### 2.3 Masses (kg)

| Élément | Valeur | Fiab. |
|---|---|---|
| Ducato 35 : essieu AV / AR max | 1850 / 2000 (Maxi : 2100 / 2400) | [V][5] |
| Poids à vide L3H2 : Ducato / Sprinter / Crafter / Transit / Master / Daily | 2050–2150 / 2200–2350 / 2150–2300 / 2100–2250 / 2000–2150 / 2400–2600 | [E] |
| Cloison d'origine (retirée) | −25 à −45 | [E] |
| Isolation complète | 20–50 (voir 02 : ≈ 190–200 kg pour isolation + habillage + plancher + ouvrants) | [E] |
| Plancher (tasseaux + isolant + CP 12–15 + revêtement) | 35–60 | [E] |
| Habillage murs/plafond | 25–60 | [E] |
| Lit fixe + sommier + matelas | 40–80 | [E] |
| Cuisine / rangements hauts | 40–80 / 20–50 | [E] |
| Frigo compression 40–90 L | 15–30 | [E] |
| Chauffage diesel 2–4 kW | 6–12 | [E] |
| Batterie lithium 200 Ah 12 V (AGM équivalente ≈ 120) | 20–30 | [E] |
| Électricité hors batterie | 15–30 | [E] |
| Solaire 300–400 W + supports (masse haute) | 20–35 | [E] |
| Eau propre 100 L + réservoir | 105–108 | [C] |
| Douche + chauffe-eau 10 L plein | 15–40 | [E] |
| Banquette 2 places homologuée | 40–60 | [E] |
| Galerie + échelle / porte-vélos + 2 vélos (porte-à-faux) | 30–70 / 30–60 | [E] |
| Occupants 2 adultes / bagages & vivres | 140–170 / 80–200 | [E] |

### 2.4 Fixations et découpes

| Élément | Cote | Fiab. |
|---|---|---|
| Rivnut M6 / M8 : perçage | Ø 9 / Ø ≈ 11 | [V][23] / [E] |
| Perçage longeron Ducato | Ø ≤ 12, entraxe ≥ 50, dans l'âme, à ≥ 30 % de la hauteur depuis les bords | [V][5] |
| Bordure autour d'une baie (Ducato) | ≥ 15 (vitre à joint) / 20–25 (vitre collée) | [V][5] |
| Découpe ventilateur 14" / Mini Heki / Midi Heki | ≈ 356 × 356 / 400 × 400 / ≈ 700 × 500 | [E] |
| Entraxe arceaux de pavillon | 500–700 selon modèle — **à mesurer** | [E] |
| Tasseaux d'accroche | 18 × 45 ou 21 × 27, sur raidisseurs | [E] |

## 3. Règles et contraintes

| Règle | Niveau | Fiab. |
|---|---|---|
| PTAC ≤ 3 500 kg pour le permis B ; masses par essieu ≤ valeurs F.1/F.2 de la carte grise / COC | OBLIGATOIRE (code de la route) | [E][27] |
| Passage CTTE → **VASP caravane** : réception à titre isolé (DREAL), équipement minimal, PTAC et essieux respectés | OBLIGATOIRE VASP | [A][26] |
| Sièges passagers ajoutés : sièges et ancrages homologués (ECE R14/R16), jamais sur rivnuts maison | OBLIGATOIRE | [E] |
| Ne pas couper d'arceau de pavillon ; lanterneau entre arceaux, étanche | OBLIGATOIRE (constructeur) | [V][5] |
| Baie hors montants structurels ; sinon cadre relié aux montants/longerons | OBLIGATOIRE (constructeur) | [V][5] |
| Ne jamais percer/souder l'acier au bore (Transit) ; respecter les zones no-drill (réservoir, conduites, HT orange) | OBLIGATOIRE (constructeur) | [V][15] |
| Sprinter : addendum « non-drilling areas » et bulletin lanterneau | OBLIGATOIRE (constructeur) | doc non lu [22][25] |
| Trous d'ancrage plancher étanches (eau, gaz, poussière) | NORME constructeur | [V][5] |
| Pas de soudure sur corps creux ; restaurer l'anticorrosion après découpe | NORME | [V][5] |
| Ducato : AV 40–70 %, AR 30–60 %, écart G/D ≤ 100 kg | NORME constructeur | [V][5] |
| Transit propulsion : part AV > 36 % (30 % roues jumelées) ; CdG de la charge dans l'empattement, jamais derrière l'essieu AR | NORME constructeur | [V][15] |
| Arrimer batteries, bouteilles, réservoirs (la cloison ne protège plus en choc frontal) | RECOMMANDATION forte | [E] |
| Suspension renforcée/pneumatique n'augmente pas le PTAC sans homologation | OBLIGATOIRE | [E] |
| Évolution UE : directive permis révisée (adoptée fin 2025) → permis B pour camping-cars jusqu'à 4,25 t sous conditions ; application FR annoncée 2027 par la presse, 2028–2029 selon d'autres | à suivre | [A][34] |

## 4. Options à choisir par l'utilisateur

**D1 — Famille de porteur**
| Choix | + | − | Impact |
|---|---|---|---|
| Ducato & clones | lit transversal, prix, pièces, plancher bas | traction peu motrice en charge AR | poids moyen, budget bas |
| Sprinter | hauteur 2009, propulsion/4×4, revente | étroit (lit longitudinal), prix | +150 kg, +8–12 k€ |
| Crafter / TGE | équilibre, 4Motion, choix de longueurs | largeur moyenne, prix | +100 kg, +5–8 k€ |
| Transit | H3 haut, AWD, réseau | étroit, corrosion anciens | moyen |
| Master 4 | charge utile ≈ 1,9 t | génération récente, peu de retours | léger, budget bas |
| Compact (Trafic, Custom/T7) + toit relevable | urbain, conso, parking | volume, pas de douche | −500 kg, budget variable |

**D2 — Longueur** : L2 (≈ 3,1–3,4 m de plancher, ville) / L3 (≈ 3,5–3,9 m, standard couple) / L4 (≈ 4,1–4,3 m, garage + douche) / L5 (> 4,8 m). Chaque palier ≈ +50–100 kg, +1–3 k€, moins de maniabilité.

**D3 — Hauteur** : H1 + toit relevable / H2 (≈ 1,9–2,0 m) / H3 (≈ 2,1–2,2 m, debout > 1,90 m, hauteur hors tout ≈ 2,7–2,8 m : parkings, vent latéral).

**D4 — Transmission** : traction / propulsion / 4×4 – AWD. 4×4 : +100–200 kg, +6–12 k€, conso +10 % [E].

**D5 — Boîte** : manuelle / automatique (convertisseur 8–10 rapports) : +2–3 k€ [E].

**D6 — Neuf ou occasion** : neuf (38–60 k€ HT) / occasion 3–6 ans (18–40 k€) / ancienne génération (< 15 k€, corrosion à inspecter) [E].

**D7 — Stratégie PTAC** : rester 3,5 t léger / rehausse Maxi 4,0–4,25 t (quitte le permis B, sauf directive) / downgrade d'un châssis lourd à 3,5 t (mécanique renforcée, charge utile réduite).

**D8 — Cloison** : conserver / retirer (−25 à −45 kg, sièges pivotants, X = 0 au dossier des sièges) / remplacer par une cloison isolée légère.

**D9 — Places assises ajoutées** : aucune / siège pivotant passager / banquette homologuée 2 places (+40–60 kg, RTI).

## 5. Interactions avec les autres domaines

- **Repère §0** : obligatoire pour tous les fichiers de contexte et pour l'appli 3D.
- Choix **Ducato** → lit transversal possible → libère de la longueur pour cuisine/douche (voir 06-mobilier-ergonomie-layouts).
- Choix **Sprinter / Transit / Master** → lit longitudinal ou élargisseurs (flares).
- Isolation (voir **02-isolation-ventilation-habillage**) : retranche ≈ 50 mm en largeur, ≈ 85–110 mm en hauteur, ≈ 25 mm aux extrémités ; Z_sol_fini ≈ +35 à +50.
- Batteries (**03-electricite-energie**) : lithium plutôt qu'AGM (−60 à −90 kg pour 200 Ah), position entre essieux et basse.
- Eau (**04-plomberie-eau-sanitaires**) : 100 L = 100 kg ; réservoir entre essieux, de préférence sous plancher hors zones no-drill.
- Solaire et galerie (**électricité / extérieur**) : masse haute → stabilité ; lanterneaux à placer entre arceaux.
- Chauffage, gaz (**chauffage / gaz**) : traversées de plancher hors zones no-drill, étanches.
- **07-reglementation-homologation** : VASP, issue de secours, sièges homologués, PTAC.

## 6. Erreurs classiques à éviter

- Comparer les versions par leur nom (« L3 ») au lieu des cotes.
- Modéliser à la largeur max alors que les parois sont en dépouille : prendre la largeur à la hauteur du matelas (Z ≈ 900–1100).
- Ignorer le surpoids réel à vide (souvent +50 à +150 kg sur la brochure à cause des options) : **peser avant**.
- Ne vérifier que le total : l'essieu AR ou l'écart G/D dépassent souvent avant le PTAC.
- Porte-vélos + garage lourd à l'arrière sur une traction.
- Choisir un électrique pour un aménagement complet (charge utile 500–710 kg).
- Fixer des charges avec des vis autoperceuses dans 0,7–1 mm de tôle ; tasseaux au milieu d'un panneau.
- Oublier les copeaux de perçage (rouille en quelques semaines).
- Retirer une cloison qui porte des ancrages de ceinture ou des faisceaux.
- Découper un lanterneau trop grand qui coupe un arceau.

## 7. Points encore à vérifier

- Longueurs de plancher Sprinter L3/L4 (4410/4810 vs ≈ 4300/4700) dans le BEG 907 [16].
- Cotes et génération exactes du Master 4 (2024) [12] ; charges utiles sur COC.
- Prix 2025–2026 et poids à vide réels (tarifs [18]–[21], COC).
- Entraxe et position X des arceaux, positions X des passages de roue et des essieux par rapport à X = 0, pour le porteur retenu.
- Procédure RTI VASP, classes d'amende surcharge, date d'application FR de la directive permis 4,25 t.
- Zones no-drill Sprinter [22], Aufbaurichtlinie Crafter [31].
- Disponibilité des plans DXF/STEP sur les portails carrossiers.

## 8. Sources

1. https://www.vansdirect.co.uk/load-sizing-guide/fiat-ducato-dimensions/
2. https://www.vansdirect.co.uk/load-sizing-guide/mercedes-benz-sprinter-dimensions/
3. https://www.vansdirect.co.uk/load-sizing-guide/volkswagen-crafter-dimensions/
4. https://www.vansdirect.co.uk/load-sizing-guide/ford-transit-dimensions/
5. Fiat Professional, Manual del carrocero Ducato 2017 : https://www.my-pepper.de/wp-content/uploads/2025/04/ManualDelCarrocero2017-ducato.pdf
6. https://www.vansdirect.co.uk/load-sizing-guide/renault-master-dimensions/
7. https://www.vansdirect.co.uk/load-sizing-guide/toyota-proace-dimensions/
8. https://www.vansdirect.co.uk/load-sizing-guide/iveco-daily-dimensions/
9. https://www.vansdirect.co.uk/load-sizing-guide/renault-trafic-dimensions/
10. https://www.vansdirect.co.uk/load-sizing-guide/ford-transit-custom-dimensions/
11. https://www.vansdirect.co.uk/load-sizing-guide/volkswagen-transporter-dimensions/
12. https://cdn.group.renault.com/ren/fr/pro/brochures/Brochure_Master_E-Tech_electrique.pdf (non lu)
13. https://fr.motor1.com/news/697470/renault-master-vehicule-multi-energie/
14. https://www.caradisiac.com/le-nouveau-volkswagen-transporter-c-est-un-peu-ford-tout-de-meme-214037.htm
15. Ford Transit 2022 BEMM : https://cdn.shopify.com/s/files/1/0713/6359/2382/files/Ford_Transit_2022_Body_and_Equipment_Manual_for_upfitters-PDF.pdf
16. Mercedes BEG Sprinter 907 (2024, non lu) : https://www.mbvans.com/content/dam/mb-vans/us/upfitter/09112024_BEG_Sprinter_907.pdf
17. VW Fiche de synthèse Crafter (non lu) : https://www.volkswagen-utilitaires.fr/idhub/content/dam/onehub_nfz/importers/fr/documentation/fichetechnique/fiche-de-synthese-Crafter-20210915.pdf
18. Tarif Ducato mars 2026 (non lu) : https://www.fiat.fr/content/dam/fiat2023/professional/fr/tarifs/ducato/TARIF-PUBLIC-2-MARS-2026-FIAT-PROFESSIONAL-DUCATO_E-DUCATO.pdf
19. Tarif Boxer sept. 2026 (non lu) : https://www.peugeot.fr/content/dam/peugeot/france/brochure/brochure-septembre/tarif-1er-septembre-2026-peugeot-boxer-e-boxer.pdf
20. Tarif Jumper sept. 2025 (non lu) : https://www.citroen.fr/content/dam/citroen/france/showroom/b2c/technical-file/09-25/TARIF-SEPTEMBRE-2025-CITROEN-JUMPER-e-JUMPER.pdf
21. Tarif Crafter MY2026 (non lu) : https://www.volkswagen-utilitaires.fr/idhub/content/dam/onehub_nfz/importers/fr/documentation/2025/Tarif-Crafter-Van-MY2026.pdf
22. Sprinter MY19 non-drilling areas (non lu) : https://www.mercedes-benz-vans.ca/content/dam/mb-vans/us/upfitter/addendum-sprinter-my19-non-drilling-areas.pdf
23. https://www.dexis.be/fr/ecrou-a-sertir-m6x9x15-5-1433680-alu-gesipa/02248361
24. https://fr.rs-online.com/web/p/inserts-filetes/2067833 — https://media.boellhoff.com/files/pdf13/2307-rivkle-fr.pdf
25. Sprinter retrofitting of roof hatch (non lu) : https://Www.Mbvans.com/content/dam/mb-vans/us/upfitter/bulletins/sprinter-retrofitting-of-roof-hatch.pdf
26. Exemple de fiche RTI (non lu) : https://www.ecologie.gouv.fr/sites/default/files/documents/RTI-RI03.5.2_112017_vehicule_atelier.pdf
27. Légifrance / service-public.fr (permis B, VASP) — non accessibles pendant la recherche.
28. https://www.reussir.fr/quels-sont-les-risques-de-rouler-en-surcharge-avec-un-vehicule-utilitaire-leger
29. Stellantis Ducato MCA 2023 (non lu) : https://www.media.stellantis.com/uploads/fr/attachment/7714/ducatoeducatomcapublic2novembre2023-655345bdbefc8.pdf
30. Mercedes ARL Sprinter 907 2022 (non lu) : https://www.mbvans.com/content/dam/mb-vans/us/upfitter/220523_ARL_Sprinter_907_2022_ENU_fin.pdf
31. VW Aufbaurichtlinie Crafter 2024 (non lu) : https://umbauportal.volkswagen-nutzfahrzeuge.ch/download/Technische%20Informationen/Aufbaurichtlinien/Crafter/Aufbaurichtlinie-Crafter-DE-48-2024.pdf
32. Ford CV Conversions Catalogue : https://www.ford.ie/content/dam/guxeu/ie/Documents/Brochures/CVs/Ford-CV-Conversions-Catalogue.pdf
33. Renault véhicules transformés : https://cdn.group.renault.com/ren/fr/pro/brochures/BRO_MOBILE_VEHICULES%20TRANSFORMES.pdf.asset.pdf/799458c04e.pdf
34. Nouveau (titres de résultats de recherche seulement, 14/12/2026) : texte de la directive permis révisée, Conseil UE PE-44-2025 https://data.consilium.europa.eu/doc/document/PE-44-2025-INIT/fr/pdf ; presse : https://lautomobiliste.fr/25/11/2026/permis-b-4-25-tonnes-guide-automobiliste-regles-circulation/ ; question écrite AN n° 18199 https://questions.assemblee-nationale.fr/q17/17-18199QE.htm
