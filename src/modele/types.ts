/**
 * Modèle de données du van.
 * Repère commun : X vers l'arrière depuis la cloison cabine, Y vers la gauche,
 * Z vers le haut depuis le plancher tôle. Unités : mm, kg, W, €.
 */
export type Vec3 = [number, number, number];

export type Categorie =
  | 'structure' | 'isolation' | 'mobilier' | 'couchage' | 'cuisine'
  | 'electricite' | 'plomberie' | 'chauffage' | 'eclairage' | 'multimedia'
  | 'ouvertures' | 'equipement';

export type Forme =
  | 'boite' | 'caisson' | 'cylindre' | 'spot' | 'led-ruban'
  | 'ouverture' | 'toile' | 'groupe' | 'virtuel';

export interface Objet {
  id: string;
  nom: string;
  categorie: Categorie;
  parent?: string;
  forme?: Forme;
  /** Coin minimal (Xmin, Ymin, Zmin). */
  pos?: Vec3;
  /** L selon X, l selon Y, H selon Z. */
  dims?: Vec3;
  materiau?: string;
  masse?: number;
  prix?: number;
  phase?: 1 | 2;
  ref?: string;
  fiabilite?: 'V' | 'E' | 'C';
  notes?: string;
  /** Caissons : face ouverte (façade) et découpage en tiroirs ou portes. */
  facade?: 'X-' | 'X+' | 'Y-' | 'Y+';
  tiroirs?: number;
  portes?: number;
  /** Objet encastré dans un autre (évier dans le plan) : pas d'alerte de collision entre eux. */
  dansObjet?: string[];
  /** false : masqué au chargement (ex. panneaux solaires qui cachent l'intérieur). */
  visibleDefaut?: boolean;
  conso?: { W: number; hJour: number };
  lumiere?: { lm: number; K: number };
}

export interface Porteur {
  modele: string;
  Lpl: number;
  lmax: number;
  lPdR: number;
  Hint: number;
  empattement: number;
  essieuAV_X: number;
  essieuAR_X: number;
  longueurHT: number;
  porteAR: [number, number];
  porteLat: [number, number];
  passageRoue: { X: [number, number]; Z: number };
  masseVide: number;
  cdgVide: Vec3;
  ptac: number;
  maxEssieuAV: number;
  maxEssieuAR: number;
  fiabilite?: string;
}

export interface ChargeVariable {
  nom: string;
  masse: number;
  pos: Vec3;
}

export interface Projet {
  id: string;
  nom: string;
  version: string;
  majLe: string;
  source?: string;
  repere?: string;
  porteur: Porteur;
  couches: { sol: number; plafond: number; paroi: number };
  occupants: { nom: string; taille: number }[];
  chargesVariables: ChargeVariable[];
  objets: Objet[];
}

export const CATEGORIES: { id: Categorie; nom: string; couleur: string }[] = [
  { id: 'structure', nom: 'Structure', couleur: '#9aa3ad' },
  { id: 'isolation', nom: 'Isolation et plancher', couleur: '#d9b38c' },
  { id: 'mobilier', nom: 'Mobilier', couleur: '#c8a27a' },
  { id: 'couchage', nom: 'Couchage', couleur: '#e9e4da' },
  { id: 'cuisine', nom: 'Cuisine', couleur: '#b98a5e' },
  { id: 'electricite', nom: 'Électricité', couleur: '#2f6fd6' },
  { id: 'plomberie', nom: 'Plomberie', couleur: '#2aa7b8' },
  { id: 'chauffage', nom: 'Chauffage et ventilation', couleur: '#e0703a' },
  { id: 'eclairage', nom: 'Éclairage', couleur: '#f2c14e' },
  { id: 'multimedia', nom: 'Multimédia', couleur: '#7b5cc4' },
  { id: 'ouvertures', nom: 'Ouvertures', couleur: '#8fc7e8' },
  { id: 'equipement', nom: 'Équipement', couleur: '#6c8a5a' },
];
