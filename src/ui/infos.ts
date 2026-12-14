import { bilanEnergie, bilanMasse, budget, collisions, horsCaisse } from '../calculs/bilans';
import { CATEGORIES, type Projet } from '../modele/types';
import type { PartieCaisse } from '../vue3d/caisse';
import { esc, nb } from './html';

const FIAB: Record<string, string> = { V: 'vérifiée sur source', E: 'estimée', C: 'calculée' };

export function htmlElement(p: Projet, parties: PartieCaisse[], id: string | null, note: string): string {
  if (!id) return '<p class="discret">Touchez un élément pour voir ses cotes. Double tap pour centrer, appui long pour le menu.</p>';
  const part = parties.find(x => x.id === id);
  if (part) return `<h3>${esc(part.nom)}</h3><p class="discret">Généré à partir des cotes du porteur : ${esc(p.porteur.modele)}.</p>`;
  const o = p.objets.find(x => x.id === id);
  if (!o) return '';
  const lignes: [string, string][] = [];
  const cat = CATEGORIES.find(c => c.id === o.categorie)?.nom ?? o.categorie;
  lignes.push(['Catégorie', cat]);
  if (o.dims) lignes.push(['Dimensions L × l × H', `${nb(o.dims[0])} × ${nb(o.dims[1])} × ${nb(o.dims[2])} mm`]);
  if (o.pos) lignes.push(['Position X / Y / Z (coin min.)', `${nb(o.pos[0])} / ${nb(o.pos[1])} / ${nb(o.pos[2])} mm`]);
  if (o.pos && o.dims) lignes.push(['Hauteur du dessus / sol fini', `${nb(o.pos[2] + o.dims[2] - p.couches.sol)} mm`]);
  if (o.masse != null) lignes.push(['Masse', `${nb(o.masse, 1)} kg`]);
  if (o.prix != null) lignes.push(['Prix indicatif', `${nb(o.prix)} € (phase ${o.phase ?? 1})`]);
  if (o.conso) lignes.push(['Consommation', `${nb(o.conso.W, 1)} W × ${nb(o.conso.hJour, 1)} h = ${nb(o.conso.W * o.conso.hJour)} Wh/j`]);
  if (o.lumiere) lignes.push(['Lumière', `${nb(o.lumiere.lm)} lm, ${nb(o.lumiere.K)} K`]);
  if (o.ref) lignes.push(['Référence', o.ref]);
  if (o.fiabilite) lignes.push(['Fiabilité des cotes', FIAB[o.fiabilite]]);
  return `<h3>${esc(o.nom)}</h3><table>${lignes.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>
    ${o.notes ? `<p>${esc(o.notes)}</p>` : ''}
    <label class="discret" for="note">Ma note sur cet élément</label>
    <textarea id="note" data-id="${esc(o.id)}" placeholder="Ex. : tiroir trop bas, à remonter de 50 mm">${esc(note)}</textarea>`;
}

export function htmlMasse(p: Projet): string {
  const b = bilanMasse(p), v = bilanMasse(p, false);
  const pct = (b.total / p.porteur.ptac) * 100;
  return `<h3>Bilan de masse</h3>
    <div class="chiffre ${b.marge < 0 ? 'alerte' : ''}">${nb(b.total)} kg</div>
    <div class="discret">en charge, pour un PTAC de ${nb(p.porteur.ptac)} kg : marge ${nb(b.marge)} kg</div>
    <div class="barre-pct"><i style="width:${Math.min(pct, 100)}%"></i></div>
    <table>
      <tr><td>Fourgon vide (estimé)</td><td>${nb(p.porteur.masseVide)} kg</td></tr>
      <tr><td>Aménagement modélisé</td><td>${nb(b.amenagement)} kg</td></tr>
      <tr><td>Masse à vide aménagé</td><td>${nb(v.total)} kg</td></tr>
      <tr><td>Essieu avant (max ${nb(p.porteur.maxEssieuAV)})</td><td>${nb(b.essieuAV)} kg · ${nb(b.partAV * 100)} %</td></tr>
      <tr><td>Essieu arrière (max ${nb(p.porteur.maxEssieuAR)})</td><td>${nb(b.essieuAR)} kg</td></tr>
      <tr><td>Écart gauche − droite</td><td>${nb(b.ecartGD)} kg</td></tr>
      <tr><td>Centre de gravité X / Z</td><td>${nb(b.cdg[0])} / ${nb(b.cdg[2])} mm</td></tr>
    </table>
    <p class="discret">Charges incluses : ${p.chargesVariables.map(c => esc(`${c.nom} (${c.masse} kg)`)).join(', ')}. La masse du fourgon et la position des essieux sont estimées : à remplacer par la pesée du véhicule acheté.</p>
    ${b.alertes.map(a => `<p class="alerte">${esc(a)}</p>`).join('')}`;
}

export function htmlEnergie(p: Projet): string {
  const e = bilanEnergie(p);
  const max = e.lignes[0]?.wh || 1;
  const capa = 300 * 12.8 * 0.9;
  return `<h3>Bilan énergétique</h3>
    <div class="chiffre">${nb(e.whJour)} Wh/jour</div>
    <div class="discret">profil télétravail ; batterie 300 Ah ≈ ${nb(capa)} Wh utiles → ${nb(capa / e.whJour, 1)} jours sans recharge</div>
    <table>${e.lignes.map(l => `<tr><td>${esc(l.nom)}<div class="barre-pct"><i style="width:${(l.wh / max) * 100}%"></i></div></td><td>${nb(l.wh)} Wh</td></tr>`).join('')}</table>`;
}

export function htmlBudget(p: Projet): string {
  const b = budget(p);
  const parCat = CATEGORIES.map(c => ({ nom: c.nom, v: p.objets.filter(o => o.categorie === c.id).reduce((s, o) => s + (o.prix ?? 0), 0) })).filter(x => x.v > 0).sort((a, b2) => b2.v - a.v);
  const max = parCat[0]?.v || 1;
  return `<h3>Budget du matériel modélisé</h3>
    <div class="chiffre">${nb(b.total)} €</div>
    <div class="discret">phase 1 : ${nb(b.phase1)} € · phase 2 : ${nb(b.phase2)} € (hors visserie, câbles, isolation des parois, outillage et pro gaz / 230 V)</div>
    <table>${parCat.map(c => `<tr><td>${esc(c.nom)}<div class="barre-pct"><i style="width:${(c.v / max) * 100}%"></i></div></td><td>${nb(c.v)} €</td></tr>`).join('')}</table>`;
}

export function htmlAlertes(p: Projet): string {
  const c = collisions(p), h = horsCaisse(p), m = bilanMasse(p).alertes;
  const notes = p.objets.filter(o => o.notes && /vérifier|mesur/i.test(o.notes));
  const total = c.length + h.length + m.length;
  return `<h3>Contrôles automatiques</h3>
    <p class="${total ? 'alerte' : 'ok'}">${total ? `${total} problème(s) détecté(s)` : 'Aucune collision, rien hors de la caisse, masse dans les limites.'}</p>
    ${c.map(([a, b]) => `<p class="alerte">Collision : ${esc(a.nom)} × ${esc(b.nom)}</p>`).join('')}
    ${h.map(o => `<p class="alerte">Hors caisse : ${esc(o.nom)}</p>`).join('')}
    ${m.map(a => `<p class="alerte">${esc(a)}</p>`).join('')}
    <h3>Points à vérifier</h3>
    ${notes.map(o => `<p><b>${esc(o.nom)}</b> : ${esc(o.notes)}</p>`).join('')}`;
}
