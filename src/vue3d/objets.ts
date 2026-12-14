import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { MM, versThree } from '../modele/repere';
import { CATEGORIES, type Objet, type Vec3 } from '../modele/types';
import { materiau, SOUPLES, TUILE } from './materiaux';
import { modeleDetaille } from './modeles';

const EP = 15; // épaisseur des panneaux de caisson (mm)

/** UV en mètres réels sur une BoxGeometry (faces +x, -x, +y, -y, +z, -z) : la texture garde son échelle. */
function uvMonde(g: THREE.BufferGeometry, sx: number, sy: number, sz: number) {
  const uv = g.getAttribute('uv') as THREE.BufferAttribute;
  const n = g.getAttribute('normal') as THREE.BufferAttribute;
  const p = g.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    const x = p.getX(i) + sx / 2, y = p.getY(i) + sy / 2, z = p.getZ(i) + sz / 2;
    let u: number, v: number;
    if (ax > 0.5) { u = z; v = y; } else if (ay > 0.5) { u = x; v = z; } else { u = x; v = y; }
    // Fil du bois dans le sens de la plus grande dimension de la face
    const [du, dv] = ax > 0.5 ? [sz, sy] : ay > 0.5 ? [sx, sz] : [sx, sy];
    if (dv > du * 1.6) [u, v] = [v, u];
    uv.setXY(i, u / TUILE, v / TUILE);
  }
  uv.needsUpdate = true;
}

