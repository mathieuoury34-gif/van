import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { MM } from '../modele/repere';
import type { Projet } from '../modele/types';

/**
 * Fourgon Fiat Ducato X290 L3H2 (même caisse que Jumper et Boxer), modélisé par sections transversales.
 *
 * Cotes constructeur [V] : longueur 5 998, largeur 2 050 (2 508 rétroviseurs), hauteur 2 524,
 * empattement 4 035, porte-à-faux avant 948. Galbes, hauteurs de capot et de pare-brise relevés
 * sur photos de profil [E].
 *
 * Méthode : à chaque abscisse X, une section (plancher, flancs avec léger rentré de caisse, coins arrondis,
 * pavillon bombé) ; les sections successives sont reliées en une peau continue. Les passages de roue
 * sont obtenus en relevant le bas de la section au droit des roues. Chaque facette est rangée dans une
 * partie (toit, flanc, cabine…) pour les vues en coupe, et dans une matière (peinture, vitre, plastique).
 * Repère three : x = X van, y = Z van, z = Y van (mètres). Z = 0 au plancher tôle, sol à −0,56.
 */
export const LARGEUR_EXT = 2.05;
export const SOL = -0.56;
const R_ROUE = 0.345;
const Z_ROUE = SOL + R_ROUE;
const R_ARCHE = 0.43;

export const MAT_EXT = {
  peinture: new THREE.MeshPhysicalMaterial({ color: '#f4f4f1', roughness: 0.42, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.18, envMapIntensity: 0.55, side: THREE.DoubleSide }),
  plastique: new THREE.MeshStandardMaterial({ color: '#2a2c2f', roughness: 0.7, side: THREE.DoubleSide }),
  plastiqueGrain: new THREE.MeshStandardMaterial({ color: '#303235', roughness: 0.92, side: THREE.DoubleSide }),
  chassis: new THREE.MeshStandardMaterial({ color: '#1c1d20', roughness: 0.9, side: THREE.DoubleSide }),
  vitre: new THREE.MeshPhysicalMaterial({ color: '#0f161d', roughness: 0.03, metalness: 0.3, clearcoat: 1, transparent: true, opacity: 0.9, side: THREE.DoubleSide }),
  phare: new THREE.MeshPhysicalMaterial({ color: '#dde5ea', roughness: 0.04, metalness: 0.8, clearcoat: 1 }),
  phareVerre: new THREE.MeshPhysicalMaterial({ color: '#eef4f8', roughness: 0, clearcoat: 1, transparent: true, opacity: 0.22, depthWrite: false }),
  feu: new THREE.MeshPhysicalMaterial({ color: '#8e1612', roughness: 0.15, clearcoat: 1, emissive: '#2a0302' }),
  feuBlanc: new THREE.MeshPhysicalMaterial({ color: '#e9e9e9', roughness: 0.15, clearcoat: 1 }),
  clignotant: new THREE.MeshPhysicalMaterial({ color: '#e08a1e', roughness: 0.2, clearcoat: 1 }),
  chrome: new THREE.MeshStandardMaterial({ color: '#c9cdd2', roughness: 0.2, metalness: 1 }),
  pneu: new THREE.MeshStandardMaterial({ color: '#191a1c', roughness: 0.95 }),
  jante: new THREE.MeshStandardMaterial({ color: '#c3c7cc', roughness: 0.28, metalness: 0.9 }),
  enjoliveur: new THREE.MeshStandardMaterial({ color: '#9aa0a6', roughness: 0.35, metalness: 0.6 }),
  siege: new THREE.MeshStandardMaterial({ color: '#2f3134', roughness: 0.95 }),
  siegeTissu: new THREE.MeshStandardMaterial({ color: '#43464a', roughness: 1 }),
  planche: new THREE.MeshStandardMaterial({ color: '#2b2d30', roughness: 0.8 }),
  solCabine: new THREE.MeshStandardMaterial({ color: '#1f2023', roughness: 0.95 }),
  plaque: new THREE.MeshStandardMaterial({ color: '#f4f4f2', roughness: 0.5 }),
  plaqueBleu: new THREE.MeshStandardMaterial({ color: '#1d3f9a', roughness: 0.5 }),
};
type Matiere = keyof typeof MAT_EXT;

