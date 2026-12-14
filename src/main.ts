import './style.css';
import projetJson from '../projets/van-mathieu.json';
import { authDisponible, ecouterCompte, seConnecter, seDeconnecter, type Utilisateur } from './auth';
import type { Projet } from './modele/types';
import { lireLocal, sauver, statutSynchro, surStatutSynchro, synchroniser } from './sync';
import { rendreArbre } from './ui/arbre';
import { $, esc } from './ui/html';
import { ico, poserIcones } from './ui/icones';
import { htmlAlertes, htmlBudget, htmlElement, htmlEnergie, htmlMasse } from './ui/infos';
import { CubeVue } from './vue3d/cubevue';
import { Scene3D, type Ambiance, type ModeVue, type Vue } from './vue3d/scene';

const projet = projetJson as unknown as Projet;
let etat = lireLocal();
let utilisateur: Utilisateur | null = null;
const grandEcran = () => window.matchMedia('(min-width: 960px)').matches;

poserIcones();
$('#sous-titre').textContent = `${projet.porteur.modele} · v${projet.version}`;

const bandeau = (t: string | null) => {
  const b = $('#bandeau');
  b.hidden = !t;
  b.textContent = t ?? '';
};

const scene = new Scene3D($('#vue3d'), projet, {
  selection: id => { if (id) ouvrirFeuille('element'); else if (feuille === 'element') majFeuille(); majArbre(); },
  menu: (id, x, y) => ouvrirMenu(id, x, y),
  mesure: t => bandeau(t),
});
const cube = new CubeVue($('#cube'), v => scene.vue(v as Vue));
scene.apresRendu = () => cube.maj(scene.camera);
(window as unknown as { atelier: Scene3D }).atelier = scene; // accès console pour le débogage

// ---------- Thème : Auto / Clair / Sombre ----------
type Theme = 'auto' | 'clair' | 'sombre';
let theme: Theme = 'auto';
try { theme = (localStorage.getItem('van-theme') as Theme) || 'auto'; } catch { /* rien */ }
function appliquerTheme() {
  const r = document.documentElement;
  if (theme === 'auto') r.removeAttribute('data-theme'); else r.dataset.theme = theme === 'clair' ? 'light' : 'dark';
  const sombre = theme === 'sombre' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  scene.fondJour(sombre ? '#2a231c' : '#ece4d6', sombre ? '#3a3027' : '#f4eee4');
}
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', appliquerTheme);
appliquerTheme();

// ---------- Visibilité : celle par défaut, puis les choix de l'utilisateur ----------
const visibleParDefaut = new Map<string, boolean>([
  ...scene.parties.map(p => [p.id, p.visible] as [string, boolean]),
  ...projet.objets.filter(o => o.visibleDefaut === false).map(o => [o.id, false] as [string, boolean]),
]);
const estVisible = (id: string) => scene.estVoulu(id);
function appliquerVisibilite() {
  for (const id of scene.objets.keys()) scene.afficher(id, etat.visibilite[id] ?? visibleParDefaut.get(id) ?? true);
}
appliquerVisibilite();

function basculer(ids: string[], visible: boolean) {
  for (const id of ids) {
    scene.afficher(id, visible);
    if (visible === (visibleParDefaut.get(id) ?? true)) delete etat.visibilite[id];
    else etat.visibilite[id] = visible;
  }
  sauver(etat);
  majArbre();
}

function majArbre() {
  if (feuille !== 'elements') return;
  rendreArbre(projet, scene.parties, { visible: estVisible, basculer, choisir: () => {} }, ($('#recherche') as HTMLInputElement | null)?.value ?? '', scene.selectionId);
}

// ---------- Feuille (bas sur mobile, panneau à droite sur grand écran) ----------
type Feuille = 'elements' | 'bilans' | 'element' | 'compte';
let feuille: Feuille | null = null;
let bilan = 'masse';
const BILANS: [string, string][] = [['masse', 'Masse'], ['energie', 'Énergie'], ['budget', 'Budget'], ['alertes', 'Alertes']];

