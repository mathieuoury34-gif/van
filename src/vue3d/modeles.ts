import * as THREE from 'three';
import { MM, versThree } from '../modele/repere';
import type { Objet, Vec3 } from '../modele/types';
import { materiau } from './materiaux';
import { boite } from './objets';

/**
 * Modèles reconnaissables des équipements (batterie, frigo, plaque de cuisson, évier, vélo…),
 * construits dans la boîte réservée par chaque objet du projet (coin min + dimensions, mm).
 * Les cotes de la boîte restent celles du projet : seul l'aspect change.
 */
type M = THREE.Material;
const std = (c: string, r = 0.5, m = 0, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...extra });
const MAT = {
  victron: std('#1f5fae', 0.45, 0.1),
  victronNoir: std('#1b1c1f', 0.6),
  ecran: new THREE.MeshPhysicalMaterial({ color: '#0d1620', roughness: 0.08, clearcoat: 1, emissive: '#0a2740', emissiveIntensity: 0.6 }),
  ecranEteint: new THREE.MeshPhysicalMaterial({ color: '#101418', roughness: 0.06, clearcoat: 1 }),
  noirMat: std('#1e1f22', 0.75),
  noirBrillant: new THREE.MeshPhysicalMaterial({ color: '#141518', roughness: 0.15, clearcoat: 1 }),
  grisFonce: std('#3a3d42', 0.6),
  gris: std('#8d939a', 0.5),
  blanc: std('#f2f1ec', 0.45),
  blancMat: std('#e9e7e1', 0.8),
  inox: std('#d3d6da', 0.22, 0.95),
  inoxBrosse: std('#b9bec4', 0.38, 0.9),
  fonte: std('#18191b', 0.85, 0.3),
  laiton: std('#c9a55c', 0.3, 0.85),
  rouge: new THREE.MeshPhysicalMaterial({ color: '#c3231b', roughness: 0.3, clearcoat: 0.8 }),
  rougeBorne: std('#e2241a', 0.3, 0, { emissive: '#e2241a', emissiveIntensity: 0.6 }),
  ledVerte: std('#4fd36b', 0.3, 0, { emissive: '#3fd35f', emissiveIntensity: 1.2 }),
  pneuVelo: std('#18191b', 0.9),
  cadreVelo: new THREE.MeshPhysicalMaterial({ color: '#2f5d50', roughness: 0.3, clearcoat: 1 }),
  cuir: std('#3a2a1e', 0.7),
  plastiqueTranslucide: new THREE.MeshPhysicalMaterial({ color: '#f4f4f0', roughness: 0.4, transmission: 0.15, transparent: true, opacity: 0.92 }),
  plastiqueGris: std('#6f757c', 0.6),
  cellules: null as THREE.MeshStandardMaterial | null,
  toile: std('#fbfbf8', 0.95, 0, { side: THREE.DoubleSide }),
  grille: std('#2a2c30', 0.7, 0.2, { side: THREE.DoubleSide }),
};

/** Cellules photovoltaïques monocristallines, dessinées en canvas. */
function matCellules(): THREE.MeshStandardMaterial {
  if (MAT.cellules) return MAT.cellules;
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#dfe3e8'; g.fillRect(0, 0, 512, 512);
  const n = 6, s = 512 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    g.fillStyle = '#121a2b'; g.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
    g.fillStyle = '#dfe3e8';
    for (const k of [0.18, 0.82]) { g.beginPath(); g.moveTo(i * s + 3, j * s + 3 + (s - 6) * k); g.lineTo(i * s + 3 + 10, j * s + 3 + (s - 6) * k); g.stroke(); }
    g.strokeStyle = 'rgba(200,210,230,0.35)'; g.lineWidth = 1.5;
    for (let b = 1; b < 4; b++) { g.beginPath(); g.moveTo(i * s + b * s / 4, j * s + 3); g.lineTo(i * s + b * s / 4, j * s + s - 3); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 1);
  MAT.cellules = new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.12, metalness: 0.2, clearcoat: 1 }) as unknown as THREE.MeshStandardMaterial;
  return MAT.cellules;
}

