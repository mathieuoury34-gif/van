---
domaine: Plomberie, eau & sanitaires
version: 1.0 (14/12/2026)
sources_recherche: /mnt/project-files/van/recherche/04-plomberie-eau-sanitaires.md
---
# Plomberie, eau & sanitaires : contexte de modélisation

Fiabilité : **[V]** lu sur la source ; **[T]** lu seulement dans le titre d'une page (référence commerciale) ; **[E]** estimation ou règle de l'art, à vérifier ; **[C]** calcul fait à partir de valeurs [V].
Repère 3D (mm) : X=0 à la face arrière de la cloison cabine, X vers l'arrière ; Y=0 sur l'axe médian, Y>0 à gauche (côté conducteur) ; Z=0 au plancher tôle, Z vers le haut.
Gabarit indicatif du fourgon : Ducato/Jumper/Boxer L3H2, environ 3 700 × 1 870 × 1 930 mm utiles. Il faut le remplacer par les relevés réels (voir 01-vehicule) [E].

## 1. L'essentiel en 10 points
1. **Consommation** : environ 10 L/pers/jour sans douche (fourchette 6–25 L selon le profil). Une douche à bord ajoute 10–15 L/pers/jour [V][1]. Formule : `V_propre = pers × L/jour × jours × 1,1`. Pour un couple sur 3 jours, cela donne environ 80 L [C].
2. **1 L = 1 kg** [V][1]. Avec la config « 4 saisons », la plomberie pèse 150–250 kg en charge pleine [E]. C'est le premier poste variable du PTAC de 3,5 t.
3. **L'eau se place entre les essieux**, basse, près de l'essieu arrière, jamais en porte-à-faux. Équilibrer gauche/droite avec la batterie et le frigo.
4. **Le réservoir de passage de roue** (Aplast 112 L, 1 250 × 290 × 670 mm, 8 kg [V][3]) utilise un volume perdu et reste hors gel. Il n'a pas de brise-flots.
5. **Eaux grises** : au moins 50 % du volume d'eau propre [V][1]. Avec des toilettes sèches et une douche à bord, viser grises ≈ propre [E]. La vanne doit être au point bas, manœuvrable au-dessus d'une grille d'aire.
6. **Pompe à membrane avec pressostat**, 7–10 L/min, 1,4–2,1 bar [V][9][10]. Elle est indispensable dès qu'il y a un chauffe-eau ou un mitigeur. Ajouter un vase d'expansion de 0,5–1 L [V][1]. La pompe immergée ne convient qu'aux circuits minimalistes.
7. **Réseau** : tube PE 12 mm avec raccords push-fit John Guest (standard Truma/Reimo) [T][14–19], ou tuyau armé Ø int. 10 mm [V][10]. Évacuations : pente d'au moins 2 % et aucune contre-pente [E].
8. **Eau chaude** : Truma Combi 4 (10 L + chauffage d'air 4 kW, gaz, 510 × 450 × 300 mm, 14 kg [V][20]) ou Elgena KB6 électrique 6 L (300 × 160 × 190 mm, 1,2 kg [V][23]). Monter régulièrement l'eau au-dessus de 60 °C contre les légionelles [V][1].
9. **WC** : les toilettes à séparation (Trelino, Separett) suppriment eaux noires, chimie et eau de chasse. La cassette (Dometic CTW 4110) impose une trappe extérieure et une vidange tous les 2–4 jours [V][28][29][30].
10. **Gel** : réservoirs et tuyaux dans le volume chauffé, vidange au point bas de chaque circuit, FrostControl sur le Combi. Une plaque chauffante de 58 W en continu consomme environ 116 Ah/jour, ce qui n'est pas tenable sans thermostat [C].

## 2. Valeurs de référence pour la modélisation 3D

### 2.1 Réservoirs
| Élément | L × l × H (mm) | Poids vide / plein (kg) | Position type (repère) | Fiab. |
|---|---|---|---|---|
| Aplast eau propre 112 L, passage de roue Ducato X250/X290 (côté G ou D) | 1 250 × 290 × 670 (770 avec buse) | 8 / 120 | sur le passage de roue arrière : X ≈ 2 300–3 550, \|Y\| ≈ 645–935, Z 0–670 | dims/poids [V][3] ; position [E] |
| Réservoir rectangulaire 80 L sous banquette | ≈ 700 × 400 × 300 | ≈ 6 / 86 | coffre de banquette, bas, entre essieux | [E] |
| Réservoir eaux grises 50–80 L sous plancher | ≈ 800 × 400 × 250 | ≈ 6 / 56–86 | sous caisse entre longerons, Z ≈ −80 à −330, loin de l'échappement | [E] |
| Aplast eaux usées 100 L sous châssis (Sprinter/Crafter ≥ 2017) | non lu | — | sous caisse | [T][4] |
| Jerrican 10 L EDA avec robinet | 320 × 140 × 350 | 0,43 / 10,4 | libre | [V][1] |
| Jerrican 20 L | ≈ 380 × 180 × 420 | ≈ 1 / 21 | libre | [E] |

Pièces associées [E] :
- trappe de remplissage Ø 38–40 mm, paroi latérale, Z ≈ 500–700 mm au-dessus du sol ;
- évent Ø 12–16 mm ;
- vidange Ø 25 mm vers une vanne à bille 1" [V][3] ;
- vanne d'eaux grises Ø 25–40 mm ;
- jauge capacitive collée, sans perçage.

### 2.2 Pompe, filtration, tuyauterie
| Élément | Cotes (mm) | Poids | Conso / perf. | Fiab. |
|---|---|---|---|---|
| Shurflo Trail King 7 (31111011) | 197 × 127 × 113 (≈ 200 × 200 × 115 avec filtre), entraxe 89 | 2,0 kg | 7 L/min ; 1,4 bar ; 84,99 € | [V][9] |
| Shurflo 10 L (31111021) | 200 × 130 × 115 (200 × 200 × 115 avec filtre) | 1,8–2,0 kg | 10 L/min ; 2,1 bar ; 3,5 A ; 89,99 € | [V][10] |
| Fiamma Aqua 8F 10 L | ≈ 205 × 136 × 115 (cotes non attribuées) | 1,3 kg | 10 L/min ; 1,8 bar ; 3,4 A | [V][11] |
| Zone de service de la pompe | + 100 mm côté raccords, sur silentblocs | — | 0,6–1,2 Ah/jour pour 2 pers. | [E] |
| Vase d'expansion | ≈ Ø 100 × 200 | ≈ 0,5 kg | 0,5–1 L | volume [V][1] ; cotes [E] |
| Filtre WM aquatec FG05A0S | ≈ Ø 90 × 250 | — | 15 L/min, 6 bar max, 46,77 € | perf. [V][1] ; cotes [E] |
| Tube PE 12 mm (ép. 1,5–2) | rayon de courbure ≥ 100 ; coude push-fit ≈ 30 × 30 | — | clip tous les 300–400 | [E] |
| Tuyau armé | 10 × 15 | — | colliers inox | [V][10] ; ext. [E] |
| Évacuations | évier Ø ext. 25 ; douche Ø ext. 32–40 ; remplissage Ø ext. 45–50 | — | pente ≥ 2 % | [E] |

Code couleur 3D : bleu = eau froide, rouge = eau chaude, gris = eaux grises, marron = eaux noires, noir = évent.

### 2.3 Eau chaude
| Élément | L × l × H (mm) | Poids | Énergie | Prix | Fiab. |
|---|---|---|---|---|---|
| Truma Combi 4 (gaz) | 510 × 450 × 300 ; dégagement de 50 mm autour ; cheminée + 4 sorties d'air Ø 65 | 14 kg + 10 kg d'eau | gaz 160–320 g/h ; 12 V : 1,2 A moyen, 6,5 A en pointe ; eau de 15 à 60 °C en ≈ 20 min | 1 949 € | [V][20] ; dégagements [E] |
| Truma Combi D 4 (diesel) | ≈ comme le Combi 4 | ≈ 15–16 kg | gazole | > 2 500 € | [T][21] / [E] |
| Elgena KB 6, 230 V / 660 W | 300 × 160 × 190, pose horizontale seulement | 1,2 kg | 660 W ; ≈ 22 min jusqu'à 55 °C | 275,90 € | [V][23] |
| Elgena KB 6, 12 V / 200 W | idem | — | ≈ 17 A en 12 V | — | [T][24] |
| Isotemp 15–16 L (échangeur moteur + 230 V) | non lu | — | eau chaude en roulant ; 2 durites Ø 16 le long du longeron | — | [T][25] / [E] |

### 2.4 Évier, douche, WC
| Élément | Cotes (mm) | Poids | Remarque | Fiab. |
|---|---|---|---|---|
| Cuve d'évier inox | Ø 300–360 ou 350 × 300, prof. 120–150 ; bonde Ø 32–40 | — | couvercle verre | [E] |
| Combiné Can évier + 2 feux | hors tout 716 × 340 × 150 ; découpe 696 × 325 | 5,5 kg | voir 05 | [V] (dossier 05 [20]) |
| Bac de douche | 600 × 600 à 700 × 800, H 80–150, bonde Ø 40 | — | pompe de relevage si le bac est trop bas | [E] |
| Cabinet humide (WC + douche + lavabo) | ≈ 700 × 800 × hauteur sous plafond | ≈ 25–40 kg | compromis courant en L3/L4 | [E] |
| Prise de douche extérieure | boîtier 150 × 110, prof. 60–80 | — | montant arrière | [E] |
| Thetford Porta Potti 365 | 383 × 427 × 414 | 4 kg | chasse 15 L ; matières 21 L ; 89,99 € | [V][26] |
| Dometic CTW 4110 (cassette) | 382 × 530 × 672 ; trappe ext. ≈ 400 × 300 | 12,25 kg | cassette 19 L ; chasse 7 L ; 952 € | [V][28] ; trappe [E] |
| Trelino Evo S / M / L | 330 × 390 × 296 / 360 / 430 | 3,9 / 4,3 / 4,9 kg | urine 4,5 / 5 / 10 L ; 299 / 419 / 519 € | [V][29] |
| Separett Tiny | 398 × 497 × 470 (assise 445) ; gaine Ø ≈ 50 vers l'extérieur | 8,5 kg | solides 14,5 L ; ventilateur 1,6 W ; 879 € | [V][30] ; gaine [E] |
| Nature's Head | ≈ 508 × 483 × 533 | 10,4 kg | urine 8,3 L ; 965 USD | [V][31] |

## 3. Règles et contraintes
| Règle | Niveau |
|---|---|
| Interdiction de déverser eaux grises ou noires sur la voie publique ou dans la nature. Une amende de 135 € est citée par la presse, sans fondement exact vérifié [T][37]. Vidange en aire de service, au camping, ou dans le WC pour l'urine des toilettes sèches. | OBLIGATOIRE (loi générale, pas VASP) |
| Si l'eau chaude est au gaz (Combi), l'installation gaz et la ventilation suivent NF EN 1949 et NF EN 721, avec un certificat gaz (voir 05). | OBLIGATOIRE VASP |
| Pour la VASP autocaravane : réservoirs d'eau, évier et rangements font partie des aménagements attendus (voir 07-réglementation) [E]. | OBLIGATOIRE VASP (à confirmer en 07) |
| Clapet anti-retour en entrée du chauffe-eau. L'Elgena KB6 n'a pas de clapet et exige une pompe immergée [V][23]. | NORME bonne pratique |
| Rester sous la pression maximale du Combi (≈ 2,8 bar [E], à lire dans la notice Truma [41]). La pression utile visée est 1,5–2 bar [V][1]. | NORME bonne pratique |
| Insert (fourrure) dans le PE/PEX avant tout push-fit ; collier sur chaque raccord cannelé [V][1][T][14]. | NORME bonne pratique |
| Pente d'évacuation ≥ 2 % ; vanne au point bas de chaque circuit. | NORME bonne pratique |
| Siphon à membrane (sec), car un siphon à garde d'eau se vide en roulant. | RECOMMANDATION |
| Mitigeur thermostatique réglé à ≈ 40 °C en sortie d'un ballon à 60–80 °C (risque de brûlure). | RECOMMANDATION |
| Ventilation (lanterneau ou extracteur) dans tout espace de douche. | RECOMMANDATION |
| Tuyaux jamais contre la tôle froide : dans les meubles ou un faux-plancher isolé. | RECOMMANDATION |
| Garde au sol : le point bas d'un réservoir sous caisse doit rester au-dessus du pont arrière (≈ 180–200 mm de garde, Ducato chargé). | Contrainte physique [E] |

## 4. Options à choisir par l'utilisateur
**D04-1 Profil de consommation** (base du volume d'eau propre) :
- a) sobre, 6–8 L/pers/j ;
- b) normal, 10–15 L ;
- c) confort avec douche, 20–25 L [V][1] ;
- d) personnalisé (pers × jours d'autonomie).

**D04-2 Stockage de l'eau propre** :
- a) jerricans 2 × 20 L : environ 40 €, aucun perçage, peu d'autonomie ;
- b) réservoir de passage de roue 95–112 L : 219–239 €, hors gel, mais occupe le dessus de roue et met 120 kg haut à l'arrière ;
- c) réservoir rectangulaire 60–100 L sous banquette : intégré, mais consomme du volume habitable ;
- d) réservoir sous châssis 50–100 L : libère l'intérieur et abaisse le centre de gravité, mais il gèle (chauffage et isolation à prévoir, + 30–58 W) ;
- e) réservoir de toit ou extérieur 20–42 L, en appoint.

