---
domaine: réglementation, homologation VASP (RTI DREAL), masses, assurance, circulation et stationnement
version: 1.0 (14/12/2026)
sources_recherche: /mnt/project-files/van/recherche/07-reglementation-homologation.md
---
# Réglementation et homologation du fourgon aménagé (France / UE)

Fiabilité : **[OFF-V]** texte officiel lu ; **[OFF-ID]** source officielle repérée, non relue ; **[PRAT]** pratique rapportée (varie selon DREAL/assureur) ; **[INC]** incertain, à vérifier. Pour les valeurs chiffrées on garde aussi [V]/[E]/[C] (vérifié / estimé / calculé).
**Repère 3D commun (mm)** : X = 0 face arrière de la cloison cabine (X vers l'arrière), Y = 0 axe médian (Y+ côté conducteur), Z = 0 plancher tôle (Z vers le haut). Attention : les **plans cotés du dossier DREAL** se réfèrent à l'**essieu avant** → l'appli doit stocker l'offset X(cloison) ↔ essieu avant du véhicule réel.

## 1. L'essentiel en 10 points
1. **Autocaravane** = catégorie M (M1), code UE **SA**, carte grise **VASP / CARAVANE**. Habitacle avec au minimum **sièges + table, couchage (sièges convertibles admis), cuisine, rangements**, tous **fixés rigidement** (table facilement démontable admise) — règl. (UE) 2018/858, ann. I, partie A, §5 [OFF-V][1][4].
2. Un particulier qui transforme une **CTTE (N1)** passe par la **réception à titre isolé (RTI)** à la **DREAL** de sa région [OFF-V][3][8].
3. Le dossier exige : pesée par essieu + calcul de répartition, **rapports R14/R16/R17** pour les places ajoutées, **certificat gaz EN 1949 + ventilation EN 721**, R122 chauffage, R26 store, R10 CEM, R43 vitrages, **accord constructeur** pour toute modification structurelle, plans cotés, photos, COC, CT si > 4 ans [OFF-V][3].
4. **Frais DREAL 86,90 €** (chèque) [OFF-V][3] ; le vrai coût est ailleurs : certificat gaz ~150–400 €, sièges testés 600–2 000 € [PRAT].
5. **Charge utile minimale** : CUM = PTAC − PV − 75 × N, avec **CUM > 10 × N + 10 × L** (N places, L longueur en m) [OFF-V][4] (logique EN 1646-2).
6. **Places assises** : seulement celles justifiées par essais **R14/R16/R17** pour ce modèle de véhicule [OFF-V][3][4] ; banquette maison avec ceintures = crash-test de plusieurs milliers d'€ → à éviter.
7. **Permis B = PTAC ≤ 3 500 kg** [INC]. Le B à **4,25 t** pour autocaravanes (directive permis révisée) n'est **pas en vigueur en France au 14/12/2026** ; application annoncée 2027-2028 [INC][20].
8. **VASP non soumis au malus CO₂ ni au malus masse** (hors VASP handicap ; malus masse VP dès 1 500 kg [OFF-V][5]) [OFF-V][6][7].
9. Sans VASP le fourgon reste **CTTE** : problèmes d'assurance (L113-2/8/9), de CT, de revente, de places assises non autorisées [PRAT][INC].
10. **Stationner ≠ camper** : pas de cales, store, chaises dehors ; vidanges uniquement en borne [OFF-ID][13][14].

## 2. Valeurs de référence pour la modélisation 3D
| Élément / seuil | Valeur | Usage dans la maquette | Fiab. |
|---|---|---|---|
| PTAC permis B | ≤ 3 500 kg | contrôle de masse global | [INC] |
| PTAC B futur (autocaravanes) | ≤ 4 250 kg (pas en vigueur) | option « futur » | [INC][20] |
| CUM mini | 10 × N + 10 × L kg, après 75 kg/place | calcul automatique | [OFF-V][4] |
| Exemple L3 4 places, PTAC 3 500, L 5,4 m* | CUM ≥ 94 kg → **PV ≤ ≈ 3 106 kg** pleins faits | budget masse | [C] |
| Charge utile réelle conseillée (2 pers.) | ≥ 300–400 kg | alerte | [PRAT] |
| Pesée DREAL | réservoirs ≥ 90 % (sauf eaux usées), gaz plein, par essieu | scénario « pesée » | [OFF-V][3] |
| Masse par place | 75 kg | calcul | [OFF-V][4] |
| Péage classe 1 / 2 | hauteur ≤ 2 m / 2–3 m (PTAC ≤ 3,5 t) | afficher hauteur hors tout (toit + solaire + galerie) | [OFF-ID][18] |
| Vitrage plastique toléré hors R43 | < 200 cm², pas de cercle Ø 150 mm inscriptible, hors champ de vision | baies/hublots | [OFF-V][3] |
| Zone sans arêtes vives | devant le siège « circulation » le plus reculé (zone d'impact passagers) | volume de contrôle 3D | [OFF-V][3] |
| Surcharge | > 5 % : 4e classe (135 €) ; > 20 % : 5e classe ; immobilisation possible | alerte | [OFF-ID][12] montants [INC] |
| Coûts homologation | DREAL 86,90 € ; gaz 150–400 € ; pesée 0–30 € ; siège testé 600–2 000 € | budget | [OFF-V]/[PRAT] |
\* La recherche prend L ≈ 5,4 m pour un L3 ; un Ducato L3 fait ≈ 5,99 m hors tout (voir 06) → CUM ≈ 100 kg [C]. Utiliser la longueur hors tout du véhicule réel.

## 3. Règles et contraintes
| Règle | Niveau | Source |
|---|---|---|
| Équipements SA (sièges + table, couchage, cuisine avec cuisson **fixée**, rangements), fixés rigidement (pas de sangle seule) | OBLIGATOIRE VASP | [OFF-V][1][3] |
| Places ajoutées/modifiées : R14 ancrages, R16 ceintures, R17 sièges + attestation de montage ; autorisation d'utilisation (Doc 14) si rapport au nom d'un tiers | OBLIGATOIRE VASP | [OFF-V][3] |
| Embase pivotante homologuée pour le couple siège + véhicule | OBLIGATOIRE VASP | [OFF-V][3]/[PRAT] |
| Sièges latéraux (face à l'allée) non admis comme places de route en M1 récent | OBLIGATOIRE (probable) | [INC] |
| Accord constructeur : découpe de cloison, toit, carrosserie, rehausse | OBLIGATOIRE VASP | [OFF-V][3] |
| Gaz EN 1949 + ventilation EN 721 (aérations hautes et basses permanentes, non obstruables), certificat d'organisme agréé | OBLIGATOIRE VASP (de fait) | [OFF-V][3] |
| Chauffage R122 ; store/marchepied R26 ; vitrages R43 ; CEM R10 (convertisseur, DC-DC, chargeur, éclairage) ; attelage R55 + PTRA ; R13H si masses/freinage changent ; UE 2021/535 (plaques, marches, poignées, masses) | OBLIGATOIRE VASP selon équipement | [OFF-V][3][4] |
| CUM > 10N + 10L ; charges par essieu ≤ maxi COC | OBLIGATOIRE VASP | [OFF-V][4] |
| Rehausse/toit relevable, pneus/jantes/suspensions = transformations notables → RTI | OBLIGATOIRE | [OFF-V][8] |
| EN 1646-1 (habitabilité), EN 1648-2 (12 V), HD 60364-7-721 / NF C 15-100-7-721 (230 V : différentiel 30 mA, prise ext.) | NORME bonne pratique (non citées DREAL PdL) | [OFF-V] absence ; contenu [INC] |
| R80 (sièges d'autocar) : **ne concerne pas** un M1 | info | [INC] |
| Porte-vélos masquant plaque/feux : plaque répétée + rampe de feux | OBLIGATOIRE code de la route | [INC] |
| Rejet d'eaux grises/noires dans la nature : infraction | OBLIGATOIRE | [INC] |
| Détecteur CO + gaz, flexibles datés, détendeur avec sécurité crash si chauffage en roulant | RECOMMANDATION | [PRAT] |

### 3.1 Procédure RTI pas à pas
| # | Étape | Détail |
|---|---|---|
| 1 | Avant d'acheter/percer | Récupérer le **COC** ; noter PTAC, charges maxi par essieu, PV ; vérifier la charge utile restante [OFF-V] |
| 2 | Contacter sa DREAL | Dossier type + exigences locales (pratiques variables, reconnu par le ministère en 2026) [OFF-V][11] |
| 3 | Accord constructeur | Service carrossiers / *body builder guide*, pour chaque découpe structurelle [OFF-V]/[PRAT] |
| 4 | Sièges/ceintures | Rapports R14/R16/R17 pour **ce modèle et cette année** + attestation d'installation [OFF-V] |
| 5 | Aménagement | Fixations rigides ; pas d'arêtes vives devant la place la plus reculée ; vitrages R43 [OFF-V] |
| 6 | Gaz + ventilation | Certificat EN 1949 + EN 721 (Apave, Dekra, Bureau Veritas, Socotec, UTAC, installateur qualifié) [OFF-V]/[PRAT] |
| 7 | Électricité | Justificatifs R10 (marquage E/e) des appareils utilisables en roulant [OFF-V] |
| 8 | Chauffage, store | Rapports R122 / R26 [OFF-V] |
| 9 | Pesée | Pont-bascule étalonné ; ticket total + par essieu ; réservoirs ≥ 90 %, gaz plein [OFF-V] |
| 10 | Répartition des charges | Tableur DREAL (Doc 4-1) à charge maxi [OFF-V] |
| 11 | Plans cotés + photos | Cotes depuis l'**essieu avant** ; photos ¾ AV, ¾ AR, intérieur [OFF-V] |
| 12 | CT | PV valide si véhicule > 4 ans [OFF-V] |
| 13 | Dépôt | RDV fixé seulement sur **dossier complet** [OFF-V] |
| 14 | Présentation | Contrôle physique, 86,90 € par chèque, plaque à poser éventuellement [OFF-V] |
| 15 | Carte grise | PV de réception → ANTS (VASP, CARAVANE, places) ; taxe régionale [OFF-ID][INC] |
| 16 | Assurance | Passer en contrat camping-car |
Délais : non publiés ; plusieurs semaines à mois, + accord constructeur + certificat gaz [PRAT]. Le « certificat de carrossage » simplifié vise les carrossiers professionnels, a priori pas un particulier [OFF-V][11]/[INC]. Retour VASP → CTTE possible (DREAL N.-Aquitaine) [OFF-ID][10b].

### 3.2 Checklist VASP
**Définition SA** — [ ] sièges + table (démontable admise) · [ ] couchage (conversion admise) · [ ] cuisine avec cuisson **fixée** · [ ] rangements fixes · [ ] tout fixé rigidement (vis/rivets/inserts dans la structure).
**Sécurité / justificatifs** — [ ] places route : sièges d'origine ou R14/R16/R17 + attestation · [ ] embase pivotante homologuée · [ ] pas d'arête vive zone passagers arrière · [ ] cloison cabine conservée ou accord constructeur · [ ] vitrages/baies R43 · [ ] découpes toit/carrosserie dans zones du guide carrossier + accord · [ ] gaz EN 1949 certifié · [ ] ventilation EN 721 hautes/basses non obstruées · [ ] chauffage R122 · [ ] électrique R10 (DC-DC, convertisseur, chargeur) · [ ] store R26 · [ ] attelage R55 + PTRA.
**Masses** — [ ] pesée réservoirs ≥ 90 %, gaz plein, par essieu · [ ] charges essieux ≤ maxi ; CUM > 10N + 10L · [ ] PTAC ≤ 3 500 kg (permis B).
**Administratif** — [ ] carte grise, COC, CT valide (> 4 ans) · [ ] accord constructeur · [ ] plans cotés (réf. essieu avant) + photos · [ ] factures/notices · [ ] chèque 86,90 € (vérifier).

## 4. Options à choisir par l'utilisateur
**R1 — Statut visé** : VASP par RTI (assurance camping-car, revente, pas de malus ; dossier + 300–2 500 €) · rester CTTE aménagé déclaré à l'assureur (simple ; couverture limitée, CT/revente) · aménagement amovible sur rails (contournement ; non conforme SA, risque projectile) · acheter un fourgon déjà VASP / base combi M1.
**R2 — Nombre de places route** : 2 (cabine, aucun essai) · 3 (banquette cabine d'origine) · 4 (embases pivotantes + banquette testée R14/R16/R17, +600–2 000 € et +60–90 kg ; augmente CUM mini et 75 kg/place) · 5+ (banquette 3 pl., PTAC serré).
**R3 — Énergie de cuisson/chauffage** : gaz (certificat EN 1949/721, contraintes tunnels/ferries) · tout électrique (pas de certificat gaz ; batterie lourde, voir électricité) · gazole (chauffage R122, pas de gaz) · mixte.
**R4 — PTAC** : 3 500 (permis B) · surclassement 3 650/3 850/4 100 via RTI ou constructeur (+charge utile ; perte du B > 3,5 t aujourd'hui) · pari sur le B 4,25 t (non en vigueur) [INC].
**R5 — Modifications extérieures** : aucune · baies/lanterneaux (R43 + accord) · toit relevable (RTI, rapport fabricant, accord) · rehausse fixe · store (R26) · attelage (R55) · porte-vélos (plaque/feux répétés).
**R6 — Hauteur hors tout** : ≤ 2 m (classe 1, rare : L1 bas) · 2–3 m (classe 2, H2/H3 + solaire) → parkings et portiques à surveiller.
**R7 — Assurance** : contrat camping-car VASP · assureur spécialisé van non homologué · contrat utilitaire avec avenant.

## 5. Interactions avec les autres domaines
- Masse mobilier (**06**, 70–200 kg), eau, batteries, gaz → CUM et charges par essieu ; le modèle 3D doit sommer masse × position X pour estimer la répartition AV/AR (référence essieu avant).
- Layout et banquette (**06**) → nombre de places, zone sans arêtes vives, embases pivotantes.
- Gaz (cuisine/chauffage) → EN 1949, EN 721 : aérations hautes et basses à placer dans la maquette, coffre gaz étanche ventilé vers le bas.
- Électricité → R10 pour DC-DC, convertisseur, chargeur ; EN 1648-2 et 230 V 7-721 en bonne pratique.
- Chauffage → R122, conduits d'échappement.
- Toit (solaire, lanterneaux, galerie, toit relevable) → accord constructeur, hauteur hors tout, péage classe 2.
- Lithium embarqué → ferries/Eurotunnel peuvent questionner (batteries fixes ≠ ADR) [INC].

## 6. Erreurs classiques à éviter
- Percer/découper avant d'avoir l'accord constructeur et le guide carrossier.
- Acheter une banquette sans rapport R14/R16/R17 pour le modèle et l'année exacts (ou sans autorisation d'utilisation).
- Oublier les aérations EN 721 (ou les obstruer par un meuble).
- Peser à vide : la DREAL veut réservoirs ≥ 90 % et gaz plein.
- Construire lourd (bois massif, 2 batteries, 100 L d'eau) → PTAC dépassé.
- Compter sur le permis B 4,25 t ou un surclassement de PTAC sans vérifier le permis.
- Appareils 12 V sans marquage E/R10 ; vitrages sans R43.
- Ne pas déclarer l'aménagement à l'assureur (L113-2) → réduction ou nullité.
- Store sorti, cales, chaises sur un stationnement = camping.

## 7. Points encore à vérifier
- Exigences et tarif de **la DREAL de Mathieu** (dimensions de couchage/cuisine éventuellement demandées : ≈ 1,80 × 0,60 m par personne [PRAT]).
- CT M1/N1 (F33354/F33353), R312-4 (surcharge), R111-32/33 (camping), R417-12 (stationnement > 7 j).
- Calendrier exact du **permis B 4,25 t** (presse fin 2026 : 2027-2028, FFCC « personne n'est pressé ») [20].
- Seuils gaz Eurotunnel, Mont-Blanc/Fréjus, ferries ; règles lithium transporteurs.
- Interprétation de L (longueur hors tout) dans la formule CUM par la DREAL.
- Lois de finances 2027 (malus VASP).

## 8. Sources
1. Règl. (UE) 2018/858, ann. I, A, §5 : https://legislation.gov.uk/eur/2018/858/annex/I/part/A/division/5
3. DREAL PdL, fiche constitutive dossier van aménagé : https://www.pays-de-la-loire.developpement-durable.gouv.fr/IMG/pdf/fiche_constitutive_dossier_van_amenage.pdf
4. DREAL PdL, glossaire van aménagé : https://www.pays-de-la-loire.developpement-durable.gouv.fr/IMG/pdf/glossaire_van_amenage-2.pdf
5. Service-public, malus masse F35950 : https://www.service-public.gouv.fr/particuliers/vosdroits/F35950
6. AN QE 2231 (réponse JO 11/02/2025) : https://questions.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE2231.pdf
7. BOFiP BOI-AIS-MOB-10-10 : https://bofip.impots.gouv.fr/bofip/13911-PGP.html/identifiant%3DBOI-AIS-MOB-10-10-20240710
8. Ministère, homologation des véhicules : https://www.ecologie.gouv.fr/politiques-publiques/homologation-vehicules
10b. DREAL N.-Aquitaine VASP → CTTE : https://www.nouvelle-aquitaine.developpement-durable.gouv.fr/IMG/pdf/rti_vasp_en_ctte_dreal_na.pdf
11. AN QE 15831 (réponse JO 14/07/2026) : https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE15831
12. Légifrance R312-4 : https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006841600
13. Sénat, stationnement camping-cars 2025 : https://www.senat.fr/questions/base/2025/qSEQ250504932.html
14. Banque des Territoires, camping sauvage : https://www.banquedesterritoires.fr/comment-reglementer-la-pratique-du-camping-sauvage
15. Service-public CT M1 (N1 : F33353) : https://www.service-public.gouv.fr/particuliers/vosdroits/F33354
16. Le Shuttle, gaz : https://www.leshuttle.com/fr-fr/support/articles/gaz-utilise-pour-les-services-domestiques-7666882261521
18. Sanef classes de péage : https://www.autoroutes.sanef.com/fr/assistance/classes-peage
19. Matmut : https://www.matmut.fr/assurance/auto/conseils/van-fourgon-amenagement-legislation
20. Permis B 4,25 t : AN QE 18199 : https://questions.assemblee-nationale.fr/q17/17-18199QE.htm ; L'Automobiliste 25/11/2026 : https://lautomobiliste.fr/25/11/2026/permis-b-4-25-tonnes-guide-automobiliste-regles-circulation/ ; camping-car.com (FFCC, délai) : https://www.camping-car.com/actualites/reglementation/31125-delai-dapplication-du-permis-b-425-t-personne-nest-presse-selon-la-ffcc/ (nouveau, repéré par recherche 14/12/2026, non relu)
(Autres sources : voir recherche/07.)