const B = (g: THREE.Group, p: Vec3, d: Vec3, m: M, r = 0) => { g.add(boite(p, d, m, r)); };
/** Cylindre d'axe X, Y ou Z (repère van), centre et rayon en mm. */
function cyl(g: THREE.Group, c: Vec3, r: number, long: number, axe: 'X' | 'Y' | 'Z', m: M, r2 = r, seg = 24) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r2 * MM, r * MM, long * MM, seg), m);
  mesh.position.set(...versThree(c));
  if (axe === 'X') mesh.rotation.z = -Math.PI / 2;
  if (axe === 'Y') mesh.rotation.x = Math.PI / 2;
  mesh.castShadow = true; mesh.receiveShadow = true;
  g.add(mesh);
  return mesh;
}
function tore(g: THREE.Group, c: Vec3, R: number, r: number, axe: 'X' | 'Y' | 'Z', m: M, arc = Math.PI * 2) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(R * MM, r * MM, 10, 40, arc), m);
  mesh.position.set(...versThree(c));
  if (axe === 'Y') mesh.rotation.y = 0;            // tore dans le plan X-Z (roue de vélo vue de côté)
  if (axe === 'Z') mesh.rotation.x = Math.PI / 2;
  if (axe === 'X') mesh.rotation.y = Math.PI / 2;
  mesh.castShadow = true;
  g.add(mesh);
  return mesh;
}
/** Tube entre deux points (mm). */
function tube(g: THREE.Group, a: Vec3, b: Vec3, r: number, m: M) {
  const A = new THREE.Vector3(...versThree(a)), Bv = new THREE.Vector3(...versThree(b));
  const l = A.distanceTo(Bv);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r * MM, r * MM, l, 12), m);
  mesh.position.copy(A).add(Bv).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), Bv.clone().sub(A).normalize());
  mesh.castShadow = true;
  g.add(mesh);
}

/** Boîtier d'électronique Victron : coque bleue, face avant noire, ailettes, voyant. Face vers +X. */
function victron(g: THREE.Group, p: Vec3, d: Vec3, ailettes = true, ecran = false) {
  const [x, y, z] = p, [L, l, H] = d;
  B(g, [x, y, z], [L * 0.75, l, H], MAT.victron, 8);
  B(g, [x + L * 0.75, y + 4, z + 4], [L * 0.25, l - 8, H - 8], MAT.victronNoir, 6);
  if (ailettes) for (let k = 1; k < 8; k++) B(g, [x + L * 0.76, y + (l * k) / 8 - 2, z + 6], [L * 0.26, 4, H - 12], MAT.victronNoir);
  if (ecran) B(g, [x + L - 1, y + l * 0.3, z + H * 0.55], [3, l * 0.4, H * 0.25], MAT.ecran, 2);
  cyl(g, [x + L + 1, y + l * 0.15, z + H * 0.82], 4, 4, 'X', MAT.ledVerte);
}

