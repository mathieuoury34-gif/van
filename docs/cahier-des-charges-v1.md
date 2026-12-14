---
document: Cahier des charges du van de Mathieu
version: 1.0 (14/12/2026), issu du questionnaire (réponses brutes : reponses-questionnaire-v1.json)
statut: brouillon à valider ; les points marqués ⚠ attendent une décision
---
# Cahier des charges v1 — le van de Mathieu

## 1. En une phrase
Un **Fiat Ducato L3H2 d'occasion (3–6 ans)**, homologué **camping-car VASP**, pour un couple et un petit animal, conçu pour le **bivouac quatre saisons** (jusqu'à l'Islande) et le **télétravail à deux**, avec une **vraie cuisine de gastronome**, un **lit transversal 140 × 185 sur garage**, une ambiance **chalet bois naturel**, un **vidéoprojecteur** regardé depuis le lit et un éclairage LED soigné. Construction **DIY évolutive** (gaz et 230 V par un pro).

## 2. Tes « recommande-moi » : ce que l'équipe retient

| Question | Choix retenu | Pourquoi |
|---|---|---|
| C01 Fourgon | **Fiat Ducato** (ou Jumper / Boxer, mêmes cotes) | Seule caisse assez large (1 870 mm tôle) pour ton lit transversal sans extensions. |
| C03 Longueur | **L3** (5 998 mm hors tout) | Tient pile dans ta limite de 6,0 m ; plancher ≈ 3 705 mm. |
| C07 Moteur | **2,2 Multijet 140 ch** | Bon compromis charge / montagne ; 120 ch suffisant mais juste chargé en Alpes. |
| C10 Transmission | **Traction** (seule offre Ducato) | — |
| C11 PTAC | **3,5 t** (permis B) | Rester sous 3,5 t ; voir le bilan de masse §6. |
| D01 Statut | **VASP autocaravane** (RTI en DREAL Occitanie) | Assurance camping-car, revente, pas de malus. |
| D07 Issue de secours | **Une baie ouvrante ≥ 500 mm de haut** | Exigence VASP rapportée ; une baie 400 mm ne suffit pas. À confirmer avec la DREAL. |
| H06 / K01 Énergie | **Cuisson gaz 2 feux + chauffage diesel** (option « mixte ») | ⚠ Écart avec la reco générique « tout électrique / induction » : ton budget (priorité n°1) ne permet pas la batterie et le convertisseur 3 kVA de l'induction (+3 à 5 k€, +60 kg). Le gaz suit ton profil de cuisinier ; tu as prévu un pro pour le gaz (certificat EN 1949). |
| K02 Chauffage | **Autoterm Air 2D** (ou Webasto Air Top 2000 STC) | Diesel de marque, homologable ; Autoterm ≈ 600–900 €, le moins cher des homologués. |
| F07 / F09 Matelas, sommier | **Mousse HR 35–40 kg/m³, 120 mm** + **CP 15 percé + tapis 3D** | Le plus fin et le plus léger : libère de la hauteur de garage. |
| G02 Table | **Rail + pied Lagun** (plateau 700 × 500) | Pivote vers les sièges cabine, sert de bureau. |
| I05 Toilettes | **Séparatrice Trelino** dans le tiroir sous banquette | Pas de vidange chimique, compacte. |
| J03 Eau propre | **Réservoir 100 L intérieur** (sur passage de roue ou sous banquette) | Tout dans le volume chauffé, comme tu l'as demandé. |
| J04 Eaux grises | **Réservoir intérieur ≈ 50 L** (sous plancher isolé ou sous banquette) | Hors gel. |
| J08 Traitement | **Filtre charbon + membrane 0,2 µm** sur robinet dédié | Eau potable en bivouac. |
| K14 Baies | **2 baies** : une au lit (vue), une à la dînette | Plus les vitres d'origine de porte latérale et portes arrière. |
| L02 Batterie | **LiFePO4 300 Ah (12 V)** | Télétravail à deux + Starlink + hiver ≈ 1,2–1,5 kWh/j ; 3–4 jours visés. |
| L06 Convertisseur | **Combiné MultiPlus 12/1200** (chargeur intégré) | Assez pour ordis, écran et petits appareils ; pas d'induction. |
| N02 Projecteur | **XGIMI MoGo 3 Pro** (450 lm, USB-C) ou Samsung Freestyle 2 | Faible conso, alimentable en USB-C PD. |
| Q02 Bois | **Lambris pin / épicéa huilé + plan chêne massif + façades CP bouleau** | Ton ambiance chalet bois naturel. |

## 3. Implantation proposée (vue de dessus, Ducato L3H2 habillé)
Repère commun : X depuis la cloison cabine vers l'arrière, Y gauche (+) / droite (−), mm.

