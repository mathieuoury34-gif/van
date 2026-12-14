---
domaine: Chauffage, gaz, cuisine, froid & climatisation
version: 1.0 (14/12/2026)
sources_recherche: /mnt/project-files/van/recherche/05-chauffage-gaz-cuisine-froid.md
---
# Chauffage, gaz, cuisine & froid : contexte de modélisation

Fiabilité : **[V]** lu sur la source ; **[C]** calcul fait à partir de valeurs [V] ; **[E]** estimation ou règle de l'art, à vérifier sur la notice du modèle retenu.
Repère 3D (mm) : X=0 à la face arrière de la cloison cabine, X vers l'arrière ; Y=0 sur l'axe médian, Y>0 à gauche (côté conducteur) ; Z=0 au plancher tôle, Z vers le haut.
Fourgon type : L2H2/L3H2 Ducato/Sprinter/Crafter. Les positions données sont indicatives [E] et sont à recaler sur les relevés du véhicule (voir 01).

## 1. L'essentiel en 10 points
1. **Le chauffage diesel à air de 2 kW** (Webasto Air Top 2000 STC, Eberspächer S2 D2L, Autoterm Air 2D) suffit pour un fourgon isolé.
   - Appareil d'environ 310 × 120 × 120 mm, 2,6–3,0 kg.
   - Consommation de 0,12–0,28 L/h de gazole et de 10–34 W [V][1][2][3].
   - Une nuit de 8 h consomme environ 1–1,4 L de gazole et 160 Wh [C].
2. **Le Truma Combi 4** (gaz) assure le chauffage (4 kW) et l'eau chaude (10 L) en un seul bloc de 510 × 450 × 300 mm et 14 kg, pour 1 949 € [V][5]. Une bouteille de 13 kg de propane dure 40–80 h [C].
3. **VASP : tout appareil à combustion** doit avoir un certificat CE et un certificat R122 [V][7]. Les chauffages diesel chinois n'en ont pas : refus probable, et un risque de CO a été signalé par l'OPSS britannique (refoulement en frontière) [V][9].
4. **Le gaz entraîne la plus grosse charge réglementaire** : coffre étanche ventilé en bas, détendeur fixe 30 mbar, cuivre rigide clipsé tous les 50 cm, robinet par appareil, thermocouples, certificat de conformité NF EN 1949 + A1 [V][7][8].
5. **Utiliser le propane, pas le butane** : le butane ne se vaporise plus vers 0 °C [E].
6. **Ventilations permanentes NF EN 721** : pour un fourgon de 10–15 m² (L2H2 ≈ 11 m², L3H2 ≈ 12,3 m² [C]), il faut 125 cm² au toit, 250 cm² en paroi haute (125 sans gaz) et 20 cm² en bas. La grille basse est à ≤ 10 cm du plancher ; toute grille est à ≥ 50 cm d'un échappement [V][7].
7. **Cuisine : gaz ou induction.**
   - Combiné Can 2 feux + évier : 2,75 kW, 716 × 340 mm, 5,5 kg, 499 € [V][20].
   - Induction Dometic CVI1525 : 2 300 W en 230 V [V][19]. Elle demande environ 210 A côté 12 V, un convertisseur pur sinus ≥ 3 000 W et du lithium ≥ 200 Ah [C/E].
