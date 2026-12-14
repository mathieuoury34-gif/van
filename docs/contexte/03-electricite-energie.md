---
domaine: electricite-energie
version: 1.0 (14/12/2026)
sources_recherche: /mnt/project-files/van/recherche/03-electricite-energie.md
---
# Électricité et énergie (12 V, batterie, recharge, 230 V)

**Fiabilité des valeurs**
- **[V]** : lu sur la source citée.
- **[C]** : calculé à partir de valeurs [V].
- **[E]** : estimé, à confirmer sur la fiche du produit acheté.

**Repère 3D (mm)**
- **X** : 0 à la face arrière de la cloison cabine, croît vers l'arrière.
- **Y** : 0 sur l'axe médian, positif à gauche (côté conducteur).
- **Z** : 0 au plancher tôle.

Gabarit L3H2 type Ducato [E] : X de 0 à 3 700, Y de −935 à +935, Z de 0 à 1 930. La porte latérale est à droite (Y négatif).

## 1. L'essentiel en 10 points
1. **Rester en 12 V.** Victron le conseille jusqu'à 3 000 VA de convertisseur, et le 24 V jusqu'à 5 000 VA [V][1]. L'induction 2 kW tient donc en 12 V.
2. **Batterie LiFePO4 dans la zone chauffée**, ou modèle auto-chauffant. La charge est interdite sous +5 °C (Victron Smart) [V][2].
3. **Booster DC-DC indispensable sur un Euro 6.** L'alternateur intelligent module sa tension, jusqu'à ~13,5 V [V][15].
4. **En hiver, la recharge vient du roulage et du 230 V.** Un panneau à plat ne produit en décembre que 45–60 % de la valeur PVGIS, qui va de ~1,1 (Lille) à 2,7 kWh/kWc/j (Marseille) [V][9][E].
5. **Chute de tension < 3 %** (Victron vise < 2,5 %). Sous 5 m de câble, prévoir une section ≈ I/3 mm² [V][1].
6. **Un fusible sur le + de chaque consommateur, au plus près de la batterie.** Le fusible principal doit avoir un pouvoir de coupure supérieur au courant de court-circuit du lithium [V][1][13].
7. **Shunt sur le négatif**, dernier élément avant la batterie. Tous les négatifs passent par son côté « charge » [V][1].
8. **Surveiller la consommation à vide du convertisseur.** 8 W × 24 h = 192 Wh/j, autant qu'un frigo [C]. L'éteindre, et préférer l'USB-C PD en 12 V natif.
9. **Regrouper batterie, busbars, fusibles et convertisseur à moins de 1,5 m.** Les câbles de 35 à 70 mm² sont lourds et chers [E].
10. **VASP : pas d'attestation électrique exigée.** Seule la CEM (ONU R10, marquage E) des appareils utilisés en roulant est demandée [V][12]. La bonne pratique de référence est NF EN 1648-2 [V][13][14].

## 2. Valeurs de référence pour la modélisation 3D

### 2.1 Appareils
Cotes fabricant h×l×p, sans les dégagements.

