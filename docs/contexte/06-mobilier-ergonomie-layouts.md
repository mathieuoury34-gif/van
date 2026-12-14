---
domaine: mobilier, ergonomie, implantations (layouts), matériaux de meubles, équipements extérieurs
version: 1.0 (14/12/2026)
sources_recherche: /mnt/project-files/van/recherche/06-mobilier-ergonomie-layouts.md
---
# Mobilier, ergonomie et implantations du fourgon aménagé

Fiabilité : **[V]** lu sur la source n° ; **[E]** estimé (à confirmer par mesure/fiche) ; **[C]** calculé.
**Repère 3D (mm)** : X = 0 face arrière de la cloison cabine, X+ vers l'arrière ; Y = 0 axe médian, Y+ côté conducteur (gauche), Y− côté passager (porte coulissante) ; Z = 0 plancher tôle, Z+ vers le haut.

## 1. L'essentiel en 10 points
1. **Mesurer le fourgon réel** : ± 10 à 30 mm entre millésimes, plus l'isolation et l'habillage [E].
2. Ducato/Jumper/Boxer **L3H2** : 3 705 × 1 870 × 1 932 tôle nue, 1 422 entre passages de roue [V][1] ; **habillé ≈ 3 650 × 1 790 × 1 860**, ≈ 1 400 entre passages de roue [C].
3. **Concevoir à partir du lit** (format, puis arbitrage garage ↔ assis sur le lit) [V][11].
4. Largeur habillée 1 790 < lit de 1 900–2 000 : transversal OK si ≤ 1,78–1,80 m ; sinon **flares** (+60–80/côté) ou lit longitudinal (+300–500 de longueur) [E].
5. Cotes clés : plan de travail **900**, assise **450**, table **700–720**, couloir **600**, assis sur lit **≥ 850**, bas des meubles de pavillon **≥ 1 500** [E].
6. En **H2**, garage sous lit ≈ **900** [C] : VTT roue AV démontée (915 [V][11]) à la limite ; vélos complets → **H3** ou **lit relevable**.
7. Layout dominant en 6 m : **dînette avec sièges pivotants + cuisine latérale + SDB + lit transversal arrière** [V][7].
8. Masse du mobilier en L3 : 120–200 kg en CP peuplier 15, 70–120 kg en allégé/alu [E] → charge utile (voir 07).
9. Places assises : seulement avec **banquette/embase testées R14/R16/R17 pour le modèle** ; banquette maison avec ceintures quasi non homologable [V][3][6].
10. Charges lourdes arrimées à la structure (rivets-écrous M6/M8, jamais la tôle fine seule) ; portes et tiroirs **verrouillés en roulage** [E].

## 2. Valeurs de référence pour la modélisation 3D

### 2.1 Caisse Ducato L3H2 (X290)
| Élément | Tôle nue | Habillé (parois 40, plancher 30, plafond 40) | Fiab. |
|---|---|---|---|
| Longueur utile | 3 705 | ≈ 3 650 → X ∈ [0 ; 3 650] | [V][1]/[C] |
| Largeur maxi | 1 870 | ≈ 1 790 → Y ∈ [−895 ; +895] | [V][1]/[C] |
| Entre passages de roue | 1 422 | ≈ 1 400 → Y ∈ [−700 ; +700] | [V][1]/[C] |
| Hauteur | 1 932 | ≈ 1 860 → plancher fini Z = 30, plafond Z ≈ 1 890 | [V][1]/[C] |
| Hors tout L1/L2/L3/L4 | ≈ 4 963 / 5 413 / 5 998 / 6 363 | longueur utile L2 ≈ 3 120 | [E] |
| H3 vs H2 | ≈ +250 de hauteur | – | [E] |
| Seuil porte latérale / sol | 500–550 ; marche 200–250 | – | [E] |

