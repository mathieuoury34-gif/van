import { centre } from '../modele/repere';
import type { Objet, Projet, Vec3 } from '../modele/types';

export interface Masse { nom: string; masse: number; cdg: Vec3 }

/** Liste des masses du projet : véhicule vide, objets, charges variables optionnelles. */
export function masses(p: Projet, avecCharges = true): Masse[] {
  const m: Masse[] = [{ nom: 'Fourgon vide', masse: p.porteur.masseVide, cdg: p.porteur.cdgVide }];
  for (const o of p.objets) {
    if (!o.masse || !o.pos || !o.dims) continue;
    m.push({ nom: o.nom, masse: o.masse, cdg: centre(o.pos, o.dims) });
  }
  if (avecCharges) for (const c of p.chargesVariables) m.push({ nom: c.nom, masse: c.masse, cdg: c.pos });
  return m;
}

export interface BilanMasse {
  total: number;
  amenagement: number;
  charges: number;
  cdg: Vec3;
  essieuAV: number;
  essieuAR: number;
  partAV: number;
  ecartGD: number;
  marge: number;
  alertes: string[];
}

/** Charges par essieu par équilibre des moments autour de l'essieu avant. */
export function bilanMasse(p: Projet, avecCharges = true): BilanMasse {
  const ms = masses(p, avecCharges);
  const total = ms.reduce((s, m) => s + m.masse, 0);
  const cdg: Vec3 = [0, 1, 2].map(i => ms.reduce((s, m) => s + m.masse * m.cdg[i], 0) / total) as Vec3;
  const { essieuAV_X, essieuAR_X } = p.porteur;
  const E = essieuAR_X - essieuAV_X;
  const essieuAR = ms.reduce((s, m) => s + m.masse * (m.cdg[0] - essieuAV_X), 0) / E;
  const essieuAV = total - essieuAR;
  const gauche = ms.filter(m => m.cdg[1] > 0).reduce((s, m) => s + m.masse, 0);
  const droite = ms.filter(m => m.cdg[1] < 0).reduce((s, m) => s + m.masse, 0);
  const amenagement = p.objets.reduce((s, o) => s + (o.masse ?? 0), 0);
  const charges = avecCharges ? p.chargesVariables.reduce((s, c) => s + c.masse, 0) : 0;
  const alertes: string[] = [];
  if (total > p.porteur.ptac) alertes.push(`PTAC dépassé de ${Math.round(total - p.porteur.ptac)} kg`);
  if (essieuAV > p.porteur.maxEssieuAV) alertes.push('Charge maximale de l\'essieu avant dépassée');
  if (essieuAR > p.porteur.maxEssieuAR) alertes.push('Charge maximale de l\'essieu arrière dépassée');
  const partAV = essieuAV / total;
  if (partAV < 0.4 || partAV > 0.7) alertes.push('Répartition hors de la plage constructeur (40 à 70 % à l\'avant)');
  if (Math.abs(gauche - droite) > 100) alertes.push('Écart gauche / droite supérieur à 100 kg (estimation par objets)');
  return { total, amenagement, charges, cdg, essieuAV, essieuAR, partAV, ecartGD: gauche - droite, marge: p.porteur.ptac - total, alertes };
}

export interface LigneEnergie { id: string; nom: string; W: number; h: number; wh: number }
export interface Saison { nom: string; heuresSoleil: number; productionWh: number; soldeWh: number }
export interface BilanEnergie {
  whJour: number;
  lignes: LigneEnergie[];
  /** Batterie : capacité nominale et énergie réellement utilisable. */
  batterieAh: number; tension: number; profondeur: number; utileWh: number;
  autonomieJours: number;
  solaireWc: number; rendementSolaire: number; saisons: Saison[];
  boosterA: number; rechargeRouteWhParHeure: number;
}

/** Hypothèses de production solaire (panneaux à plat, France, heures équivalentes plein soleil) [E]. */
export const HEURES_SOLEIL = [
  { nom: 'Été', h: 5 },
  { nom: 'Printemps / automne', h: 3 },
  { nom: 'Hiver', h: 1 },
];

/** Lit une valeur numérique dans le nom d'un objet, par exemple « 2 × 200 Wc » ou « 300 Ah ». */
function lire(p: Projet, id: string, motif: RegExp, defaut: number): number {
  const o = p.objets.find(x => x.id === id);
  const m = o && `${o.nom} ${o.ref ?? ''}`.match(motif);
  if (!m) return defaut;
  return m.slice(1).filter(Boolean).map(Number).reduce((a, b) => a * b, 1);
}