/** Interpolation linéaire par morceaux, adoucie (lissage cosinus entre les points). */
function courbe(pts: [number, number][]) {
  return (x: number) => {
    if (x <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      if (x <= x1) { const t = (x - x0) / (x1 - x0); return y0 + (y1 - y0) * t; }
    }
    return pts[pts.length - 1][1];
  };
}

function bloc(x: [number, number], y: [number, number], z: [number, number], mat: THREE.Material, r = 0.02): THREE.Mesh {
  const w = x[1] - x[0], h = z[1] - z[0], d = y[1] - y[0];
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.max(0.0005, Math.min(r, w / 2.1, h / 2.1, d / 2.1))), mat);
  m.position.set((x[0] + x[1]) / 2, (z[0] + z[1]) / 2, (y[0] + y[1]) / 2);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

function roue(): THREE.Group {
  const g = new THREE.Group();
  const l = 0.215 / 2, ri = 0.195, re = R_ROUE;
  const pts: THREE.Vector2[] = [new THREE.Vector2(ri, -l * 0.95)];
  for (let i = 0; i <= 16; i++) {
    const a = -Math.PI / 2 + (i / 16) * Math.PI;
    pts.push(new THREE.Vector2(re - 0.045 + Math.cos(a) * 0.045, Math.sin(a) * l));
  }
  pts.push(new THREE.Vector2(ri, l * 0.95));
  const pneu = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), MAT_EXT.pneu);
  pneu.rotation.x = Math.PI / 2;
  pneu.castShadow = true;
  g.add(pneu);
  // Jante tôle + enjoliveur à rayons
  const jante = new THREE.Mesh(new THREE.CylinderGeometry(ri, ri, 0.19, 40, 1, true), MAT_EXT.jante);
  jante.rotation.x = Math.PI / 2;
  g.add(jante);
  for (const sz of [-1, 1]) {
    const disque = new THREE.Mesh(new THREE.CircleGeometry(ri, 40), MAT_EXT.enjoliveur);
    disque.position.z = sz * 0.094;
    if (sz < 0) disque.rotation.y = Math.PI;
    g.add(disque);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const rayon = new THREE.Mesh(new THREE.BoxGeometry(0.03, ri * 0.75, 0.012), MAT_EXT.jante);
      rayon.position.set(Math.cos(a) * ri * 0.5, Math.sin(a) * ri * 0.5, sz * 0.1);
      rayon.rotation.z = a - Math.PI / 2;
      g.add(rayon);
    }
    const moyeu = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.02, 24), MAT_EXT.jante);
    moyeu.rotation.x = Math.PI / 2; moyeu.position.z = sz * 0.104;
    g.add(moyeu);
  }
  return g;
}

/** Siège avant pivoté vers l'arrière (face à la dînette). x0 = avant du dossier. */
function siege(x0: number, yc: number, zSol: number): THREE.Group {
  const g = new THREE.Group();
  g.add(bloc([x0 + 0.1, x0 + 0.5], [yc - 0.2, yc + 0.2], [zSol, zSol + 0.3], MAT_EXT.planche, 0.02)); // embase + pivot
  g.add(bloc([x0 + 0.05, x0 + 0.56], [yc - 0.26, yc + 0.26], [zSol + 0.3, zSol + 0.44], MAT_EXT.siegeTissu, 0.05)); // assise
  const dos = bloc([x0, x0 + 0.13], [yc - 0.26, yc + 0.26], [zSol + 0.36, zSol + 1.06], MAT_EXT.siegeTissu, 0.05);
  dos.geometry.translate(0, 0.35, 0); dos.position.y -= 0.35; dos.rotation.z = 0.2; // incliné vers l'avant du van
  g.add(dos);
  const tetiere = bloc([x0 - 0.08, x0 + 0.04], [yc - 0.14, yc + 0.14], [zSol + 1.06, zSol + 1.3], MAT_EXT.siege, 0.04);
  g.add(tetiere);
  for (const s of [-1, 1]) g.add(bloc([x0 + 0.15, x0 + 0.42], [yc + s * 0.27 - 0.02, yc + s * 0.27 + 0.02], [zSol + 0.55, zSol + 0.6], MAT_EXT.siege, 0.01)); // accoudoirs
  return g;
}

export interface PartieVehicule { id: string; nom: string; objet: THREE.Object3D }

