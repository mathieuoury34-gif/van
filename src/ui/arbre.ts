import { CATEGORIES, type Projet } from '../modele/types';
import type { PartieCaisse } from '../vue3d/caisse';
import { $, esc } from './html';

export interface ActionsArbre {
  visible: (id: string) => boolean;
  basculer: (ids: string[], visible: boolean) => void;
  choisir: (id: string) => void;
}

/** Arbre produit : catégories (calques) > groupes > éléments, avec cases de visibilité. */
export function rendreArbre(p: Projet, parties: PartieCaisse[], a: ActionsArbre, filtre = '', selection: string | null = null) {
  const f = filtre.trim().toLowerCase();
  const enfants = (parent: string) => p.objets.filter(o => o.parent === parent);
  const feuillesDe = (id: string): string[] => {
    const e = enfants(id);
    return e.length ? e.flatMap(o => [o.id, ...feuillesDe(o.id)]) : [];
  };
  const blocs: string[] = [];
  const ligne = (id: string, nom: string, sous = false) =>
    `<div class="noeud${sous ? ' sous' : ''}${selection === id ? ' sel' : ''}"><input type="checkbox" data-ids="${esc(id)}" ${a.visible(id) ? 'checked' : ''} aria-label="Afficher ${esc(nom)}"><span data-choisir="${esc(id)}">${esc(nom)}</span></div>`;
  // Calques par système (catégorie propre de chaque objet, quel que soit son groupe)
  if (!f) {
    const calques = CATEGORIES.map(c => {
      const ids = p.objets.filter(o => o.categorie === c.id && o.forme !== 'groupe' && o.forme !== 'virtuel').map(o => o.id);
      if (!ids.length) return '';
      return `<div class="noeud"><input type="checkbox" data-ids="${esc(ids.join(','))}" ${ids.some(i => a.visible(i)) ? 'checked' : ''} aria-label="Calque ${esc(c.nom)}"><i class="pastille" style="background:${c.couleur}"></i><span>${esc(c.nom)}</span></div>`;
    }).join('');
    blocs.push(`<details class="cat" open><summary>Calques par système</summary>${calques}</details>`);
  }
  // Structure (caisse générée)
  const st = parties.filter(x => !f || x.nom.toLowerCase().includes(f));
  if (st.length) blocs.push(`<details class="cat" ${f ? 'open' : ''}><summary><span class="pastille" style="background:#9aa3ad"></span>Structure du fourgon</summary>${st.map(x => ligne(x.id, x.nom)).join('')}</details>`);
  for (const c of CATEGORIES) {
    const racines = p.objets.filter(o => o.categorie === c.id && !o.parent);
    const groupes = p.objets.filter(o => o.forme === 'groupe' && o.categorie === c.id);
    let html = '';
    for (const g of groupes) {
      const items = enfants(g.id).filter(o => o.forme !== 'virtuel' && (!f || o.nom.toLowerCase().includes(f) || g.nom.toLowerCase().includes(f)));
      if (!items.length) continue;
      const ids = feuillesDe(g.id).join(',');
      html += `<div class="noeud"><input type="checkbox" data-ids="${esc(ids)}" ${items.some(o => a.visible(o.id)) ? 'checked' : ''} aria-label="Afficher ${esc(g.nom)}"><span><b>${esc(g.nom)}</b></span></div>`;
      html += items.map(o => ligne(o.id, o.nom, true)).join('');
    }
    html += racines.filter(o => o.forme !== 'groupe' && o.forme !== 'virtuel' && (!f || o.nom.toLowerCase().includes(f))).map(o => ligne(o.id, o.nom)).join('');
    if (!html) continue;
    blocs.push(`<details class="cat" ${f ? 'open' : ''}><summary><span class="pastille" style="background:${c.couleur}"></span>${esc(c.nom)}</summary>${html}</details>`);
  }
  const liste = $('#liste-arbre');
  const ouverts = new Set([...liste.querySelectorAll('details[open] summary')].map(s => s.textContent));
  liste.innerHTML = blocs.join('') || '<p class="discret">Aucun élément ne correspond.</p>';
  liste.querySelectorAll('details').forEach(d => { if (ouverts.has(d.querySelector('summary')!.textContent)) d.open = true; });
}
