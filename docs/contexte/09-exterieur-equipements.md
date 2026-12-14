---
domaine: Extérieur et équipements de carrosserie
version: 1.0 (14/12/2026)
sources_recherche: 06-mobilier-ergonomie-layouts.md (§9), 07-reglementation-homologation.md (§2, §7, §9), 01-porteurs-structure-poids.md (§3, §5), 04-plomberie-eau-sanitaires.md (§6.3), 08-eclairage-multimedia-connectivite.md (§1.4), 03-electricite-energie.md (§4.3, §11) + vérifications web du 14/12/2026
---
# 09 — Extérieur : toit, store, portage, châssis, protections, sécurité

Légende : [V] vérifié sur une source citée · [E] estimation ou expertise courante, à confirmer · [C] calcul.
Repère 3D : X = 0 à la face arrière de la cloison cabine, X vers l'arrière ; Y vers la gauche (côté conducteur) ; Z vers le haut, à partir du plancher tôle ; en mm. Gabarit de référence : Ducato L3H2 (longueur utile 3 705, hauteur intérieure 1 932, largeur 1 870). En France, la porte latérale coulissante et le store sont **à droite, donc en Y négatif**.

## 1. L'essentiel en 10 points
1. **Tout ce qui dépasse de la carrosserie se paie trois fois** : en masse (charge utile), en hauteur (péage classe 2 au-delà de 2 m, parkings) et en homologation (saillies R26 pour le store et le marchepied) [V][1].
2. **Le toit relevable et la rehausse sont des transformations notables.** Il faut une RTI, l'accord du constructeur et le rapport d'essai du fabricant du toit [V][1]. Comptez 100 à 120 kg et 4 500 à 9 000 € posé [V][3][4].
3. **Sur un fourgon H2, le toit relevable sert surtout à ajouter un couchage**, pas à se tenir debout : la hauteur intérieure est déjà de 1 932 mm. Sur un fourgon compact (Trafic, T6), il conditionne la station debout.
4. **Le store est l'équipement extérieur le plus rentable** : 700 à 1 200 €, 20 à 30 kg, avancée de 2,5 m à partir de 3 m de longueur [V][5][6]. Il exige un rapport R26 pour le dossier DREAL [V][1].
5. **Une masse en porte-à-faux arrière, comme un porte-vélos chargé, déleste l'essieu avant moteur d'un fourgon traction.** Il faut la vérifier par le calcul des moments [V][2]. Les VAE (≥ 25 kg chacun) vont dans le garage intérieur ou sur l'attelage, pas sur les portes.
6. **La charge sur le toit est limitée** (≈ 150 kg galerie comprise sur un Ducato, **à vérifier** dans la notice) [E]. Les panneaux solaires, la galerie, le store et la clim remontent le centre de gravité.
7. **Les pneus, jantes et suspensions qui changent de dimensions ou de caractéristiques exigent une RTI.** Le ministère la déconseille [V][1]. Des ressorts d'air **auxiliaires**, livrés avec leur certificat, ne changent pas le PTAC [V][7][E].
8. **Le 4×4 coûte cher en tout** : Dangel est facturé à partir de 9 500 € HT sur un fourgon compact électrique [V][8], davantage sur un grand fourgon [E]. Il ajoute environ 100 à 200 kg et monte la hauteur [E]. Sur un Ducato, c'est le premier poste qui menace le PTAC de 3,5 t.
9. **Tout perçage extérieur doit être traité** : apprêt sur le chant, puis mastic MS ou PU. Il faut passer par un longeron ou un renfort, jamais par une tôle seule (voir 01). Les trappes de service sont à placer avant de modéliser le mobilier intérieur.
10. **L'antivol est une question d'assurance** : serrures additionnelles sur les portes, alarme volumétrique et tracker GPS. Les assureurs camping-car le demandent souvent au-delà d'une certaine valeur [E].

## 2. Valeurs de référence pour la modélisation 3D

