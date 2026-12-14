import { bilanEnergie, bilanMasse, budget, collisions, horsCaisse, plusLourds } from '../calculs/bilans';
import { CATEGORIES, type Projet } from '../modele/types';
import type { PartieCaisse } from '../vue3d/caisse';
import { esc, nb } from './html';
import { ico } from './icones';

const FIAB: Record<string, string> = { V: 'vérifiée sur une source', E: 'estimée', C: 'calculée' };

/** Rubrique repliable (fermée par défaut, comme le veut le guide). */
const rubrique = (titre: string, corps: string, ouvert = false) =>
  `<details class="carte"${ouvert ? ' open' : ''}><summary><b>${esc(titre)}</b>${ico('chevron')}</summary><div class="corps">${corps}</div></details>`;
const etape = (n: number, html: string) => `<div class="etape"><span class="num">${n}</span><div>${html}</div></div>`;
const pct = (v: number, max: number) => `${Math.max(0, Math.min(100, (v / max) * 100)).toFixed(1)}%`;

export function htmlElement(p: Projet, parties: PartieCaisse[], id: string | null, note: string): string {
  if (!id) return '<p class="secondaire-txt">Touche un élément pour voir ses cotes. Double tap pour centrer, appui long pour le menu.</p>';
  const part = parties.find(x => x.id === id);
  if (part) return `<p class="secondaire-txt">Généré à partir des cotes du porteur : ${esc(p.porteur.modele)}. Ses dimensions extérieures sont estimées.</p>`;
  const o = p.objets.find(x => x.id === id);
  if (!o) return '';
  const lignes: [string, string][] = [];
  const cat = CATEGORIES.find(c => c.id === o.categorie)?.nom ?? o.categorie;
  lignes.push(['Catégorie', cat]);
  if (o.dims) lignes.push(['Dimensions L × l × H', `${nb(o.dims[0])} × ${nb(o.dims[1])} × ${nb(o.dims[2])} mm`]);
  if (o.pos) lignes.push(['Position X / Y / Z', `${nb(o.pos[0])} / ${nb(o.pos[1])} / ${nb(o.pos[2])} mm`]);
  if (o.pos && o.dims) lignes.push(['Dessus au-dessus du sol fini', `${nb(o.pos[2] + o.dims[2] - p.couches.sol)} mm`]);
  if (o.masse != null) lignes.push(['Masse', `${nb(o.masse, 1)} kg`]);
  if (o.prix != null) lignes.push(['Prix indicatif', `${nb(o.prix)} € (phase ${o.phase ?? 1})`]);
  if (o.conso) lignes.push(['Consommation', `${nb(o.conso.W, 1)} W × ${nb(o.conso.hJour, 1)} h = ${nb(o.conso.W * o.conso.hJour)} Wh par jour`]);
  if (o.lumiere) lignes.push(['Lumière', `${nb(o.lumiere.lm)} lm, ${nb(o.lumiere.K)} K`]);
  if (o.ref) lignes.push(['Référence', o.ref]);
  if (o.fiabilite) lignes.push(['Cotes', FIAB[o.fiabilite]]);
  return `<div class="pile">
    <table class="tableau">${lignes.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>
    ${o.notes ? `<p class="explication">${esc(o.notes)}</p>` : ''}
    <label class="legende" for="note">Ma note sur cet élément</label>
    <textarea id="note" class="champ" data-id="${esc(o.id)}" placeholder="Ex. : tiroir trop bas, à remonter de 50 mm">${esc(note)}</textarea>
  </div>`;
}