function ouvrirFeuille(f: Feuille) {
  feuille = f;
  $('#feuille').hidden = false;
  $('#feuille').classList.toggle('grande', f === 'elements' || f === 'bilans');
  majFeuille();
  majOnglets();
}
function fermerFeuille() {
  feuille = null;
  $('#feuille').hidden = true;
  majOnglets();
}
function majFeuille() {
  if (!feuille) return;
  const titre = $('#feuille-titre'), ong = $('#feuille-onglets'), c = $('#feuille-contenu');
  ong.innerHTML = '';
  if (feuille === 'elements') {
    titre.textContent = 'Éléments';
    if (!c.querySelector('#liste-arbre')) c.innerHTML = `<input id="recherche" class="champ" type="search" placeholder="Rechercher un élément…" aria-label="Rechercher" style="margin-bottom:12px" /><div id="liste-arbre"></div>`;
    majArbre();
  } else if (feuille === 'bilans') {
    titre.textContent = 'Bilans';
    ong.innerHTML = BILANS.map(([k, n]) => `<button data-b="${k}" class="${k === bilan ? 'on' : ''}">${n}</button>`).join('');
    c.innerHTML = bilan === 'masse' ? htmlMasse(projet) : bilan === 'energie' ? htmlEnergie(projet) : bilan === 'budget' ? htmlBudget(projet) : htmlAlertes(projet);
  } else if (feuille === 'element') {
    const id = scene.selectionId;
    titre.textContent = id ? (projet.objets.find(o => o.id === id)?.nom ?? scene.parties.find(p => p.id === id)?.nom ?? 'Élément') : 'Élément';
    c.innerHTML = htmlElement(projet, scene.parties, id, id ? etat.notes[id] ?? '' : '');
  } else if (feuille === 'compte') {
    titre.textContent = 'Compte et réglages';
    c.innerHTML = `<div class="pile">${carteCompte()}
      <div class="carte"><h3>Thème</h3><div class="puces" id="choix-theme" style="margin-top:8px">
        ${(['auto', 'clair', 'sombre'] as Theme[]).map(t => `<button data-theme="${t}" class="${t === theme ? 'on' : ''}">${{ auto: 'Auto', clair: 'Clair', sombre: 'Sombre' }[t]}</button>`).join('')}
      </div></div>
    </div>`;
  }
  poserIcones(c);
}
/** Carte du compte : avatar, nom, e-mail, état de la synchronisation entre appareils. */
function carteCompte(): string {
  if (!utilisateur) return `<div class="carte compte">
      <div class="compte-tete"><span class="avatar vide">${ico('compte', 26)}</span><div><b>Sans compte</b><p class="secondaire-txt">Tes notes restent sur cet appareil.</p></div></div>
      <button id="b-connexion" class="pilule primaire">Se connecter avec Google</button></div>`;
  const u = utilisateur;
  const avatar = u.photo
    ? `<img class="avatar" src="${esc(u.photo)}" alt="" referrerpolicy="no-referrer" />`
    : `<span class="avatar">${esc(u.nom.trim().charAt(0).toUpperCase() || '?')}</span>`;
  const le = statutSynchro.le ? new Date(statutSynchro.le) : null;
  const quand = le ? `${le.toLocaleDateString('fr-FR')} à ${le.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : '';
  const etatSync = statutSynchro.erreur
    ? `<p class="synchro attention">${ico('horsLigne', 20)}<span>Synchronisation impossible pour l'instant : tes changements sont gardés sur cet appareil et partiront dès le retour du réseau.</span></p>`
    : le ? `<p class="synchro ok">${ico('valide', 20)}<span>Synchronisé le ${quand} · tous tes appareils partagent les mêmes données</span></p>`
      : `<p class="synchro">${ico('synchro', 20)}<span>Synchronisation en cours…</span></p>`;
  return `<div class="carte compte">
      <div class="compte-tete">${avatar}<div><b>${esc(u.nom)}</b>${u.email ? `<p class="secondaire-txt">${esc(u.email)}</p>` : ''}</div></div>
      ${etatSync}
      <div class="compte-actions">
        <button id="b-synchro" class="pilule secondaire">${ico('synchro', 18)}Synchroniser maintenant</button>
        <button id="b-connexion" class="lien">${ico('deconnexion', 18)}Se déconnecter</button>
      </div></div>`;
}
surStatutSynchro(() => { if (feuille === 'compte') majFeuille(); });