### 2.1 Toit, rehausse, galerie
| Élément | Cotes / position (mm) | Poids | Prix | Fiab. |
|---|---|---|---|---|
| Toit de tôle Ducato H2 (extérieur) | Z ≈ 1 980–2 000 ; hauteur hors tout du véhicule ≈ 2 520–2 600 depuis le sol | — | — | [E] ; Pössl/Westfalia 2,58–2,60 m [V][9][10] |
| Plancher tôle au-dessus du sol | Z = 0 ↔ ≈ 540–560 au-dessus du sol (en charge) | — | — | [E] |
| Toit relevable Sky-Up (Ducato H2, 5,99 m) | +199 mm de hauteur fermé ; matelas 2 000 × 1 370 | 100 kg | 3 924 € + 900 € de pose | [V][3] |
| Toit relevable Hymer GCS (Sprinter, option usine) | — | +120 kg | 4 565–5 075 € | [V][4] |
| Toit relevable Hymer Free 600 (Ducato) | hauteur 3,50 m levé contre 2,60–2,70 m fermé | — | option | [V][11] |
| Toit relevable SCA / Reimo / Polyroof (Trafic, T6, Custom) | lit ≈ 1 200–1 400 × 2 000 ; hauteur sous toit levé ≈ 2 000–2 200 depuis le plancher | 60–90 kg | 4 000–7 000 € posé | [E] ; SCA : pose obligatoire en centre agréé [V][12] |
| Rehausse fixe polyester (compact) | +300–450 mm de hauteur | 40–80 kg | 3 000–6 000 € posé | [E] |
| Barres de toit sur points d'origine ou rails | 2 à 4 barres, Z + 60–100 | 6–15 kg | 200–600 € | [E] |
| Galerie alu plate (Front Runner, Van Compass…) | L ≈ 2 500–3 500 × l ≈ 1 500–1 700 × h 60–100 | 25–45 kg | 1 200–2 500 € | [E] |
| Échelle sur porte arrière gauche | ≈ 1 600 × 350, saillie 60–80 | 5–8 kg | 300–500 € | [E] |
| Coffre de toit 400–500 L | ≈ 1 900 × 800 × 400 | 15–20 kg (+ 50–75 kg de charge) | 400–900 € | [E] |

### 2.2 Store et auvent (côté droit, Y ≈ −935 à −960 face extérieure, Z ≈ 1 900–2 000)
| Modèle | Longueurs (cm) | Avancée | Poids | Prix TTC | Fiab. |
|---|---|---|---|---|---|
| Fiamma **F45s** (mural, adaptateurs propres au fourgon) | 190 / 230 / 260 / 300 / 350 / 375 / 400 / 450 | 100 / 150 / 200 / 250 (≥ 300) | 11,5 / 16,5 / 19,5 / 23 / 25 / 26 / 27 / 29,5 kg | 640–1 000 € | [V][5] |
| Fiamma **F80s** (sur le toit, boîtier affleurant) | 290 / 320 / 340 / 370 / 400 / 425 / 450 | 200 (290) ; 250 (≥ 320) | 27–36,5 kg | ≈ 1 300–2 000 € [E] | [V][13] |
| Thule **Omnistor 5200** (mural) | 192 / 232 / 262 / 302 / 352 / 375 / 402 / 452 / 502 (motorisé 505) | 140 / 180 / 200 / 250 | 28 kg (402) | 1 199 € (402) | [V][6] |
| Thule Omnistor 6300 (sur le toit) | jusqu'à ≈ 500 | 250 | ≈ 30–40 kg | — | [E] |
| Section du boîtier fermé | ≈ 100–130 de haut × 90–110 de saillie | — | — | — | [E] |
| Rampe LED de store | 3 à 5 W, ambre ou 2 700 K | — | — | 30–80 € | [V][14] |

Règle de longueur : store ≈ longueur de caisse moins la porte arrière. Un L3H2 prend un store de 375 à 400 cm placé entre X ≈ −400 (au-dessus de la cabine) et X ≈ 3 600 [E].