export function htmlMasse(p: Projet): string {
  const b = bilanMasse(p);
  const P = p.porteur;
  const lourds = plusLourds(p, 8);
  const personnes = Math.floor(Math.max(0, b.marge) / 75);
  const etatMarge = b.marge < 0 ? 'alerte' : b.marge < 150 ? 'attention' : 'ok';
  const essieu = (nom: string, v: number, max: number) => `<div class="stat">
      <div class="legende">${nom}</div><div><b>${nb(v)} kg</b> <span class="legende">sur ${nb(max)} kg autorisés</span></div>
      <div class="jauge mini"><i style="width:${pct(v, max)}"></i></div></div>`;
  return `<div class="pile">
    <div class="carte">
      <div class="legende">Poids du van prêt à partir</div>
      <div class="chiffre">${nb(b.total)} kg <span class="legende">sur ${nb(P.ptac)} kg</span></div>
      <div class="jauge" role="img" aria-label="Fourgon ${nb(P.masseVide)} kg, aménagement ${nb(b.amenagement)} kg, chargement ${nb(b.charges)} kg">
        <i style="width:${pct(P.masseVide, P.ptac)};background:var(--ink-3)"></i><i style="width:${pct(b.amenagement, P.ptac)};background:var(--accent-fill);opacity:1"></i><i style="width:${pct(b.charges, P.ptac)}"></i>
      </div>
      <p class="legende">Gris : fourgon vide · chêne : aménagement · terracotta : chargement du voyage</p>
      <p class="${etatMarge}" style="margin-top:8px"><b>Marge : ${nb(b.marge)} kg</b>${b.marge > 0 ? `, soit encore environ ${personnes} adulte${personnes > 1 ? 's' : ''} de 75 kg ou ${nb(b.marge)} L d'eau.` : ' : le permis B ne suffit plus.'}</p>
    </div>
    <div class="explication">Le permis B limite le van à <b>${nb(P.ptac)} kg</b> en charge (PTAC). On additionne donc trois choses : le fourgon, ce qu'on y construit, et ce qu'on emporte.</div>
    ${rubrique('Comment on arrive à ce chiffre', `
      ${etape(1, `<b>Fourgon vide : ${nb(P.masseVide)} kg.</b> Masse d'un ${esc(P.modele)} avec plein et conducteur, d'après les fiches constructeur. C'est une estimation : la pesée de ton véhicule la remplacera.`)}
      ${etape(2, `<b>+ Aménagement : ${nb(b.amenagement)} kg.</b> La somme des ${p.objets.filter(o => o.masse).length} éléments modélisés (meubles, batterie, frigo…), chacun avec sa masse.`)}
      ${etape(3, `<b>+ Chargement : ${nb(b.charges)} kg.</b> ${p.chargesVariables.map(c => esc(`${c.nom} ${c.masse} kg`)).join(', ')}.`)}
      ${etape(4, `<b>= ${nb(b.total)} kg</b>, soit ${nb((b.total / P.ptac) * 100)} % du maximum autorisé.`)}`, true)}
    ${rubrique('Ce qui pèse le plus', `<table class="tableau">${lourds.map(l => `<tr><td>${esc(l.nom)}<div class="jauge mini"><i style="width:${pct(l.masse, lourds[0].masse)}"></i></div></td><td>${nb(l.masse, 1)} kg</td></tr>`).join('')}</table>
      <p class="legende">Bon à savoir : 1 L d'eau pèse 1 kg ; le réservoir plein compte pour ${nb(p.chargesVariables.find(c => /eau/i.test(c.nom))?.masse ?? 0)} kg.</p>`)}
    ${rubrique('Répartition sur les essieux', `
      <p class="secondaire-txt">Chaque essieu a sa propre limite. Comme une balançoire : plus une charge est loin derrière l'essieu avant, plus elle appuie sur l'arrière.</p>
      ${essieu('Essieu avant', b.essieuAV, P.maxEssieuAV)}
      ${essieu('Essieu arrière', b.essieuAR, P.maxEssieuAR)}
      <p class="legende">${nb(b.partAV * 100)} % du poids sur l'avant (le constructeur demande entre 40 et 70 %). Écart gauche / droite : ${nb(Math.abs(b.ecartGD))} kg ${b.ecartGD > 0 ? 'de plus à gauche' : 'de plus à droite'}.</p>`)}
    ${b.alertes.map(a => `<p class="alerte">${esc(a)}</p>`).join('')}
  </div>`;
}

export function htmlEnergie(p: Projet): string {
  const e = bilanEnergie(p);
  const max = e.lignes[0]?.wh || 1;
  const ampoule = e.whJour / 60;
  const pire = e.saisons[e.saisons.length - 1];
  const heuresRoute = pire.soldeWh < 0 ? -pire.soldeWh / e.rechargeRouteWhParHeure : 0;
  return `<div class="pile">
    <div class="carte">
      <div class="legende">Consommation d'une journée type</div>
      <div class="chiffre">${nb(e.whJour)} Wh</div>
      <p class="secondaire-txt">Autant qu'une ampoule de 60 W allumée ${nb(ampoule, 1)} heures.</p>
    </div>
    <div class="reperes">
      <div class="repere"><b>${nb(e.autonomieJours, 1)} jours</b>d'autonomie sans soleil ni route, batterie pleine au départ</div>
      ${e.saisons.map(s => `<div class="repere"><b class="${s.soldeWh >= 0 ? 'ok' : 'attention'}">${s.soldeWh >= 0 ? '+' : '−'}${nb(Math.abs(s.soldeWh))} Wh/j</b>${esc(s.nom)} : le soleil apporte ${nb(s.productionWh)} Wh</div>`).join('')}
    </div>
    <div class="explication">Un appareil de <b>W watts</b> allumé <b>h heures</b> consomme <b>W × h wattheures (Wh)</b>. On fait ce calcul pour chaque appareil, on additionne, puis on compare à ce que la batterie stocke et à ce que le soleil et la route rechargent.</div>
    ${rubrique('Le détail, appareil par appareil', `<table class="tableau">${e.lignes.map(l => `<tr><td>${esc(l.nom)}<div class="legende">${nb(l.W, 1)} W × ${nb(l.h, 1)} h</div><div class="jauge mini"><i style="width:${pct(l.wh, max)}"></i></div></td><td>${nb(l.wh)} Wh<div class="legende">${nb((l.wh / e.whJour) * 100)} %</div></td></tr>`).join('')}
      <tr class="total"><td>Total par jour</td><td>${nb(e.whJour)} Wh</td></tr></table>
      <p class="legende">Les durées suivent ton profil télétravail du questionnaire. Le frigo ne tourne pas en continu : 45 W pendant environ 8 h cumulées sur 24 h.</p>`, true)}
    ${rubrique('Ce que stocke la batterie', `
      ${etape(1, `<b>${nb(e.batterieAh)} Ah × ${nb(e.tension, 1)} V = ${nb(e.batterieAh * e.tension)} Wh</b> stockés (lithium LiFePO4).`)}
      ${etape(2, `On garde ${nb((1 - e.profondeur) * 100)} % de réserve pour ménager la batterie : <b>${nb(e.utileWh)} Wh utilisables</b>.`)}
      ${etape(3, `${nb(e.utileWh)} Wh ÷ ${nb(e.whJour)} Wh par jour = <b>${nb(e.autonomieJours, 1)} jours</b> sans aucune recharge.`)}`)}
    ${rubrique('Ce que rechargent le soleil et la route', `
      ${etape(1, `<b>Soleil : ${nb(e.solaireWc)} Wc de panneaux.</b> Ils donnent leur puissance pleine seulement en plein soleil. On compte ${e.saisons.map(s => `${nb(s.heuresSoleil)} h équivalentes en ${s.nom.toLowerCase()}`).join(', ')}, et ${nb(e.rendementSolaire * 100)} % de rendement (chaleur, câbles, panneaux à plat).`)}
      ${etape(2, `<b>Route : booster ${nb(e.boosterA)} A.</b> Environ ${nb(e.rechargeRouteWhParHeure)} Wh rechargés par heure de conduite.`)}
      ${etape(3, pire.soldeWh < 0 ? `En hiver, il manque ${nb(-pire.soldeWh)} Wh par jour : environ <b>${nb(heuresRoute, 1)} h de route par jour</b> ou un branchement au camping les compensent.` : 'Même en hiver, le soleil couvre la consommation.')}`)}
    <p class="legende">Heures de soleil et rendement : estimations pour la France, à affiner selon tes destinations.</p>
  </div>`;
}

export function htmlBudget(p: Projet): string {
  const b = budget(p);
  const parCat = CATEGORIES.map(c => ({ nom: c.nom, v: p.objets.filter(o => o.categorie === c.id).reduce((s, o) => s + (o.prix ?? 0), 0) })).filter(x => x.v > 0).sort((a, b2) => b2.v - a.v);
  const max = parCat[0]?.v || 1;
  return `<div class="pile">
    <div class="carte">
      <div class="legende">Matériel modélisé</div>
      <div class="chiffre">${nb(b.total)} €</div>
      <div class="jauge"><i style="width:${pct(b.phase1, b.total)}"></i><i style="width:${pct(b.phase2, b.total)}"></i></div>
      <p class="legende">Chêne : phase 1, ${nb(b.phase1)} € · terracotta : phase 2, ${nb(b.phase2)} €</p>
    </div>
    <div class="explication">Somme des prix indicatifs de chaque élément. Ne comprend pas la visserie, les câbles, l'isolation des parois, l'outillage ni les interventions d'un professionnel (gaz, 230 V).</div>
    ${rubrique('Par système', `<table class="tableau">${parCat.map(c => `<tr><td>${esc(c.nom)}<div class="jauge mini"><i style="width:${pct(c.v, max)}"></i></div></td><td>${nb(c.v)} €</td></tr>`).join('')}</table>`, true)}
  </div>`;
}

export function htmlAlertes(p: Projet): string {
  const c = collisions(p), h = horsCaisse(p), m = bilanMasse(p).alertes;
  const notes = p.objets.filter(o => o.notes && /vérifier|mesur/i.test(o.notes));
  const total = c.length + h.length + m.length;
  return `<div class="pile">
    <div class="carte"><p class="${total ? 'alerte' : 'ok'}"><b>${total ? `${total} problème(s) détecté(s)` : 'Tout est en ordre'}</b></p>
      <p class="secondaire-txt">${total ? '' : 'Aucun meuble ne se chevauche, rien ne dépasse de la caisse et le poids reste dans les limites.'}</p>
      ${c.map(([a, b]) => `<p class="alerte">Chevauchement : ${esc(a.nom)} × ${esc(b.nom)}</p>`).join('')}
      ${h.map(o => `<p class="alerte">Dépasse de la caisse : ${esc(o.nom)}</p>`).join('')}
      ${m.map(a => `<p class="alerte">${esc(a)}</p>`).join('')}
    </div>
    ${notes.length ? rubrique('Points à vérifier', notes.map(o => `<p class="secondaire-txt"><b>${esc(o.nom)}</b> : ${esc(o.notes)}</p>`).join(''), true) : ''}
  </div>`;
}