```
   CABINE           X=0                    X≈1250        X≈2250                X≈3650
 ┌──────────┬─────────────────────────────────────────┬────────────────────────┐
 │ Siège    │ [Banquette 2 pl.]  [ CUISINE 1 200 mm  ]│                        │ gauche (Y+)
 │ conduct. │  X 500→1050         X 1050→2250, p.450 │   LIT TRANSVERSAL      │
 │ pivotant │      ▓ table Lagun   2 feux gaz + évier │   140 × 185            │
 │          │ ─ ─ ─ ─ ─ couloir ≈ 790 mm ─ ─ ─ ─ ─ ─ ─│   X 2250→3650          │
 │ Siège    │  PORTE COULISSANTE   [FRIGO 80 L]      │   tête côté gauche     │
 │ passager │  X 0→1250 (marche,   [colonne 550]     │   garage dessous ≈ 850 │ droite (Y−)
 │ pivotant │   bac chaussures)    X1250→1800        │   pôle technique       │
 │          │                      [PENDERIE 350]    │                        │
 └──────────┴─────────────────────────────────────────┴────────────────────────┘
```
- **Dînette** : sièges cabine pivotants + banquette 2 places face à eux (coffre : Trelino en tiroir + rangement), table 700 × 500 sur Lagun ; 4 convives.
- **Cuisine** côté gauche, face à la porte : 1 200 × 450 à 900 mm, plan chêne 27 mm, 2 feux gaz, évier 350 × 300, mitigeur douchette, tiroirs casseroles, tri 2 bacs, rallonge rabattable. Extracteur MaxxFan au-dessus.
- **Frigo** 75–90 L compression en colonne surélevée (porte à hauteur des yeux) et **penderie** 350 mm côté droit, derrière la porte.
- **Lit** transversal arrière, tête à gauche, liseuses ×2, USB-C, baie latérale.
- **Garage** : bagages, table et chaises, pôle technique (batterie, MultiPlus, Cerbo), rails L-track, accès portes arrière + trappe latérale.
- **Projection** : toile enroulable derrière les sièges cabine (largeur utile ≈ 1 600 mm → image ≈ 72″), projecteur sur platine plafond amovible vers X ≈ 1 900, regardée depuis le lit (≈ 2,9 m).

## 4. Conflits à trancher ⚠

1. **Budget aménagement 10 000 € vs liste d'équipements.** L'estimation de tout ce que tu as coché est de **16 à 21 k€** (électricité 300 Ah + MultiPlus + 400 Wc + Cerbo ≈ 4,5–5,5 k€, Starlink + routeur ≈ 0,8 k€, frigo ≈ 1 k€, chauffage ≈ 0,8 k€, gaz + pro ≈ 1 k€, isolation + lambris ≈ 2 k€, mobilier ≈ 2–2,5 k€, 2 baies + 2 lanterneaux ≈ 1,4 k€, eau + Trelino ≈ 1,1 k€, éclairage ≈ 0,5 k€, projecteur ≈ 0,7 k€, homologation ≈ 0,5 k€, imprévus 10 %). Proposition : **phase 1 à 10 k€** (isolation, lit, cuisine gaz, frigo, eau, chauffage, électricité 200 Ah + 400 Wc + booster, éclairage, VASP), puis **phase 2** dans l'ordre de ton classement R03 inversé (multimédia, Cerbo/domotique, 2ᵉ batterie, Starlink).
2. **Douche extérieure mitigée sans eau chaude.** Tu as choisi « aucune eau chaude » mais une douche extérieure chaude/froide. Options : douche froide seulement · petit chauffe-eau 230 V Elgena 6 L (≈ 280 €, ≈ 600 Wh par chauffe) · échangeur sur le circuit moteur (Isotemp, eau chaude après avoir roulé).
3. **Hauteur du garage.** Avec 850 mm assis sur le lit, un matelas de 120 mm et le plafond lambrissé, il reste **≈ 830–850 mm** de garage, pas 900. Un vélo de route roue avant démontée et selle baissée passe en général sous 850, mais à mesurer sur ton vélo.
4. **Vélo : porte-vélos ET garage.** Un porte-vélos sur portes arrière gêne l'accès au garage et l'ouverture de secours. Avec un seul vélo, je recommande **le vélo dans le garage** (rails) et pas de porte-vélos (−10 kg, −300 €).
5. **Pas d'eau chaude à l'évier** pour un gastronome : la vaisselle à l'eau froide en hiver est pénible. Le chauffe-eau Elgena du point 2 réglerait les deux.
6. **Lambris bois sur murs et plafond** : ≈ 80–120 kg selon l'essence, contre ≈ 40 kg en CP 3 mm. Compatible avec la marge de masse, mais à garder en tête.

## 5. Électricité (base)
Profil ≈ 1,3 kWh/j : 2 ordinateurs et écran externe (≈ 450 Wh), frigo 80 L (≈ 350 Wh), Starlink Mini 4 h (≈ 150 Wh), routeur et Cerbo (≈ 150 Wh), chauffage diesel (≈ 100 Wh l'hiver), éclairage, pompe, USB (≈ 150 Wh). Batterie 300 Ah (3,6 kWh utiles) → ≈ 3 jours sans soleil ; 400 Wc → ≈ 1,6 kWh/j l'été, ≈ 0,3–0,5 l'hiver ; booster 30 A → ≈ 350 Wh par heure de route. 8 prises USB-C 65 W (têtes de lit, dînette, cuisine), prise CEE flanc droit, délestage nocturne automatique.

## 6. Bilan de masse (première estimation)
Ducato L3H2 140 ch en ordre de marche ≈ 2 100 kg + aménagement sec ≈ 500–550 kg (lambris inclus) → ≈ 2 650 kg. Plus 2 personnes (150 kg), eau 100 L, gaz, chien, bagages et vélo (≈ 250 kg) → **≈ 3 050 kg en charge**, soit ≈ 450 kg de marge sous 3,5 t. À confirmer par pesée du fourgon acheté.

## 7. Budget global indicatif
Ducato L3H2 140 ch, 3–6 ans, 100–150 000 km : **≈ 20–30 k€** (estimation, à vérifier sur annonces). + aménagement phase 1 : 10 k€ ; phase 2 : 6–10 k€. **Total ≈ 30–40 k€ phase 1, 36–50 k€ complet.**

## 8. Prochaines étapes
1. Mathieu tranche les conflits §4.
2. Planches visuelles d'ambiance (chalet bois) à valider par oui / non.
3. Étape 4 : plan technique de l'appli (après les infos sur PEAnalyze).
4. Modèle 3D paramétrique à partir de ce cahier des charges.
