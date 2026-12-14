---
domaine: eclairage-multimedia-connectivite
version: 1.0 (14/12/2026)
sources_recherche: /mnt/project-files/van/recherche/08-eclairage-multimedia-connectivite.md
---
# Éclairage, multimédia, connectivité et domotique

**Fiabilité des valeurs**
- [V] : valeur lue sur la source citée.
- [T] : valeur lue seulement dans le titre ou l'intitulé du produit.
- [C] : valeur calculée.
- [E] : valeur estimée.

**Repère 3D (mm)**
- **X** : 0 à la face arrière de la cloison cabine, croît vers l'arrière.
- **Y** : 0 sur l'axe médian, positif à gauche (côté conducteur).
- **Z** : 0 au plancher tôle.

Gabarit L3H2 [E] : X de 0 à 3 700, Y de −935 à +935, Z de 0 à 1 930. Le plafond fini se trouve à Z ≈ 1 850. La porte latérale est à droite (Y négatif). Le dossier de recherche utilisait Y = 0 sur la paroi gauche ; ses valeurs sont converties ici par Y = 935 − Y_ancien.

## 1. L'essentiel en 10 points
1. **Éclairage tout LED 12 V** : ≈ 116 W installés, mais 10–25 W réellement utilisés en soirée, soit ≈ 100–120 Wh/j [C].
2. **Les appareils permanents** (routeur, Cerbo, Raspberry Pi) pèsent davantage, 150–300 Wh/j. Les couper la nuit par relais.
3. **Rendu « maison »** : IRC ≥ 90, 2700–3000 K dans les zones de vie, 4000 K en cuisine et salle d'eau [E].
4. **Exiger des lumens, pas des watts** : un spot de 3 W donne de 55 à 127 lm/W selon le modèle [C][1][2].
5. **Ruban COB plutôt que SMD** : ligne continue, IRC 90–92, 8–10 W/m [V][5][6]. Toujours en profilé alu, avec au plus 3 m par point d'alimentation [V][5].
6. **Organisation des circuits** : 3 couches par zone (fonctionnelle, lecture, ambiance). Un circuit avec fusible par couche et par zone. Retour par un bus de masse commun, jamais par la carrosserie [E].
7. **Projection** : à TR 1,2, une image de 80″ demande 2,13 m de recul et fait 1 771 mm de large. Elle ne tient pas dans un L3H2. Le réaliste est **65–70″** sur toile enroulable [C].
8. **Projecteurs nomades** : MoGo 3 Pro (450 lm, 65 W, USB-C) ou Freestyle 2 (230 lm, 50 W, USB-PD) [V][11][13]. Les retirer en roulant.
9. **Internet** : routeur RUTX50 (≈ 5 W en usage données, 17,5 W au maximum) [V][18] en priorité. Starlink Mini (25–40 W, alimentation 12–48 V ou USB-C 100 W) [V][16][17] en secours.
10. **Domotique** : Cerbo GX pour l'énergie, Home Assistant en option, ESP32 pour les rubans et les capteurs, écran encastré à l'entrée [E].

## 2. Valeurs de référence pour la modélisation 3D