### 2.2 Ergonomie (hauteurs depuis le plancher fini ; + 30 en Z tôle)
| Élément | Cote retenue | Plage | Fiab. |
|---|---|---|---|
| Plan de travail debout | **900** (900–920 pour 1,75–1,85 m) | 850–920 ; 762–838 vus en van | [E]/[V][10] |
| Plan de travail assis | 610 | 600–700 | [V][10] |
| Profondeur / épaisseur du plan | 400–450 / 18–30 (massif 27, CP 18, compact 12) | 350–500 | [E] |
| Assise (coussin compressé) | **450** = coffre 360–380 + coussin 80–100 | 420–480 | [E] |
| Profondeur d'assise / dossier | 450–500 / 100–105° | 420–550 / 95–110° | [E] |
| Table | **700–720** ; ≥ 230 entre assise et dessous de table | 680–750 | [E] |
| Garde tête assise | ≥ 950 au-dessus de l'assise | 900–1 000 | [E] |
| Couloir (poignées comprises) | **600** | 500 mini | [V][10]/[E] |
| Assis sur le lit (matelas → obstacle) | **≥ 850** | 800 mini, 900 confort | [E] |
| Meuble de pavillon | prof. 300–350, caisson 300–350, bas ≥ 1 500 | 1 450–1 600 | [E] |
| Évier / étagère murale | cuve 120–150 / prof. 80–120 | – | [E] |
| Frigo compression 70–90 L | ≈ 525 l × 820 h × 550 p | fiche exacte | [E] |
| Cabinet de toilette | 700–800 × 800–900 ; avec douche ≥ 750 × 800 | 600 mini | [E] |

Mannequin 50e percentile [E] : homme 1 760 (assis 910, coude 1 100, épaules 470) ; femme 1 640 (860, 1 030, 420). Plan de travail ≈ coude − 150 à 200.

### 2.3 Lit et garage
| Élément | Cotes | Remarque | Fiab. |
|---|---|---|---|
| Lits 140 × 200 / 190 / 185 | 1 400 × 2 000 / 1 900 / 1 850 | 200 et 190 transversaux = flares ; 185 sans flares | [E] |
| 130 × 190 ; 120 × 190 (peigne) | – | 130 libère 100 de longueur | [E] |
| Lit de pavillon Hymer | 1 220 × 2 000 | – | [V][8] |
| Jumeaux | 2 × 750 × 1 900 + entre-deux 290 (2 × 800 + 300 = 1 900 > 1 790) | marche ≈ 400 | [E] |
| Rock'n'Roll Reimo | lit 1 700 × 1 000, testée M1 ECE R14, 3 207 € TTC ; 60–90 kg | – | [V][3]/[E] |
| Banquettes Reimo VW T6 | largeur 1 155 et 1 205 | – | [V][4] |
| Lit de pavillon électrique | baissé : dessus matelas Z ≈ 1 050–1 150 ; relevé : ≈ 1 750 libres dessous ; 40–70 kg ; 2 500–5 000 € | H3 | [E] |
| Matelas mousse HR 35–40 kg/m³ | 120–140 (100–180) | ressorts ensachés 160–180 | [E] |
| Sommier | CP 15 percé Ø 30–40 / lattes 53 × 8 tous 40–60 / plots type Froli (+30–40) | tapis 3D 10–15 | [E] |
| Garage | bagages 500–700 ; vélo couché 450–550 ; **VTT roue AV démontée ≈ 915** ; VTT complet 1 050–1 150 ; VAE 1 050–1 200 (22–28 kg) | – | [E]/[V][11] |

Pile verticale H2 habillé [C] : plafond 1 860 − assis 800 → dessus matelas ≤ 1 060 − matelas 120 → sommier ≤ 940 − sommier 40 → **garage ≈ 900**.

### 2.4 Panneaux (masses surfaciques)
| Matériau | Ép. | kg/m² | Fiab. |
|---|---|---|---|
| CP peuplier (430–480 kg/m³) | 15/18 | 6,5–8 | [C/E] |
| CP bouleau (≈ 680 kg/m³) | 15/18 | 10–12 | [C/E] |
| CP léger décor PVC Morland 2 500 × 1 220 | 15 | 23 kg/panneau ≈ 7,5 | [V][13]/[C] |
| CP allégé / sandwich | 15 | 4–6 | [E] |
| Alu nid d'abeille | 10–15 | 3–4,5 | [E] |
| HPL collé 0,8 / compact HPL 12 | – | 1,1 / 17 | [E] |
| Profilé alu rainuré 20–40 ; tasseau 27–35 | – | 0,5–1,5 kg/m | [E] |