/** Boîte en coordonnées van (coin min + dimensions, mm). */
export function boite(pos: Vec3, dims: Vec3, mat: THREE.Material | THREE.Material[], arrondi = 0): THREE.Mesh {
  const [L, l, H] = dims;
  const sx = Math.max(L, 0.5) * MM, sy = Math.max(H, 0.5) * MM, sz = Math.max(l, 0.5) * MM;
  const r = Math.min(arrondi * MM, sx / 2.05, sy / 2.05, sz / 2.05);
  const g = r > 0.001 ? new RoundedBoxGeometry(sx, sy, sz, 3, r) : new THREE.BoxGeometry(sx, sy, sz);
  uvMonde(g, sx, sy, sz);
  const m = new THREE.Mesh(g, mat);
  m.position.set(...versThree([pos[0] + L / 2, pos[1] + l / 2, pos[2] + H / 2]));
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

function cylindreVertical(pos: Vec3, dims: Vec3, mat: THREE.Material): THREE.Mesh {
  const r = Math.min(dims[0], dims[1]) / 2;
  const g = new THREE.CylinderGeometry(r * MM, r * MM, dims[2] * MM, 32);
  const m = new THREE.Mesh(g, mat);
  m.position.set(...versThree([pos[0] + dims[0] / 2, pos[1] + dims[1] / 2, pos[2] + dims[2] / 2]));
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

/** Façade (porte ou tiroir) : panneau chêne, chants noirs, filet noir en creux et prise de main noire. */
function facade(g: THREE.Group, p: Vec3, d: Vec3, axe: 'X' | 'Y', sens: -1 | 1, mat: THREE.Material, poigneeZ: number) {
  const noir = materiau('chant-noir');
  // Ordre des faces BoxGeometry : +x, -x, +y, -y, +z, -z (three) ; three z = Y van
  const mats = [noir, noir, noir, noir, noir, noir];
  if (axe === 'Y') { mats[4] = mat; mats[5] = mat; } else { mats[0] = mat; mats[1] = mat; }
  g.add(boite(p, d, mats));
  // Filet noir à 30 mm du bord, légèrement en saillie (effet rainure)
  const f = 6, m = 30, s = 2;
  const avant = axe === 'Y' ? (sens < 0 ? p[1] - s : p[1] + d[1]) : (sens < 0 ? p[0] - s : p[0] + d[0]);
  const larg = axe === 'Y' ? d[0] : d[1], o = axe === 'Y' ? p[0] : p[1];
  if (larg > 2 * m + 40 && d[2] > 2 * m + 40) {
    const barres: [number, number, number, number][] = [
      [o + m, p[2] + m, larg - 2 * m, f], [o + m, p[2] + d[2] - m - f, larg - 2 * m, f],
      [o + m, p[2] + m, f, d[2] - 2 * m], [o + larg - m - f, p[2] + m, f, d[2] - 2 * m],
    ];
    for (const [a, z, la, h] of barres) g.add(axe === 'Y' ? boite([a, avant, z], [la, s, h], noir) : boite([avant, a, z], [s, la, h], noir));
  }
  // Prise de main en demi-lune noire
  const pw = 90, ph = 22, pz = poigneeZ;
  const pa = o + larg / 2 - pw / 2;
  const pp = axe === 'Y' ? (sens < 0 ? p[1] - 8 : p[1] + d[1]) : (sens < 0 ? p[0] - 8 : p[0] + d[0]);
  g.add(axe === 'Y' ? boite([pa, pp, pz], [pw, 8, ph], materiau('poignee'), 4) : boite([pp, pa, pz], [8, pw, ph], materiau('poignee'), 4));
}

/** Caisson : carcasse en panneaux de 15 mm + façades découpées (tiroirs ou portes). */
function caisson(o: Objet, mat: THREE.Material): THREE.Object3D {
  const g = new THREE.Group();
  const [x, y, z] = o.pos!, [L, l, H] = o.dims!;
  const f = o.facade ?? 'Y-';
  const add = (p: Vec3, d: Vec3, m = mat) => g.add(boite(p, d, m));
  add([x, y, z], [L, l, EP]);
  add([x, y, z + H - EP], [L, l, EP]);
  if (f === 'Y-' || f === 'Y+') {
    add([x, y, z + EP], [EP, l, H - 2 * EP]);
    add([x + L - EP, y, z + EP], [EP, l, H - 2 * EP]);
    add([x + EP, f === 'Y-' ? y + l - EP : y, z + EP], [L - 2 * EP, EP, H - 2 * EP]);
  } else {
    add([x, y, z + EP], [L, EP, H - 2 * EP]);
    add([x, y + l - EP, z + EP], [L, EP, H - 2 * EP]);
    add([f === 'X-' ? x + L - EP : x, y + EP, z + EP], [EP, l - 2 * EP, H - 2 * EP]);
  }
  // Socle noir en retrait (plinthe)
  const n = o.tiroirs ?? o.portes ?? 0;
  if (!n) return g;
  const jeu = 3;
  const axe = f === 'Y-' || f === 'Y+' ? 'Y' : 'X';
  const sens = f === 'Y-' || f === 'X-' ? -1 : 1;
  const largeur = axe === 'Y' ? L : l;
  for (let i = 0; i < n; i++) {
    let p: Vec3, d: Vec3, pz: number;
    if (o.tiroirs) {
      const h = (H - jeu * (n + 1)) / n;
      const zi = z + H - jeu - (i + 1) * h - i * jeu;
      pz = zi + h - 40;
      if (axe === 'Y') { const yy = sens < 0 ? y - EP : y + l; p = [x + jeu, yy, zi]; d = [L - 2 * jeu, EP, h]; }
      else { const xx = sens < 0 ? x - EP : x + L; p = [xx, y + jeu, zi]; d = [EP, l - 2 * jeu, h]; }
    } else {
      const w = (largeur - jeu * (n + 1)) / n;
      const s = jeu + i * (w + jeu);
      pz = H > 1000 ? z + 950 : z + H - 50;
      if (axe === 'Y') { const yy = sens < 0 ? y - EP : y + l; p = [x + s, yy, z + jeu]; d = [w, EP, H - 2 * jeu]; }
      else { const xx = sens < 0 ? x - EP : x + L; p = [xx, y + s, z + jeu]; d = [EP, w, H - 2 * jeu]; }
    }
    facade(g, p, d, axe, sens as -1 | 1, mat, pz);
  }
  return g;
}

export function couleurCategorie(c: string): string {
  return CATEGORIES.find(k => k.id === c)?.couleur ?? '#999';
}

/** Décor non modélisé dans le projet (coussins, plaid, plante), rattaché à un objet pour la sélection. */
function decor(o: Objet): THREE.Object3D[] {
  if (!o.pos || !o.dims) return [];
  const [x, y, z] = o.pos, [L, l, H] = o.dims;
  const out: THREE.Object3D[] = [];
  if (o.id === 'matelas') {
    // Oreillers côté tête (gauche, Y+) et plaid plié au pied
    for (const dx of [0.08, 0.52]) out.push(boite([x + L * dx, y + l - 470, z + H], [L * 0.4, 420, 130], materiau('blanc-tissu'), 55));
    out.push(boite([x + 40, y + 120, z + H], [L - 80, 520, 25], materiau('tissu-terracotta'), 10));
    out.push(boite([x + 40, y + 640, z + H], [L - 80, 60, 30], materiau('lin'), 12));
  }
  if (o.id === 'banquette-coussin') {
    for (const dy of [0.12, 0.55]) out.push(boite([x + L - 180, y + l * dy, z + H], [130, 300, 300], materiau('lin'), 50));
  }
  if (o.id === 'plan-travail') {
    // Pot avec plante et planche à découper
    const pot = cylindreVertical([x + L - 200, y + 300, z + H], [110, 110, 120], materiau('ceramique'));
    const feuilles = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 1), materiau('feuillage'));
    feuilles.position.set(...versThree([x + L - 145, y + 355, z + H + 210]));
    feuilles.scale.set(1, 0.9, 1); feuilles.castShadow = true;
    out.push(pot, feuilles, boite([x + 700, y + 250, z + H], [360, 220, 18], materiau('chene'), 4));
  }
  if (o.id === 'table') {
    for (const [dx, dy] of [[0.3, 0.35], [0.62, 0.6]]) {
      const tasse = cylindreVertical([x + L * dx, y + l * dy, z + H], [80, 80, 90], materiau('ceramique'));
      out.push(tasse);
    }
  }
  return out;
}

