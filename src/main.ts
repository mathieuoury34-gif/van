import './style.css';
import projetJson from '../projets/van-mathieu.json';
import { authDisponible, ecouterCompte, seConnecter, seDeconnecter, type Utilisateur } from './auth';
import type { Projet } from './modele/types';
import { lireLocal, sauver, synchroniser } from './sync';
import { rendreArbre } from './ui/arbre';
import { $, esc } from './ui/html';
import { htmlAlertes, htmlBudget, htmlElement, htmlEnergie, htmlMasse } from './ui/infos';
import { CubeVue } from './vue3d/cubevue';
import { Scene3D, type Ambiance, type Vue } from './vue3d/scene';

const projet = projetJson as unknown as Projet;
let etat = lireLocal();
let onglet = 'props';
let utilisateur: Utilisateur | null = null;

$('#sous-titre').textContent = `${projet.porteur.modele} · v${projet.version}`;

const bandeau = (t: string | null) => {
  const b = $('#bandeau');
  b.hidden = !t;
  b.textContent = t ?? '';
};

const scene = new Scene3D($('#vue3d'), projet, {
  selection: id => { majInfos(id); majArbre(); },
  menu: (id, x, y) => ouvrirMenu(id, x, y),
  mesure: t => bandeau(t),
});
const cube = new CubeVue($('#cube'), v => scene.vue(v as Vue));
scene.apresRendu = () => cube.maj(scene.camera);

// Visibilité : celle par défaut (caisse), puis les choix de l'utilisateur
const visibleParDefaut = new Map<string, boolean>([
  ...scene.parties.map(p => [p.id, p.visible] as [string, boolean]),
  ...projet.objets.filter(o => o.visibleDefaut === false).map(o => [o.id, false] as [string, boolean]),
]);
const estVisible = (id: string) => scene.objets.get(id)?.visible ?? false;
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
  rendreArbre(projet, scene.parties, { visible: estVisible, basculer, choisir: () => {} }, ($('#recherche') as HTMLInputElement).value, scene.selectionId);
}

$('#liste-arbre').addEventListener('change', e => {
  const c = e.target as HTMLInputElement;
  if (c.dataset.ids) basculer(c.dataset.ids.split(',').filter(Boolean), c.checked);
});
$('#liste-arbre').addEventListener('click', e => {
  const id = (e.target as HTMLElement).closest<HTMLElement>('[data-choisir]')?.dataset.choisir;
  if (!id) return;
  if (!estVisible(id)) basculer([id], true);
  scene.selectionner(id);
  scene.centrerSur(id);
  if (window.innerWidth < 700) $('#arbre').hidden = true;
});
$('#recherche').addEventListener('input', majArbre);
$('#b-arbre').addEventListener('click', () => { $('#arbre').hidden = !$('#arbre').hidden; majArbre(); });

// ---------- Panneau d'infos ----------
function majInfos(id = scene.selectionId) {
  const c = $('#contenu-infos');
  if (onglet === 'props') c.innerHTML = htmlElement(projet, scene.parties, id, id ? etat.notes[id] ?? '' : '');
  if (onglet === 'masse') c.innerHTML = htmlMasse(projet);
  if (onglet === 'energie') c.innerHTML = htmlEnergie(projet);
  if (onglet === 'budget') c.innerHTML = htmlBudget(projet);
  if (onglet === 'alertes') c.innerHTML = htmlAlertes(projet);
  if (id && onglet === 'props' && $('#infos').hidden) { $('#infos').hidden = false; outilActif('infos', true); }
}
$('#onglets').addEventListener('click', e => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-o]');
  if (!b) return;
  onglet = b.dataset.o!;
  document.querySelectorAll('#onglets button').forEach(x => x.classList.toggle('on', x === b));
  majInfos();
});
$('#contenu-infos').addEventListener('input', e => {
  const t = e.target as HTMLTextAreaElement;
  if (t.id !== 'note') return;
  etat.notes[t.dataset.id!] = t.value;
  if (!t.value) delete etat.notes[t.dataset.id!];
  sauver(etat);
});

// ---------- Menu contextuel (appui long) ----------
function ouvrirMenu(id: string | null, x: number, y: number) {
  const m = $('#menu');
  const r = $('#zone').getBoundingClientRect();
  const items: [string, () => void][] = [];
  if (id) {
    items.push(['Centrer', () => scene.centrerSur(id)]);
    items.push(['Masquer', () => basculer([id], false)]);
    items.push(['Isoler', () => basculer([...scene.objets.keys()].filter(k => k !== id && estVisible(k)), false)]);
  }
  items.push(['Tout afficher', () => basculer([...scene.objets.keys()].filter(k => !estVisible(k) && k !== 'caisse-carrosserie'), true)]);
  items.push(['Vue d\'ensemble', () => scene.vue('iso')]);
  m.innerHTML = items.map(([t], i) => `<button data-i="${i}">${esc(t)}</button>`).join('');
  m.style.left = `${Math.min(x - r.left, r.width - 180)}px`;
  m.style.top = `${Math.min(y - r.top, r.height - items.length * 42 - 10)}px`;
  m.hidden = false;
  m.onclick = e => {
    const i = (e.target as HTMLElement).closest<HTMLElement>('button')?.dataset.i;
    if (i != null) items[+i][1]();
    m.hidden = true;
  };
}
document.addEventListener('pointerdown', e => { if (!(e.target as HTMLElement).closest('#menu')) $('#menu').hidden = true; });