### 2.3 Portage, châssis, accès
| Élément | Cotes / position | Poids | Prix | Fiab. |
|---|---|---|---|---|
| Porte-vélos sur portes arrière (Fiamma Carry-Bike) | 2–4 vélos ; saillie ≈ 350–450 derrière X ≈ 3 750 | 8–12 kg ; charge 35–60 kg | 300–600 € | [V][2] / [E] |
| Porte-vélos d'attelage (plateforme) | saillie 600–700 ; boule à Z ≈ −100 à −200 | 15–20 kg ; charge 50–60 kg | 400–1 000 € | [E] |
| Rail de garage intérieur (Fiamma Garage Plus) | au plancher du garage, sous le lit arrière | 2–4 kg | 60–150 € | [V][15] |
| Attelage homologué R55 | sous le seuil arrière | 25–40 kg | 500–1 200 € posé | [V][1] / [E] |
| Marchepied électrique (Thule Single Step) | sous la porte latérale, Z ≈ −250 à −300 ; sortie ≈ 400–550 | 12–20 kg ; 20–30 A en manœuvre | 500–1 000 € | [E] ; saillies R26 |
| Ressorts d'air auxiliaires VB SemiAir 2 circuits (Ducato) | sur l'essieu AR, compresseur en cabine | ≈ 10–15 kg [E] | 1 050–1 286 € TTC | [V][7][16] |
| Suspension pneumatique intégrale AR | — | 20–40 kg | 4 000–8 000 € | [E] |
| Pneus AT/« all-terrain » 3PMSF à dimensions d'origine (×4) | même diamètre | +1–3 kg/roue | 800–1 600 € | [E] |
| Sabot moteur / réservoir en acier ou alu | sous la caisse | 10–25 kg | 300–900 € | [E] |
| Bavettes AR / garde-boue | — | 2–4 kg | 50–150 € | [E] |
| 4×4 Dangel (fourgon compact électrique) | caisse surélevée, blindages, essieu AR électrique | — | 9 500 € HT ; blocage de différentiel 895 € | [V][8] |
| 4×4 Dangel Ducato, Quigley Transit, Sprinter 4×4 usine | + 60–100 de hauteur | +100–200 kg | 10 000–15 000 € [E] | [E] |
| Roue de secours | Ducato : sous le plancher AR ; support latéral Dangel à 190 € | 25–30 kg | — | [V][8] / [E] |

### 2.4 Services et ouvertures de caisse
| Élément | Découpe / cotes | Position type | Fiab. |
|---|---|---|---|
| Prise CEE 230 V encastrée | ≈ 100 × 100, profondeur 60–80 | flanc droit ou gauche bas, X 2 500–3 500, Z 150–300 | [E] ; voir 03 |
| Prise de douche extérieure | boîtier ≈ 150 × 110, profondeur 60–80 | montant AR ou sous la porte AR | [V][17] |
| Trappe de service (soute, cassette WC, réservoir) | 300 × 300 à 700 × 400 | sous le lit AR, flanc | [E] |
| Trappe de remplissage d'eau | Ø ≈ 100–130 | flanc, Z ≈ 400–600, au-dessus du réservoir | [E] ; voir 04 |
| Coffre gaz, aération basse | voir 05 ; décharge au sol | — | [V] (voir 05) |
| Moustiquaire de porte latérale (plissée ou enrouleur) | cadre ≈ 1 250 × 1 800, épaisseur 40–60 | X ≈ 0–1 250, Y = −935 | [E] |
| Occultants extérieurs isolants (pare-brise et vitres cabine) | housse aimantée ou pincée dans les portes | cabine | [E] |
| Éclairage extérieur (applique ou spot de soute) | 3–5 W par zone | au-dessus de la porte latérale, dans le garage | [V][14] / [E] |

## 3. Règles et contraintes
| Règle | Niveau |
|---|---|
| Toit relevable ou rehausse : RTI, accord du constructeur et rapport d'essai du fabricant ; nouvelle hauteur à déclarer | OBLIGATOIRE VASP [1] |
| Découpes de toit et de flancs dans les zones autorisées du guide carrossier ; vitrages R43 | OBLIGATOIRE VASP [1] |
| Store banne et marchepied : rapport de saillies R26 | OBLIGATOIRE VASP [1] |
| Attelage homologué R55 pour ce modèle ; PTRA à respecter ; permis B96 ou BE selon l'ensemble | OBLIGATOIRE [1] |
| Porte-vélos qui masque la plaque ou les feux : plaque répétée et rampe de feux | OBLIGATOIRE (code de la route) [1] |
| Pneus, jantes ou suspension modifiés (dimensions, indice) : RTI | OBLIGATOIRE [1] |
| Charge par essieu et répartition (Ducato : 40–70 % AV, écart G/D ≤ 100 kg) | OBLIGATOIRE constructeur [2] |
| Charge de toit ≤ valeur de la notice (galerie, coffre et panneaux compris) | NORME constructeur |
| Hauteur > 2 m → péage classe 2 ; signalisation des gabarits (ponts, parkings) | Contrainte d'usage [1] |
| Perçages : apprêt anticorrosion, mastic, rivets-écrous dans le renfort | NORME bonne pratique (01) |
| Éclairage extérieur ambre ou 2 700 K, éteint en roulage | RECOMMANDATION [14] |
| Roue de secours accessible avec le garage plein, ou kit anti-crevaison avec un compresseur | RECOMMANDATION |