8. **Le froid se fait par compression 12/24 V**, encastré 80–90 L (Dometic CRX 80 : 475 × 640 × 528 mm, 20 kg ; Vitrifrigo C90i : 470 × 622 × 557 mm, 22 kg) [V][14][11]. Un 50 L consomme environ 270 Wh/jour à 25 °C et 560 Wh/jour à 32 °C [V][10]. L'absorption est déconseillée en fourgon lithium/solaire [V][15].
9. **La climatisation de toit** pèse 28–42 kg, ajoute 210–308 mm de hauteur et occupe une découpe de 400 × 400 mm [V][17][18]. Elle n'est réaliste que sur borne 230 V, ou en 12 V avec ≥ 300 Ah (RTX 2000 : 10–30 A) [C].
10. **Sécurité minimale** : détecteur CO (dès qu'il y a une combustion), détecteur GPL bas (si gaz), détecteur de fumée, extincteur ABC 2 kg près de la porte, couverture anti-feu [E].

## 2. Valeurs de référence pour la modélisation 3D

### 2.1 Chauffage
| Élément | L × l × H (mm) | Poids | Conso | Volume réservé / dégagements | Fiab. |
|---|---|---|---|---|---|
| Webasto Air Top 2000 STC | 310 × 120 × 118 | 2,6 kg | 0,9–2,0 kW ; 0,12–0,24 L/h ; 15–30 W ; 93 m³/h | caisson 450 × 250 × 200 ; gaine Ø 60 | [V][1] ; caisson [E] |
| Eberspächer Airtronic S2 D2L | 310 × 115 × 122 | 2,7 kg | 0,9–2,2 kW ; ≤ 0,28 L/h ; ≈ 34 W max | idem ; gaine Ø 60/75 | [V][2] |
| Autoterm Air 2D | 310 × 119 × 120 | 3,0 kg | 0,8–2,0 kW ; ≤ 0,24 L/h ; 10–29 W ; dès 565 € | idem ; gaine Ø 60 | [V][3][4] |
| Diesel « chinois » (Vevor…) | ≈ 380 × 150 × 150 | 4–6 kg | annoncé 2–8 kW ; 100–250 € | non homologable | [E] ; risque [V][9] |
| Truma Combi 4 (gaz) | 510 × 450 × 300 | 14 kg (+ 10 L d'eau) | 4 kW ; 160–320 g/h ; 1,2 A moyen / 6,5 A en pointe | + 50 autour, cheminée paroi/toit, 4 gaines Ø 65 | [V][5] ; dégagements [E] |
| Truma VarioHeat comfort (gaz) | 400 × 284 × 123 | ≈ 5,5 kg | 1,3 / 2,8 / 3,7 kW ; 100–290 g/h ; 0,65–5,4 A | cheminée | [V][6] |
| Truma Combi D 4 (diesel) | ≈ 510 × 450 × 300 | 15–16 kg | 4 kW ; > 2 500 € | idem Combi | [E] |

Implantation type du diesel à air [E] :
- sous le siège passager (embase prévue sur Ducato, Sprinter, Transit) : X ≈ −600 à −200, Y ≈ −400, Z plancher ;
- ou en coffre de banquette.
- Perçages du plancher : échappement Ø 22–24, air de combustion Ø 25, passage carburant/câble.
- Échappement inox ≤ 2 m, en pente pour les condensats.
- Gaine d'air chaud ≤ 3–5 m, 1–2 bouches.
- Canne de prélèvement de carburant sur le réservoir du porteur.
- Pompe doseuse inclinée de 15–35° sur silentbloc.

### 2.2 Gaz
| Élément | Cotes (mm) | Poids plein | Logement à modéliser | Fiab. |
|---|---|---|---|---|
| Gaslow 11 kg rechargeable | Ø 304 × H 560 | ≈ 22 kg | 320 × 320 × 620 (+ 50 au-dessus pour lyre et détendeur) | dims [V][21] ; reste [E] |
| Bouteille acier 13 kg propane | ≈ Ø 300 × H 580–600 | ≈ 28 kg | 330 × 330 × 650 | [E] |
| Bouteille 5–6 kg (Twiny, Cube) | ≈ Ø 300 × H 400 | ≈ 13 kg | 320 × 320 × 450 | [E] |
| Alugas 11 kg (27,2 L) aluminium | ≈ Ø 300 × H 520–560 | ≈ 16 kg | comme Gaslow | capacité [V][26] ; reste [E] |
| Campingaz R907 (butane) | Ø 200 × H 235 | ≈ 6 kg | appoint seulement | [V][22] |
| Canalisation | cuivre Ø 8–10 ; clip ≤ 500 ; lyre ≤ 450 (≤ 750 si coulissant) | — | — | [V][7] ; Ø [E] |

Coffre gaz type [E] :
- derrière la porte latérale ou au fond arrière, au plancher ;
- grille basse traversant le plancher ou la paroi ;
- rebord de rétention de 50 mm.

### 2.3 Cuisine
| Élément | Hors tout (mm) | Découpe (mm) | Poids | Puissance | Prix | Fiab. |
|---|---|---|---|---|---|---|
| Can FL1401/1402 (2 feux + évier) | 716 × 340 × 150 | 696 × 325 × 180 | 5,5 kg | 1,00 + 1,75 kW, gaz, thermocouples | 499 € | [V][20] |
| Réchaud 2 feux encastrable | 380 × 280 / 530 × 326 / 530 × 340 | ≈ hors tout − 15 | 2–4 kg | ≈ 1,5–1,8 kW/feu | 150–350 € | dims [V][27] ; reste [E] |
| Dometic CVI1525 (induction) | 525 × 350 × 55 | 535 × 330 (à confirmer) | 7 kg | 1 000 + 1 300 W, 2 300 W max, 230 V 10 A | 785 € | [V][19] |
| Induction portable 1 feu | ≈ 280 × 350 × 60 | — | 2–3 kg | 1 200–2 000 W | 40–100 € | [E] |
| Wallas 85DP (réchaud + chauffage diesel) | non trouvé | — | 8 kg | 0,9–1,9 kW ; 0,09–0,19 L/h | ≈ 2 000 € | [V][16] ; prix [E] |

Règles de dessin :
- plan de travail à 850–900 mm, profondeur 400–600 mm (souvent 500) [E] ;
- épaisseur de plan de 10–40 mm pour la CVI1525 [V][19] ;
- **≥ 500 mm libres au-dessus des feux ou de l'induction** [V][19] ;
- paroi non inflammable derrière les feux gaz [E] ;
- lanterneau extracteur près de la cuisine : Maxxfan (découpe 356 × 356) ou 400 × 400 [E].

### 2.4 Froid
| Élément | L × H × P (mm) | Poids | Conso | Niche à réserver | Fiab. |
|---|---|---|---|---|---|
| Dometic CRX 50 (45 L) | 380 × 534 × 500 | 17 kg | 268 Wh/j à 25 °C ; 557 Wh/j à 32 °C ; 5,6 A | + 5 par côté, + 30 à l'arrière | [V][10] ; niche [E] |
| Dometic CRX 80 (78 L) | 475 × 640 × 528 | 20 kg | 5,6 A ; ≈ 350–450 Wh/j | idem | dims [V][14] ; conso [E] |
| Vitrifrigo C90i (90 L) | 470 × 622 × 557 | 22 kg | 45 W ; 949 € | idem ; cadre optionnel 71531 | [V][11] |
| Dometic CRX 140 (≈ 136 L) | ≈ 525 × 1 000 × 600 | ≈ 30 kg | ≈ 500–700 Wh/j | idem | [E] |
| Glacière Dometic CFX3 45 | 694 (P) × 398 (L) × 476 (H) | 18,7 kg | 41 kWh/an (≈ 112 Wh/j en labo) ; 8,2 A ; 47 dB(A) | + ouverture du couvercle | [V][13] |
| Truma Cooler C44 / C60 / C73 | 652 × 412 × 488 / 732 × 456 × 488 / 732 × 456 × 555 | 23,4 / 25,6 / 28,2 kg | 3,8 / 5,6 / 5,9 A | + couvercle | [V][12] |
| Truma Cooler C105 / C96 DZ | 912 × 536 × 500 | 33,2 / 34,9 kg | 5,5 / 5,8 A | + couvercle | [V][12] |
| Absorption Dometic RM 10.5 / RML 10.4 | 523 × 821 × 548 / 420 × 1 293 × 578 | 28 / 35,5 kg | gaz ≈ 200–350 g/j ; 12 V seulement moteur tournant | 2 grilles extérieures + cheminée | dims [V][15] ; conso [E] |

Ventilation d'un frigo à compression [E] :
- entrée d'air en bas et sortie en haut de la niche, ≥ 150–200 cm² chacune ;
- 20–50 mm de jeu derrière et au-dessus ;
- débattement de porte de 90–110° à vérifier face à la porte coulissante et au siège pivotant.

Calcul type pour la consommation journalière : 5,6 A × 24 h × 35 % de taux de marche ≈ 47 Ah ≈ 560 Wh/jour [C].

### 2.5 Climatisation
| Élément | L × H × P (mm) | Poids | Puissance / courant | Découpe | Fiab. |
|---|---|---|---|---|---|
| Dometic FreshJet FJZ4 1700 / 2200 | 752 × 225 × 702 | 28,4 / 29,8 kg | froid 1 700 / 2 200 W ; 3,4 / 4,6 A en 230 V (≈ 1 050 W) | 400 × 400 | [V][17] |
| Dometic FreshJet FJZ7 3000 (inverter) | 1 090 × 240 × 700 | 35,8 kg | 3 000 W | 400 × 400 | [V][17] |
| Dometic FreshLight 2200 (avec lanterneau) | 758 × 210 × 1 105 | 42 kg | 2 050–2 200 W | 400 × 700 | [V][17] |
| Dometic RTX 2000 12V | 860 × 308 × 645 | 32 kg | 1 700 W ; 10–30 A en 12 V ; 2 949 € | toit 5–140 mm | [V][18] |

### 2.6 Sécurité (positions)
| Équipement | Position 3D | Fiab. |
|---|---|---|
| Détecteur CO (EN 50291-2) | zone couchage, hauteur de tête ou plafond, ≥ 1,5 m du chauffage | [E] |
| Détecteur GPL | Z ≤ 300 mm, près des feux et du chauffage gaz | [E] |
| Détecteur de fumée (EN 14604) | plafond, hors de l'aplomb de la cuisine | [E] |
| Extincteur ABC 2 kg | support près de la porte coulissante | [E] |
| Couverture anti-feu 1 × 1 m | près de la cuisine | [E] |

## 3. Règles et contraintes
| Règle | Niveau |
|---|---|
| Chauffage et appareils à combustion : certificat CE + R122 joints au dossier [V][7] | OBLIGATOIRE VASP |
| Certificat de conformité gaz (NF EN 1949 + A1) par un organisme habilité, par exemple Qualigaz : test des raccords au produit moussant [V][8]. Coût d'environ 150–300 € [E]. | OBLIGATOIRE VASP (si gaz) |
| Coffre gaz étanche vers l'habitacle (joint sur le portillon) ; aucun câble électrique ; rebord ≥ 5 cm ; bouteille fixée en ≥ 2 points ; portillon ouvrable sans outil ni clé ; grille basse ≥ 100 cm² (ou 2 % du plancher du coffre) vers l'extérieur ; grille à ≥ 25 cm de l'échappement et à ≥ 60 cm d'un ouvrant [V][7] | OBLIGATOIRE VASP |
| Détendeur fixe 30 mbar avec prise de test ; lyre ≤ 45 cm (≤ 75 cm si coulissant) ; cuivre rigide uniquement (flexible avec serflex interdit), clipsé ≤ 50 cm avec colliers métalliques gainés ; un robinet par appareil, sans outil ; thermocouple sur chaque appareil à flamme [V][7] | OBLIGATOIRE VASP |
| Ventilations EN 721 (tableau du § 1, point 6) ; grille basse ≤ 10 cm du plancher fini ; grilles ≥ 50 cm de toute sortie de gaz brûlés. Si la hauteur intérieure est < 1,80 m, la ventilation haute se fait au plafond. Un lanterneau servant de ventilation doit avoir un certificat de ventilation et un certificat R43 [V][7]. | OBLIGATOIRE VASP |
| Tableau EN 721 complet, en cm² (avec gaz / sans gaz) : < 5 m² : toit 100/100, paroi 150/75, bas 15/10 ; 5–10 m² : 100/100, 200/100, 15/15 ; 10–15 m² : 125/125, 250/125, 20/20 ; 15–20 m² : 150/150, 300/150, 25/25 ; > 20 m² : 200/200, 400/200, 30/30 [V][7] | OBLIGATOIRE VASP |
| Échappement du chauffage dirigé hors du gabarit, loin de la prise d'air de combustion, des ouvrants et de la porte latérale ; aucune recirculation d'air prise dans un compartiment gaz ou carburant [E] | NORME bonne pratique |
| Propane plutôt que butane pour un usage 4 saisons [E] | RECOMMANDATION |
| ≥ 500 mm libres au-dessus de la plaque [V][19] ; paroi non inflammable derrière les feux gaz | NORME (notice fabricant) |
| Inclinaison maximale d'un frigo à absorption ≈ 3° à l'arrêt [E] | Contrainte physique |
| Clim de toit : hauteur hors tout + 210 à 308 mm (parkings limités à 2,70–2,90 m) [V][17][18] | Contrainte physique |

## 4. Options à choisir par l'utilisateur
**D05-1 Stratégie d'énergie de la cellule** :
- a) tout gaz (Combi + feux gaz + compression) ;
- b) **diesel + électrique, sans bouteille** (chauffage diesel + induction + compression) : pas de coffre, pas de certificat gaz, ventilations « sans gaz », mais ≥ 200–300 Ah de lithium et un convertisseur ≥ 3 000 W ;
- c) mixte : chauffage diesel + cuisson gaz (le plus courant) ;
- d) tout diesel (chauffage diesel + Wallas ou X100) : un seul carburant, mais cher et lent.