### 2.1 Composants
| Élément | Cotes (mm) | Poids | Conso | Dégagement / service | Fiab. |
|---|---|---|---|---|---|
| Spot encastré 3 W, 165 lm, 3000 K | Ø 70 ; **perçage Ø 60 ; prof. 16** | 0,05 kg | 3 W | ≥ 25 mm de vide ; lambourde à l'aplomb | [V][1] |
| Spot 3 W, 380 lm, 5000 K | **perçage Ø 44–46** | — | 3 W | idem | [T][2] |
| Spot tactile ultra-plat | Ø 106 | — | 3 W | variateur intégré | [T][4] |
| Veilleuse 3 LED | perçage Ø 20 | — | 0,2 W | — | [T][3] |
| Ruban COB 3000 K, IRC 92 | 8 × 2,2 ; coupe tous les 27 mm | — | 8 W/m ; ≈ 1 100 lm/m | ≤ 3 m par alimentation | [V][5] |
| Ruban COB IRC 90 | 8 de large ; coupe tous les 25 mm | — | 10 W/m ; 1 000 lm/m | 20,99 €/5 m | [V][6] |
| Profilé alu : saillie / angle 45° / encastré | 17×7 / 17×12 / collerette 24×7 | 0,2 kg/m | — | diffuseur opalin | [E] |
| Liseuse orientable USB-C | embase Ø 50–60 (perçage Ø 60) | — | 2 W | centre optique 350–450 au-dessus du matelas | [T][7][8] / [E] |
| Applique de store 10 × 0,5 W | — | — | ≈ 5 W | — | [T][9] |
| Samsung Freestyle 2 | 102×173×95 | 0,83 kg | 50 W max ; 0,5 W en veille | ventilation ≥ 50 ; USB-C PD à < 300 | [V][11] |
| XGIMI MoGo 3 Pro (450 ISO, TR 1,20) | 205×95×95 | 1,09 kg | 65 W, USB-C | idem | [V][13] |
| XGIMI Halo+ (700 ISO, TR 1,20) | 172×114×145 | 1,59 kg | 90 W | idem | [V][14] |
| Nebula Capsule 3 Laser (300 ANSI, TR 1,20) | 170×84×84 | 0,95 kg | 45 W | idem | [V][15] |
| Toile enroulable 16:9, ~68″ | carter ≈ 1 600 × Ø 60–80 | ~3 kg | — | fixation plafond | [E] |
| TV 12 V 19–24″ | ép. ≈ 50 ; VESA 75/100 | 3–5 kg | 20–40 W | bras articulé | [E] |
| Enceinte encastrée | perçage Ø 100–130 ; prof. 50–60 | — | 2–10 W | — | [E] |
| Starlink Mini | ≈ 300×260×40 [E] | 1,10 kg | 25–40 W (15 W au repos) ; 12–48 V, 60 W | IP67 ; passe-toit Ø 20–25 | [V][16][17] |
| Teltonika RUTX50 | ≈ 132×44×95 [E] | ~0,5 kg | 4,7 W au repos ; 5,2 W en données ; 17,5 W max | 9–24 V | [V][18] |
| Antenne de toit 4G/5G MIMO | embase Ø 100–150 ; perçage Ø 20 | 0,5 kg | — | loin du PV | [E] |
| Cerbo GX | 78×154×48 | 0,3 kg | 2,8 W ; 3,8–4,8 W avec Touch 50 | niche ventilée | [V][19][20] |
| GX Touch 50 / 70 | 87×128×12,4 / 113×176×13,5 ; encastrés 94×136 / 120×184 | — | — | réservation ≈ 184×120 à l'entrée | [V][19] |
| Raspberry Pi 5 en boîtier | ≈ 95×65×30 | 0,1 kg | 3–5 W (pointe 10 W) | — | [E] |
| ESP32 / capteurs | — | — | < 1 W | — | [E] |

### 2.2 Projection [C]

**Formules** (format 16:9, diagonale D en pouces) :
- largeur = D × 22,14 mm ;
- hauteur = D × 12,45 mm ;
- distance = TR × largeur ;
- éclairement E (lx) = lumens / surface (m²) ;
- luminance = E / π (cd/m²) ; en foot-lamberts : ÷ 3,426.

En salle noire, la cible usuelle est ≈ 14–16 fL.

| Diagonale | Largeur × hauteur (mm) | TR 1,2 | TR 0,8 | TR 0,5 | TR 0,25 |
|---|---|---|---|---|---|
| 60″ | 1 328×747 | 1 594 | 1 063 | 664 | 332 |
| 65″ | 1 439×809 | 1 727 | 1 151 | 720 | 360 |
| 68″ | 1 505×847 | 1 807 | 1 204 | 753 | 376 |
| 70″ | 1 550×872 | 1 860 | 1 240 | 775 | 387 |
| 80″ | 1 771×996 | 2 125 | 1 417 | 886 | 443 |
| 100″ | 2 214×1 245 | 2 657 | 1 771 | 1 107 | 553 |

Distances de projection en mm. Contrôle : Samsung annonce 100″ à ≈ 2,7 m, ce qui est cohérent [V][11].

Luminance théorique maximale sur une toile de 68″ : Freestyle 2 = 16,7 fL ; Capsule 3 Laser = 21,8 fL ; MoGo 3 Pro = 32,8 fL ; Halo+ = 51 fL.

| Scénario | Toile | Diagonale max | Projecteur (TR 1,2) |
|---|---|---|---|
| A. Vers l'arrière | X ≈ 3 600 ; largeur ≈ 1 500 ; Z 900→1 750 | ≈ 68″ | au plafond : X ≈ 1 790, Y 0, Z ≈ 1 780 |
| B. Vers l'avant, depuis le lit | X ≈ 50 ; largeur ≈ 1 600 | ≈ 70″ | au plafond : X ≈ 1 910, Y 0 ; décalage optique (offset) ou rotule inclinée |
| C. Latéral | paroi | — | impossible à TR 1,2 (largeur ≈ 1,77 m) ; il faut TR ≤ 0,8 ou une ultra-courte focale |
| D. Extérieur | 80–100″ | — | sur pied, à 2,1–2,7 m |