**D04-3 Eaux grises** :
- a) jerrican de 20 L amovible ;
- b) réservoir intérieur 40–60 L (hors gel, volume habitable perdu) ;
- c) réservoir sous plancher 50–80 L isolé et chauffé ;
- d) réservoir sous châssis 100 L (longue autonomie, gel).

**D04-4 Pompe** :
- a) immergée 12 V (15–60 €, micro-switch, pas de mitigeur) ;
- b) membrane 7 L/min, 1,4 bar (≈ 85 €) ;
- c) membrane 10 L/min, 2,1 bar (≈ 90 €, conseillée avec douche) ;
- d) membrane 13 L/min ou plus (deux points d'eau simultanés, plus de bruit).

**D04-5 Eau chaude** :
- a) aucune ;
- b) douche solaire ;
- c) Elgena 6 L en 230 V (sur borne ou convertisseur ≥ 1 000 W, + 660 W) ;
- d) Truma Combi 4 gaz (eau + chauffage, 1 949 €, 24 kg en charge, gaz obligatoire) ;
- e) Combi D 4 diesel (sans gaz, plus de 2 500 €) ;
- f) échangeur moteur Isotemp (gratuit en roulant, durites jusqu'au moteur).

**D04-6 Douche** :
- a) aucune ;
- b) extérieure seulement (prise arrière) ;
- c) bac intérieur avec rideau ;
- d) cabine fixe ;
- e) cabinet humide WC + douche ≈ 700 × 800 mm. Chaque palier ajoute environ 10–15 L/pers/jour, du poids, et 0,5 m² au sol pour (d) et (e).