**D05-2 Chauffage** :
- a) diesel 2 kW de marque (≈ 600–1 600 €, 3 kg, perçage du plancher) ;
- b) Truma Combi 4 gaz (1 949 €, 14 kg, eau chaude incluse) ;
- c) Combi D 4 diesel (> 2 500 €, eau chaude incluse, sans gaz) ;
- d) VarioHeat gaz (compact, 5,5 kg) ;
- e) appoint 230 V sur borne uniquement ;
- f) diesel chinois (100–250 €, non homologable VASP, risque CO), à déconseiller.

**D05-3 Gaz (si retenu)** :
- a) Gaslow 11 kg rechargeable en station GPL (≈ 22 kg plein) ;
- b) bouteille acier 13 kg propane (28 kg, échange en commerce) ;
- c) 2 bouteilles de 5–6 kg (plus compact, inverseur) ;
- d) Alugas 11 kg aluminium (≈ 16 kg) ;
- e) réservoir GPL fixe sous châssis 20–60 L (pas de coffre intérieur, pose pro).

**D05-4 Cuisson** :
- a) combiné Can gaz 2 feux + évier (499 €, découpe unique) ;
- b) réchaud gaz 2 feux séparé ;
- c) induction 2 zones CVI1525 (785 €, 2 300 W, environ 40–85 Ah/jour) ;
- d) induction portable 1 feu (40–100 €, limitable à 1 000 W) ;
- e) réchaud diesel Wallas 85DP ou Webasto X100 (≈ 2 000 €, chauffe aussi) ;
- f) cartouche ou réchaud mobile seul (hors VASP « cuisine fixe »).

