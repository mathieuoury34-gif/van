import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { MM } from '../modele/repere';
import type { Projet } from '../modele/types';

/**
 * Véhicule extérieur de type grand fourgon (Ducato X290 L3H2), généré à partir des cotes du porteur.
 * La silhouette est dessinée en profil (X, Z) ; la coque est une peau mince (flancs + pourtour)
 * découpée en parties pour pouvoir retirer le toit, un flanc ou l'arrière (vues en coupe).
 * Cotes extérieures estimées [E] : largeur 2 050, hauteur H2 ≈ 2 530 du sol, plancher à ≈ 560 du sol.
 * Repère three : x = X van, y = Z van, z = Y van (mètres). Y van positif = côté gauche (conducteur).
 */
export const LARGEUR_EXT = 2.05;
export const SOL = -0.56;
const R_ROUE = 0.34;
const Z_ROUE = SOL + R_ROUE;
const BAS = SOL + 0.2;

export const MAT_EXT = {
  peinture: new THREE.MeshPhysicalMaterial({ color: '#f4f3ef', roughness: 0.3, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.1, side: THREE.DoubleSide }),
  interieurCaisse: new THREE.MeshStandardMaterial({ color: '#dcdad3', roughness: 0.6, side: THREE.BackSide }),
  plastique: new THREE.MeshStandardMaterial({ color: '#2a2c30', roughness: 0.7, side: THREE.DoubleSide }),
  plastiqueGrain: new THREE.MeshStandardMaterial({ color: '#34373b', roughness: 0.9 }),
  vitre: new THREE.MeshPhysicalMaterial({ color: '#16202a', roughness: 0.04, metalness: 0.2, transparent: true, opacity: 0.82, side: THREE.DoubleSide }),
  phare: new THREE.MeshPhysicalMaterial({ color: '#e8eef2', roughness: 0.05, metalness: 0.7 }),
  feu: new THREE.MeshStandardMaterial({ color: '#9e1d18', roughness: 0.25, emissive: '#3a0503' }),
  clignotant: new THREE.MeshStandardMaterial({ color: '#e08a1e', roughness: 0.3 }),
  pneu: new THREE.MeshStandardMaterial({ color: '#1a1b1d', roughness: 0.95 }),
  jante: new THREE.MeshStandardMaterial({ color: '#c3c7cc', roughness: 0.28, metalness: 0.9 }),
  enjoliveur: new THREE.MeshStandardMaterial({ color: '#8d9399', roughness: 0.4, metalness: 0.6 }),
  siege: new THREE.MeshStandardMaterial({ color: '#2f3134', roughness: 0.95 }),
  siegeTissu: new THREE.MeshStandardMaterial({ color: '#45484c', roughness: 1 }),
  planche: new THREE.MeshStandardMaterial({ color: '#2b2d30', roughness: 0.8 }),
  solCabine: new THREE.MeshStandardMaterial({ color: '#1f2023', roughness: 0.95 }),
  chassis: new THREE.MeshStandardMaterial({ color: '#202124', roughness: 0.85 }),
};

