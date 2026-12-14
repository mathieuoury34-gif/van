import * as THREE from 'three';
import { MM, versThree } from '../modele/repere';
import type { Porteur } from '../modele/types';
import { materiau } from './materiaux';
import { boite } from './objets';

/**
 * Caisse du fourgon générée à partir des cotes du porteur.
 * Profil intérieur de tôle (demi-largeur selon Z), estimé pour le Ducato X290 : parois en dépouille.
 */
export function profilTole(p: Porteur): [number, number][] {
  const d = p.lmax / 2, H = p.Hint;
  // [Y, Z] du côté gauche, du plancher vers le haut
  return [[d, 0], [d, H * 0.55], [d - 25, H * 0.75], [d - 90, H * 0.92], [d - 230, H]];
}

/** Bande extrudée le long de X à partir d'une polyligne (Y, Z) et d'une épaisseur vers l'intérieur. */
function bande(points: [number, number][], ep: number, x0: number, x1: number, mat: THREE.Material): THREE.Mesh {
  const cy = 0, cz = 900; // centre approximatif du profil, pour orienter l'épaisseur vers l'intérieur
  const interieur = points.map(([y, z]) => {
    const vy = cy - y, vz = cz - z, n = Math.hypot(vy, vz) || 1;
    return [y + (vy / n) * ep, z + (vz / n) * ep] as [number, number];
  });
  const contour = [...points, ...interieur.reverse()];
  const s = new THREE.Shape(contour.map(([y, z]) => new THREE.Vector2(y * MM, z * MM)));
  const g = new THREE.ExtrudeGeometry(s, { depth: (x1 - x0) * MM, bevelEnabled: false });
  // Forme dans le plan (Y, Z) extrudée selon X : (sx, sy, sz) -> three (x = sz, y = sy, z = sx)
  g.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1));
  g.translate(x0 * MM, 0, 0);
  g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}

export interface PartieCaisse { id: string; nom: string; objet: THREE.Object3D; visible: boolean }

export function construireCaisse(p: Porteur, paroi: number, sol: number, plafond: number): PartieCaisse[] {
  const tole = materiau('tole'), lambris = materiau('lambris');
  const prof = profilTole(p);
  const gauche = prof.slice(0, 4);
  const droite = gauche.map(([y, z]) => [-y, z] as [number, number]);
  const toit: [number, number][] = [prof[3], prof[4], [-prof[4][0], prof[4][1]], [-prof[3][0], prof[3][1]]];
  const parts: PartieCaisse[] = [];
  const grp = (id: string, nom: string, visible: boolean, ...enfants: THREE.Object3D[]) => {
    const g = new THREE.Group();
    g.add(...enfants);
    g.name = id;
    g.traverse(c => { c.userData.objetId = id; });
    parts.push({ id, nom, objet: g, visible });
  };
  const L = p.Lpl;
  const hab = (pts: [number, number][]) => pts.map(([y, z]) => {
    const vy = -y, vz = 900 - z, n = Math.hypot(vy, vz) || 1;
    return [y + (vy / n) * (paroi - 12), z + (vz / n) * (paroi - 12)] as [number, number];
  });
  grp('caisse-paroi-gauche', 'Paroi gauche (tôle + lambris)', true,
    bande(gauche, 1.5, 0, L, tole), bande(hab(gauche).map(([y, z]) => [y, Math.max(z, sol)] as [number, number]), 12, 0, L, lambris));
  grp('caisse-paroi-droite', 'Paroi droite, porte coulissante (tôle + lambris)', false,
    bande(droite, 1.5, 0, L, tole), bande(hab(droite).map(([y, z]) => [y, Math.max(z, sol)] as [number, number]), 12, 0, L, lambris));
  grp('caisse-pavillon', 'Pavillon (tôle + lambris)', false,
    bande(toit, 1.5, 0, L, tole), boite([0, -p.lmax / 2 + 140, plafond], [L, p.lmax - 280, 12], lambris));
  grp('caisse-plancher', 'Plancher tôle', true, boite([0, -p.lmax / 2, -1.5], [L, p.lmax, 1.5], tole));
  // Passages de roue
  const [xr0, xr1] = p.passageRoue.X, hR = p.passageRoue.Z, dPdR = p.lPdR / 2;
  grp('caisse-passages-roue', 'Passages de roue', true,
    boite([xr0, dPdR, 0], [xr1 - xr0, p.lmax / 2 - dPdR, hR], tole),
    boite([xr0, -p.lmax / 2, 0], [xr1 - xr0, p.lmax / 2 - dPdR, hR], tole));
  // Portes arrière vitrées
  const [la, ha] = p.porteAR;
  const portes = new THREE.Group();
  portes.add(boite([L, -p.lmax / 2, 0], [40, p.lmax, p.Hint], tole));
  portes.add(boite([L - 1, -la / 2 + 120, ha * 0.55], [42, la / 2 - 160, ha * 0.33], materiau('vitre')));
  portes.add(boite([L - 1, 40, ha * 0.55], [42, la / 2 - 160, ha * 0.33], materiau('vitre')));
  grp('caisse-portes-ar', 'Portes arrière vitrées', true, portes);
  grp('caisse-carrosserie', 'Carrosserie extérieure et cabine (fantôme)', true, carrosserie(p));
  return parts;
}

/** Silhouette extérieure simplifiée (cabine, roues) pour situer l'aménagement. */
function carrosserie(p: Porteur): THREE.Object3D {
  const g = new THREE.Group();
  const mat = materiau('carrosserie');
  const sol = -560; // hauteur du plancher au-dessus de la route ≈ 560 mm [E]
  const avant = p.essieuAV_X - 948; // porte-à-faux avant ≈ 948 mm [E]
  const toit = p.Hint + 40;
  const prof: [number, number][] = [
    [p.Lpl + 60, -380], [p.Lpl + 60, toit], [-850, toit], [-1650, 1150], [avant + 120, 820], [avant, 600], [avant, -380],
  ];
  const s = new THREE.Shape(prof.map(([x, z]) => new THREE.Vector2(x * MM, z * MM)));
  const lh = p.lmax + 120;
  const geo = new THREE.ExtrudeGeometry(s, { depth: lh * MM, bevelEnabled: false });
  geo.translate(0, 0, -lh / 2 * MM);
  g.add(new THREE.Mesh(geo, mat));
  // Roues 215/70 R15 ≈ Ø 680
  const pneu = materiau('pneu');
  const r = 340, zc = sol + r, voie = 1790;
  for (const x of [p.essieuAV_X, p.essieuAR_X]) for (const s2 of [-1, 1]) {
    const roue = new THREE.Mesh(new THREE.CylinderGeometry(r * MM, r * MM, 215 * MM, 32), pneu);
    roue.rotation.x = Math.PI / 2;
    roue.position.set(...versThree([x, s2 * voie / 2, zc]));
    g.add(roue);
  }
  // Sol (route) discret
  const route = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), new THREE.MeshStandardMaterial({ color: '#cfd3d6', roughness: 1 }));
  route.rotation.x = -Math.PI / 2;
  route.position.set(1, sol * MM - 0.001, 0);
  route.name = 'route';
  route.userData.nonSelectionnable = true;
  g.add(route);
  return g;
}