## 4. Options à choisir par l'utilisateur
1. **Toit** : (a) d'origine H2/H3, 0 € ; (b) lanterneaux seuls (voir 02) ; (c) toit relevable couchage +2 places, +100–120 kg, 4 500–9 000 €, RTI lourde ; (d) rehausse fixe (compact), +40–80 kg, 3 000–6 000 € ; (e) galerie plate et terrasse de toit, +25–45 kg, 1 200–2 500 €.
2. **Store** : (a) aucun ; (b) F45s ou Omnistor 5200 de 300–400 cm, 23–28 kg, 700–1 200 € ; (c) même store motorisé, +2 kg, +400–600 € et du 12 V ; (d) F80s sur le toit, 27–36 kg ; (e) auvent tunnel indépendant, 5–10 kg, 300–800 €.
3. **Vélos** : (a) aucun ; (b) porte-vélos sur portes, 2 vélos musculaires, 10 kg + 30 kg ; (c) attelage et plateforme, VAE, 40–60 kg en porte-à-faux, 900–2 200 € ; (d) garage intérieur avec rails, sans saillie mais avec un lit haut (voir 06) ; (e) coffre de toit ou vélos sur galerie, déconseillé avec un toit H2.
4. **Châssis et route** : (a) d'origine ; (b) pneus AT 3PMSF à dimensions d'origine, 800–1 600 € ; (c) + ressorts d'air auxiliaires, 1 050–1 300 € ; (d) + sabots et protections, 300–900 € ; (e) 4×4 (Dangel/Quigley/4Matic/4Motion), +10–15 k€ et 100–200 kg.
5. **Accès et confort extérieur** : marchepied électrique, douche extérieure (chaude ou froide), prise CEE, éclairage de store, moustiquaire de porte latérale. Chaque élément s'ajoute à la carte.
6. **Esthétique et discrétion** : (a) d'origine blanc ; (b) vitres teintées ou films (vitres AR seulement) ; (c) covering partiel, 800–2 000 € ; (d) covering complet ou peinture, 2 500–5 000 € ; (e) look « furtif » sans baies, isolant mais sombre.
7. **Antivol** : (a) aucun ; (b) serrures additionnelles sur les portes AR et latérale, 150–400 € ; (c) + alarme volumétrique, 300–800 € ; (d) + tracker GPS 4G avec abonnement, 100–250 € + 3 à 8 €/mois ; (e) + coffre-fort intérieur.

## 5. Interactions avec les autres domaines
- Toit relevable → supprime une partie de la surface solaire. Il faut **un parc batterie plus gros ou des panneaux souples sur le toit relevable** (voir 03). Il impose aussi l'isolation de la toile en hiver (voir 02).
- Store + galerie + panneaux → charge de toit et centre de gravité ; à intégrer au bilan de masse (voir 01).
- Garage à vélos → hauteur du lit et layout (voir 06) ; porte-vélos AR → délestage de l'essieu avant (voir 01).
- Douche extérieure → pompe à pressostat et eau chaude (voir 04) ; prise CEE → chargeur 230 V et différentiel 30 mA (voir 03).
- Marchepied électrique, store motorisé, tracker et alarme → consommations de veille et fusibles (voir 03). Justificatif CEM R10 pour ce qui fonctionne en roulage (voir 07).
- Toutes les saillies (store, marchepied, attelage) → pièces du dossier DREAL (voir 07) et budget (voir 10).

## 6. Erreurs classiques à éviter
- Acheter un store sans les **adaptateurs propres au fourgon**, ou le fixer dans la tôle fine sans renfort.
- Monter 2 VAE sur les portes arrière : charnières surchargées, essieu avant délesté, plaque masquée.
- Oublier la hauteur hors tout : panneaux + galerie + coffre > 2,80 m font les parkings souterrains et les drive impossibles.
- Changer les pneus de taille (look « overland ») sans RTI. L'assurance peut refuser l'indemnisation en cas d'accident.
- Percer le toit au-dessus d'une traverse ou dans une zone interdite par le guide carrossier.
- Laisser la prise CEE, la trappe de remplissage et la trappe de cassette du côté circulation, ou là où le store ne les protège pas.
- Choisir un toit relevable sur un H2 pour « gagner de la hauteur » : on paie 5 k€ et 100 kg pour un couchage qu'un lit de pavillon peut fournir (voir 06).