/** Peau du pourtour d'un profil (X, Z) extrudée sur la largeur, avec normales lissées sauf aux angles vifs. */
function pourtour(points: THREE.Vector2[], filtre: (a: THREE.Vector2, b: THREE.Vector2) => boolean, demi: number): THREE.BufferGeometry | null {
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  const n = points.length;
  const normaleSeg = (i: number) => {
    const a = points[i], b = points[(i + 1) % n];
    const t = new THREE.Vector2().subVectors(b, a).normalize();
    return new THREE.Vector2(t.y, -t.x); // profil anti-horaire : normale extérieure à droite
  };
  for (let i = 0; i < n; i++) {
    const a = points[i], b = points[(i + 1) % n];
    if (a.distanceTo(b) < 1e-4 || !filtre(a, b)) continue;
    const ns = normaleSeg(i);
    const lisse = (j: number) => {
      const nj = normaleSeg((j + n) % n);
      return nj.dot(ns) > 0.8 ? nj.clone().add(ns).normalize() : ns;
    };
    const na = lisse(i - 1), nb = lisse(i + 1);
    const base = pos.length / 3;
    for (const [p, nn] of [[a, na], [b, nb]] as const) for (const z of [-demi, demi]) {
      pos.push(p.x, p.y, z); nor.push(nn.x, nn.y, 0);
    }
    idx.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
  }
  if (!pos.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

function maillage(g: THREE.BufferGeometry, mat: THREE.Material, ombre = true): THREE.Mesh {
  const m = new THREE.Mesh(g, mat);
  m.castShadow = ombre; m.receiveShadow = true;
  return m;
}

/** Flanc plat (ShapeGeometry) placé en Y van = y (three z). */
function flanc(s: THREE.Shape, y: number): THREE.Mesh {
  const m = maillage(new THREE.ShapeGeometry(s, 24), MAT_EXT.peinture);
  m.position.z = y;
  return m;
}

function rect(x0: number, x1: number, z0: number, z1: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(x0 + r, z0); s.lineTo(x1 - r, z0); s.quadraticCurveTo(x1, z0, x1, z0 + r);
  s.lineTo(x1, z1 - r); s.quadraticCurveTo(x1, z1, x1 - r, z1); s.lineTo(x0 + r, z1);
  s.quadraticCurveTo(x0, z1, x0, z1 - r); s.lineTo(x0, z0 + r); s.quadraticCurveTo(x0, z0, x0 + r, z0);
  return s;
}

/** Vitre affleurante sur un flanc, avec joint noir. */
function vitreFlanc(s: THREE.Shape, y: number, joint = 0.018): THREE.Group {
  const g = new THREE.Group();
  const sens = y > 0 ? 1 : -1;
  const v = new THREE.Mesh(new THREE.ShapeGeometry(s, 8), MAT_EXT.vitre);
  v.position.z = y + sens * 0.006;
  const pts = s.getPoints(8);
  const c = new THREE.Vector2(); pts.forEach(p => c.add(p)); c.divideScalar(pts.length);
  const j = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts.map(p => p.clone().sub(c).multiplyScalar(1 + joint / 0.4).add(c))), 8), MAT_EXT.plastique);
  j.position.z = y + sens * 0.003;
  g.add(j, v);
  return g;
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