**D04-7 WC** :
- a) aucun ;
- b) Porta Potti 365 (90 €, 4 kg, chimique) ;
- c) séparation Trelino Evo (299–519 €, 4–5 kg, sans eau ni électricité) ;
- d) Separett Tiny (879 €, ventilateur 12 V et gaine Ø 50 à percer) ;
- e) Nature's Head (≈ 965 USD, 10 kg) ;
- f) cassette Dometic CTW 4110 (952 €, trappe extérieure, eaux noires).

**D04-8 Filtration / eau potable** :
- a) aucune, eau en bouteille ;
- b) charbon actif ;
- c) charbon + membrane 0,2 µm sur robinet dédié ;
- d) céramique ;
- e) UV-C 12 V (10–25 W).

**D04-9 Protection contre le gel** :
- a) usage été seulement, vidange l'hiver ;
- b) tout à l'intérieur du volume chauffé ;
- c) plaques chauffantes thermostatées 38–58 W ;
- d) câble autorégulant 10–20 W/m sur les tuyaux extérieurs.

## 5. Interactions avec les autres domaines
- **Eau chaude Truma Combi** → gaz, coffre bouteille, certificat gaz et ventilations EN 721 (voir 05). Le Combi assure aussi le chauffage : choisir Combi rend inutile le chauffage diesel séparé.
- **Elgena 230 V ou plaques antigel** → convertisseur et capacité batterie (voir 03-électricité). Une plaque de 58 W en continu consomme 116 Ah/jour.
- **Pompe, Separett, UV-C, relevage** → circuits 12 V avec fusibles de 7,5–10 A et interrupteur général pompe (voir 03).
- **Réservoirs** → masse et répartition (voir 01-véhicule / PTAC), lit et garage arrière (passage de roue occupé), isolation (voir 02) : isoler le passage de roue avant la pose.
- **Réservoirs et vannes sous caisse** → position du réservoir de gazole (côté conducteur), de l'échappement, de la roue de secours, de l'AdBlue, et de l'échappement du chauffage diesel (voir 05) : ≥ 50 cm des grilles.
- **Douche ou cabinet** → lanterneau/extracteur et ventilation (voir 05, 02), revêtements étanches (voir menuiserie).
- **Évier** → cuisine (voir 05) : combiné Can évier + feux, hauteur de plan 850–900 mm.
- **Trappes (remplissage, cassette, douche extérieure)** → découpes de carrosserie (voir 07-homologation et carrosserie).