**D05-5 Froid** :
- a) frigo à compression encastré 45–50 L (CRX 50, 17 kg, ≈ 270 Wh/j) ;
- b) 75–90 L (CRX 80 ou C90i, 20–22 kg, ≈ 350–450 Wh/j) ;
- c) 115–140 L (≈ 26–30 kg, 500–700 Wh/j) ;
- d) glacière à compresseur 45–60 L (amovible, ouverture par le dessus) ;
- e) glacière bi-zone 95 L (Truma C96 DZ, 35 kg) ;
- f) absorption trimixte, déconseillée.

**D05-6 Climatisation** :
- a) aucune, lanterneau ventilé (Maxxfan, Turbo-Vent) ;
- b) clim de toit 230 V 1 700–2 200 W (≈ 29 kg, sur borne) ;
- c) clim 12 V RTX 2000 (32 kg, 2 949 €, ≥ 300 Ah) ;
- d) clim inverter 3 000 W (36 kg).

**D05-7 Confort au sol** :
- a) aucun ;
- b) film chauffant 12 V, 80–150 W/m², environ 250–450 W pour 3 m² ;
- c) hydronique, complexe.

**D05-8 Pack sécurité** :
- a) minimal (CO + extincteur) ;
- b) standard (CO + fumée + extincteur + couverture) ;
- c) complet (avec détecteur GPL et coupure automatique du gaz).