type Zone = 'bas' | 'coinBas' | 'flanc' | 'coinHaut' | 'toit';

export function construireVehicule(projet: Projet): PartieVehicule[] {
  const p = projet.porteur;
  const xAvant = p.essieuAV_X * MM - 0.948;            // face avant du pare-chocs
  const xAR = (p.Lpl + 70) * MM;                       // face des portes arrière
  const toit = (p.Hint + 45) * MM;                     // pavillon H2
  const xEssAV = p.essieuAV_X * MM, xEssAR = p.essieuAR_X * MM;
  const r = (v: number) => xAvant + v;                 // abscisse comptée depuis l'avant

  // ---------- Silhouette : hauteur du dessus, du dessous, demi-largeur ----------
  const zHaut = courbe([
    [r(0), 0.36], [r(0.03), 0.45], [r(0.1), 0.53], [r(0.3), 0.58], [r(0.55), 0.63], [r(0.7), 0.67], // capot
    [r(1.46), 1.74],                                                                                 // pare-brise
    [r(1.58), 1.87], [r(1.72), 1.945], [r(1.9), toit], [xAR, toit],                                  // casquette du pavillon
  ]);
  const zBasBase = courbe([[r(0), -0.22], [r(0.08), -0.31], [r(0.3), -0.35], [r(0.6), -0.36], [xAR - 0.25, -0.36], [xAR - 0.08, -0.32], [xAR, -0.28]]);
  const zBas = (x: number) => {
    let z = zBasBase(x);
    for (const xa of [xEssAV, xEssAR]) {
      const dx = x - xa;
      if (Math.abs(dx) < R_ARCHE) z = Math.max(z, Z_ROUE + Math.sqrt(R_ARCHE * R_ARCHE - dx * dx));
    }
    return z;
  };
  const demiL = courbe([[r(0), 0.9], [r(0.06), 0.965], [r(0.25), 0.995], [r(0.7), 1.01], [r(1.4), 1.02], [r(2.0), 1.025], [xAR, 1.025]]);
  const rentre = courbe([[r(0), 0.1], [r(0.7), 0.08], [r(1.5), 0.075], [r(2.2), 0.045], [xAR, 0.045]]); // rentré de caisse en haut
  const rHaut = courbe([[r(0), 0.14], [r(0.7), 0.12], [r(1.6), 0.13], [r(2.2), 0.11], [xAR, 0.11]]);
  const rBas = 0.09;

  // Niveaux de flanc : alignés sur les vitres pour que leurs bords tombent sur des arêtes
  const baiesG = projet.objets.filter(o => o.forme === 'ouverture' && o.pos && o.dims && o.id !== 'porte-lat');
  const niveaux = [...new Set([-0.25, -0.12, 0.05, 0.3, 0.6, 0.85, 0.98, 1.02, 1.3, 1.5, 1.56, 1.62, 1.7, 1.8,
    ...baiesG.flatMap(o => [o.pos![2] * MM, (o.pos![2] + o.dims![2]) * MM])].map(z => Math.round(z * 1000) / 1000))].sort((a, b) => a - b);

  /** Demi-section gauche (Y > 0), du milieu du plancher au milieu du pavillon. */
  const section = (x: number): { y: number; z: number; zone: Zone }[] => {
    const zb = zBas(x), zh = zHaut(x), w = demiL(x), t = rentre(x), rt = Math.min(rHaut(x), (zh - zb) * 0.35);
    const out: { y: number; z: number; zone: Zone }[] = [];
    for (const k of [0, 0.5]) out.push({ y: (w - rBas) * k, z: zb, zone: 'bas' });
    for (let i = 0; i <= 4; i++) { const a = -Math.PI / 2 + (i / 4) * Math.PI / 2; out.push({ y: w - rBas + Math.cos(a) * rBas, z: zb + rBas + Math.sin(a) * rBas, zone: 'coinBas' }); }
    const z0 = zb + rBas, z1 = zh - rt;
    const zs = [...niveaux.map(n => Math.min(Math.max(n, z0), z1)), z1];
    for (const z of zs) {
      const k = z1 > z0 ? (z - z0) / (z1 - z0) : 1;
      out.push({ y: w - t * k * k, z, zone: 'flanc' });               // rentré progressif vers le haut
    }
    for (let i = 1; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; out.push({ y: w - t - rt + Math.cos(a) * rt, z: z1 + Math.sin(a) * rt, zone: 'coinHaut' }); }
    for (const k of [0.66, 0.33, 0]) out.push({ y: (w - t - rt) * k, z: zh + 0.025 * (1 - k * k), zone: 'toit' }); // pavillon légèrement bombé
    return out;
  };

  // Stations le long de X : pas de 8 cm, resserré aux roues et au pare-brise, plus les bords de vitres et de portes
  const xs = new Set<number>();
  for (let x = xAvant; x <= xAR + 1e-6; x += 0.08) xs.add(x);
  for (const xa of [xEssAV, xEssAR]) for (let d = -R_ARCHE - 0.02; d <= R_ARCHE + 0.02; d += 0.03) xs.add(xa + d);
  for (let d = 0; d <= 0.12; d += 0.02) xs.add(xAvant + d);
  for (let d = 0; d <= 0.1; d += 0.025) xs.add(xAR - d);
  const bordsX = [-0.22, -0.12, 0, 0.25, 1.15, 1.3, ...baiesG.flatMap(o => [o.pos![0] * MM, (o.pos![0] + o.dims![0]) * MM])];
  bordsX.forEach(x => xs.add(x));
  const X = [...xs].map(x => Math.round(x * 1000) / 1000).filter((x, i, a) => a.indexOf(x) === i && x >= xAvant - 1e-6 && x <= xAR + 1e-6).sort((a, b) => a - b);

  // Grille de points : anneau complet (gauche puis droite en miroir)
  const anneaux = X.map(x => {
    const g = section(x);
    const d = g.slice(0, -1).reverse().map(q => ({ ...q, y: -q.y }));
    return [...g, ...d].map(q => ({ ...q, x }));
  });
  const M = anneaux[0].length, moitie = (M - 1) / 2; // indice du milieu du pavillon
  const P = (i: number, j: number) => new THREE.Vector3(anneaux[i][j].x, anneaux[i][j].z, anneaux[i][j].y);

  // Normales lissées par différences centrées
  const normales = anneaux.map((_, i) => anneaux[i].map((__, j) => {
    const a = P(Math.min(i + 1, X.length - 1), j).sub(P(Math.max(i - 1, 0), j));
    const b = P(i, Math.min(j + 1, M - 1)).sub(P(i, Math.max(j - 1, 0)));
    const n = new THREE.Vector3().crossVectors(b, a);
    if (n.lengthSq() < 1e-12) return new THREE.Vector3(0, j < moitie / 2 || j > M - moitie / 2 ? -1 : 1, 0);
    return n.normalize();
  }));

  // Normales vers l'extérieur : le pavillon doit regarder vers le haut
  const iMil = Math.floor(X.length / 2), jToit = moitie - 1;
  const vers = normales[iMil][jToit].y < 0 ? -1 : 1;
  if (vers < 0) normales.forEach(l => l.forEach(n => n.negate()));
  // Sens des triangles accordé aux normales (sinon l'éclairage double face inverse la peinture)
  const t0 = P(iMil, jToit), t1 = P(iMil + 1, jToit), t2 = P(iMil + 1, jToit + 1);
  const direct = new THREE.Vector3().crossVectors(t1.clone().sub(t0), t2.clone().sub(t0)).dot(normales[iMil][jToit]) > 0;

  // ---------- Classement des facettes : partie (vues en coupe) et matière ----------
  const vitreCabine = (x: number, z: number) => x < -0.22 && z > 0.98 && z < 1.62 && z < zHaut(x) - rHaut(x) - 0.07 && x > r(0.9);
  const vitreBaie = (x: number, z: number, cote: number) => baiesG.some(o => Math.sign(o.pos![1]) === cote && x > o.pos![0] * MM && x < (o.pos![0] + o.dims![0]) * MM && z > o.pos![2] * MM && z < (o.pos![2] + o.dims![2]) * MM);
  const vitreCoulissante = (x: number, z: number, cote: number) => cote < 0 && x > 0.25 && x < 1.15 && z > 1.02 && z < 1.5;
  const classer = (xm: number, zm: number, zone: Zone, cote: number): [string, Matiere] => {
    let partie: string;
    if (xm < 0) partie = (zone === 'toit' || zone === 'coinHaut') && zm > toit - 0.15 && xm > -0.7 ? 'ext-toit-cabine' : 'ext-cabine';
    else if (zone === 'toit' || zone === 'coinHaut') partie = 'ext-toit';
    else if (zone === 'bas') partie = 'ext-bas';
    else partie = cote > 0 ? 'ext-flanc-gauche' : 'ext-flanc-droit';
    let m: Matiere = 'peinture';
    if (zone === 'bas') m = 'chassis';
    else if ((zone === 'toit' || zone === 'coinHaut') && xm > r(0.72) && xm < r(1.44)) m = 'vitre';                  // pare-brise
    else if (zone === 'flanc' && (vitreCabine(xm, zm) || vitreBaie(xm, zm, cote) || vitreCoulissante(xm, zm, cote))) m = 'vitre';
    else if ((zone === 'flanc' || zone === 'coinBas') && zm < 0.04 && xm < r(0.42)) m = 'plastiqueGrain';             // pare-chocs avant enveloppant
    else if (xm < r(0.1) && zm < 0.47 && Math.abs(cote) > 0 && zone !== 'toit') m = 'plastique';                       // calandre noire entre les phares
    else if ((zone === 'flanc' || zone === 'coinBas') && zm < -0.08 && xm > xAR - 0.2) m = 'plastiqueGrain';          // pare-chocs arrière
    else if (zone === 'coinBas' || (zone === 'flanc' && zm < -0.14)) m = 'plastiqueGrain';                             // bas de caisse protégé
    return [partie, m];
  };

  const seaux = new Map<string, { pos: number[]; nor: number[] }>();
  for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < M - 1; j++) {
    const a = anneaux[i][j], b = anneaux[i][j + 1];
    const xm = (X[i] + X[i + 1]) / 2, zm = (a.z + b.z) / 2;
    const cote = j < moitie ? 1 : -1;
    const zone = (j < moitie ? b : a).zone;
    const [partie, mat] = classer(xm, zm, zone, cote);
    const cle = `${partie}|${mat}`;
    if (!seaux.has(cle)) seaux.set(cle, { pos: [], nor: [] });
    const s = seaux.get(cle)!;
    const ordre = direct ? [[i, j], [i + 1, j], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i, j + 1]] : [[i, j], [i + 1, j + 1], [i + 1, j], [i, j], [i, j + 1], [i + 1, j + 1]];
    for (const [ii, jj] of ordre) {
      const v = P(ii, jj), n = normales[ii][jj];
      s.pos.push(v.x, v.y, v.z); s.nor.push(n.x, n.y, n.z);
    }
  }

  const groupes = new Map<string, THREE.Group>();
  const groupe = (id: string) => { if (!groupes.has(id)) groupes.set(id, new THREE.Group()); return groupes.get(id)!; };
  for (const [cle, s] of seaux) {
    const [partie, mat] = cle.split('|') as [string, Matiere];
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(s.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(s.nor, 3));
    const m = new THREE.Mesh(g, MAT_EXT[mat]);
    m.castShadow = mat !== 'vitre'; m.receiveShadow = true;
    groupe(partie).add(m);
  }

  // ---------- Faces avant et arrière (fermeture des sections) ----------
  const face = (i: number, mat: Matiere, sens: 1 | -1) => {
    const pts = anneaux[i].map(q => new THREE.Vector2(q.y, q.z));
    const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts)), MAT_EXT[mat]);
    m.rotation.y = sens > 0 ? -Math.PI / 2 : Math.PI / 2;
    if (sens < 0) m.scale.x = -1;
    m.position.x = X[i];
    m.castShadow = true;
    return m;
  };
  groupe('ext-cabine').add(face(0, 'plastiqueGrain', -1));
  groupe('ext-arriere').add(face(X.length - 1, 'peinture', 1));

  // ---------- Face avant : calandre, phares, pare-chocs, antibrouillards, plaque ----------
  const av = groupe('ext-cabine');
  const lame = new THREE.MeshStandardMaterial({ color: '#45484c', roughness: 0.45, metalness: 0.5 });
  av.add(bloc([xAvant - 0.02, xAvant + 0.04], [-0.55, 0.55], [0.08, 0.45], MAT_EXT.plastique, 0.04));                    // calandre
  for (let k = 0; k < 5; k++) av.add(bloc([xAvant - 0.028, xAvant - 0.012], [-0.5, 0.5], [0.13 + k * 0.06, 0.145 + k * 0.06], lame, 0.005));
  av.add(bloc([xAvant - 0.03, xAvant + 0.02], [-0.42, 0.42], [-0.2, -0.06], MAT_EXT.plastique, 0.03));                  // prise d'air basse
  av.add(bloc([xAvant - 0.036, xAvant - 0.026], [-0.26, 0.26], [-0.04, 0.07], MAT_EXT.plaque, 0.006));                   // plaque
  for (const sy of [-1, 1]) {
    av.add(bloc([xAvant - 0.034, xAvant - 0.027], sy > 0 ? [0.2, 0.26] : [-0.26, -0.2], [-0.04, 0.07], MAT_EXT.plaqueBleu, 0.004));
    // Phare : grand bloc en angle, à hauteur du capot, qui épouse le coin avant (signature du X290)
    const ph = new THREE.Group();
    ph.add(bloc([-0.05, 0.18], [-0.17, 0.17], [-0.1, 0.1], new THREE.MeshStandardMaterial({ color: '#1e2124', roughness: 0.4, metalness: 0.5 }), 0.06)); // boîtier, côté carrosserie
    ph.add(bloc([-0.17, 0.17], [-0.16, 0.16], [-0.09, 0.09], MAT_EXT.phare, 0.06));
    ph.add(bloc([-0.12, -0.02], [-0.06, 0.06], [-0.04, 0.04], MAT_EXT.chrome, 0.035));
    ph.add(bloc([0.02, 0.12], [-0.06, 0.06], [-0.04, 0.04], MAT_EXT.chrome, 0.035));
    const verre = bloc([-0.185, 0.185], [-0.175, 0.175], [-0.105, 0.105], MAT_EXT.phareVerre, 0.07);
    verre.castShadow = false;
    ph.add(verre);
    ph.position.set(xAvant + 0.05, 0.42, sy * 0.74);
    ph.rotation.set(0, sy * 0.45, -0.12);
    av.add(ph);
    av.add(bloc([xAvant - 0.02, xAvant + 0.03], sy > 0 ? [0.62, 0.78] : [-0.78, -0.62], [-0.16, -0.08], MAT_EXT.phare, 0.03)); // antibrouillards
    // Clignotant latéral, rétroviseur sur bras
    av.add(bloc([r(0.62), r(0.7)], sy > 0 ? [demiL(r(0.66)) - 0.01, demiL(r(0.66)) + 0.008] : [-demiL(r(0.66)) - 0.008, -demiL(r(0.66)) + 0.01], [0.22, 0.26], MAT_EXT.clignotant, 0.008));
    const ym = sy * (demiL(-1.1) + 0.02);
    av.add(bloc([-1.12, -1.04], sy > 0 ? [ym - 0.02, ym + 0.12] : [ym - 0.12, ym + 0.02], [1.05, 1.1], MAT_EXT.plastique, 0.015));
    av.add(bloc([-1.16, -1.0], sy > 0 ? [ym + 0.08, ym + 0.27] : [ym - 0.27, ym - 0.08], [0.98, 1.45], MAT_EXT.plastique, 0.04));
    av.add(bloc([-1.165, -1.15], sy > 0 ? [ym + 0.1, ym + 0.25] : [ym - 0.25, ym - 0.1], [1.0, 1.43], MAT_EXT.vitre, 0.02));
  }
  // Essuie-glaces au pied du pare-brise
  for (const y of [-0.28, 0.38]) av.add(bloc([r(0.74), r(0.77)], [y - 0.36, y + 0.36], [zHaut(r(0.75)) + 0.02, zHaut(r(0.75)) + 0.035], MAT_EXT.plastique, 0.006));

  // ---------- Joints de portes, poignées, rail de porte coulissante, baguettes ----------
  const surFlanc = (x: number, z: number) => {
    const zb = zBas(x) + rBas, zh = zHaut(x) - rHaut(x), k = Math.min(1, Math.max(0, (z - zb) / (zh - zb)));
    return demiL(x) - rentre(x) * k * k;
  };
  const joint = (x: number, z0: number, z1: number, sy: number, partie: string) => {
    const y = surFlanc(x, (z0 + z1) / 2);
    groupe(partie).add(bloc([x - 0.003, x + 0.003], sy > 0 ? [y - 0.004, y + 0.003] : [-y - 0.003, -y + 0.004], [z0, z1], MAT_EXT.plastique, 0.001));
  };
  for (const sy of [-1, 1]) {
    joint(-0.13, -0.24, 1.72, sy, 'ext-cabine');                 // arrière de portière
    joint(r(0.98), -0.12, 0.93, sy, 'ext-cabine');               // avant de portière
    const y = surFlanc(-0.4, 0.88);
    groupe('ext-cabine').add(bloc([-0.42, -0.28], sy > 0 ? [y - 0.005, y + 0.02] : [-y - 0.02, -y + 0.005], [0.86, 0.9], MAT_EXT.plastique, 0.008));
  }
  for (const x of [0.04, 1.3]) joint(x, -0.24, 1.72, -1, 'ext-flanc-droit');
  {
    const y = surFlanc(1.6, 1.62);
    groupe('ext-flanc-droit').add(bloc([1.3, 3.2], [-y - 0.018, -y + 0.004], [1.6, 1.625], MAT_EXT.plastique, 0.006)); // rail
    const yp = surFlanc(0.15, 0.9);
    groupe('ext-flanc-droit').add(bloc([0.1, 0.24], [-yp - 0.02, -yp + 0.005], [0.86, 0.9], MAT_EXT.plastique, 0.008));
  }

  // ---------- Arrière : vitres, joint central, feux verticaux, pare-chocs, 3e feu stop ----------
  const ar = groupe('ext-arriere');
  const xr = xAR + 0.003;
  ar.add(bloc([xr - 0.003, xr + 0.004], [-0.004, 0.004], [-0.22, toit - 0.1], MAT_EXT.plastique, 0.001));
  for (const sy of [-1, 1]) {
    ar.add(bloc([xr - 0.002, xr + 0.006], sy > 0 ? [0.08, 0.74] : [-0.74, -0.08], [1.08, 1.6], MAT_EXT.vitre, 0.04));
    const yf = demiL(xAR) - 0.06;
    ar.add(bloc([xAR - 0.04, xAR + 0.025], sy > 0 ? [yf - 0.06, yf + 0.04] : [-yf - 0.04, -yf + 0.06], [0.05, 0.62], MAT_EXT.feu, 0.02));
    ar.add(bloc([xAR - 0.04, xAR + 0.027], sy > 0 ? [yf - 0.06, yf + 0.04] : [-yf - 0.04, -yf + 0.06], [0.3, 0.4], MAT_EXT.feuBlanc, 0.015));
    ar.add(bloc([xr, xr + 0.03], [sy * 0.12 - 0.07, sy * 0.12 + 0.07], [0.45, 0.49], MAT_EXT.plastique, 0.01));
  }
  ar.add(bloc([xAR - 0.15, xAR + 0.07], [-demiL(xAR) + 0.02, demiL(xAR) - 0.02], [-0.4, -0.16], MAT_EXT.plastiqueGrain, 0.04));
  ar.add(bloc([xAR - 0.03, xAR + 0.12], [-0.4, 0.4], [-0.38, -0.34], MAT_EXT.plastique, 0.01));
  ar.add(bloc([xr - 0.01, xr + 0.02], [-0.1, 0.1], [toit - 0.06, toit - 0.03], MAT_EXT.feu, 0.01));
  ar.add(bloc([xr - 0.002, xr + 0.006], [-0.26, 0.26], [-0.12, -0.01], MAT_EXT.plaque, 0.006));

  // ---------- Pavillon : nervures transversales et lanterneaux ----------
  const toitG = groupe('ext-toit');
  for (let x = 0.3; x < xAR - 0.2; x += 0.55) toitG.add(bloc([x, x + 0.07], [-0.78, 0.78], [toit + 0.005, toit + 0.03], MAT_EXT.peinture, 0.02));
  for (const o of projet.objets.filter(o => o.pos && o.dims && /maxxfan|lanterneau/.test(o.id))) {
    const [x, y] = [o.pos![0] * MM, o.pos![1] * MM], [L, l] = [o.dims![0] * MM, o.dims![1] * MM];
    toitG.add(bloc([x - 0.04, x + L + 0.04], [y - 0.04, y + l + 0.04], [toit, toit + 0.05], new THREE.MeshStandardMaterial({ color: '#ecebe6', roughness: 0.5 }), 0.03));
    const capot = bloc([x, x + L], [y, y + l], [toit + 0.05, toit + 0.11], new THREE.MeshPhysicalMaterial({ color: '#d9dcdf', roughness: 0.2, transparent: true, opacity: 0.85 }), 0.04);
    capot.rotation.z = /maxxfan/.test(o.id) ? 0 : 0.04;
    toitG.add(capot);
  }

  // Doublures noires des passages de roue (on ne voit pas l'intérieur par en dessous)
  for (const xa of [xEssAV, xEssAR]) for (const sy of [-1, 1]) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(R_ARCHE - 0.01, R_ARCHE - 0.01, 0.3, 32, 1, true, Math.PI / 2, Math.PI), MAT_EXT.chassis);
    d.position.set(xa, Z_ROUE, sy * (demiL(xa) - 0.16));
    d.rotation.set(Math.PI / 2, 0, 0);
    groupe(xa < 0 ? 'ext-cabine' : 'ext-bas').add(d);
  }

  // ---------- Intérieur de cabine ----------
  const interieur = new THREE.Group();
  interieur.add(bloc([r(1.0), 0], [-0.95, 0.95], [-0.03, 0], MAT_EXT.solCabine, 0.005));
  interieur.add(siege(-0.72, 0.5, 0), siege(-0.72, -0.5, 0));
  interieur.add(bloc([r(1.02), r(1.38)], [-0.9, 0.9], [0.55, 0.93], MAT_EXT.planche, 0.08));
  interieur.add(bloc([r(1.0), r(1.3)], [-0.14, 0.14], [0.05, 0.6], MAT_EXT.planche, 0.05));
  const volant = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.018, 10, 36), MAT_EXT.plastique);
  volant.position.set(r(1.3), 0.95, 0.5); volant.rotation.set(0, Math.PI / 2, 0.45);
  interieur.add(volant);

  // ---------- Roues et châssis ----------
  const roues = new THREE.Group();
  for (const [x, voie] of [[xEssAV, 1.81], [xEssAR, 1.79]]) for (const sy of [-1, 1]) {
    const rr = roue();
    rr.position.set(x, Z_ROUE, sy * (voie / 2));
    roues.add(rr);
  }
  roues.add(bloc([xEssAV, xAR - 0.3], [-0.45, 0.45], [-0.4, -0.34], MAT_EXT.chassis, 0.01));

  const noms: Record<string, string> = {
    'ext-toit': 'Toit de la caisse', 'ext-flanc-gauche': 'Flanc gauche (côté conducteur)', 'ext-flanc-droit': 'Flanc droit et porte coulissante',
    'ext-bas': 'Dessous de caisse', 'ext-arriere': 'Portes arrière', 'ext-cabine': 'Cabine (carrosserie)', 'ext-toit-cabine': 'Casquette de la cabine',
  };
  const parts: PartieVehicule[] = [];
  const partie = (id: string, nom: string, o: THREE.Object3D) => {
    o.name = id;
    o.traverse(c => { c.userData.objetId = id; c.userData.exterieur = true; });
    parts.push({ id, nom, objet: o });
  };
  for (const [id, g] of groupes) partie(id, noms[id] ?? id, g);
  partie('cabine-sieges', 'Cabine : sièges pivotés et planche de bord', interieur);
  partie('ext-roues', 'Roues 215/70 R15 et châssis', roues);
  return parts;
}

/** Sol extérieur clair recevant l'ombre du véhicule. */
export function construireSol(): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const d = g.createRadialGradient(128, 128, 20, 128, 128, 128);
  d.addColorStop(0, '#ffffff'); d.addColorStop(0.65, '#ffffff'); d.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = d; g.fillRect(0, 0, 256, 256);
  const alpha = new THREE.CanvasTexture(c);
  const sol = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshStandardMaterial({ color: '#e9e1d3', roughness: 1, alphaMap: alpha, transparent: true }));
  sol.rotation.x = -Math.PI / 2;
  sol.position.set(1.2, SOL, 0);
  sol.receiveShadow = true;
  sol.name = 'route';
  sol.userData.nonSelectionnable = true;
  return sol;
}