| Élément | h×l×p (mm) | kg | Conso / perf. | Dégagement | Fiab. |
|---|---|---|---|---|---|
| Victron Lithium Smart 12,8/100 | 197×321×152 | 14 | 1,28 kWh ; 200 A | 20–30 mm autour ; 80–100 au-dessus des bornes (cosses + MRBF) | [V][2] |
| Victron Lithium Smart 12,8/200 | 237×321×152 | 20 | 2,56 kWh ; 400 A | idem | [V][2] |
| Victron Lithium Smart 12,8/330 | 265×359×206 | 29 | 4,22 kWh ; 400 A | idem | [V][2] |
| Renogy 200 Ah Pro auto-chauffante | 208×467×212 | 23 | 200 A ; 679,99 € | idem | [V][11] |
| Batterie 200 Ah « sous siège » | h ~190–220, longue | 20–25 | BMS intégré | — | [E][19] |
| Orion-Tr Smart 12/12-18 isolé | 131×187×71 | 1,3 | 87 % ; < 80 mA à vide | 100 dessus et dessous, vertical | [V][3] |
| Orion-Tr Smart 12/12-30 isolé | 131×187×86 | 1,8 | 30 A sortie (≈ 39 A entrée [C]) | idem | [V][3] |
| SmartSolar MPPT 100/30 | 130×186×70 | 1,3 | 440 W PV ; 30 mA | idem | [V][8] |
| Phoenix 12/375 VE.Direct | 86×165×260 | 3 | 375 W ; 6 W à vide | 100 dessus et dessous, 50 côtés | [V][7] |
| Phoenix 12/800 VE.Direct | 95×231×334 | 5,5 | 800 W ; 8 W | idem | [V][7] |
| Phoenix 12/1200 VE.Direct | 117×231×374 | 7,2 | 1 150 W ; 11 W | idem | [V][7] |
| Phoenix Smart 12/2000 | 485×219×125 | 13 | 1 600 W ; 8 W | idem | [V][6] |
| Phoenix Smart 12/3000 | 533×285×150 | 19 | 2 400 W ; 12 W | idem | [V][6] |
| MultiPlus-II 12/3000/120-32 | 546×275×147 | 20 | 2 400 W ; charge 120 A ; 13 W (3 W en recherche) | idem + grilles ≥ 2×100 cm² | [V][5] |
| Cerbo GX | 78×154×48 | 0,3 | 2,8 W seul ; 3,8–4,8 W avec Touch 50 | niche ventilée | [V][17][18] |
| SmartShunt 500 A | ~46×68×120 | 0,3 | — | sur le négatif | [E] |
| Coupe-batterie rotatif 275 A | ~90×90×80 + manette | 0,3 | — | accessible sans outil | [E] |
| Busbar 250 A, 4 plots | ~40×170×45 | 0,3 | — | — | [E] |
| Boîte à fusibles 12 voies | ~50×150×120 | 0,3 | — | façade accessible | [E] |
| Socle CEE 16 A encastré | ~100×100×70 (découpe Ø 80–90) | 0,2 | IP44 | trappe | [E] |
| Panneau rigide 200 Wc | ~1 500×680×35 | 11–12 | ~200 Wc/m² | lame d'air | [E] |
| Panneau rigide 400 Wc | ~1 720×1 130×35 | ~21 | — | idem | [E] |

### 2.2 Câbles et protections

**Section de câble.** S (mm²) = 2 × L_aller × I × 0,0175 / 0,384 (soit 3 % de 12,8 V). On retient ensuite la plus grande valeur entre ce résultat et I/3 [C][V][1].

Sections en mm², selon le courant et la longueur aller [C] :

| Courant | 1 m | 3 m | 5 m | 8 m | Usage |
|---|---|---|---|---|---|
| 5 A | 1,5 | 1,5 | 2,5 | 4 | LED, pompe |
| 10 A | 4 | 4 | 6 | 10 | frigo, chauffage |
| 30 A | 10 | 10 | 16 | 25 | DC-DC, MPPT 30 A |
| 50 A | 16 | 16 | 25 | 50 | DC-DC ou MPPT 50 A |
| 100 A | 35 | 35 | 50 | 95 | convertisseur 1 200 W |
| 200 A | 70 | 70 | 95 | 2×70 | 2 400–3 000 W |

**Masse et encombrement des câbles** [C/E] :
- masse : 0,36 kg/m en 35 mm², 0,72 kg/m en 70 mm² ;
- rayon de courbure ≈ 5 × Ø, soit R 60 mm en 35 mm² et R 80 mm en 70 mm² ;
- cosses M8/M10 : +40–60 mm ;
- MRBF sur borne : +30 mm.

**Fusibles** [E] :

| Type | Calibre | Pouvoir de coupure | Emplacement |
|---|---|---|---|
| MRBF | 30–300 A | ~10 kA | sur la borne |
| Classe T | 100–400 A | ~20 kA | parc > 300 Ah |
| MEGA / ANL | — | — | distribution |
| MIDI | — | — | DC-DC, MPPT |
| Lames | 1–40 A | — | circuits de distribution |