## 5. Interactions avec les autres domaines
- **Induction ≥ 2 000 W** → lithium ≥ 200 Ah capable de ≥ 200 A continu, convertisseur pur sinus ≥ 3 000 W, câbles de 50–95 mm² (voir 03-électricité).
- **Frigo à compression** → 270–560 Wh/jour selon la saison, ce qui oriente le solaire et la batterie (voir 03). La chaleur du condenseur doit être ventilée dans le meuble (voir menuiserie).
- **Clim 12 V** → environ 1,9 kWh par nuit, ≥ 300 Ah, booster d'alternateur (voir 03). Le toit 400 × 400 est perdu pour le solaire ou un lanterneau (voir 02/toit).
- **Truma Combi** → il fournit l'eau chaude de la plomberie (voir 04) : choisir le Combi rend le chauffe-eau séparé inutile. Il entraîne gaz, ventilations et certificat.
- **Diesel à air** → canne sur le réservoir du porteur, perçages du plancher libres de longerons, faisceaux et freins (voir 01). Échappement ≥ 50 cm des grilles et loin des réservoirs et vannes d'eaux grises (voir 04).
- **Gaz** → coffre (volume d'environ 330 × 330 × 650 mm perdu), certificat gaz et ventilations, dossier VASP (voir 07).
- **Isolation** → besoin de chauffage de 0,8–1,5 kW à 0 °C [E] si le fourgon est bien isolé (voir 02).
- **Poids** → Combi plein 24 kg, bouteille 22–28 kg, frigo 17–30 kg, clim 28–42 kg en toit (centre de gravité haut) (voir 01-PTAC).
- **Évier** → circuit d'eau (voir 04). Un combiné Can impose le gaz.

## 6. Erreurs classiques à éviter
- Installer un chauffage diesel chinois sans R122, puis se voir refuser la VASP et prendre un risque de CO.
- Raccorder le gaz par un flexible avec serflex ; utiliser du butane en hiver ; passer un câble électrique dans le coffre gaz.
- Oublier la grille basse du coffre, ou la placer à moins de 25 cm de l'échappement.
- Placer la sortie d'échappement du chauffage près de la porte latérale ou d'une grille de ventilation.
- Faire tourner en permanence un 2 kW au minimum, ce qui l'encrasse : prévoir des cycles à pleine puissance.
- Monter la pompe doseuse sans silentbloc (bruit de « tic-tic » sous le lit).
- Installer une plaque à induction sans dimensionner convertisseur, batterie et câbles.
- Encastrer un frigo sans entrée et sortie d'air, ou avec une porte bloquée par le siège pivotant ou la porte coulissante.
- Choisir un frigo à absorption dans un fourgon moderne.
- Monter une clim de toit sans source 230 V réaliste, et sans vérifier la nouvelle hauteur hors tout.
- Installer un détecteur GPL en hauteur (le GPL est plus lourd que l'air) ou un détecteur de fumée au-dessus des feux.

## 7. Points encore à vérifier
1. Gabarit de perçage du plancher et longueurs maximales d'échappement et de gaine du chauffage retenu (notice de montage).
2. Découpe exacte de la CVI1525 : 535 × 330 ou 330 × 550.
3. Sections de ventilation exigées par la notice du frigo retenu (CRX : notice [29]).
4. Données des Truma Aventa compact, Vitrifrigo C75i/C115i, Isotherm, Webasto X100, Combi 6 et Combi D 4 ; cotes du Wallas 85DP.
5. Liste à jour des organismes habilités pour le certificat gaz, et forme exacte de la règle « 60 cm de la sortie » pour le coffre (voir 07).
6. Sections libres déclarées des lanterneaux et aérateurs utilisés comme ventilations EN 721.
7. Positions X/Y/Z de l'embase du siège passager et du réservoir de gazole, à relever sur le véhicule réel.

## 8. Sources
1. Webasto, fiche Air Top 2000 STC — https://www.webasto.com/content/dam/webasto/region-specific/france/products/air-heaters/datasheets/Datasheet_Air_Top_2000_STC_FR-VIEW.pdf.coredownload.inline.pdf
2. Eberspächer, Airtronic S2/M2 — https://cdn.shopify.com/s/files/1/0530/5362/0413/files/eberspaecher-fh-pi-evb-airtronic-s2-m2-en.pdf
3. Autoterm, flyer rev.5 — https://cdn.shopify.com/s/files/1/0510/2800/0922/files/Air-heaters-flyer-rev.5.pdf
4. Tigerexped, Autoterm Air 2D — https://www.tigerexped.de/autoterm-air-2d-diesel-parking-heater
5. H2R, Truma Combi 4 iNet X — https://www.h2r-equipements.com/chauffage-radiateur-pour-camping-car-fourgon/4061-truma-combi-4-cp-plus.html ; 5b. Combi D 4 — https://www.h2r-equipements.com/25535-truma-combi-d-4.html
6. Truma, VarioHeat comfort — https://truma.com/products/heating-systems/varioheat-heaters/truma-varioheat-comfort
7. H2R, check-list AFNOR VASP (EN 721, EN 1949 A1, R122) — https://www.h2r-equipements.com/img/cms/CHECKLIST%20-%20normes%20AFNOR%20VASP%20H2R%20Equipements.pdf
8. DREAL Pays de la Loire, exemple de certificat gaz Qualigaz — https://www.pays-de-la-loire.developpement-durable.gouv.fr/IMG/pdf/document_14_-certificat_de_conformite_aux_normes_en_1949_et_en.pdf
9. GOV.UK OPSS, Vevor Diesel Heater 2511-0312 — https://www.gov.uk/product-safety-alerts-reports-recalls/product-safety-report-vevor-diesel-heater-2511-0312
10. Camping-Car Plus, Dometic CRX 50 — https://www.camping-car-plus.com/chaud-froid-gaz/refrigerateurs-clim/refrigerateurs-a-compression/refrigerateur-a-compression-dometic-crx50-45l-7816.html
11. Reimo, Vitrifrigo C90i — https://reimo.com/en/42555/vitrifrigo-c90i-compressor-refrigerator-black-90-liters
12. Truma, Cooler brochure 2025 — https://www.truma.com/wp-content/uploads/truma-cooler-brochure-2025-en.pdf
13. Dometic, CFX3 45 — https://www.dometic.com/en/product/dometic-cfx3-45-9600025326
14. Dometic, CRX 80 — https://www.dometic.com/en/product/dometic-coolmatic-crx-80-9105306570
15. H2R, guide frigos à absorption Dometic — https://www.h2r-equipements.com/content/254-guide-d-achat-refrigerateur-a-absorption-dometic-rm-rms-rml-rmd-et-rmdt-pour-camping-car-caravane-et-fourgon
16. Wallas, 85DP specs — https://cdn.shopify.com/s/files/1/0614/1843/8849/files/85DP_specs_4.2022.pdf
17. Dometic, guide climatisation 2026 — https://business.dometic.com/globalassets/media/25-br-buying-guide-climate-2026-fr-web-sp-1.pdf
18. Dometic, RTX 2000 12V — https://www.dometic.com/fr-fr/produit/dometic-coolair-rtx-2000-12v-9620001310
19. H2R, Dometic CVI1525 — https://www.h2r-equipements.com/plaque-de-cuisson-induction-camping-car-van/29354-dometic-cvi1525.html
20. H2R, Can combiné 2 feux — https://www.h2r-equipements.com/combine-plan-cuisson-evier-de-camping-car/17197-can-combinee-2-feux.html
21. Gaslow 11 kg 560 × 304 (intitulé) — https://www.mon-camping-car.com/reservoir-gpl-rechargeable-11-kg-560mm-x-304mm-gaslow.html
22. Campingaz R907 (intitulé) — https://www.bricomarche.com/p/bouteille-a-gaz-r907-rechargeable-2.75kg/3138520016885
23. GOV.UK, Vevor ZM5001 (non consulté) — https://www.gov.uk/product-safety-alerts-reports-recalls/product-safety-report-vevor-diesel-parking-heater-zm5001-2212-0144
24. Min. Économie, appareils mobiles de chauffage à combustible liquide (non consulté) — https://www.entreprises.gouv.fr/fr/echanges-commerciaux-et-reglementation/libre-circulation-des-produits/appareils-mobiles-de-chauffage-combustible-liquide ; 24b. Twiny 6 kg — https://www.castorama.fr/bouteille-de-gaz-twiny-butane-6kg-primagaz/3760073960317_CAFR.prd
25. Webasto, X 100 / Air Top Pro 25 — https://webasto.com/en-int/heating/rv-heater/diesel-cooker-x-100.html
26. LPG Shop, Alu 11 kg 27,2 L (intitulé) — https://lpgshop.co.uk/11kg-27-2-litres-refillable-alu-gas-cylinder/
27. Réchauds 2 feux Can/Carbest (intitulés) — https://www.mon-camping-car.com/plaque-de-cuisson-2-feux-530-x-340-argent-noir-can.html ; https://www.mon-camping-car.com/rechaud-2-feux-530-x-326-mm-carbest.html
28. Reimo, plaque vitro diesel 46 × 31 (intitulé) — https://www.reimo.com/en/14937/glass-ceramic-hob-diesel-46x31-cm
29. Manualslib, Dometic CRX 50 montage (non consulté) — https://manualslib.fr/manual/377449/Dometic-Coolmatic-Crx-50.html?page=34
30. (nouveau, repéré, non lu) Truma Combi 4, instructions de montage — https://manualslib.fr/manual/73551/Truma-Combi-4.html