### 2.5 Extérieur
| Équipement | Cotes / masse | Fiab. |
|---|---|---|
| Store Fiamma F80s (toit) | boîtier/toile (cm) 290/278 à 450/431 (7 tailles) ; avancée 200 (290) ou 250 (≥ 320) ; 27–36,5 kg | [V][2] |
| Store F45s (mural) | F45s 300 = 308 cm ; kit moteur | [V][19] |
| Porte-vélos portes AR | 2–4 vélos, 35–60 kg | [E] |
| Toit relevable | lit ≈ 1 200 × 2 000 ; ≈ 3,50 m toit levé | [V][7]/[E] |
| Charge de toit Ducato | ≈ 150 kg (à vérifier) | [E] |

## 3. Règles et contraintes
| Règle | Niveau |
|---|---|
| Sièges + table, couchage, cuisine, rangements **solidement fixés** (table amovible admise) | OBLIGATOIRE VASP [V][5] |
| Places ajoutées : ancrages de sièges R17-04, ancrages de ceintures R14-03, ceintures R16-04 (1re immat. ≥ 20/10/2007 ; avant 2000 : sièges solidement fixés) ; sièges non routiers signalés | OBLIGATOIRE VASP [V][6] |
| Embase pivotante homologuée pour le modèle (rehausse 20–40 mm ; frein à main surbaissé Ducato) | OBLIGATOIRE VASP / cotes [E] |
| CU = PTAC − PV − 75 × N > 10 × N + 10 × L | OBLIGATOIRE VASP [V][5] |
| R26 (store, marchepied), R43, R122, R55, R10, UE 2021/535 selon équipements | OBLIGATOIRE VASP [V][5] |
| Meubles : tenue ≥ 10 g vers l'avant (20 kg → ≈ 2 kN), 20 g derrière ou au-dessus des places | RECOMMANDATION [E] (valeurs R14/R17 à vérifier) |
| Rivets-écrous M6/M8 dans longerons, contre-plaques, visserie 8.8/10.9 | NORME bonne pratique [E] |
| Push lock, coulisses verrouillables 40–100 kg (type Accuride) ; magnétiques seuls interdits en roulage | NORME bonne pratique [E] |
| Angles R ≥ 5, chants protégés ; pas de plan en pierre | RECOMMANDATION [E] |
| Masses équilibrées G/D, lourdes au droit de l'essieu AR ; trappes d'accès techniques | NORME bonne pratique [E] |