// ---------- Barre d'outils ----------
function outilActif(t: string, on: boolean) {
  document.querySelector(`#outils [data-t="${t}"]`)?.classList.toggle('on', on);
}
let mode: '3d' | 'plan' | 'visite' = '3d';
let vuePlan: Vue = 'dessus';
const vuesPlan: Vue[] = ['dessus', 'droite', 'gauche', 'arriere', 'avant'];
function changerMode(m: typeof mode) {
  if (m === 'plan' && mode === 'plan') vuePlan = vuesPlan[(vuesPlan.indexOf(vuePlan) + 1) % vuesPlan.length];
  if (mode === 'visite' && m !== 'visite') { scene.visite(false); appliquerVisibilite(); }
  mode = m;
  ['3d', 'plan', 'visite'].forEach(t => outilActif(t, t === m));
  if (m === 'plan') { scene.plan(true, vuePlan); bandeau(`Plan 2D : vue ${vuePlan}. Touchez « Plan 2D » encore pour changer de vue.`); }
  else if (m === 'visite') {
    scene.plan(false);
    for (const id of ['caisse-pavillon', 'caisse-paroi-droite']) scene.afficher(id, true);
    for (const id of ['projecteur']) scene.afficher(id, false);
    scene.visite(true, 1700); bandeau('Visite à hauteur d\'yeux (1,82 m) : glissez pour regarder, deux doigts pour avancer.'); }
  else { scene.plan(false); bandeau(null); }
}
$('#outils').addEventListener('click', e => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-t]');
  if (!b) return;
  const t = b.dataset.t!;
  if (t === '3d' || t === 'plan' || t === 'visite') return changerMode(t);
  if (t === 'mesure') { const on = !b.classList.contains('on'); outilActif('mesure', on); scene.basculerMesure(on); }
  if (t === 'coupe') { const p = $('#panneau-coupe'); p.hidden = !p.hidden; outilActif('coupe', !p.hidden); if (p.hidden) scene.definirCoupe('aucune', 0); else majCoupe(); }
  if (t === 'traits') { const on = !b.classList.contains('on'); outilActif('traits', on); scene.stylePlan(on); }
  if (t === 'infos') { const p = $('#infos'); p.hidden = !p.hidden; outilActif('infos', !p.hidden); majInfos(); }
});

// ---------- Coupe ----------
function majCoupe() {
  const axe = ($('#coupe-axe') as HTMLSelectElement).value as 'aucune' | 'X' | 'Y' | 'Z';
  const r = $('#coupe-val') as HTMLInputElement;
  const bornes = { aucune: [0, 0], X: [-500, projet.porteur.Lpl + 100], Y: [-935, 935], Z: [0, projet.porteur.Hint] }[axe];
  r.min = String(bornes[0]); r.max = String(bornes[1]);
  $('#coupe-out').textContent = `${Number(r.value).toLocaleString('fr-FR')} mm`;
  scene.definirCoupe(axe, Number(r.value));
}
$('#coupe-axe').addEventListener('change', majCoupe);
$('#coupe-val').addEventListener('input', majCoupe);

// ---------- Ambiance ----------
$('#ambiance').addEventListener('change', e => scene.ambiance((e.target as HTMLSelectElement).value as Ambiance));

// ---------- Compte Google ----------
function majCompte() {
  const b = $('#b-compte');
  b.textContent = utilisateur ? utilisateur.nom.split(' ')[0] : 'Se connecter';
  b.title = utilisateur ? 'Se déconnecter' : 'Se connecter avec Google';
}
$('#b-compte').addEventListener('click', async () => {
  if (utilisateur) { if (window.confirm('Se déconnecter ?')) await seDeconnecter(); return; }
  if (!authDisponible()) { bandeau('Connexion Google bientôt disponible : la configuration Firebase reste à ajouter.'); return; }
  await seConnecter().catch(err => bandeau(`Connexion impossible : ${err.message ?? err}`));
});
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
  majCompte();
  etat = await synchroniser(u, etat).catch(() => etat);
  appliquerVisibilite();
  majArbre();
  majInfos();
});

majArbre();
majInfos(null);
if (window.innerWidth < 700) { $('#infos').hidden = true; outilActif('infos', false); }

// Application installable : cache hors ligne en production
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
}