## 7. Points encore à vérifier
- Charge de toit admissible du Ducato X290 et du Sprinter W907, dans la notice ou le guide carrossier (non trouvée en ligne) [E].
- Prix réels posés des toits relevables SCA, Reimo et Polyroof pour Ducato, Trafic et Custom, en 2026 (devis) [E].
- Prix Dangel 4×4 pour le **Ducato/Jumper/Boxer** grand fourgon (absent du tarif 01/04/2026 consulté) [E].
- Section et saillie exactes du boîtier F45s ; existence des adaptateurs Ducato X290 2024+.
- Les ressorts d'air auxiliaires exigent-ils une mention à la RTI en VASP ? Interroger la DREAL.
- Hauteur hors tout exacte d'un Ducato L3H2 2024+ à vide, dans la fiche constructeur.

## 8. Sources
1. Dossier recherche 07 (DREAL Pays de la Loire, dossier van aménagé ; transformations notables ; péages ASFA) : https://www.pays-de-la-loire.developpement-durable.gouv.fr/IMG/pdf/fiche_constitutive_dossier_van_amenage.pdf
2. Dossier recherche 01 (guide carrossier Fiat Ducato : charges et répartition par essieu) et 06 §9.
3. Camping-car.com, toit relevable Sky-Up (Carriage RV) pour Ducato H2 : https://www.camping-car.com/equipements-et-accessoires//26168-le-toit-relevable-sky-up-distribue-en-france-par-carriage-rv
4. Hymer, données techniques et prix 2026, vans (Grand Canyon S, option toit relevable) : https://docs.campingcar-infos.com/docs/Hymer/Hymer%202026%20Vans%20DonneesTechniquesPrix.pdf
5. Camping-Car Plus, store Fiamma F45s Titanium de 1,90 à 4,50 m : https://www.camping-car-plus.com/camping-stores/stores-et-auvents/stores-de-parois-fiamma/store-fiamma-f45s-titanium-de-1m90-a-4m50-royal-grey-8456.html
6. Thule, Omnistor 5200 402 × 250 : https://www.thule.com/fr-lu/awnings/manual-awnings/thule-omnistor-5200-402x250-_-390400xx (gamme de longueurs dans les URL produits Thule)
7. Reimo, VB SemiAir 2 circuits Comfort, Ducato 250 (1 286 €, certificat TÜV) : https://www.reimo.com/en/camping-shop/motorhome-accessories-motorhome-technology/motorhome-air-suspension-camper-air-suspension/10400/vb-semiair-2-circle-auxiliary-air-spring-comfort-set-fiat-ducato-250
8. Dangel, tarif au 01/04/2026 (EN) : https://www.dangel.com/sites/www.dangel.fr/files/pdf/Tarifs%20au%2001.03.2026/EN_Tarif_Dangel_01_04_2026.pdf
9. Camping-car.com, fiche Pössl Summit 600 Prime 2026 : https://www.camping-car.com/fiches-techniques/36129-possl-summit-600-prime-premium-citroen-jumper-22-140-ch-2026/
10. Camping-car.com, fiche Westfalia Columbus 600 D 2027 : https://www.camping-car.com/fiches-techniques/westfalia-columbus-600-d-fiat-ducato-2-2-140-ch-2027/
11. Camping-car.com, fiche Hymer Free 600 2023 : https://www.camping-car.com/fiches-techniques/30596-hymer-camper-vans-free-600-fiat-ducato-22-140-ch-2023/
12. Mon-camping-car.com, toit relevable SCA pour Trafic (pose en centre agréé) : https://www.mon-camping-car.com/groupage-toit-relevable-trafic-sca.html
13. Fiamma, fiche F80s : https://fiamma.it/virtual-tour/wp-content/uploads/2023/02/F80s_EN.pdf
14. Dossier recherche 08 §1.4 (éclairage de store, Reimo et Fiamma Rafter LED).
15. Camping-Car Plus, Fiamma Garage Plus : https://www.camping-car-plus.com/equipement-exterieur/portage/porte-velos-fiamma/porte-velos-fiamma-garage-plus-7724.html
16. Reimo, kit de suspension pneumatique 7.3 Comfort, Ducato (1 050 €) : https://reimo.com/en/camping-shop/motorhome-accessories-motorhome-technology/motorhome-air-suspension-camper-air-suspension/42343/7.3-air-suspension-system-comfort-for-fiat-ducato-and-the-like-from-2006
17. Dossier recherche 04 §6.3 (douche extérieure).
18. Mecatechnic, store F45s 300 : https://www.mecatechnic.com/fr-FR/p/store-f45s-300-fiamma-l-store-308-cm-toile-royal-blue-boitier-blanc-pour-fourgons-amenages_CS12402