## 4. Options à choisir par l'utilisateur
**D1 — Implantation** (vue de dessus, cabine à gauche, porte latérale/Y− en bas, largeur 1 790) [C/E]
```
L1 Classique (L3, dominant)          L4 Garage XXL / lit relevable
+-----+--------+---------+--------+  +-----+--------+--------+----------+
|siege|banq 2pl|SDB 800  |LIT     |  |siege|banq 2pl|CUISINE |LIT 1400x |
|piv. |[TABLE] +-couloir-+1400x1900  |piv. |[TABLE] |1200x400|1900 relev|
|siege|PORTE   |CUISINE  |garage  |  |siege|PORTE   |couloir |GARAGE    |
|piv. |LAT.    |1200-1500|h900-1000  |piv. |LAT.    |frigo   |h>=915    |
+-----+--------+---------+--------+  +-----+--------+--------+----------+
X: 0   ~1000    ~2250     ~3650
L2 Jumeaux (L4 6,36 m)               L5 Van <= 5 m (T6, Trafic, Custom)
+-----+--------+--------+---------+  +-----+-------------+-------------+
|siege|banq    |SDB     |LIT 750  |  |siege|CUISINE 1300-|R'n'R 3 pl.  |
|piv. |[TABLE] +couloir-+entre 290|  |piv. |1600x350-400 |1150-1200 l. |
|siege|PORTE   |CUISINE |LIT 750  |  |siege|porte [Lagun]|lit 1150x1900|
+-----+--------+--------+---------+  +-----+-------------+-------------+
L7 Face-a-face arriere                + toit relevable lit 1200x2000
+-----+--------+------------------+
|cab. |CUISINE |BANQ 600x1900     |  table 700-720, abaissee 350-400
|     +--------+ -> lit 1790x1900 |  garage sous assises 350-400
|     |SDB/arm.|BANQ 600x1900     |
+-----+--------+------------------+
```
| Choix | + | − / impact |
|---|---|---|
| L1 classique (L2H2/L3H2) | toujours prêt, 4 places, garage | flares si > 1,80 m |
| L2 jumeaux (L4) | lits 1 900 séparés | 6,36 m, garage bas |
| L3 lit central longitudinal (≥ 6,3 m) | accès 2 côtés | consomme 1 950–2 000 |
| L4 garage XXL / lit relevable | vélos debout, rails L-track | moins de rangement haut |
| L5 Rock'n'Roll + toit relevable (≤ 5 m) | parkings, 4 couchages | lit chaque soir ; 60–90 kg, 3 207 € [V][3] |
| L6 dînette en L (L2) | lit d'appoint 600–700 × 1 800 | – |
| L7 face-à-face | 6 assises, lit 1 790 de large | lit chaque soir, garage 350–400 |
| L8 cuisine arrière | cuisine « dehors » l'été | hiver/ville ; lit pavillon ou R'n'R |
| L9 lit de pavillon élec. (H3) | salon libre, grande SDB/garage | 2 500–5 000 €, 40–70 kg |
| L10 studio sans SDB (L2H2) | le plus léger et moins cher | WC sec seulement |

Selon longueur [E] : ≤ 5,0 m → L5, L6 ; 5,4 m → L1 sans SDB, L10, L6 ; 6,0 m → **L1 complet**, L4, L9 ; 6,3–6,4 m → L2, L3, L4 ; > 6,9 m → L3 + SDB séparée.

**D2 — Lit** : 140×200 · 140×190 (flares) · 140×185 sans flares · 130×190 · 120–122×190–200 · jumeaux 2×750×1 900.
**D3 — Mécanisme** : fixe (simple) · peigne (léger, manipulation) · relevable arrière (garage pleine hauteur) · pavillon électrique (cher, lourd, H3) · Rock'n'Roll (places + couchage) · toit relevable.
**D4 — Garage** : 500–700 bagages · 900 VTT roue AV démontée (limite H2) · 1 050–1 150 VTT complet · 1 200 VAE.
**D5 — Toit** : H2 · H3 (+250) · toit relevable · rehausse polyester.
**D6 — Panneaux** : CP peuplier (éco) · CP bouleau (chants apparents) · CP léger décor PVC (prêt à poser) · allégé/sandwich · alu nid d'abeille (cher) → 70 à 200 kg.
**D7 — Ossature** : profilés alu rainurés (démontable) · tasseaux collés-vissés (DIY) · rails Airline/L-track.
**D8 — Plan de travail** : CP stratifié 18 · massif 27 · compact HPL 12 (17 kg/m²).
**D9 — Matelas** : mousse HR · HR + latex/mémoire 40–50 (durcit au froid) · ressorts ensachés (lourd).
**D10 — Table** : Lagun (≤ 700 × 500, pivotante, fiche non relue) · pied télescopique sur embase (convertible en lit) · rail de table · murale pliante.
**D11 — Style** : scandinave · chalet · minimaliste (push, HPL uni) · industriel · bohème · yacht · nature/pastel (décors Morland [V][13]) ; LED 2 700–3 000 K.
**D12 — Extérieur** : store toit F80s / mural F45s / motorisé / aucun · porte-vélos portes / attelage (VAE) / garage intérieur · galerie + échelle · marchepied · moustiquaires.

## 5. Interactions avec les autres domaines
- Porteur (L/H) → layouts possibles et hauteur de garage.
- Masse mobilier + eau (1 kg/L) + batteries → charge utile et essieux (**07-reglementation-homologation**).
- Banquette, embases pivotantes → dossier R14/R16/R17 (**07**).
- Frigo, cuisson (induction → électricité ; gaz → EN 1949/EN 721, **07**).
- Réservoirs/SDB → domaine eau ; au droit de l'essieu.
- Lit, meubles hauts → gaines, aérateurs, isolation ; trappes vers batterie, chauffage, vannes.
- Store, solaire, galerie → hauteur hors tout, péage, R26 (**07**).

