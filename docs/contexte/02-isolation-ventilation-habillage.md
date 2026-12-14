---
domaine: isolation-ventilation-habillage
version: 1.0 (14/12/2026)
sources_recherche: /mnt/project-files/van/recherche/02-isolation-ventilation-habillage.md
---
# 02 — Isolation, insonorisation, plancher, habillage, ventilation et ouvertures

Fiabilité : **[V]** lu dans la source citée · **[C]** calculé à partir d'un [V] · **[E]** estimé (pratique courante, à confirmer).
Cotes en mm dans le **repère commun** défini dans 01-porteurs-structure-poids §0 (X vers l'arrière depuis la cloison/dossiers, Y vers la gauche, Z vers le haut depuis le plancher tôle).

## 1. L'essentiel en 10 points

1. **Épaisseurs à retrancher** à la boîte tôle : parois ≈ 25 mm depuis la face des renforts (≈ 45–60 depuis la tôle) ; plafond ≈ 50–60 ; plancher ≈ 35–50 ; extrémités ≈ 25 [E/V][10][11].
2. Bilan : largeur −50 mm (entre renforts), hauteur −85 à −110 mm. Un Trafic H2 isolé garde ≈ 1,85 m sous plafond [V][11].
3. **Armaflex 19 mm** (cellules fermées, λ 0,033, ≈ 1,17 kg/m², R ≈ 0,58) collé en plein sur la tôle = solution de base, pare-vapeur intégré [V][1][10].
4. Pour plus de R : **hybride** Armaflex contre la tôle + laine de bois/mouton 50 mm + **frein-vapeur côté intérieur** (R ≈ 2) [V][11] / [C].
5. **Proscrire** laine de verre, laine de roche (tassement, humidité) et ouate de cellulose (sels de bore corrosifs) [V][3].
6. Condensation : à 20 °C / 60 % HR, le point de rosée est ≈ 12 °C ; toute surface plus froide condense → traiter les ponts thermiques (renforts, vis, cadres) [C].
7. La **ventilation** est le premier moyen anti-condensation (40–60 g/h de vapeur par personne) : un extracteur en toit + entrée basse opposée [E].
8. **Alubutyl** = anti-vibration, pas isolant ; 25–50 % des grands panneaux suffisent (≈ 20–40 kg évités par rapport à une pose totale) [V/E][6].
9. VASP : ventilations **permanentes** obligatoires (L2/L3 = 5–10 m² : 100 cm² haut en toit + 15 cm² bas), grille basse ≤ 10 cm du sol fini [V][7].
10. Une baie Dometic S4 impose une **épaisseur de paroi 26–41 mm** au droit du cadre ; une S4 700×400 **n'est pas** une issue de secours (400 < 450/500 mm) [V][5][7] / [C].

## 2. Valeurs de référence pour la modélisation 3D

### 2.1 Couches par zone (de la tôle vers l'intérieur)

| Zone | Composition de référence | Épaisseur (mm) | Masse (kg/m²) | Fiab. |
|---|---|---|---|---|
| Parois (entre renforts) | alubutyl 2 (partiel) + Armaflex 19 (ou laine dans les creux) + tasseau ≈ 20 + CP 5 (ou lambris 10) | 25 depuis renforts ; 45–60 depuis tôle | ≈ 4–5 | [E][10][11] |
| Plafond | Armaflex 19 + laine 50 entre tasseaux + habillage 5–10 | 50–60 sous tôle ; ≈ 25 sous arceaux | ≈ 4–6 | [V] ≈ 5 cm [11] / [E] |
| Plancher | tasseaux 27×27 + Armaflex 19 ou XPS 20–30 entre tasseaux + CP 12–15 + vinyle 2 | **37–47** (version fine 33) → Z_sol_fini ≈ +35 à +50 | ≈ 10–14 | [V][9][11] / [C] |
| Portes AR / coulissante | Armaflex 10–19 dans le caisson + panneau CP 3–5 | 10–25 | ≈ 2–3 | [E] |
| Passages de roue | Armaflex 10–19 collé + coffrage | 15–25 + coffrage | — | [E] |
| Montants, renforts, omégas | Armaflex 6–10 + remplissage des corps creux (coton, laine) | 6–10 | — | [V][10][11] |
| Au droit d'une baie S4 | tôle + cadre bois/alu + habillage | 26 standard, 27–41 admis | — | [V][5] |

### 2.2 Isolants

| Matériau | λ (W/m·K) | ρ (kg/m³) | Épaisseurs van | Prix €/m² | Humidité | Fiab. |
|---|---|---|---|---|---|---|
| **Armaflex AF** (élastomère, cellules fermées) | 0,033–0,034 | ≈ 61 | 6, 10, 19 (std), 25, 32 | 15–21 (19 mm) | pare-vapeur intégré | [V][1][3][10] |
| K-Flex et équivalents | 0,033–0,036 | 50–65 | idem | un peu < Armaflex | idem | [E] |
| Laine de mouton | 0,035–0,045 | 10–20 | ≥ 50 | ≈ 10,5 | frein-vapeur requis | [V][3][13] |
| Laine de bois souple | 0,036–0,042 | 30–55 | ≥ 40 | ≈ 5 | frein-vapeur ; bon déphasage | [V][3][13] |
| Liège expansé (panneau) | 0,038–0,042 | 105–150 | 10–40 (≥ 20 conseillé) | 7–20 | imputrescible | [V][3][12][13] |
| Liège projeté | 0,058 | — | 2–3 / couche | ≈ 14 / couche | anti-pont thermique, trop fin seul | [V][3][12] |
| XPS | 0,029–0,035 | 25–40 | 20–30 (plancher) | 5–6,5 | insensible ; rigide | [V][3][13] |
| PUR/PIR panneau | 0,022–0,030 | 20–50 | 20–40 (plafond plat, plancher) | ≈ 8–15 (30 mm) | parement alu = pare-vapeur | [V] λ / [E] prix |
| PU projeté | 0,025–0,030 | 30–40 | 20–50 | 1–2 k€ le fourgon | continu mais irréversible | [E] |
| 3M Thinsulate SM600L | ≈ 0,042 | ≈ 15 | 38 (≈ 44 réel) | ≈ 26 $/m² | hydrophobe, sans pare-vapeur | [V][4] / [C] |
| Polyester / coton recyclé | 0,034–0,042 | 18–25 | 45–50 | ≈ 6–6,6 | coton : frein-vapeur | [V][3] |
| Isolant mince multicouche | 0,029 (meilleur) | — | 10 | 3,5–25 | pare-soleil, pare-brise seulement | [V][3] |

R = e/λ [C] : Armaflex 19 = 0,58 ; + laine de bois 50 = 1,97 ; mouton 50 = 1,43 ; XPS 30 = 0,91 ; PIR 30 = 1,36 ; Thinsulate 38 = 0,92 ; liège 20 = 0,50 ; CP 5 = 0,04.

### 2.3 Habillage, plancher, insonorisation

| Élément | Épaisseur (mm) | Masse | Usage | Fiab. |
|---|---|---|---|---|
| CP peuplier | 3, 5, 8, 10, 15 (panneaux 2500 × 1220) | ρ 400–480 ; 5 mm ≈ 2,2 kg/m² ; 15 mm ≈ 6,6 | parois, plafond, meubles légers | format [V] / ρ [E] |
| CP bouleau | 4–18 | ρ 650–700 ; 15 mm ≈ 10 kg/m² | plancher, meubles robustes | [E] |
| CP okoumé classe 3 | 5–18 | ρ 450–550 | zones humides | [V][17] / [E] |
| CP peuplier « léger » | 5–15 | ρ 300–380 ; 5 mm ≈ 1,7 kg/m² | habillage allégé | [E] |
| Lambris pin/épicéa | 8–12 | 10 mm ≈ 4,5–5 kg/m² | aspect chalet, vissé sur tasseaux | [V][11] / [E] |
| Moquette 4 voies feutrine | 4,4 | 0,3 kg/m², Bfl-s1 | parois courbes, montants, portes | [V][14] |
| Panneaux préformés (ABS, kits) | 3–5 | 1,5–3 kg/m² | pose rapide | [E] |
| CP plancher 15 mm micro-stratifié | 15 (2500 × 1220) | — | plancher porteur | [V] |
| Vinyle / lino | 2–3 | 1,5–3 kg/m² | sol | [E] |
| Tasseaux | paroi < 20 ; plancher 27×27 ; usuel 20×40 ≈ 0,4 kg/m | — | ossature | [V][11] / [E] |
| Alubutyl 2 mm | 2 | ≈ 3 kg/m² ; ≈ 25 €/m² | 25–50 % des panneaux plats, au centre | [V][6] / [E] |

### 2.4 Ventilation et ouvertures (équipements)

| Produit | Découpe (mm) | Encombrement (mm) | Toit admis | Débit | Conso 12 V | Masse | Prix | Fiab. |
|---|---|---|---|---|---|---|---|---|
| **MaxxFan Deluxe 40×40** | 360×360 à 400×400 | 585 × 417 × 127 fermé ; 237 ouvert | ≤ 62 | 1 560 m³/h, 10 vitesses, réversible, capot pluie | 0,2–2,3 A | 6 kg | 298 € | [V][2] / [C] |
| MaxxFan Deluxe Compact 28×28 | 280×280 | — | 25–65 | 450 m³/h | — | — | 395 € | [V][15] |
| Fiamma Turbo-Vent Premium 40×40 | 400×400 (360–420) | 455 × 455 × 85 | ? | 2 100 m³/h | 0,2–3 A (36 W) | 4,6 kg | ≈ 280 € | [V][8] |
| Dometic Micro / Mini Heki (sans ventilateur) | 280×280 / 400×400 | — | — | naturel | 0 | — | — | [E] |
| Aérateur champignon | Ø 80–125 | Ø 100–150 | — | naturel | 0 | < 1 kg | 20–60 € | [E] |
| **Dometic S4 700×400** (projetable, R43) | **702 × 398** | 745 × 430 | paroi 26 (27–41) | — | — | 6,1 kg | 409 € | [V][5] |
| Autres S4 (500×300 … 1200×600) | ≈ nominale ± 2 | ≈ nominale + 45 × 30 | 26–41 | — | — | 5–12 kg | 300–700 € | [E] |
| Carbest / KCT baies à cadre | ≈ gamme S4 | — | 25–45 | — | — | — | 200–450 € | [E] |
| Vitres spécifiques modèle (collées, coulissantes) | gabarit du panneau | — | collage PU | — | — | — | 150–400 € | [E] |

### 2.5 Bilan de masse indicatif L2H2 (≈ 30 m² de surfaces) [E][C]

| Poste | Hypothèse | kg |
|---|---|---|
| Alubutyl 35 % | 10 m² × 3 | ≈ 30 |
| Armaflex 19 complet | 30 m² × 1,17 | ≈ 35 |
| Tasseaux | 60 m × 0,4 | ≈ 25 |
| Plancher CP peuplier 15 + vinyle | 5 m² × 8,6 | ≈ 43 |
| Habillage CP peuplier 5 | 20 m² × 2,2 | ≈ 44 |
| Lanterneau + 2 baies | 6 + 2 × 6 | ≈ 18 |
| **Total** | | **≈ 190–200** |

## 3. Règles et contraintes

| Règle | Niveau | Fiab. |
|---|---|---|
| Ventilations permanentes non obturables (EN 721) ; 5–10 m² de surface véhicule (L × l hors tout) : haut en toit 100 cm² (ou 200 cm² en paroi avec gaz / 100 sans), bas 15 cm² ; 10–15 m² : 125 / 250 / 20 cm² | OBLIGATOIRE VASP | [V][7] |
| Grille basse à ≤ 10 cm du **sol fini** ; grilles à > 50 cm de toute sortie d'échappement ou de gaz brûlés | OBLIGATOIRE VASP | [V][7] |
| H int. < 1,80 m → ventilation haute **au plafond** ; en paroi seulement si bas de grille ≥ 1,80 m et surface doublée | OBLIGATOIRE VASP | [V][7] |
| Un lanterneau fermable ne compte que s'il a une partie permanente (grille) | OBLIGATOIRE VASP | [E] (voir 07-réglementation) |
| Coffre à gaz : ventilation basse ≥ 100 cm² (ou 2 % du plancher du coffre), étanche vers l'habitacle, sans câble, grille ≥ 25 cm du tuyau d'échappement et ≥ 60 cm de sa sortie | OBLIGATOIRE VASP (EN 1949) | [V][7] |
| Appareils à combustion homologués R122/CE avec thermocouple | OBLIGATOIRE VASP | [V][7] |
| Vitrages ajoutés marqués **43R** ; conserver certificats lanterneau (ventilation, R43) | OBLIGATOIRE VASP | [V][7] |
| Issue de secours : ≥ 2 500 cm², ≥ 50 × 50 cm, une dimension ≥ 45 cm, bord bas < 90 cm du sol, autre panneau que la porte principale, ouverture ≥ 70° | OBLIGATOIRE VASP | [V][7] (à recouper avec 07) |
| Découpe dans un renfort structurel → accord constructeur ; ne pas couper un arceau | OBLIGATOIRE | [V][7] / 01 |
| Isolant fibreux → frein-vapeur côté chaud, joints scotchés ; jamais de « sandwich » étanche des deux côtés | NORME | [V][3][11] / [E] |
| Tasseaux de plancher de même épaisseur que l'isolant ; tasseaux de reprise aux ancrages et autour des passages de roue | NORME | [V][10][11] |
| Alubutyl posé > 5 °C, tôle dégraissée, maroufle | NORME | [V][6] |
| Détecteur CO dès qu'il y a une flamme ; détecteur GPL bas en option ; CO2 > 1 000–1 500 ppm = aérer | RECOMMANDATION forte | [E] |
| Ventilateur en extraction haute (cuisine ou arrière) + entrée basse opposée (balayage diagonal) ; capot pluie | RECOMMANDATION | [E] |
| Air neuf ≈ 15–25 m³/h par personne | RECOMMANDATION | [E] |

## 4. Options à choisir par l'utilisateur

**I1 — Niveau d'isolation**
| Choix | Épaisseur paroi / R | + | − | Impact |
|---|---|---|---|---|
| Été / 3 saisons : Armaflex 10–16 | ≈ 15 / R ≈ 0,4 | léger, fin | froid l'hiver | −10 kg, −300 € |
| Standard : Armaflex 19 partout | ≈ 25 / R 0,58 | simple, étanche vapeur | R limité | réf. ≈ 35 kg, ≈ 600 € |
| Hybride Armaflex + laine naturelle 50 | ≈ 45–60 / R ≈ 2 | confort 4 saisons, sain | frein-vapeur soigné, plus épais | +10–20 kg, perte ≈ 40 mm de largeur |
| Thinsulate 38 | ≈ 45 / R 0,92 | acoustique, hydrophobe | prix, import | ≈ 22 kg, ≈ 800 € |
| Liège (panneaux + projeté) | 20–30 / R 0,5–0,7 | naturel, imputrescible | lourd (ρ 120) | +20–30 kg |
| PU projeté pro | 20–50 / R 1–2 | continuité parfaite | irréversible, corrosion cachée | 1–2 k€ |

**I2 — Plancher** : fin (Armaflex 19 + CP 12 + vinyle = 33 mm) / standard (XPS 20–30 + CP 15 + vinyle ≈ 40–47) / grand froid (XPS 25 + Minicell + CP 15 ≈ 48–50) / plancher chauffant (+ 10–15 mm, voir chauffage).

**I3 — Habillage** : CP peuplier 3–5 (le plus léger) / lambris 10 (chalet, +2,5 kg/m²) / moquette 4 voies (courbes, 0,3 kg/m²) / panneaux préformés kit / mixte CP + moquette sur montants. Impact hauteur : 3 à 10 mm par face.

**I4 — Insonorisation** : aucune / alubutyl 25 % / alubutyl 50 % / complète (+75–90 kg, déconseillé) / Thinsulate seul.

**I5 — Ventilation** : MaxxFan 40×40 / MaxxFan Compact 28×28 / Fiamma Turbo-Vent / lanterneau Heki sans ventilateur + aérateurs / 2 extracteurs (avant + arrière). Conso 0–30 W, 5–6 kg chacun.

**I6 — Baies latérales** : aucune (vitres d'origine) / 1 baie côté porte coulissante / 2 baies (dont 1 issue de secours ≥ 500 mm de haut, ex. 700×500 ou 900×500) / vitres spécifiques modèle / toit ouvrant panoramique. ≈ 6 kg et 300–700 € par baie.

**I7 — Occultation** : stores intégrés aux baies / rideaux isolants intérieurs cabine / pare-soleil extérieur / panneaux aimantés Armaflex 10 + tissu.

## 5. Interactions avec les autres domaines

- **01-porteurs** : cotes tôle −isolation = boîte utile ; Z_sol_fini ≈ +35 à +50 ; lanterneau entre arceaux (mesurer l'entraxe) ; baies hors montants ; masse ≈ 190–200 kg à inclure au bilan par essieu.
- **Couchage** : sur Ducato, largeur habillée ≈ 1780–1820 mm à Z ≈ 900–1100 → lit transversal tout juste ; une isolation hybride épaisse (−40 mm) peut le rendre impossible.
- **Chauffage / gaz** : présence de gaz → ventilations « avec gaz » (paroi 200 cm²), coffre à gaz ventilé ; chauffage diesel : traversée de plancher, conduits à isoler ; puissance dimensionnée selon le R retenu.
- **03-electricite-energie** : ventilateur 0,2–3 A ; câbles à passer **avant** l'habillage, dans gaines, hors isolant collé.
- **04-plomberie-eau-sanitaires** : douche et réservoir → zones humides en CP okoumé ou panneaux PVC ; extraction près de la douche et de la cuisine.
- **06-mobilier-ergonomie-layouts** : meubles fixés sur tasseaux de reprise ancrés dans les raidisseurs ; coffrages des passages de roue.
- **07-reglementation-homologation** : issue de secours, R43, EN 721 / EN 1949.

## 6. Erreurs classiques à éviter

- Laine de verre/roche ou ouate de cellulose dans un fourgon.
- Isolant fibreux sans frein-vapeur, ou pris en sandwich entre deux couches étanches.
- Oublier les renforts, montants et vis traversantes (ponts thermiques → gouttes).
- Couvrir 100 % de la tôle d'alubutyl (poids inutile).
- Panneaux rigides (XPS, PIR) sur tôle courbe sans combler les vides.
- Modéliser la grille basse par rapport à la tôle au lieu du sol fini.
- Choisir une baie trop petite pour l'issue de secours, ou incompatible avec le rail de la porte coulissante une fois projetée.
- Cadre de baie hors plage 26–41 mm.
- Passer les câbles après l'habillage ; fermer les parois sans photos/cotes des réseaux.
- Compter un lanterneau fermé comme ventilation permanente.

## 7. Points encore à vérifier

- μ (résistance à la vapeur) et classement feu de l'Armaflex AF (fiche technique).
- Densités réelles des CP peuplier/bouleau (fiche fournisseur).
- Cotes Dometic S4 autres tailles, Mini/Micro Heki, Fiamma Vent 28, baies Carbest/KCT.
- Épaisseur de toit admissible Turbo-Vent Premium (fiche contradictoire).
- Règle exacte « ventilation permanente » et issue de secours dans EN 721 / EN 1647 (à recouper avec 07-réglementation).
- Pose réelle du Thinsulate sans pare-vapeur en climat français.

## 8. Sources

1. https://www.vanlife-store.com/en/products/armacell-armaflex-af-19-mm-auto-adhesif
2. https://www.mon-camping-car.com/lanterneau-ventile-deluxe-blanc-maxxfan.html
3. https://www.planeterenault.com/1678-thematique-automobile/1698-securite-routiere/10997-vanlife-quels-materiaux-choisir-pour-isoler-son-fourgon-/
4. https://www.secondskinaudio.com/products/3m-thinsulate-sm600l
5. https://www.dometic.com/fr-fr/produit/dometic-s4-9104115557
6. https://www.mon-camping-car.com/isolant-alubutyl-phonique-adhesif-carbest.html
7. H2R, checklist normes AFNOR VASP : https://www.h2r-equipements.com/img/cms/CHECKLIST%20-%20normes%20AFNOR%20VASP%20H2R%20Equipements.pdf
8. https://www.h2r-equipements.com/lanterneau-camping-car-et-fourgon/4363-4432-fiamma-turbo-vent-premium.html
9. https://faroutride.com/floor-installation/
10. https://www.h2r-equipements.com/content/48-armaflex-ou-liege-lequel-choisir-quelle-epaisseur-d-armaflex
11. https://www.planeterenault.com/1678-thematique-automobile/1721-transformer-fourgon-en-van/11248-comment-isoler-van-amenage-de-armaflex-et-laine-bois/
12. https://www.bymycar.fr/webzine/comment-bien-isoler-un-van-techniques-et-materiaux/
13. https://www.pays-de-la-loire.developpement-durable.gouv.fr/tableau-comparatif-des-isolants-a5845.html
14. https://www.mon-camping-car.com/rouleau-de-moquette-extensible-d-habillage-en-feutrine-100m-gris-clair.html
15. https://www.reimo.com/fr/nouveautes/fenetre-lanterneau-heki-aeration-grille-camping-car/lanterneau-camping-car/80359/maxxfan-deluxe-compact-28-x-28-cm-teinte
16. https://faroutride.com/thinsulate/
17. https://www.bricomarche.com/p/contreplaque-okoume-twin-exterieur-classe-3-250x122cm-epaisseur-5mm/3461870045251
18. Non lus (pistes) : fiche Armaflex AF https://toupourvan.fr/img/cms/AF_ARMAFLEX_FT_FR_FR_202203%20(1).PDF ; fiche 3M SM600L https://multimedia.3m.com/mws/media/2667470O/thinsulate-acoustic-insulation-sm600l-tds.pdf ; notice S4 500×300 https://vancore.fr/wp-content/uploads/PDF-Figures-dinstallation-baie-projetable-S4-500-x-300-Dometic.pdf ; Fiamma Vent 28 https://fiamma.it/virtual-tour/wp-content/uploads/2023/02/Vent_28_F_FR.pdf ; CP peuplier 5 mm https://articonnex.com/cdn/shop/files/Fiche_Technique_Contreplaque_Peuplier_Brut_5mm_-_11195.pdf ; pose Armaflex https://www.h2r-equipements.com/content/49-pose-armaflex-isolation-fourgon-amenage
