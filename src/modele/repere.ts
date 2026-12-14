import type { Vec3 } from './types';

/**
 * Conversion du repère van (X arrière, Y gauche, Z haut, mm)
 * vers le repère Three.js (y vers le haut, mètres).
 * La permutation (x=X, y=Z, z=Y) transforme ce trièdre indirect en trièdre direct.
 */
export const MM = 0.001;

export function versThree([X, Y, Z]: Vec3): [number, number, number] {
  return [X * MM, Z * MM, Y * MM];
}

export function depuisThree(x: number, y: number, z: number): Vec3 {
  return [x / MM, z / MM, y / MM];
}

/** Centre d'une boîte définie par son coin minimal et ses dimensions. */
export function centre(pos: Vec3, dims: Vec3): Vec3 {
  return [pos[0] + dims[0] / 2, pos[1] + dims[1] / 2, pos[2] + dims[2] / 2];
}