## 6. Erreurs classiques à éviter
- Dessiner sur cotes catalogue sans mesurer ni retirer l'habillage et le galbe.
- Lit transversal de 1 900 sans flares ; jumeaux 2 × 800 + 300.
- Garage trop bas en H2 ; oublier l'épaisseur du sommier.
- Couloir mesuré hors poignées ; meuble haut à < 850 du matelas.
- Visser dans la tôle fine ; loqueteaux magnétiques seuls ; plan en pierre.
- Banquette maison avec ceintures ; embase non homologuée.
- Sommier plein sans tapis 3D (condensation) ; mobilier massif → PTAC dépassé.

## 7. Points encore à vérifier
- Cotes du véhicule réel (millésime, H2/H3, position X et largeur de la porte latérale, passages de roue).
- Fiches non relues : Pössl 2024, Lagun, Fiamma F45s, Accuride, Item, RIB.
- Valeurs d'essai R14/R17 (g, kN) ; charge de toit admissible ; gain réel des flares.
- Positions X des schémas : indicatives, à recaler sur la porte et l'essieu.

## 8. Sources
1. https://vanshelves.co.uk/blogs/news/fiat-ducato-l3h2-dimensions
2. Fiamma F80s : https://fiamma.it/virtual-tour/wp-content/uploads/2023/02/F80s_EN.pdf
3. Reimo, banquette lit 1700 × 1000 : https://www.reimo.com/fr/accessoires-camping-car/siege-banquette-lit-ceinture-embase-tournante-camping-car/banquette-pliante/13109/banc-de-couchage-siege-un-lateral.-accoudoir-ceintures-3-points-lit-1700x1000mm
4. Reimo, banquette VW T6 1155 mm : https://www.reimo.com/en/camper-van-conversion-shop/t5-camper-conversion-vw-t6-conversion-swb/campervan-conversion-kit-vw-t5t6-trio-style/37652/sleeper-bench-vw-t6/5-v3100-gr.8-rigid-1155-mm-wide-3-seater-compl.-upholstered
5. DREAL PdL, glossaire : https://www.pays-de-la-loire.developpement-durable.gouv.fr/IMG/pdf/glossaire_van_amenage-2.pdf
6. DREAL ARA, sièges/banquette 2023 : https://www.auvergne-rhone-alpes.developpement-durable.gouv.fr/IMG/pdf/tableausiegebanquettearriere_2023.pdf
7. Hymer Free 600 : https://www.camping-car.com/fiches-techniques/30596-hymer-camper-vans-free-600-fiat-ducato-22-140-ch-2023/
8. Hymer Free 600S Campus : https://www.camping-car.com/tous-les-essais/29334-hymer-free-600s-campus-un-fourgon-sur-mercedes-sprinter
9. Font Vendôme DuoVan Garage 2026 : https://docs.campingcar-infos.com/docs/Font-Vendome%20(vans)/FontVendome%202026%20DuoVan%20Garage.pdf
10. Project Van Life : https://forum.projectvanlife.com/t/design-ergonomic-and-clearances-considerations/4737
11. VanLife Outfitters : https://www.vanlifeoutfitters.com/blogs/blog/layout-design-start-with-the-bed-and-build-everything-else-around-it
13. H2R, CP léger Morland : https://www.h2r-equipements.com/contreplaque-et-stratifie-d-ameublement-van-amenage/37582-61969-panneau-contreplaque-leger-pvc-2500-x-1220-x-15-mm-morland.html
19. Mecatechnic, F45s 300 : https://www.mecatechnic.com/fr-FR/p/store-f45s-300-fiamma-l-store-308-cm-toile-royal-blue-boitier-blanc-pour-fourgons-amenages_CS12402
(Numéros conservés du dossier de recherche ; autres sources : voir recherche/06.)