$('#feuille-fermer').addEventListener('click', () => { fermerFeuille(); if (scene.selectionId) scene.selectionner(null); });
$('#feuille .poignee').addEventListener('click', () => $('#feuille').classList.toggle('grande'));
$('#feuille-onglets').addEventListener('click', e => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-b]');
  if (!b) return;
  bilan = b.dataset.b!;
  majFeuille();
});
$('#feuille-contenu').addEventListener('input', e => {
  const t = e.target as HTMLElement;
  if (t.id === 'recherche') return majArbre();
  if (t.id !== 'note') return;
  const n = t as HTMLTextAreaElement;
  etat.notes[n.dataset.id!] = n.value;
  if (!n.value) delete etat.notes[n.dataset.id!];
  sauver(etat);
});
$('#feuille-contenu').addEventListener('change', e => {
  const c = e.target as HTMLInputElement;
  if (c.dataset.ids) basculer(c.dataset.ids.split(',').filter(Boolean), c.checked);
});
$('#feuille-contenu').addEventListener('click', async e => {
  const t = e.target as HTMLElement;
  const id = t.closest<HTMLElement>('[data-choisir]')?.dataset.choisir;
  if (id) {
    if (!estVisible(id)) basculer([id], true);
    scene.selectionner(id);
    scene.centrerSur(id);
    return;
  }
  const th = t.closest<HTMLElement>('[data-theme]')?.dataset.theme as Theme | undefined;
  if (th) {
    theme = th;
    try { localStorage.setItem('van-theme', th); } catch { /* rien */ }
    appliquerTheme();
    majFeuille();
    return;
  }
  if (t.closest('#b-synchro')) {
    const b = t.closest<HTMLButtonElement>('#b-synchro')!;
    b.disabled = true;
    etat = await synchroniser(utilisateur, etat).catch(() => etat);
    appliquerVisibilite();
    majFeuille();
    return;
  }
  if (t.closest('#b-connexion')) {
    if (utilisateur) await seDeconnecter();
    else if (!authDisponible()) bandeau('Connexion Google indisponible pour le moment.');
    else await seConnecter().catch(err => bandeau(`Connexion impossible : ${err.message ?? err}`));
  }
});

// ---------- Barre d'onglets ----------
let mode: '3d' | 'plan' | 'visite' = '3d';
let vuePlan: Vue = 'dessus';
const vuesPlan: Vue[] = ['dessus', 'droite', 'gauche', 'arriere', 'avant'];
const NOMS_VUES: Partial<Record<Vue, string>> = { dessus: 'de dessus', droite: 'côté droit', gauche: 'côté gauche', arriere: 'de l\'arrière', avant: 'de l\'avant' };