### 2.3 Plan d'éclairage type [E]

Implantation retenue : dînette à l'avant, cuisine à droite, salle d'eau au milieu à gauche, lit transversal de X 2 800 à 3 700, sommier à Z 900.

| # | Élément | X | Y | Z | W | Circuit |
|---|---|---|---|---|---|---|
| S1/S2 | Spots dînette | 600 | +335 / −335 | 1 850 | 2×3 | C1 |
| S3/S4 | Spots cuisine | 1 300 / 1 900 | −465 | 1 850 | 2×3 | C2 |
| S5/S6 | Spots circulation | 1 600 / 2 300 | +235 / 0 | 1 850 | 2×3 | C3 |
| S7/S8 | Spots lit | 3 000 | +335 / −335 | 1 850 | 2×3 | C4 |
| R1 | COB sous meuble haut, vers le plan de travail | 1 200→2 400 | −815 | 1 450 | 9,6 | C5 |
| R2 | Corniche COB CCT gauche, éclairant le plafond | 300→3 600 | +895 | 1 700 | ≈ 26 | C6 |
| R3 | Corniche droite (hors porte) | 2 300→3 600 | −895 | 1 700 | ≈ 10 | C6 |
| R4 | Plinthe cuisine, 2700 K | 1 200→2 400 | −345 | 80 | ≈ 10 | C7 |
| R5 | Plinthe allée / salle d'eau | 1 200→2 700 | +375 | 80 | ≈ 12 | C7 |
| L1/L2 | Liseuses lit | 3 650 | +685 / −685 | 1 300 | 2×2 | C8 |
| L3 | Liseuse dînette | 200 | −765 | 1 400 | 2 | C1 |
| V1 | Veilleuse marche d'entrée | 1 500 | −885 | 300 | 0,2 | permanent |
| SE1 | Ruban IP65 4000 K, miroir | salle d'eau | ≈ +600 | 1 600 | ≈ 5 | C9 |
| EX1 | Éclairage sous store | 1 000→3 000 | ≈ −1 000 (ext.) | 2 300 | ≈ 5 | C10 |
| SO1 | Ruban IP65 garage + contact de porte | 2 900→3 650 | 0 | 850 | ≈ 8 | C11 |

### 2.4 Éclairements cibles (référence habitat [V][10], adaptée au van [E])

| Usage | Éclairement | Température de couleur |
|---|---|---|
| Plan de travail | 300–500 lx | 3000–4000 K |
| Lecture | 250–300 lx | 3000 K |
| Repas | 150 lx | — |
| Couchage | 50 lx | 2700 K |
| Miroir | 300 lx | 4000 K |
| Circulation | 50–100 lx | — |
| Projection | ≤ 20 lx | — |
| Veille | 1–5 lx | ambre |

**Flux à installer** : Φ = E × S / FU, avec un facteur d'utilisation FU ≈ 0,5. Pour l'éclairage général : 6,7 m² × 100 lx / 0,5 ≈ 1 340 lm, soit ≈ 8 spots de 165 lm [C].

**Section de câble** : S = 2 × L × I × 0,0175 / 0,36. Pour 2 A sur 5 m, on obtient 0,97 mm², donc **1,5 mm²** [C].

## 3. Règles et contraintes
| Règle | Niveau |
|---|---|
| Équipements alimentés en roulant (autoradio, caméra, routeur) : CEM R10, marquage E | **OBLIGATOIRE VASP** (voir 03) |
| Un fusible par circuit, circuits étiquetés, câble multibrin souple protégé du frottement | NORME EN 1648-2 (voir 03) |
| Projecteur et TV démontés ou verrouillés en roulant (risque de projectile) | NORME de sécurité [E] |
| Indice de protection : IP20 en zone sèche ; IP65 en salle d'eau, près de l'évier et en garage ; IP67 en extérieur | NORME bonne pratique [V][5]/[E] |
| Détecteur CO et gaz 12 V homologué si gaz ou chauffage à combustion | NORME bonne pratique [E] |
| Câbles posés avant l'isolation, en gaine ICTA (une par zone), boucle de réserve de 150 mm à chaque point lumineux | RECOMMANDATION [E] |
| Variation PWM ≥ 1–2 kHz ; éclairage extérieur ambre ou 2700 K ; presse-étoupe à chaque passe-toit | RECOMMANDATION [E] |