Calibre ≈ 1,25 × I_max, et toujours inférieur à l'ampacité du câble.

### 2.3 Implantation type (lit transversal arrière, sommier Z≈900) [E]

| Objet | X | Y | Z | Note |
|---|---|---|---|---|
| Batterie moteur (Ducato, sous plancher cabine côté conducteur) | ≈ −600 | ≈ +450 | < 0 | hors cellule |
| Caisson technique « garage » | 2 850→3 650 | −900→+900 | 0→850 | zone préférée |
| Batterie(s) cellule | 2 900→3 250 | +250→+600 | 0→270 | bas, près de l'axe, sur cornières |
| Panneau busbars, shunt, fusibles, coupe-batterie | 3 300→3 600 | +100→+600 | 300→700 | coupe-batterie visible depuis la porte arrière |
| Convertisseur ou MultiPlus (vertical) | 3 300→3 650 | −200→−750 | 100→650 | < 1,5 m de la batterie |
| Orion, MPPT (verticaux, paroi droite) | 3 000→3 300 | ≈ −850 | 300→600 | — |
| Passe-toit PV | ≈ 3 400 | ≈ −700 | toit | descente par le montant arrière |
| Prise CEE extérieure + tableau 230 V | ≈ 3 300 | −935 (côté trottoir) | ≈ 500 | ou sur la face arrière |
| Gaine de réserve Ø 20–25 vers l'avant | 0→3 650 | plinthe | ≈ 50 | — |

**Variante :** batterie basse et DC-DC dans l'embase du siège passager (X<0, Y≈−450). Le DC-DC est alors à ≈ 1 m de la batterie moteur.

### 2.4 Bilan énergétique type (réutilisable, 12,8 V)

| Appareil | W | h/jour | Wh/jour | Fiab. |
|---|---|---|---|---|
| Frigo compresseur 40–46 L (CFX3 45), 32 °C | 52 | 24 (thermostat) | ≈ 297 | [V][4]→[C] |
| Même frigo, 20–25 °C | — | 24 | 150–220 | [E] |
| Frigo vertical 70–95 L | 45–60 | 24 | 300–550 | [E] |
| Éclairage LED (voir 08) | 10–20 | 4 | 40–80 | [E] |
| Pompe à eau | 40–60 | 0,2 | 10–15 | [E] |
| Chauffage diesel 2 kW (Air Top 2000 STC) | 15–30 | 8 (hiver) | 120–240 | [V][10]→[C] |
| Lanterneau ventilé | 5–35 | 6 | 30–150 | [E] |
| 2 smartphones | — | 1 charge | 30 | [E] |
| Ordinateur portable en USB-C PD | 45–65 | 3 | 135–195 | [E] |
| Vidéoprojecteur (voir 08) | 50–90 | 2 | 100–180 | [V] dans 08 |
| Routeur 4G/5G | 6–12 | 8–24 | 50–150 | [V] dans 08 |
| Starlink Mini | 25–40 | 6 | ≈ 180 | [V] dans 08 |
| Cerbo GX + écran | 3–5 | 24 | 70–115 | [V][18] |
| Convertisseur 12/800 allumé à vide | 8 | 24 | 192 | [V][7]→[C] |
| Plaque induction 2 000 W | 2 000 | 0,5–0,75 | 1 100–1 700 | [E] |
| Cafetière | 1 200–1 500 | 0,17 | 200–250 | [E] |
| Bouilloire 1 000 W | 1 000 | 0,17 | 170–190 | [E] |
| Sèche-cheveux | 1 000 | 0,08 | ≈ 90 | [E] |

