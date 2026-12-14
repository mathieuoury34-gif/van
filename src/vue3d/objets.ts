import * as THREE from 'three';
import { MM, versThree } from '../modele/repere';
import { CATEGORIES, type Objet, type Vec3 } from '../modele/types';
import { materiau } from './materiaux';

const EP = 15; // épaisseur des panneaux de caisson (mm)

/** Boîte en coordonnées van (coin min + dimensions, mm). */
export function boite(pos: Vec3, dims: Vec3, mat: THREE.Material): THREE.Mesh {
  const [L, l, H] = dims;
  const g = new THREE.BoxGeometry(Math.max(L, 0.5) * MM, Math.max(H, 0.5) * MM, Math.max(l, 0.5) * MM);
  const m = new THREE.Mesh(g, mat);
  m.position.set(...versThree([pos[0] + L / 2, pos[1] + l / 2, pos[2] + H / 2]));
  return m;
}

function cylindreVertical(pos: Vec3, dims: Vec3, mat: THREE.Material): THREE.Mesh {
  const r = Math.min(dims[0], dims[1]) / 2;
  const g = new THREE.CylinderGeometry(r * MM, r * MM, dims[2] * MM, 24);
  const m = new THREE.Mesh(g, mat);
  m.position.set(...versThree([pos[0] + dims[0] / 2, pos[1] + dims[1] / 2, pos[2] + dims[2] / 2]));
  return m;
}

/** Caisson : carcasse en panneaux de 15 mm + façades découpées (tiroirs ou portes) avec prises de main. */
function caisson(o: Objet, mat: THREE.Material): THREE.Object3D {
  const g = new THREE.Group();
  const [x, y, z] = o.pos!, [L, l, H] = o.dims!;
  const f = o.facade ?? 'Y-';
  const add = (p: Vec3, d: Vec3, m = mat) => g.add(boite(p, d, m));
  // Dessus, dessous
  add([x, y, z], [L, l, EP]);
  add([x, y, z + H - EP], [L, l, EP]);
  if (f === 'Y-' || f === 'Y+') {
    add([x, y, z + EP], [EP, l, H - 2 * EP]);
    add([x + L - EP, y, z + EP], [EP, l, H - 2 * EP]);
    add([x + EP, f === 'Y-' ? y + l - EP : y, z + EP], [L - 2 * EP, EP, H - 2 * EP]); // dos
  } else {
    add([x, y, z + EP], [L, EP, H - 2 * EP]);
    add([x, y + l - EP, z + EP], [L, EP, H - 2 * EP]);
    add([f === 'X-' ? x + L - EP : x, y + EP, z + EP], [EP, l - 2 * EP, H - 2 * EP]);
  }
  const n = o.tiroirs ?? o.portes ?? 0;
  if (!n) return g;
  const jeu = 3;
  const poignee = materiau('poignee');
  const largeur = f === 'Y-' || f === 'Y+' ? L : l;
  for (let i = 0; i < n; i++) {
    let p: Vec3, d: Vec3, pp: Vec3, pd: Vec3;
    if (o.tiroirs) {
      const h = (H - jeu * (n + 1)) / n;
      const zi = z + H - jeu - (i + 1) * h - i * jeu;
      if (f === 'Y-' || f === 'Y+') {
        const yy = f === 'Y-' ? y - EP : y + l;
        p = [x + jeu, yy, zi]; d = [L - 2 * jeu, EP, h];
        pp = [x + L / 2 - 60, f === 'Y-' ? yy - 0.5 : yy + 0.5, zi + h - 28]; pd = [120, EP + 0.2, 18];
      } else {
        const xx = f === 'X-' ? x - EP : x + L;
        p = [xx, y + jeu, zi]; d = [EP, l - 2 * jeu, h];
        pp = [f === 'X-' ? xx - 0.5 : xx + 0.5, y + l / 2 - 60, zi + h - 28]; pd = [EP + 0.2, 120, 18];
      }
    } else {
      const w = (largeur - jeu * (n + 1)) / n;
      const s = jeu + i * (w + jeu);
      if (f === 'Y-' || f === 'Y+') {
        const yy = f === 'Y-' ? y - EP : y + l;
        p = [x + s, yy, z + jeu]; d = [w, EP, H - 2 * jeu];
        pp = [x + s + w / 2 - 50, f === 'Y-' ? yy - 0.5 : yy + 0.5, (H > 1000 ? 1000 : z + H - 40)]; pd = [100, EP + 0.2, 18];
      } else {
        const xx = f === 'X-' ? x - EP : x + L;
        p = [xx, y + s, z + jeu]; d = [EP, w, H - 2 * jeu];
        pp = [f === 'X-' ? xx - 0.5 : xx + 0.5, y + s + w / 2 - 50, z + H - 40]; pd = [EP + 0.2, 100, 18];
      }
    }
    add(p, d);
    add(pp, pd, poignee); // prise de main découpée (rendue en creux sombre)
  }
  return g;
}

export function couleurCategorie(c: string): string {
  return CATEGORIES.find(k => k.id === c)?.couleur ?? '#999';
}

/** Construit l'Object3D d'un objet du projet. Renvoie null pour les groupes et objets virtuels. */
export function construireObjet(o: Objet): THREE.Object3D | null {
  if (!o.pos || !o.dims || o.forme === 'groupe' || o.forme === 'virtuel') return null;
  const mat = materiau(o.materiau, couleurCategorie(o.categorie));
  let obj: THREE.Object3D;
  switch (o.forme) {
    case 'caisson': obj = caisson(o, mat); break;
    case 'cylindre': obj = cylindreVertical(o.pos, o.dims, mat); break;
    case 'spot': {
      obj = cylindreVertical(o.pos, o.dims, mat);
      const verre = cylindreVertical([o.pos[0] + 10, o.pos[1] + 10, o.pos[2] - 1], [o.dims[0] - 20, o.dims[1] - 20, 2], materiau('led'));
      obj = new THREE.Group().add(obj, verre);
      break;
    }
    case 'toile': obj = boite(o.pos, o.dims, materiau('toile')); break;
    default: obj = boite(o.pos, o.dims, mat);
  }
  obj.name = o.id;
  obj.userData.objetId = o.id;
  obj.traverse(c => { c.userData.objetId = o.id; });
  return obj;
}