## 6. Erreurs classiques à éviter
- Grand réservoir sans tenir compte du PTAC : 112 L plein = 120 kg. Rouler avec un tiers du plein et remplir près du bivouac.
- Eau en porte-à-faux arrière, ou tout le poids du même côté que la batterie.
- Réservoir sous châssis sans chauffage pour un usage hivernal.
- Siphon à garde d'eau (odeurs en roulant) ; contre-pente ou point bas dans une évacuation.
- Push-fit sans fourrure ; raccord cannelé sans collier ; tube 12 mm cintré à moins de 100 mm de rayon.
- Elgena avec pompe à pressostat (pas de clapet) ; mitigeur sans pompe à pressostat.
- Vanne d'eaux grises inaccessible au-dessus d'une grille d'aire ; pas de rallonge Ø 40 dans un coffre.
- Oublier la purge FrostControl débouchant sous le plancher et le dégagement de 50 mm autour du Combi.
- Douche intérieure sans ventilation (condensation, moisissures).
- Jauge à tiges dans les eaux grises (encrassement) : préférer le capacitif.

## 7. Points encore à vérifier
1. Pression d'eau maximale et cotes de raccordement du Truma Combi 4 : notice de montage repérée [41], non lue.
2. Fondement juridique et montant exact de l'amende pour vidange sauvage (Légifrance ; question AN 24382 [39]).
3. Cotes exactes du Reich 95 L, de l'Aplast 100 L sous châssis, du Truma BG10 et des Isotemp.
4. Relevés réels du véhicule : passages de roue (X, Y, Z), longerons, réservoir de gazole, roue de secours, garde au sol. Les positions X/Y données en § 2.1 sont des estimations.
5. Courant réel de la Fiamma Aqua 8F 7 L : la valeur de 1,4 A semble basse.
6. Exigences VASP précises sur l'eau (réservoir fixe obligatoire ou non) : voir 07.