export function modeleDetaille(o: Objet): THREE.Object3D | null {
  if (!o.pos || !o.dims) return null;
  const g = new THREE.Group();
  const [x, y, z] = o.pos, [L, l, H] = o.dims;
  const cx = x + L / 2, cy = y + l / 2;
  switch (o.id) {
    case 'batterie': {
      // LiFePO4 12,8 V : bac bleu, couvercle noir, bornes rouge et noire, bandeau d'étiquette
      B(g, [x, y, z], [L, l, H - 18], MAT.victron, 10);
      B(g, [x - 2, y - 2, z + H - 22], [L + 4, l + 4, 22], MAT.victronNoir, 8);
      B(g, [x + L - 1, y + 30, z + H * 0.35], [2, l - 60, 40], MAT.blanc, 2);
      cyl(g, [x + 50, y + 60, z + H + 8], 11, 16, 'Z', MAT.rougeBorne);
      cyl(g, [x + 50, y + l - 60, z + H + 8], 11, 16, 'Z', MAT.victronNoir);
      B(g, [x + L * 0.4, y + 20, z + H], [L * 0.4, 12, 14], MAT.victronNoir, 4); // poignée
      B(g, [x + L * 0.4, y + l - 32, z + H], [L * 0.4, 12, 14], MAT.victronNoir, 4);
      return g;
    }
    case 'multiplus': victron(g, o.pos, o.dims, true, false); return g;
    case 'orion': victron(g, o.pos, o.dims, true, false); return g;
    case 'mppt': victron(g, o.pos, o.dims, true, false); return g;
    case 'cerbo': victron(g, o.pos, o.dims, false, false); return g;
    case 'ecran-gx': {
      B(g, [x, y, z], [L, l, H], MAT.noirBrillant, 4);
      B(g, [x - 1, y + 8, z + 8], [2, l - 16, H - 16], MAT.ecran, 2);
      return g;
    }
    case 'frigo': {
      // Frigo à compression encastré, porte noire face à l'allée (+Y), poignée verticale
      B(g, [x, y, z], [L, l - 30, H], MAT.grisFonce, 6);
      B(g, [x + 2, y + l - 30, z + 2], [L - 4, 28, H - 4], MAT.noirBrillant, 10);
      B(g, [x + L - 60, y + l, z + H * 0.25], [18, 22, H * 0.55], MAT.inoxBrosse, 6);
      B(g, [x + 30, y + l - 1, z + H - 60], [L - 60, 3, 30], MAT.grisFonce, 2); // grille d'aération
      return g;
    }
    case 'feux': {
      // Plaque de cuisson 2 feux : plateau inox, brûleurs, grilles en fonte, manettes à l'avant
      B(g, [x, y, z], [L, l, 8], MAT.inox, 4);
      for (const k of [0.27, 0.73]) {
        const bx = x + L * k, by = y + l * 0.55;
        cyl(g, [bx, by, z + 12], 52, 8, 'Z', MAT.fonte);
        cyl(g, [bx, by, z + 18], 38, 6, 'Z', MAT.fonte);
        cyl(g, [bx, by, z + 22], 14, 4, 'Z', MAT.laiton);
        for (const a of [0, Math.PI / 2]) {
          const dx = Math.cos(a) * 85, dy = Math.sin(a) * 85;
          tube(g, [bx - dx, by - dy, z + 32], [bx + dx, by + dy, z + 32], 4, MAT.fonte);
        }
        tore(g, [bx, by, z + 32], 85, 4, 'Z', MAT.fonte);
        cyl(g, [bx, y + 20, z + 18], 16, 18, 'Z', MAT.noirMat); // manette
      }
      return g;
    }
    case 'evier': {
      // Évier inox encastré : rebord, cuve, bonde
      const e = 3;
      B(g, [x - 15, y - 15, z + H - e], [L + 30, 15, e], MAT.inox);
      B(g, [x - 15, y + l, z + H - e], [L + 30, 15, e], MAT.inox);
      B(g, [x - 15, y, z + H - e], [15, l, e], MAT.inox);
      B(g, [x + L, y, z + H - e], [15, l, e], MAT.inox);
      B(g, [x, y, z], [L, l, e], MAT.inoxBrosse);
      B(g, [x, y, z], [e, l, H], MAT.inoxBrosse);
      B(g, [x + L - e, y, z], [e, l, H], MAT.inoxBrosse);
      B(g, [x, y, z], [L, e, H], MAT.inoxBrosse);
      B(g, [x, y + l - e, z], [L, e, H], MAT.inoxBrosse);
      cyl(g, [cx, cy, z + e + 1], 22, 2, 'Z', MAT.inox);
      return g;
    }
    case 'mitigeur': {
      cyl(g, [cx, cy, z + 15], 22, 30, 'Z', MAT.inox);
      cyl(g, [cx, cy, z + 140], 14, 230, 'Z', MAT.inox);
      const arc = tore(g, [cx, cy - 70, z + H - 20], 70, 12, 'X', MAT.inox, Math.PI);
      arc.rotation.set(0, Math.PI / 2, 0);
      cyl(g, [cx, cy - 140, z + H - 45], 12, 50, 'Z', MAT.inox);
      tube(g, [cx, cy, z + 60], [cx + 70, cy, z + 90], 6, MAT.inox); // levier
      return g;
    }
    case 'extincteur': {
      const r = L / 2;
      cyl(g, [cx, cy, z + (H - 70) / 2], r, H - 70, 'Z', MAT.rouge, r, 32);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(r * MM, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), MAT.rouge);
      dome.position.set(...versThree([cx, cy, z + H - 70])); dome.scale.y = 0.45; g.add(dome);
      cyl(g, [cx, cy, z + H - 30], 16, 40, 'Z', MAT.noirMat);
      tube(g, [cx, cy, z + H - 10], [cx + 60, cy, z + H - 4], 6, MAT.noirMat);
      tube(g, [cx, cy + 10, z + H - 25], [cx, cy + 55, z + H * 0.4], 5, MAT.noirMat);
      B(g, [cx - r * 0.7, cy + r - 2, z + H * 0.3], [r * 1.4, 3, H * 0.3], MAT.blanc, 2);
      return g;
    }
    case 'reservoir-propre': case 'eaux-grises': {
      const m = o.id === 'reservoir-propre' ? MAT.plastiqueTranslucide : MAT.plastiqueGris;
      B(g, [x, y, z], [L, l, H], m, 40);
      cyl(g, [x + L * 0.15, cy, z + H + 15], 35, 30, 'Z', MAT.noirMat);
      cyl(g, [x + L * 0.85, cy, z + H + 10], 15, 20, 'Z', MAT.blancMat);
      if (o.id === 'reservoir-propre') B(g, [x + L * 0.3, y + l - 1, z + 20], [L * 0.4, 2, H * 0.6], std('#7fb0d6', 0.3, 0, { transparent: true, opacity: 0.5 })); // niveau d'eau visible
      return g;
    }
    case 'pompe': {
      cyl(g, [x + L * 0.35, cy, z + H * 0.5], H * 0.42, L * 0.6, 'X', MAT.noirMat);
      B(g, [x + L * 0.62, y + 10, z + 10], [L * 0.33, l - 20, H - 20], MAT.plastiqueGris, 12);
      B(g, [x, y + 5, z], [L, l - 10, 10], MAT.grisFonce, 3);
      cyl(g, [x + L * 0.95, cy - 30, z + H * 0.5], 10, 40, 'X', MAT.blancMat);
      cyl(g, [x + L * 0.95, cy + 30, z + H * 0.5], 10, 40, 'X', MAT.blancMat);
      return g;
    }
    case 'velo': {
      // Vélo debout le long du garage (axe X), roues de 28 pouces réduites à la boîte
      const R = Math.min(330, (H - 20) / 2.4);
      const z0 = z + R + 10, xa = x + R + 20, xb = x + L - R - 20;
      for (const xr of [xa, xb]) {
        tore(g, [xr, cy, z0], R, 16, 'Y', MAT.pneuVelo);
        tore(g, [xr, cy, z0], R - 18, 5, 'Y', MAT.inox);
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2;
          tube(g, [xr, cy, z0], [xr + Math.cos(a) * (R - 20), cy, z0 + Math.sin(a) * (R - 20)], 1.2, MAT.inox);
        }
        cyl(g, [xr, cy, z0], 18, 60, 'Y', MAT.grisFonce);
      }
      const pedalier: Vec3 = [x + L * 0.45, cy, z0 - 20], selle: Vec3 = [x + L * 0.38, cy, z + H - 120], douille: Vec3 = [xb - 80, cy, z + H - 160];
      tube(g, [xa, cy, z0], pedalier, 12, MAT.cadreVelo);
      tube(g, [xa, cy, z0], selle, 10, MAT.cadreVelo);
      tube(g, pedalier, selle, 16, MAT.cadreVelo);
      tube(g, pedalier, douille, 18, MAT.cadreVelo);
      tube(g, selle, douille, 15, MAT.cadreVelo);
      tube(g, douille, [xb, cy, z0], 13, MAT.inoxBrosse);
      tube(g, douille, [douille[0] + 30, cy, z + H - 40], 12, MAT.grisFonce);
      tube(g, [douille[0] + 30, cy - 120, z + H - 40], [douille[0] + 30, cy + 120, z + H - 40], 11, MAT.noirMat);
      B(g, [selle[0] - 110, cy - 35, selle[2] + 30], [200, 70, 40], MAT.cuir, 15);
      cyl(g, pedalier, 70, 8, 'Y', MAT.inoxBrosse);
      return g;
    }
    case 'starlink': {
      B(g, [x, y, z], [L, l, H * 0.6], MAT.blanc, 12);
      B(g, [x + 10, y + 10, z + H * 0.6], [L - 20, l - 20, 4], MAT.blancMat, 8);
      return g;
    }
    case 'routeur': {
      B(g, [x, y, z], [L, l, H * 0.8], MAT.blanc, 6);
      B(g, [x + L - 1, y + 20, z + H * 0.4], [2, 40, 6], MAT.ledVerte);
      for (const k of [0.2, 0.8]) cyl(g, [x + L * 0.5, y + l * k, z + H * 0.8 + 70], 6, 140, 'Z', MAT.noirMat);
      return g;
    }
    case 'projecteur': {
      // Petit vidéoprojecteur cylindrique sur platine plafond, objectif vers la toile (−X)
      B(g, [x + 20, y + 40, z + H - 15], [L - 40, l - 80, 15], MAT.noirMat, 4);
      tube(g, [cx, cy, z + H - 15], [cx, cy, z + H - 50], 10, MAT.noirMat);
      const hc = H - 55, zc = z + hc / 2;
      B(g, [x, y + 20, z], [L, l - 40, hc], MAT.blanc, 18);
      B(g, [x + 10, y + 24, z + hc - 6], [L - 20, l - 48, 6], MAT.grisFonce, 3);
      cyl(g, [x - 3, cy, zc], 26, 6, 'X', MAT.ecranEteint);
      cyl(g, [x + 3, cy, zc], 34, 8, 'X', MAT.grisFonce);
      B(g, [x + 30, y + 21, z + 15], [L - 60, 2, hc - 30], MAT.grille, 3);
      return g;
    }
    case 'ecran-vesa': {
      // Écran 24 pouces sur bras articulé, dalle tournée vers la dînette (−X)
      B(g, [x, y, z], [L * 0.6, l, H], MAT.noirMat, 6);
      B(g, [x - 1, y + 8, z + 18], [2, l - 16, H - 26], MAT.ecran, 2);
      tube(g, [x + L, cy, z + H / 2], [x + L + 120, cy - 60, z + H / 2 - 40], 12, MAT.grisFonce);
      return g;
    }
    case 'trelino': {
      // Toilettes sèches : cuve blanche arrondie, abattant en bois
      B(g, [x, y, z], [L, l, H - 30], MAT.blanc, 45);
      B(g, [x + 10, y + 10, z + H - 30], [L - 20, l - 20, 18], MAT.noirMat, 30);
      B(g, [x + 5, y + 5, z + H - 14], [L - 10, l - 10, 14], materiau('chene'), 40);
      return g;
    }
    case 'chauffage': {
      // Chauffage à air diesel : carter gris, embouts noirs, gaine annelée vers la dînette
      cyl(g, [cx, cy, z + H / 2], H / 2, L * 0.7, 'X', MAT.gris, H / 2, 32);
      cyl(g, [x + L * 0.1, cy, z + H / 2], H / 2 + 4, L * 0.15, 'X', MAT.noirMat, H / 2 + 4, 32);
      cyl(g, [x + L * 0.9, cy, z + H / 2], H / 2 + 4, L * 0.15, 'X', MAT.noirMat, H / 2 + 4, 32);
      for (let k = 0; k < 10; k++) cyl(g, [x + L + 15 + k * 22, cy, z + H / 2], 38, 14, 'X', MAT.noirMat, 38, 20);
      return g;
    }
    case 'detecteur-co': {
      cyl(g, [cx, cy, z + H / 2], L / 2, H, 'Z', MAT.blanc, L / 2 - 6, 32);
      cyl(g, [cx + 20, cy, z - 1], 4, 2, 'Z', MAT.ledVerte);
      return g;
    }
    case 'barre-son': {
      B(g, [x, y, z], [L, l, H], MAT.noirMat, 25);
      B(g, [x - 1, y + 20, z + 8], [2, l - 40, H - 16], MAT.grille, 4);
      return g;
    }
    case 'toile': {
      // Toile de projection déroulée sous son carter
      B(g, [x, y, z], [L, l, H - 60], MAT.toile);
      B(g, [x - 2, y - 10, z + H - 60], [L + 30, l + 20, 60], MAT.noirMat, 25);
      B(g, [x - 3, y, z], [L + 6, l, 20], MAT.noirMat, 6);
      return g;
    }
    case 'panneaux': {
      // Deux panneaux de 200 Wc côte à côte : cadre alu, cellules
      const w = (l - 30) / 2;
      for (const k of [0, 1]) {
        const yy = y + k * (w + 30);
        B(g, [x, yy, z], [L, w, H], materiau('alu'), 6);
        const verre = boite([x + 15, yy + 15, z + H - 2], [L - 30, w - 30, 3], matCellules());
        g.add(verre);
      }
      return g;
    }
    case 'maxxfan-cuisine': case 'lanterneau-lit': {
      // Vu de l'intérieur : cadre blanc, grille et hélice (ventilateur) ou store plissé
      B(g, [x - 40, y - 40, z - 8], [L + 80, l + 80, 10], MAT.blanc, 10);
      B(g, [x, y, z], [L, l, H], MAT.blancMat, 6);
      if (o.id === 'maxxfan-cuisine') {
        for (let k = 1; k < 10; k++) B(g, [x + (L * k) / 10 - 2, y + 10, z - 10], [4, l - 20, 3], MAT.grille);
        for (let k = 0; k < 6; k++) {
          const pale = boite([cx - 6, cy - 150, z + 10], [12, 150, 3], MAT.plastiqueGris);
          pale.geometry.translate(0, 0, 0.075);
          pale.position.set(...versThree([cx, cy, z + 12]));
          pale.rotation.y = (k / 6) * Math.PI * 2;
          g.add(pale);
        }
      } else for (let k = 1; k < 12; k++) B(g, [x + 10, y + (l * k) / 12 - 2, z - 6], [L - 20, 4, 4], MAT.blancMat);
      return g;
    }
    case 'table-pied': {
      cyl(g, [cx, cy, z + 5], 110, 10, 'Z', MAT.inoxBrosse, 100);
      cyl(g, [cx, cy, z + H / 2], L / 2, H, 'Z', MAT.inoxBrosse);
      return g;
    }
    case 'porte-lat': {
      // Ouverture de la porte coulissante : seulement un cadre sombre, sans vitre pleine
      const e = 25;
      B(g, [x, y, z], [L, l * 0.3, e], MAT.noirMat);
      B(g, [x, y, z + H - e], [L, l * 0.3, e], MAT.noirMat);
      B(g, [x, y, z], [e, l * 0.3, H], MAT.noirMat);
      B(g, [x + L - e, y, z], [e, l * 0.3, H], MAT.noirMat);
      B(g, [x + 40, y, z - 45], [L - 80, l, 45], MAT.inoxBrosse); // seuil alu
      return g;
    }
  }
  if (o.forme === 'ouverture') {
    // Baie : encadrement noir arrondi et double vitrage teinté
    const e = 35;
    B(g, [x, y, z], [L, l, H], MAT.noirMat, 20);
    B(g, [x + e, y + (o.pos[1] > 0 ? -2 : l - 1), z + e], [L - 2 * e, 3, H - 2 * e], new THREE.MeshPhysicalMaterial({ color: '#2b3a44', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.55 }), 10);
    B(g, [x + 10, y + (o.pos[1] > 0 ? -12 : l + 2), z + H - 70], [L - 20, 10, 60], MAT.blancMat, 6); // store occultant roulé
    return g;
  }
  return null;
}