/** Construit l'Object3D d'un objet du projet. Renvoie null pour les groupes et objets virtuels. */
export function construireObjet(o: Objet): THREE.Object3D | null {
  if (!o.pos || !o.dims || o.forme === 'groupe' || o.forme === 'virtuel') return null;
  const mat = materiau(o.materiau, couleurCategorie(o.categorie));
  let obj: THREE.Object3D;
  const detail = modeleDetaille(o);
  if (detail) obj = detail;
  else switch (o.forme) {
    case 'caisson': obj = caisson(o, mat); break;
    case 'cylindre': obj = cylindreVertical(o.pos, o.dims, mat); break;
    case 'spot': {
      // Spot encastré : collerette laiton + diffuseur lumineux
      const c = cylindreVertical(o.pos, o.dims, mat);
      const verre = cylindreVertical([o.pos[0] + 12, o.pos[1] + 12, o.pos[2] - 1.5], [o.dims[0] - 24, o.dims[1] - 24, 2], materiau('led'));
      obj = new THREE.Group().add(c, verre);
      break;
    }
    case 'led-ruban': {
      // Profilé alu + diffuseur opale
      const [L, l, H] = o.dims;
      obj = new THREE.Group().add(boite(o.pos, o.dims, materiau('alu')), boite([o.pos[0], o.pos[1] + l * 0.2, o.pos[2] - 1], [L, l * 0.6, H * 0.5], mat));
      break;
    }
    case 'toile': obj = boite(o.pos, o.dims, materiau('toile')); break;
    default: {
      const souple = o.materiau && SOUPLES.has(o.materiau);
      const arrondi = souple ? 40 : (o.materiau === 'chene' ? 4 : o.materiau === 'blanc' || o.materiau === 'noir' || o.materiau === 'gris' || o.materiau === 'bleu' ? 6 : 0);
      obj = boite(o.pos, o.dims, mat, arrondi);
    }
  }
  const d = decor(o);
  if (d.length) obj = new THREE.Group().add(obj, ...d);
  obj.name = o.id;
  obj.userData.objetId = o.id;
  obj.traverse(c => { c.userData.objetId = o.id; });
  return obj;
}