## 8. Sources
1. Syskb, L'eau à bord d'un van — https://syskb.com/eau-van-reservoir-pompe-filtration/
2. Wikicampers, Économiser l'eau — https://www.wikicampers.fr/blog/astuces-pour-economiser-eau-en-camping-car
3. H2R, Aplast 112 L Ducato — https://www.h2r-equipements.com/reservoir-d-eau-jerrican-pour-camping-car-et-fourgon/18754-aplast-reservoir-eau-propre-112-l-ducato-x250-x290.html
4. Mon-camping-car, Aplast eaux usées 100 L Sprinter/Crafter — https://www.mon-camping-car.com/reservoir-d-eau-usee-100l-sprinter-crafter-a-partir-de-2017-aplast-43501.html
5. Dometic/Front Runner, Pro Water Tank 42 L / 20 L — https://www.dometic.com/en/product/pro-water-tank-with-mounting-system-42l-wtan088 ; https://www.dometic.com/en/product/pro-water-tank-with-mounting-system-20l-wtan089
6. Reich 95 L Ducato — https://www.mon-camping-car.com/reservoir-eau-propre-95l-ducato-x250-x290-passager-reich.html
7. 95 L passage de roue universel — https://www.mon-camping-car.com/reservoir-d-eau-potable-95l-passage-de-roue-universel-sans-buse-de-sortie.html
8. Pack eau complet van — https://mon-camping-car.com/pack-installation-eau-complet-van-reservoir-passage-de-roue-95-l-chauffe-eau-12-v-8-l-reservoir-eaux-usees-75-l.html
9. Shurflo 7 L — https://www.camping-car-plus.com/wc-eau-entretien/circuit-d-eau/pompes-automatiques/pompe-a-eau-12v-shurflo-7l-450.html
10. Shurflo 10 L — https://www.camping-car-plus.com/wc-eau-entretien/circuit-d-eau/pompes-automatiques/pompe-a-eau-12v-10l-shurflo-4167.html
11. Fiamma Aqua 8F (PDF) — https://vancore.fr/wp-content/uploads/Fiche-technique-Pompe-Eau-Fiamma-Aqua-8F-7L-min.pdf
12. Seaflo 21 — https://www.mygenerator.com.au/assets/images/resource/pdf/SEAFLO-21_SERIES_40psi_3.8LPM_12V_Water_Pump_Product_Brochure.pdf
13. Seaflo 42 — https://ab-marineservice.com/en/product/12v-diaphragm-pump-18-9-l-min-3-8-bar-water-pump-42-series
14. Fourrure BPEX 12 mm John Guest — https://www.bricozor.com/p-76291-fourrure-pour-bpex-de-12-mm-couronne-de-50-metres-speedfit-john-guest.html
15. Coude 12 mm Speedfit — https://www.bricozor.com/p-76285-coude-egal-90-instantane-12-mm-speedfit.html
16. T Ø 12 John Guest — https://www.mon-camping-car.com/raccord-o12-en-t-john-guest.html
17. Embout JG 12 → 10 mm — https://www.camping-car-plus.com/wc-eau-entretien/circuit-d-eau/raccords-eau/embout-john-guest-12mm-pour-tuyau-10mm-7844.html
18. Raccord femelle 1/2" → 12 mm — https://www.camping-car-plus.com/wc-eau-entretien/circuit-d-eau/pieces-pompe-et-vases-expansion/raccord-femelle-1-2-tuyau-12mm-speedfit-system-8060.html
19. Coude JG Truma 12 mm — https://www.camping-car-plus.com/wc-eau-entretien/circuit-d-eau/raccords-eau/raccord-coude-john-guest-truma-12mm-9816.html
20. H2R, Truma Combi 4 iNet X — https://www.h2r-equipements.com/chauffage-radiateur-pour-camping-car-fourgon/4061-truma-combi-4-cp-plus.html
21. Truma Combi D 4 — https://www.truma.com/products/heating-systems/combi/combi-d-4-next-generation/
22. Truma BG 10 — https://www.h2r-equipements.com/4001-truma-boiler-gaz-b10.html
23. Elgena KB6 230 V 660 W — https://www.mon-camping-car.com/chauffe-eau-kb-6-litres-230v-660w-elgena.html
24. Elgena KB6 12 V / 330 W / 24 V — https://www.mon-camping-car.com/chauffe-eau-kb-6-litres-12v-200w-elgena.html
25. Isotemp 15 L / Square 16 — https://www.nautimarket-europe.com/en/Isotemp-Basic-Slim-Water-Heater-Boiler-15L-in-nickel-plated-copper-FNI2400215 ; https://www.h2r-equipements.com/chauffe-eau-bateau/20048-isotemp-square-16.html
26. Porta Potti 365 — https://www.camping-car-plus.com/wc-eau-entretien/wc-sanitaire/wc-chimique-portables/wc-thetford-porta-potti-365-5597.html
27. Thetford, catalogue portables 2026 — https://www.thetford.com/app/uploads/2024/08/Thetford_Portable-Toilets_2026_FR_LR.pdf
28. Dometic CTW 4110 — https://www.dometic.com/fr-fr/produit/dometic-ctw-4110-9107100629
29. Trelino, comparatif — https://trelino.com/fr/pages/compare-our-trelinos
30. Reimo, Separett Tiny — https://reimo.com/en/camping-shop/motorhome-caravan-sanitary-water-system-toilets/portable-camping-toilets/44517/separate-toilet-separett-tiny-with-urine-hose
31. Nature's Head — https://natureshead.net/nature-s-head-composting-toilet/
32. Plaque chauffante 130 L 58 W Lilie — https://www.camping-car-plus.com/wc-eau-entretien/accessoires-eau/accessoires-de-reservoirs-et-vannes-de-vidanges/plaque-chauffante-pour-reservoir-130l-58w-lilie-12759.html
33. Plaque 80 L 38 W Lilie (lien d'origine) — https://www.camping-car-plus.com/chaud-froid-gaz/chauffages-chauffe-eau/accessoires-truma-boiler/resistance-chauffante-frostcontrol-truma-10629.html
34. Résistance antigel 12 V 30 W — https://www.camping-car-plus.com/wc-eau-entretien/accessoires-eau/accessoires-de-reservoirs-et-vannes-de-vidanges/resistance-antigel-pour-reservoir-12v-30-w-13506.html
35. Chauffage 12 V réservoirs 110/200 L — https://www.mon-camping-car.com/chauffage-12v-pour-reservoirs-jusque-200-l.html
36. Isolant réservoir Ducato Carbest — https://www.mon-camping-car.com/isolant-reservoir-ducato-carbest.html
37. Amende 135 € camping-cars (titre) — https://www.journee-mondiale.com/voici-les-135-euros-d-amende-qui-touchent-2-3-millions-de-camping-cars-9183.htm
38. Déversement près d'une aire (titre) — https://www.camping-car.com/tourisme/actus-des-aires/26399-inadmissible-il-deverse-ses-eaux-usees-a-deux-pas-de-laire-de-services/
39. Question écrite AN n° 24382 — https://questions.assemblee-nationale.fr/q12/12-24382QE.htm
40. Roadsurfer, vidange — https://roadsurfer.com/fr/blog/guide-pour-la-vidange-de-ton-camping-car/
41. (nouveau, repéré, non lu) Truma Combi 4, instructions de montage — https://manualslib.fr/manual/73551/Truma-Combi-4.html ; notice gamme Combi — https://vancore.fr/wp-content/uploads/Notice-TRUMA-Gamme-Combi-.pdf
42. (nouveau, repéré, non lu) Ministère de la Justice, répression du dépôt sauvage de déchets (2023) — https://www.justice.gouv.fr/sites/default/files/2023-10/Annexe%204_Focus%20DACG%20-%20La%20r%C3%A9pression%20du%20d%C3%A9p%C3%B4t%20sauvage%20du%20stockage%20et%20du%20trafic%20illicites%20de%20d%C3%A9chets%2006-10-23.pdf