function majOnglets() {
  const actif = feuille === 'elements' || feuille === 'bilans' ? feuille : mode === '3d' ? 'maquette' : mode;
  document.querySelectorAll<HTMLButtonElement>('#onglets button').forEach(b => {
    b.classList.toggle('on', b.dataset.o === actif);
    if (b.dataset.o === actif) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  $('#modes').hidden = mode !== '3d';
}

function changerMode(m: typeof mode) {
  if (m === 'plan' && mode === 'plan') vuePlan = vuesPlan[(vuesPlan.indexOf(vuePlan) + 1) % vuesPlan.length];
  if (mode === 'visite' && m !== 'visite') { scene.visite(false); appliquerVisibilite(); }
  mode = m;
  if (m === 'plan') { scene.modeVue(scene.modeVueActif, false); scene.plan(true, vuePlan); bandeau(`Plan ${NOMS_VUES[vuePlan]} · touche encore « Plan 2D » pour tourner`); }
  else if (m === 'visite') {
    scene.plan(false);
    scene.modeVue('exterieur', false);
    for (const id of ['caisse-pavillon', 'caisse-paroi-droite']) scene.afficher(id, true);
    for (const id of ['projecteur']) scene.afficher(id, false);
    scene.visite(true, 1700);
    bandeau('Visite à 1,82 m : glisse pour regarder, deux doigts pour avancer');
  } else {
    const mv = document.querySelector<HTMLElement>('#modes button.on')?.dataset.m as ModeVue ?? 'interieur';
    scene.modeVue(mv, false);
    scene.plan(false);
    bandeau(null);
  }
  majOnglets();
}

$('#onglets').addEventListener('click', e => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-o]');
  if (!b) return;
  const o = b.dataset.o!;
  if (o === 'elements' || o === 'bilans') {
    if (feuille === o && !grandEcran()) fermerFeuille(); else ouvrirFeuille(o);
    return;
  }
  if (feuille && !grandEcran()) fermerFeuille();
  changerMode(o === 'maquette' ? '3d' : o as typeof mode);
});

// ---------- Modes de vue du véhicule ----------
$('#modes').addEventListener('click', e => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-m]');
  if (!b) return;
  document.querySelectorAll('#modes button').forEach(x => x.classList.toggle('on', x === b));
  scene.modeVue(b.dataset.m as ModeVue);
});

// ---------- Outils ----------
function outilActif(t: string, on: boolean) {
  document.querySelector(`#outils [data-t="${t}"]`)?.classList.toggle('on', on);
}
$('#outils').addEventListener('click', e => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-t]');
  if (!b) return;
  const t = b.dataset.t!;
  if (t === 'mesure') { const on = !b.classList.contains('on'); outilActif('mesure', on); scene.basculerMesure(on); }
  if (t === 'coupe') { const p = $('#panneau-coupe'); p.hidden = !p.hidden; outilActif('coupe', !p.hidden); if (p.hidden) scene.definirCoupe('aucune', 0); else majCoupe(); }
  if (t === 'traits') { const on = !b.classList.contains('on'); outilActif('traits', on); scene.stylePlan(on); }
  if (t === 'recentrer') { if (mode === 'plan') scene.plan(true, vuePlan); else if (mode === '3d') scene.modeVue(scene.modeVueActif); }
});

// ---------- Coupe ----------
let axeCoupe: 'X' | 'Y' | 'Z' = 'X';
function majCoupe() {
  const r = $('#coupe-val') as HTMLInputElement;
  const bornes = { X: [-500, projet.porteur.Lpl + 100], Y: [-935, 935], Z: [0, projet.porteur.Hint] }[axeCoupe];
  r.min = String(bornes[0]); r.max = String(bornes[1]);
  $('#coupe-out').textContent = `${Number(r.value).toLocaleString('fr-FR')} mm`;
  scene.definirCoupe(axeCoupe, Number(r.value));
}
$('#coupe-axe').addEventListener('click', e => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-a]');
  if (!b) return;
  axeCoupe = b.dataset.a as typeof axeCoupe;
  document.querySelectorAll('#coupe-axe button').forEach(x => x.classList.toggle('on', x === b));
  majCoupe();
});
$('#coupe-val').addEventListener('input', majCoupe);