Trois profils de référence [C] :
- **Basique** (week-ends d'été) : ≈ 460 Wh/j.
- **Confort** (télétravail 4 saisons) : ≈ 1 100 Wh/j.
- **Off-grid avec induction** : ≈ 3 000 Wh/j.

### 2.5 Méthode de dimensionnement
1. Calculer E = P × t pour chaque appareil. Pour un appareil à thermostat, prendre la **moyenne mesurée**, pas la puissance nominale.
2. Ajouter les pertes :
   - convertisseur : +10–15 % sur les charges 230 V ;
   - consommation à vide × 24 h, s'il reste allumé ;
   - câbles : +3 %.
3. Faire la somme en Wh/j, puis diviser par 12,8 pour obtenir des Ah/j.
4. **Batterie** = besoin × jours d'autonomie / DoD, avec DoD = 0,8–0,9 en LiFePO4.
5. **Recharge** sur le mois le plus défavorable :
   - solaire = Wc × PVGIS (kWh/kWc/j) × 0,5 en hiver, ou × 0,9 en été, pour un panneau à plat ;
   - DC-DC = I × 13,5 V × heures de route ;
   - le 230 V couvre le reste.
   - Exemple : 400 Wc à Lyon donnent ≈ 1,6 kWh/j en juillet et ≈ 0,34 kWh/j en décembre [C].
6. **Pointe** : I = P_max / 0,9 / 12,8. Pour 2 000 W, I ≈ 174 A [C]. On en déduit le convertisseur, le fusible principal et les sections.

### 2.6 Configurations chiffrées [C/E]

| Config | Batterie | Recharge | 230 V | Poids | Budget |
|---|---|---|---|---|---|
| Basique | 100 Ah | Orion 18 A + 200 Wc + MPPT 100/20 | 12/375 en option | 35–40 kg | 1 250–1 950 € |
| Confort | 200 Ah auto-chauffante (idéal 230–300) | Orion 30 A + 2×200 Wc + MPPT 100/30 + chargeur 30 A | 12/1200 | 75–80 kg | 3 150–4 700 € |
| Off-grid + induction | 2×330 Ah (8,4 kWh) | 2×Orion 30 A + ~650 Wc + MPPT 100/50 | MultiPlus-II 3 kVA, Lynx BMS, Classe T | 150–165 kg | 7 500–12 500 € |

## 3. Règles et contraintes

| Règle | Niveau |
|---|---|
| CEM ONU R10 (marquage E) pour le frigo, le MPPT et le DC-DC utilisés en roulant ; conserver factures et notices | **OBLIGATOIRE VASP** [V][12][13] |
| 12 V et 230 V séparés, protégés et étiquetés ; un fusible par appareil près de la batterie ; coupe-circuit général accessible | NORME EN 1648-2 [V][13] |
| Câble multibrin souple, section adaptée, protégé du frottement (passe-fils) | NORME EN 1648-2 [V][13] |
| Batterie en bac avec sangles de retenue ; arrimage dimensionné pour 10–20 g [E] | NORME EN 1646-1 [V][13] |
| Pouvoir de coupure du fusible principal ≥ Icc du lithium | NORME (Victron) [V][1] |
| 230 V : différentiel 30 mA type A, entrée CEE EN 60309, PE relié au châssis, protection bipolaire | NORME NF C 15-100 7-721 [E] |
| Charge LiFePO4 > +5 °C ; Voc à froid (+10 % à −10 °C) < Voc max du MPPT | Physique [V][2] / [E] |
| 230 V à ≥ 50 mm du 12 V ; une seule masse châssis ≥ 16 mm² ; fixation tous les 300 mm ; + rouge, − noir | RECOMMANDATION [E] |

## 4. Options à choisir par l'utilisateur
1. **Profil d'usage** :
   - (a) week-ends d'été ;
   - (b) trois saisons ;
   - (c) télétravail quatre saisons ;
   - (d) off-grid avec induction.
   Ce choix pilote tout le reste.
2. **Capacité batterie** :
   - (a) 100 Ah : 14 kg, 400–900 € ;
   - (b) 200 Ah : 20–23 kg ;
   - (c) 300 Ah : ~28 kg ;
   - (d) 2 × 330 Ah : 58 kg, plus de 5 000 € ;
   - (e) DIY à cellules EVE : meilleur prix au kWh, mais demande des compétences.
3. **Format batterie** :
   - (a) cubique 321 × 152 ;
   - (b) longue et basse 467 × 212 ;
   - (c) spéciale sous siège ;
   - (d) DIY sur mesure.
4. **Pôle technique** :
   - (a) garage arrière : beaucoup de volume, câbles PV courts ;
   - (b) sous le siège passager : câble DC-DC court, peu de place ;
   - (c) meuble bas central : bon centre de gravité ;
   - (d) mixte entre (b) et (a).
5. **Booster DC-DC** :
   - (a) 18 A, ~190 € ;
   - (b) 30 A, ~260 € ;
   - (c) 50 A (Orion XS), ~360 € ;
   - (d) 2 × 30 A.
   Plus de courant impose des câbles plus gros et sollicite davantage l'alternateur.
6. **Solaire** :
   - (a) aucun ;
   - (b) 200 Wc, ~13 kg ;
   - (c) 2 × 200 Wc, ~26 kg ;
   - (d) 3 × 200–230 Wc sur galerie, ~42 kg ;
   - (e) panneaux souples collés.
   Un toit L3H2 accepte au maximum ~3 × 200 Wc ou 2 × 400 Wc.
7. **230 V à bord** :
   - (a) aucun ;
   - (b) 12/375 ;
   - (c) 12/1200 ;
   - (d) 2 000 VA ;
   - (e) MultiPlus 3 kVA.
   Selon le choix : 3 à 20 kg et 6 à 13 W de consommation à vide.
8. **Chargeur secteur** :
   - (a) aucun ;
   - (b) 15 A ;
   - (c) 30 A ;
   - (d) intégré au combiné (120 A).
9. **Monitoring** :
   - (a) Bluetooth de la batterie seule ;
   - (b) SmartShunt ;
   - (c) Cerbo GX + écran + VRM, soit +3–5 W permanents ;
   - (d) autre marque (Votronic, Büttner).

## 5. Interactions avec les autres domaines
- **Cuisine.** Choisir l'induction impose ≥ 600 Ah, un MultiPlus 3 kVA, des câbles de 70 mm² et environ 100 kg de plus. En hiver, le gaz ou le diesel restent plus réalistes.
- **Froid.** Un frigo de 70–95 L au lieu de 40 L ajoute 150–300 Wh/j, soit 50 à 100 Ah de batterie en plus. Le frigo doit être marqué E.
- **Chauffage.** Un chauffage diesel consomme 120–240 Wh/j. Il maintient aussi la batterie au-dessus de +5 °C.
- **Mobilier et lit.** Réserver ≈ 800 × 1 800 × 850 mm sous le lit arrière. Prévoir des trappes d'accès aux bornes et au coupe-batterie, et des grilles de ventilation.
- **Poids (01).** L'ensemble électrique pèse 35 à 165 kg. Placer la batterie basse, centrée et entre les essieux.
- **Toit.** Le PV partage la place avec le lanterneau et le Maxxfan (≈ 400 × 400 chacun) et avec l'antenne ou la Starlink (08). Prévoir les passe-toit.
- **Éclairage et multimédia (08).** Compter 400–750 Wh/j. Installer des prises USB-C PD 65–100 W. Prévoir un relais de délestage nocturne pour les appareils permanents.
- **Porteur.** Vérifier l'emplacement de la batterie moteur et la disponibilité du + après contact, du D+ ou du bus CAN.

## 6. Erreurs classiques à éviter
- Installer un simple coupleur sur un alternateur intelligent : la batterie cellule est sous-chargée.
- Laisser l'Orion en profil « alternateur classique » sur un Euro 6. Il faut le profil smart (démarrage 13,3 V, arrêt 13,1 V par défaut) [V][16], ou un fil remote sur le + après contact.
- Mettre une batterie lithium dans une soute froide : la charge est bloquée.
- Laisser le convertisseur allumé en permanence : −190 Wh/j.
- Utiliser des câbles de forte section trop longs, ou un négatif qui contourne le shunt.
- Choisir un fusible ANL comme fusible principal d'un gros parc lithium : son pouvoir de coupure est insuffisant.
- Utiliser du fil rigide domestique, laisser un câble frotter sur la tôle, mélanger 12 V et 230 V.
- Enfermer le convertisseur sans grilles d'aération.
- Compter la production solaire « plein sud 30° » pour un panneau posé à plat en hiver.
- Rendre les bornes inaccessibles une fois le meuble fermé.

## 7. Points encore à vérifier
- Choix du porteur : emplacement de la batterie moteur, embase des sièges, surface de toit, + après contact, D+ et CAN.
- Calibres des fusibles de l'Orion (notice, § 4.2).
- Textes de NF EN 1648-2 et NF C 15-100 7-721.
- Cotes manquantes : Liontron sous siège, Orion XS, Votronic VCC, MPPT 100/50, Blue Smart.
- Extincteur et détecteur exigés par le contrôleur VASP (voir le dossier sécurité).

## 8. Sources
1. Victron, Wiring Unlimited : https://victronenergy.com/media/pg/The_Wiring_Unlimited_book/en/dc-wiring.html
2. Victron, Lithium Battery Smart : https://www.victronenergy.com/media/pg/Lithium_Battery_Smart/en/technical-data.html
3. Victron, Orion-Tr Smart isolé : https://www.victronenergy.com/media/pg/Orion-Tr_Smart_DC-DC_Charger_-_Isolated/en/specifications.html
4. Dometic CFX3 45 : https://www.dometic.com/en/product/dometic-cfx3-45-9620009573
5. Victron MultiPlus-II : https://www.victronenergy.com/media/pg/MultiPlus-II_230V/en/technical-specifications-230v.html
6. Victron Inverter Smart : https://victronenergy.com/media/pg/Inverter_Smart/en/technical-specifications.html
7. Victron Inverter VE.Direct : https://www.victronenergy.com/media/pg/Inverter_VE.Direct_230V_-_HW15/en/technical-specifications.html
8. Victron SmartSolar 100/30 et 100/50 : https://www.victronenergy.com/media/pg/Manual_SmartSolar_MPPT_100-30__100-50/en/technical-specifications.html
9. Selectra, production PVGIS en décembre : https://selectra.info/energie/actualites/marche/panneaux-solaires-decembre-kwh-par-jour-villes
10. Webasto Air Top 2000 STC : https://www.webasto.com/content/dam/webasto/region-specific/france/products/air-heaters/datasheets/Datasheet_Air_Top_2000_STC_FR-VIEW.pdf.coredownload.inline.pdf
11. Renogy 200 Ah Pro : https://fr.renogy.com/en/products/12v-200ah-pro-smart-lithium-iron-phosphate-battery-w-bluetooth-self-heating-function
12. DREAL Pays de la Loire, dossier van aménagé : https://www.pays-de-la-loire.developpement-durable.gouv.fr/IMG/pdf/fiche_constitutive_dossier_van_amenage.pdf
13. H2R, checklist AFNOR VASP : https://www.h2r-equipements.com/img/cms/CHECKLIST%20-%20normes%20AFNOR%20VASP%20H2R%20Equipements.pdf
14. EN 1648-2:2018 : https://standards.iteh.ai/catalog/standards/cen/5ece93ae-6359-48b5-9908-3cec46a65073/en-1648-2-2018
15. Hella, Ford Smart Charge : https://www.hella.com/tibi/ti/fr/electronics/ti_fr_electronics_ford_smart%20charge%20system.pdf
16. Victron Orion, détection de l'arrêt moteur (lu le 14/12/2026) : https://www.victronenergy.com/media/pg/Orion-Tr_Smart_DC-DC_Charger_-_Isolated/en/engine-shutdown-detection.html
17. Victron Cerbo GX : https://www.victronenergy.com/media/pg/Cerbo_GX/en/technical-specifications.html
18. Victron Community, consommation du Cerbo GX (mesures non officielles, lu le 14/12/2026) : https://communityarchive.victronenergy.com/questions/42016/cerbo-gx-current-consumption.html
19. Liontron 200 Ah sous siège (non lu) : https://www.camping-car-plus.com/high-tech-electricite/source-d-energie/batteries-liontron/batterie-lithium-liontron-200ah-sous-siege-9897.html