export function bilanEnergie(p: Projet): BilanEnergie {
  const lignes = p.objets
    .filter(o => o.conso)
    .map(o => ({ id: o.id, nom: o.nom, W: o.conso!.W, h: o.conso!.hJour, wh: o.conso!.W * o.conso!.hJour }))
    .sort((a, b) => b.wh - a.wh);
  const whJour = lignes.reduce((s, l) => s + l.wh, 0);
  const batterieAh = lire(p, 'batterie', /(\d+)\s*Ah/, 300), tension = 12.8, profondeur = 0.9;
  const utileWh = batterieAh * tension * profondeur;
  const solaireWc = lire(p, 'panneaux', /(\d+)\s*×\s*(\d+)\s*Wc/, 400);
  const rendementSolaire = 0.75;
  const saisons = HEURES_SOLEIL.map(s => {
    const productionWh = solaireWc * s.h * rendementSolaire;
    return { nom: s.nom, heuresSoleil: s.h, productionWh, soldeWh: productionWh - whJour };
  });
  const boosterA = lire(p, 'orion', /12\/12-(\d+)/, 30);
  return {
    whJour, lignes, batterieAh, tension, profondeur, utileWh, autonomieJours: utileWh / whJour,
    solaireWc, rendementSolaire, saisons, boosterA, rechargeRouteWhParHeure: boosterA * tension,
  };
}

export interface Budget { total: number; phase1: number; phase2: number }

export function budget(p: Projet): Budget {
  let phase1 = 0, phase2 = 0;
  for (const o of p.objets) {
    if (!o.prix) continue;
    if (o.phase === 2) phase2 += o.prix; else phase1 += o.prix;
  }
  return { total: phase1 + phase2, phase1, phase2 };
}

/** Objets réels (ni groupes ni virtuels) qui ont une boîte. */
export function solides(p: Projet): Objet[] {
  return p.objets.filter(o => o.pos && o.dims && o.forme !== 'groupe' && o.forme !== 'virtuel');
}

/** Objets qui sortent du volume intérieur de la caisse (tôle). */
export function horsCaisse(p: Projet): Objet[] {
  const { Lpl, lmax, Hint } = p.porteur;
  return solides(p).filter(o => {
    if (o.categorie === 'electricite' && o.id === 'panneaux') return false; // sur le toit
    if (o.id === 'chauffage' || o.id === 'toile' || o.id === 'barre-son' || o.id === 'table') return false; // cabine
    const [x, y, z] = o.pos!, [l, w, h] = o.dims!;
    return x < 0 || x + l > Lpl || y < -lmax / 2 || y + w > lmax / 2 || z < 0 || z + h > Hint + 1;
  });
}

/** Paires d'objets dont les boîtes se chevauchent de plus de `tol` mm sur les trois axes. */
export function collisions(p: Projet, tol = 2): [Objet, Objet][] {
  const s = solides(p).filter(o => o.forme !== 'ouverture' && o.id !== 'plancher');
  const res: [Objet, Objet][] = [];
  for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) {
    const a = s[i], b = s[j];
    let ok = true;
    for (let k = 0; k < 3 && ok; k++) {
      const recouvrement = Math.min(a.pos![k] + a.dims![k], b.pos![k] + b.dims![k]) - Math.max(a.pos![k], b.pos![k]);
      if (recouvrement <= tol) ok = false;
    }
    if (ok && !contient(a, b) && !contient(b, a) && !a.dansObjet?.includes(b.id) && !b.dansObjet?.includes(a.id)) res.push([a, b]);
  }
  return res;
}

function contient(a: Objet, b: Objet): boolean {
  for (let k = 0; k < 3; k++) {
    if (b.pos![k] < a.pos![k] - 1 || b.pos![k] + b.dims![k] > a.pos![k] + a.dims![k] + 1) return false;
  }
  return true;
}

/** Les éléments les plus lourds de l'aménagement, du plus lourd au plus léger. */
export function plusLourds(p: Projet, n = 8): { nom: string; masse: number }[] {
  return p.objets.filter(o => o.masse).map(o => ({ nom: o.nom, masse: o.masse! })).sort((a, b) => b.masse - a.masse).slice(0, n);
}