// ---------- Menus (appui long, ambiance) ----------
function menu(items: { t: string; ico?: string; on?: boolean; f: () => void }[], x: number, y: number) {
  const m = $('#menu');
  const r = $('#zone').getBoundingClientRect();
  m.innerHTML = items.map((it, i) => `<button role="menuitem" data-i="${i}" class="${it.on ? 'on' : ''}">${it.ico ? ico(it.ico) : ''}${esc(it.t)}</button>`).join('');
  m.hidden = false;
  m.style.left = `${Math.max(8, Math.min(x - r.left, r.width - m.offsetWidth - 8))}px`;
  m.style.top = `${Math.max(8, Math.min(y - r.top, r.height - m.offsetHeight - 8))}px`;
  m.onclick = e => {
    const i = (e.target as HTMLElement).closest<HTMLElement>('button')?.dataset.i;
    if (i != null) items[+i].f();
    m.hidden = true;
  };
}
function ouvrirMenu(id: string | null, x: number, y: number) {
  const items: { t: string; f: () => void }[] = [];
  if (id) {
    items.push({ t: 'Centrer', f: () => scene.centrerSur(id) });
    items.push({ t: 'Masquer', f: () => basculer([id], false) });
    items.push({ t: 'Isoler', f: () => basculer([...scene.objets.keys()].filter(k => k !== id && estVisible(k) && !k.startsWith('ext-')), false) });
  }
  items.push({ t: 'Tout afficher', f: () => basculer([...scene.objets.keys()].filter(k => !estVisible(k) && visibleParDefaut.get(k) !== false), true) });
  items.push({ t: 'Vue d\'ensemble', f: () => scene.modeVue(scene.modeVueActif) });
  menu(items, x, y);
}
document.addEventListener('pointerdown', e => { if (!(e.target as HTMLElement).closest('#menu, #b-ambiance')) $('#menu').hidden = true; });

const AMBIANCES: { a: Ambiance; t: string }[] = [
  { a: 'jour', t: 'Jour' }, { a: 'soir', t: 'Soirée 3 000 K' }, { a: 'nuit', t: 'Nuit ambrée' }, { a: 'cinema', t: 'Cinéma' },
];
function choisirAmbiance(a: Ambiance) {
  scene.ambiance(a);
  const b = $('#b-ambiance');
  b.innerHTML = `${ico(a, 18)}<span>${AMBIANCES.find(x => x.a === a)!.t.split(' ')[0]}</span>`;
}
$('#b-ambiance').addEventListener('click', e => {
  if (!$('#menu').hidden) { $('#menu').hidden = true; return; }
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
  menu(AMBIANCES.map(x => ({ t: x.t, ico: x.a, on: scene.ambianceActive === x.a, f: () => choisirAmbiance(x.a) })), r.right - 210, $('#zone').getBoundingClientRect().top + 8);
});

// ---------- Compte Google ----------
$('#b-compte').addEventListener('click', () => { if (feuille === 'compte') fermerFeuille(); else ouvrirFeuille('compte'); });
let accueilVu = false;
try { accueilVu = localStorage.getItem('van-accueil') === '1'; } catch { /* rien */ }
if (!accueilVu) {
  $('#accueil').hidden = false;
  if (!authDisponible()) {
    ($('#acc-google') as HTMLButtonElement).disabled = true;
    $('#acc-info').textContent = 'La connexion Google sera activée dès que le projet Firebase sera configuré.';
  }
}
const fermerAccueil = () => { $('#accueil').hidden = true; try { localStorage.setItem('van-accueil', '1'); } catch { /* rien */ } };
$('#acc-sans').addEventListener('click', fermerAccueil);
$('#acc-google').addEventListener('click', async () => { fermerAccueil(); await seConnecter().catch(err => bandeau(`Connexion impossible : ${err.message ?? err}`)); });
void ecouterCompte(async u => {
  utilisateur = u;
  $('#b-compte').classList.toggle('on', !!u);
  etat = await synchroniser(u, etat).catch(() => etat);
  appliquerVisibilite();
  majFeuille();
});

majOnglets();
if (grandEcran()) ouvrirFeuille('bilans');

// Application installable : cache hors ligne en production
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
}