## 4. Options à choisir par l'utilisateur
1. **Teintes** :
   - (a) 3000 K fixe : simple, peu cher ;
   - (b) CCT 2700–6500 K en corniche : un canal de plus ;
   - (c) RGBW ;
   - (d) 3000 K avec plinthes ambre pour la nuit.
2. **Spots** :
   - (a) 8 × Ø 60 à 165 lm : esthétique ;
   - (b) 4 × Ø 44 à 380 lm : risque d'éblouissement ;
   - (c) tactiles Ø 106 : pas d'interrupteur à prévoir ;
   - (d) aucun spot, tout en indirect COB : faible pour les tâches.
3. **Commande** :
   - (a) interrupteurs ;
   - (b) poussoirs + télérupteur, avec va-et-vient entrée/lit ;
   - (c) Bluetooth ou Wi-Fi (Shelly, WLED) ;
   - (d) Home Assistant + écran mural : +3–5 W en permanence.
4. **Écran** :
   - (a) aucun ;
   - (b) Freestyle 2 : 0,83 kg, 50 W, image sombre ;
   - (c) MoGo 3 Pro : 1,09 kg, 65 W, le compromis ;
   - (d) Halo+ ou laser 700–800 lm : 90–100 W ;
   - (e) TV 12 V 19–24″ : 20–40 W, +4 kg ;
   - (f) tablette seule.
5. **Toile** :
   - (a) devant les portes arrière ;
   - (b) derrière la cabine ;
   - (c) en extérieur, sous le store ;
   - (d) aucune, projection sur lambris clair.
6. **Son** :
   - (a) enceinte Bluetooth nomade ;
   - (b) 2 enceintes encastrées + ampli classe D ;
   - (c) barre de son ;
   - (d) autoradio du porteur avec relais.
7. **Internet** :
   - (a) partage de connexion du smartphone ;
   - (b) routeur 4G/5G + antenne : 50–150 Wh/j ;
   - (c) Starlink Mini : ≈ 180 Wh/j ;
   - (d) (b) + (c) ;
   - (e) Starlink Standard : 50–75 W, déconseillé.
8. **Supervision** :
   - (a) Bluetooth des appareils ;
   - (b) Cerbo GX + Touch : ≈ 4 W ;
   - (c) (b) + Home Assistant sur Raspberry Pi 5 : +4 W ;
   - (d) (c) + capteurs de cuves, température, CO, GPS et alarme.
9. **Extérieur et garage** :
   - (a) rien ;
   - (b) applique de store 5 W ;
   - (c) rampe intégrée au store ;
   - (d) (b) + éclairage du garage sur contact de porte.

## 5. Interactions avec les autres domaines
- **03 Électricité** : ce poste consomme ≈ 400 Wh/j en version sobre et ≈ 750 Wh/j « tout connecté ». Le projecteur et la Starlink peuvent passer en USB-C PD 100 W, sans convertisseur. Un relais de délestage nocturne économise 150 à 250 Wh/j.
- **Isolation et plafond** : prévoir ≥ 25 mm de vide technique. Placer des lambourdes au droit des spots, de la platine du projecteur et du carter de toile. Poser les gaines avant l'isolant.
- **Mobilier et cuisine** : profilé COB au chant avant des meubles hauts ; saignées de plinthe à Z 60–100 ; embases des liseuses en tête de lit.
- **Toit** : la Starlink, l'antenne et leurs passe-toit sont à arbitrer avec le PV, le lanterneau et le Maxxfan. Éviter l'ombre portée sur les panneaux.
- **Salle d'eau** : luminaires IP65 et ventilation.
- **Sécurité et VASP** : détecteurs CO et gaz, alarme, GPS ; marquage E des appareils utilisés en roulant.
- **Couchage** : un lit à l'avant ou à l'arrière détermine le scénario de projection A ou B.

## 6. Erreurs classiques à éviter
- Acheter des spots « 3 W » sans regarder les lumens ni l'IRC.
- Coller un ruban sans profilé : points visibles, surchauffe, décollement.
- Alimenter plus de 3 m de ruban par un seul bout.
- Utiliser la carrosserie comme retour de masse.
- Oublier les gaines avant de poser l'isolation.
- Viser 80–100″ à l'intérieur.
- Laisser le projecteur fixé en roulant.
- Laisser routeur, Starlink, Raspberry Pi et Cerbo allumés 24 h/24 sans délestage.
- Alimenter le projecteur par le convertisseur 230 V alors qu'il accepte l'USB-C PD.
- Placer l'antenne ou la Starlink à l'ombre d'un équipement de toit.