export function construireVehicule(projet: Projet): PartieVehicule[] {
  const p = projet.porteur;
  const demi = LARGEUR_EXT / 2;
  const xAR = (p.Lpl + 70) * MM, toit = (p.Hint + 45) * MM;
  const xEssAV = p.essieuAV_X * MM, xEssAR = p.essieuAR_X * MM, xAvant = xEssAV - 0.948;
  const rArc = 0.46;
  const dyArc = BAS - Z_ROUE, dxArc = Math.sqrt(rArc * rArc - dyArc * dyArc);

  // ---------- Profils (anti-horaires en X, Z) ----------
  const caisse = new THREE.Shape();
  caisse.moveTo(0, BAS);
  caisse.lineTo(xEssAR - dxArc, BAS);
  caisse.absarc(xEssAR, Z_ROUE, rArc, Math.PI - Math.atan2(dyArc, dxArc), Math.atan2(dyArc, dxArc), true);
  caisse.lineTo(xAR - 0.03, BAS); caisse.quadraticCurveTo(xAR, BAS, xAR, BAS + 0.03);
  caisse.lineTo(xAR, toit - 0.12); caisse.quadraticCurveTo(xAR, toit, xAR - 0.12, toit);
  caisse.lineTo(0, toit); caisse.lineTo(0, BAS);

  const cabine = new THREE.Shape();
  cabine.moveTo(xAvant + 0.08, BAS);
  cabine.lineTo(xEssAV - dxArc, BAS);
  cabine.absarc(xEssAV, Z_ROUE, rArc, Math.PI - Math.atan2(dyArc, dxArc), Math.atan2(dyArc, dxArc), true);
  cabine.lineTo(0, BAS); cabine.lineTo(0, toit);
  cabine.lineTo(-0.72, toit); cabine.quadraticCurveTo(-0.95, toit, -1.05, toit - 0.14); // pavillon arrondi
  cabine.lineTo(xAvant + 0.62, 1.02);                                                   // pare-brise
  cabine.quadraticCurveTo(xAvant + 0.5, 0.95, xAvant + 0.2, 0.88);                      // capot plongeant
  cabine.quadraticCurveTo(xAvant, 0.85, xAvant, 0.62);
  cabine.lineTo(xAvant, BAS + 0.08); cabine.quadraticCurveTo(xAvant, BAS, xAvant + 0.08, BAS);

  const ptsCaisse = caisse.getPoints(20), ptsCab = cabine.getPoints(20);
  const parts: PartieVehicule[] = [];
  const partie = (id: string, nom: string, ...enfants: THREE.Object3D[]) => {
    const g = new THREE.Group();
    g.add(...enfants.filter(Boolean));
    g.name = id;
    g.traverse(c => { c.userData.objetId = id; c.userData.exterieur = true; });
    parts.push({ id, nom, objet: g });
    return g;
  };
  const peau = (pts: THREE.Vector2[], f: (a: THREE.Vector2, b: THREE.Vector2) => boolean) => {
    const g = pourtour(pts, f, demi);
    return g ? maillage(g, MAT_EXT.peinture) : new THREE.Group();
  };
  const estToit = (a: THREE.Vector2, b: THREE.Vector2) => a.y > toit - 0.005 && b.y > toit - 0.005;
  const estCloison = (a: THREE.Vector2, b: THREE.Vector2) => Math.abs(a.x) < 1e-4 && Math.abs(b.x) < 1e-4;
  const estArriere = (a: THREE.Vector2, b: THREE.Vector2) => a.x > xAR - 0.13 && b.x > xAR - 0.13;

  // ---------- Toit de la caisse (avec lanterneaux vus de dessus) ----------
  const lanterneaux = projet.objets.filter(o => o.pos && o.dims && /maxxfan|lanterneau/.test(o.id)).map(o =>
    bloc([o.pos![0] * MM - 0.04, (o.pos![0] + o.dims![0]) * MM + 0.04], [o.pos![1] * MM - 0.04, (o.pos![1] + o.dims![1]) * MM + 0.04], [toit, toit + 0.085], new THREE.MeshStandardMaterial({ color: '#ecebe6', roughness: 0.5 }), 0.035));
  const nervures = [0.35, 0.95, 1.55, 2.15, 2.75, 3.35].map(x => bloc([x, x + 0.06], [-demi + 0.12, demi - 0.12], [toit - 0.01, toit + 0.012], MAT_EXT.peinture, 0.01));
  partie('ext-toit', 'Toit de la caisse', peau(ptsCaisse, estToit), ...lanterneaux, ...nervures);

  // ---------- Flancs de la caisse ----------
  const baies = (sy: number) => projet.objets
    .filter(o => o.forme === 'ouverture' && o.pos && o.dims && o.id !== 'porte-lat' && Math.sign(o.pos[1]) === sy)
    .map(o => vitreFlanc(rect(o.pos![0] * MM, (o.pos![0] + o.dims![0]) * MM, o.pos![2] * MM, (o.pos![2] + o.dims![2]) * MM, 0.07), sy * demi));
  const baguette = (sy: number) => bloc([0.04, xAR - 0.1], sy > 0 ? [demi - 0.004, demi + 0.012] : [-demi - 0.012, -demi + 0.004], [-0.1, 0.02], MAT_EXT.plastiqueGrain, 0.008);
  const elargisseur = (x: number, sy: number) => {
    const a = new THREE.Mesh(new THREE.TorusGeometry(rArc + 0.02, 0.03, 10, 40, Math.PI * 0.78), MAT_EXT.plastiqueGrain);
    a.position.set(x, Z_ROUE, sy * (demi + 0.006)); a.rotation.z = Math.PI * 0.11; a.scale.z = 0.6;
    return a;
  };
  partie('ext-flanc-gauche', 'Flanc gauche (côté conducteur)', flanc(caisse, demi), ...baies(1), baguette(1), elargisseur(xEssAR, 1));
  // Côté droit : porte coulissante vitrée (contour, rail, poignée)
  const pl = projet.objets.find(o => o.id === 'porte-lat');
  const xp0 = (pl?.pos?.[0] ?? 0) * MM + 0.03, xp1 = ((pl?.pos?.[0] ?? 0) + (pl?.dims?.[0] ?? 1250)) * MM + 0.03;
  const porteCoul = new THREE.Group();
  for (const x of [xp0, xp1]) porteCoul.add(bloc([x - 0.004, x + 0.004], [-demi - 0.006, -demi + 0.002], [BAS + 0.04, toit - 0.16], MAT_EXT.plastique, 0.002));
  porteCoul.add(bloc([xp0, xp1 + 0.6], [-demi - 0.02, -demi + 0.002], [1.55, 1.58], MAT_EXT.plastique, 0.006)); // rail haut
  porteCoul.add(bloc([xp0 + 0.05, xp0 + 0.2], [-demi - 0.02, -demi], [0.9, 0.95], MAT_EXT.plastique, 0.01));    // poignée
  porteCoul.add(vitreFlanc(rect(xp0 + 0.12, xp1 - 0.12, 0.98, 1.5, 0.06), -demi));
  partie('ext-flanc-droit', 'Flanc droit et porte coulissante', flanc(caisse, -demi), porteCoul, ...baies(-1), baguette(-1), elargisseur(xEssAR, -1));

  // ---------- Bas de caisse (dessous, passages de roue) ----------
  partie('ext-bas', 'Bas de caisse et passages de roue', peau(ptsCaisse, (a, b) => !estToit(a, b) && !estArriere(a, b) && !estCloison(a, b)));

  // ---------- Arrière : portes battantes, feux, pare-chocs ----------
  const arr = new THREE.Group();
  arr.add(peau(ptsCaisse, (a, b) => estArriere(a, b) && !estToit(a, b)));
  const xr = xAR + 0.004;
  arr.add(bloc([xr - 0.002, xr + 0.006], [-0.004, 0.004], [BAS + 0.05, toit - 0.12], MAT_EXT.plastique, 0.002)); // joint central
  for (const sy of [-1, 1]) {
    const v = new THREE.Mesh(new THREE.ShapeGeometry(rect(sy > 0 ? 0.07 : -0.8, sy > 0 ? 0.8 : -0.07, 1.06, 1.6, 0.05), 8), MAT_EXT.vitre);
    v.rotation.y = Math.PI / 2; v.position.x = xr + 0.004;
    arr.add(v);
    arr.add(bloc([xAR - 0.06, xAR + 0.03], sy > 0 ? [demi - 0.11, demi + 0.005] : [-demi - 0.005, -demi + 0.11], [-0.05, 0.85], MAT_EXT.feu, 0.02));
    arr.add(bloc([xr, xr + 0.03], [sy * 0.1 - 0.06, sy * 0.1 + 0.06], [0.42, 0.46], MAT_EXT.plastique, 0.01)); // poignées
  }
  arr.add(bloc([xAR - 0.12, xAR + 0.09], [-demi + 0.01, demi - 0.01], [BAS - 0.04, -0.12], MAT_EXT.plastiqueGrain, 0.04)); // pare-chocs
  arr.add(bloc([xAR - 0.02, xAR + 0.14], [-0.35, 0.35], [BAS - 0.02, BAS + 0.02], MAT_EXT.plastique, 0.01)); // marchepied
  partie('ext-arriere', 'Portes arrière', arr);

  // ---------- Cabine ----------
  const cab = new THREE.Group();
  cab.add(peau(ptsCab, (a, b) => !estCloison(a, b) && !(a.y > toit - 0.005 && b.y > toit - 0.005)));
  const cabSansPorte = (sy: number) => {
    const g = new THREE.Group();
    g.add(flanc(cabine, sy * demi));
    // Vitre de portière
    const f = new THREE.Shape();
    f.moveTo(-1.55, 1.08); f.lineTo(-1.0, toit - 0.24); f.lineTo(-0.2, toit - 0.24); f.lineTo(-0.2, 1.08); f.lineTo(-1.55, 1.08);
    g.add(vitreFlanc(f, sy * demi));
    // Joints de portière, poignée, rétroviseur, clignotant
    g.add(bloc([-0.14, -0.13], sy > 0 ? [demi - 0.002, demi + 0.007] : [-demi - 0.007, -demi + 0.002], [BAS + 0.05, toit - 0.14], MAT_EXT.plastique, 0.002));
    g.add(bloc([-0.42, -0.26], sy > 0 ? [demi, demi + 0.02] : [-demi - 0.02, -demi], [0.92, 0.97], MAT_EXT.plastique, 0.008));
    const yr = sy > 0 ? [demi + 0.02, demi + 0.25] as [number, number] : [-demi - 0.25, -demi - 0.02] as [number, number];
    g.add(bloc([-1.12, -0.98], yr, [1.15, 1.55], MAT_EXT.plastique, 0.035));
    g.add(bloc([-1.08, -1.05], sy > 0 ? [demi, demi + 0.04] : [-demi - 0.04, -demi], [1.2, 1.3], MAT_EXT.plastique, 0.01));
    g.add(elargisseur(xEssAV, sy));
    g.add(bloc([xEssAV + 0.55, xEssAV + 0.62], sy > 0 ? [demi - 0.004, demi + 0.008] : [-demi - 0.008, -demi + 0.004], [0.3, 0.34], MAT_EXT.clignotant, 0.008));
    g.add(bloc([-1.5, -0.2], sy > 0 ? [demi - 0.004, demi + 0.012] : [-demi - 0.012, -demi + 0.004], [-0.1, 0.02], MAT_EXT.plastiqueGrain, 0.008));
    return g;
  };
  cab.add(cabSansPorte(1), cabSansPorte(-1));
  // Pare-brise (sur le segment incliné du profil)
  const pb0 = new THREE.Vector2(xAvant + 0.64, 1.05), pb1 = new THREE.Vector2(-1.07, toit - 0.17);
  const nPb = new THREE.Vector2(-(pb1.y - pb0.y), pb1.x - pb0.x).normalize().multiplyScalar(-0.006);
  const pbGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(pb0.x + nPb.x, pb0.y + nPb.y, -demi + 0.07), new THREE.Vector3(pb0.x + nPb.x, pb0.y + nPb.y, demi - 0.07),
    new THREE.Vector3(pb1.x + nPb.x, pb1.y + nPb.y, demi - 0.1), new THREE.Vector3(pb1.x + nPb.x, pb1.y + nPb.y, -demi + 0.1)]);
  pbGeo.setIndex([0, 1, 2, 0, 2, 3]); pbGeo.computeVertexNormals();
  cab.add(new THREE.Mesh(pbGeo, MAT_EXT.vitre));
  // Face avant : calandre, phares, pare-chocs, plaque
  cab.add(bloc([xAvant - 0.07, xAvant + 0.22], [-demi + 0.02, demi - 0.02], [BAS - 0.05, 0.25], MAT_EXT.plastiqueGrain, 0.07));
  cab.add(bloc([xAvant - 0.02, xAvant + 0.06], [-0.55, 0.55], [0.28, 0.6], MAT_EXT.plastique, 0.04));
  const lame = new THREE.MeshStandardMaterial({ color: '#4a4e53', roughness: 0.4, metalness: 0.5 });
  for (let i = 0; i < 4; i++) cab.add(bloc([xAvant - 0.03, xAvant - 0.015], [-0.5, 0.5], [0.32 + i * 0.075, 0.34 + i * 0.075], lame, 0.006));
  for (const sy of [-1, 1]) {
    cab.add(bloc([xAvant - 0.015, xAvant + 0.2], sy > 0 ? [0.58, demi - 0.05] : [-demi + 0.05, -0.58], [0.6, 0.8], MAT_EXT.phare, 0.045));
    cab.add(bloc([xAvant - 0.025, xAvant + 0.05], sy > 0 ? [0.62, 0.8] : [-0.8, -0.62], [0.12, 0.18], MAT_EXT.phare, 0.02)); // antibrouillards
  }
  cab.add(bloc([xAvant - 0.085, xAvant - 0.07], [-0.26, 0.26], [0.02, 0.13], new THREE.MeshStandardMaterial({ color: '#f2f2f2', roughness: 0.5 }), 0.004));
  // Essuie-glaces
  for (const y of [-0.3, 0.35]) cab.add(bloc([xAvant + 0.66, xAvant + 0.7], [y - 0.35, y + 0.35], [1.06, 1.08], MAT_EXT.plastique, 0.006));
  partie('ext-cabine', 'Cabine (carrosserie)', cab);
  partie('ext-toit-cabine', 'Pavillon de la cabine', peau(ptsCab, (a, b) => a.y > toit - 0.005 && b.y > toit - 0.005 && a.x < 0 && b.x < 0));

  // ---------- Intérieur de cabine : sièges pivotés, planche de bord, volant ----------
  const interieur = new THREE.Group();
  interieur.add(bloc([xAvant + 0.9, 0], [-demi + 0.05, demi - 0.05], [-0.03, 0], MAT_EXT.solCabine, 0.005));
  interieur.add(siege(-0.72, 0.5, 0), siege(-0.72, -0.5, 0));
  interieur.add(bloc([xAvant + 0.62, xAvant + 1.15], [-demi + 0.06, demi - 0.06], [0.6, 1.0], MAT_EXT.planche, 0.08));
  interieur.add(bloc([xAvant + 0.9, xAvant + 1.25], [-0.15, 0.15], [0.05, 0.6], MAT_EXT.planche, 0.05)); // console
  const volant = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.018, 10, 36), MAT_EXT.plastique);
  volant.position.set(xAvant + 1.28, 1.0, 0.5); volant.rotation.y = Math.PI / 2; volant.rotation.x = 0.35;
  interieur.add(volant);
  partie('cabine-sieges', 'Cabine : sièges pivotés et planche de bord', interieur);

  // ---------- Roues et châssis ----------
  const roues = new THREE.Group();
  for (const x of [xEssAV, xEssAR]) for (const sy of [-1, 1]) {
    const r = roue();
    r.position.set(x, Z_ROUE, sy * (demi - 0.135));
    roues.add(r);
  }
  roues.add(bloc([xEssAV - 0.3, xAR - 0.2], [-0.55, 0.55], [BAS - 0.02, BAS + 0.02], MAT_EXT.chassis, 0.01));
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
