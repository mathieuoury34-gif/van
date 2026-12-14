import * as THREE from 'three';

/** Texture de veinage générée (pas d'image à charger). */
function veinage(base: string, veine: string, lignes = 70): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = veine; g.globalAlpha = 0.18;
  for (let i = 0; i < lignes; i++) {
    const y = Math.random() * 256;
    g.lineWidth = 0.5 + Math.random() * 1.5;
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + Math.sin(x / 40 + i) * 3);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const cache = new Map<string, THREE.Material>();

const DEFS: Record<string, () => THREE.Material> = {
  'cp-bouleau': () => new THREE.MeshStandardMaterial({ map: veinage('#e3cfa8', '#8a6a3f'), roughness: 0.75 }),
  'bois': () => new THREE.MeshStandardMaterial({ map: veinage('#d7b98a', '#7d5b33'), roughness: 0.8 }),
  'lambris': () => new THREE.MeshStandardMaterial({ map: veinage('#dcc08f', '#8b6535', 120), roughness: 0.8, side: THREE.DoubleSide }),
  'chene': () => new THREE.MeshStandardMaterial({ map: veinage('#b98b56', '#5a3a1c', 90), roughness: 0.55 }),
  'vinyle-bois': () => new THREE.MeshStandardMaterial({ map: veinage('#a77d52', '#4d3218', 50), roughness: 0.6 }),
  'tissu-terracotta': () => new THREE.MeshStandardMaterial({ color: '#c0643f', roughness: 0.95 }),
  'blanc-tissu': () => new THREE.MeshStandardMaterial({ color: '#f1ede4', roughness: 0.95 }),
  'tole': () => new THREE.MeshStandardMaterial({ color: '#e9ecef', roughness: 0.45, metalness: 0.2, side: THREE.DoubleSide }),
  'carrosserie': () => new THREE.MeshStandardMaterial({ color: '#f4f6f8', roughness: 0.3, metalness: 0.3, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
  'pneu': () => new THREE.MeshStandardMaterial({ color: '#1d1f22', roughness: 0.9 }),
  'inox': () => new THREE.MeshStandardMaterial({ color: '#c9ced3', roughness: 0.25, metalness: 0.9 }),
  'alu': () => new THREE.MeshStandardMaterial({ color: '#b8bec5', roughness: 0.35, metalness: 0.8 }),
  'laiton': () => new THREE.MeshStandardMaterial({ color: '#c9a55c', roughness: 0.35, metalness: 0.8 }),
  'vitre': () => new THREE.MeshStandardMaterial({ color: '#7fb3d5', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.35, depthWrite: false }),
  'toile': () => new THREE.MeshStandardMaterial({ color: '#f7f7f5', roughness: 0.9, side: THREE.DoubleSide }),
  'led': () => new THREE.MeshStandardMaterial({ color: '#fff4dc', emissive: '#ffd9a0', emissiveIntensity: 0.2 }),
  'led-ambre': () => new THREE.MeshStandardMaterial({ color: '#ffb347', emissive: '#ff8c1a', emissiveIntensity: 0.2 }),
  'noir': () => new THREE.MeshStandardMaterial({ color: '#25272b', roughness: 0.6 }),
  'gris': () => new THREE.MeshStandardMaterial({ color: '#7d848c', roughness: 0.6 }),
  'blanc': () => new THREE.MeshStandardMaterial({ color: '#f5f5f2', roughness: 0.5 }),
  'bleu': () => new THREE.MeshStandardMaterial({ color: '#2b5fae', roughness: 0.5 }),
  'rouge': () => new THREE.MeshStandardMaterial({ color: '#c62828', roughness: 0.4 }),
  'poignee': () => new THREE.MeshStandardMaterial({ color: '#3b2a1a', roughness: 0.9 }),
};

export function materiau(nom: string | undefined, couleurSecours = '#bbbbbb'): THREE.Material {
  const cle = nom && DEFS[nom] ? nom : `couleur:${couleurSecours}`;
  let m = cache.get(cle);
  if (!m) {
    m = nom && DEFS[nom] ? DEFS[nom]() : new THREE.MeshStandardMaterial({ color: couleurSecours, roughness: 0.6 });
    cache.set(cle, m);
  }
  return m;
}

/** Matériaux émissifs pilotés par l'ambiance lumineuse. */
export function materiauxEmissifs(): THREE.MeshStandardMaterial[] {
  return ['led', 'led-ambre'].map(n => materiau(n) as THREE.MeshStandardMaterial);
}