## 7. Points encore à vérifier
- Gabarit intérieur réel du porteur et épaisseur des habillages.
- Fiches non recoupées : TV 12 V (Avtex), enceintes, autoradio, caméra de recul.
- Cotes exactes de la Starlink Mini et du RUTX50.
- Consommation du Dangbei Atom ; luminosité réelle de la Freestyle 2, jugée sombre en test [12].
- Consommation du Raspberry Pi 5 [21].
- Référence et cotes de la toile enroulable.

## 8. Sources
1. Spot Ø 60, 3 W : https://mon-camping-car.com/spot-led-encastrable-o60mm-12v-3w-blanc-chaud-3000k-noir.html
2. Spot 380 lm, perçage 44–46 : https://www.castorama.fr/mkp/petit-spot-led-encastrable-3w-380lm-dc12-24v-per-age-44-46mm-blanc-naturel-5000k/0713145183216_CAFR.prd
3. Spot 0,2 W : https://www.camping-car-plus.com/high-tech-electricite/eclairages/eclairages-interieur/spot-3-led-12v-0w2-20mm-encastrable-5690.html
4. Spot tactile Ø 106 : https://mon-camping-car.com/spot-led-encastre-tactile-tactile-ultra-plat-o-106-mm-3-w-blanc-neutre-4000-k-finition-chrome-variateur-integre.html
5. Byled, ruban COB 8 W/m : https://www.byled.fr/byled/dl/pdf/byled.fr-id_3474.pdf
6. Ledkia, ruban COB IRC 90 : https://www.vente-unique.com/p/ledkia-ruban-led-12v-dc-cob-320-led-m-5m-ip20-cri90-largeur-8mm-coupe-tous-les-2-5cm-2
7. Liseuse 2 W USB-C : https://mon-camping-car.com/liseuse-led-orientable-sur-rotule-noire-12v-2w-avec-variateur-tactile-port-usb-c-3000k.html
8. Liseuse, base Ø 60 : https://mon-camping-car.com/liseuse-led-orientable-flexible-noir-interrupteur-bascule-gradateur-pwm-base-o60mm-cachee.html
9. Reimo, applique de store : https://www.reimo.com/en/camping-shop/electrics-batteries-for-motorhomes-campervans-caravans/awning-lights/17025/awning-light-silver-10x0-5w-led-4000k?c=1928
10. Ledkia, niveaux d'éclairement : https://www.ledkia.com/blog/uk/?p=905
11. Samsung Freestyle 2 : https://www.samsung.com/uk/business/projectors/the-freestyle/the-freestyle-2nd-gen-sp-lff3claxxxu
12. TechRadar, test Freestyle 2 : https://www.techradar.com/televisions/home-theater/projectors/samsung-the-freestyle-second-gen-review
13. ProjectorCentral, MoGo 3 Pro : https://www.projectorcentral.com/XGIMI-MoGo_3_Pro.htm
14. ProjectorCentral, Halo+ : https://www.projectorcentral.com/xgimi-halo+.htm
15. ProjectorCentral, Capsule 3 Laser : https://www.projectorcentral.com/anker-capsule_3.htm
16. Notebookcheck, Starlink Mini : https://www.notebookcheck.net/Starlink-Mini-priced-at-599-as-SpaceX-makes-weight-specs-official-and-offers-Mini-Roam-plan-for-30-month.850231.0.html
17. EcoFlow, consommation Starlink Mini : https://www.ecoflow.com/us/blog/starlink-mini-power-consumption
18. Teltonika, consommation RUTX50 : https://wiki.teltonika-networks.com/view/RUTX50_Power_Consumption
19. Victron Cerbo GX : https://www.victronenergy.com/media/pg/Cerbo_GX/en/technical-specifications.html
20. Victron Community, consommation Cerbo GX (lu le 14/12/2026, mesures non officielles) : https://communityarchive.victronenergy.com/questions/42016/cerbo-gx-current-consumption.html
21. Jeff Geerling, consommation Raspberry Pi 5 (non lu) : https://www.jeffgeerling.com/blog/2023/reducing-raspberry-pi-5s-power-consumption-140x/
