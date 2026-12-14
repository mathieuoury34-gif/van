import * as THREE from 'three';

/**
 * Matières procédurales (aucune image à télécharger) : chêne clair, parquet, lambris, tissus.
 * Les textures sont dessinées une fois dans un canvas et répétées à l'échelle réelle
 * (les UV des boîtes sont en mètres divisés par `TUILE`).
 */
export const TUILE = 0.8; // une texture couvre 0,8 m

let graine = 7;
const alea = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);

function canvas(n = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = c.height = n;
  return [c, c.getContext('2d')!];
}

function texture(c: HTMLCanvasElement, couleur = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (couleur) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Veinage de chêne : fibres longues ondulées, maillure (rayons médullaires) et légères variations de teinte. */
function dessinerChene(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, base: [number, number, number], contraste = 1) {
  const [r, v, b] = base;
  const grad = g.createLinearGradient(x, y, x, y + h);
  for (let i = 0; i <= 6; i++) {
    const k = 1 + (alea() - 0.5) * 0.08;
    grad.addColorStop(i / 6, `rgb(${r * k | 0},${v * k | 0},${b * k | 0})`);
  }
  g.fillStyle = grad; g.fillRect(x, y, w, h);
  // Fibres
  const n = Math.round(h / 2.2);
  for (let i = 0; i < n; i++) {
    const yy = y + alea() * h, amp = 1 + alea() * 4, per = 60 + alea() * 200, ph = alea() * 6;
    const fonce = alea() < 0.25;
    g.strokeStyle = fonce ? `rgba(70,42,18,${0.22 * contraste})` : `rgba(90,58,28,${0.08 * contraste})`;
    g.lineWidth = fonce ? 0.6 + alea() * 1.4 : 0.4 + alea();
    g.beginPath(); g.moveTo(x, yy);
    for (let xx = 0; xx <= w; xx += 8) g.lineTo(x + xx, yy + Math.sin(xx / per + ph) * amp);
    g.stroke();
  }
  // Maillure : petites taches claires allongées, typiques du chêne
  for (let i = 0; i < (w * h) / 900; i++) {
    g.fillStyle = `rgba(255,240,215,${0.1 + alea() * 0.12})`;
    const lx = 4 + alea() * 16;
    g.fillRect(x + alea() * w, y + alea() * h, lx, 0.8 + alea() * 1.2);
  }
  // Pores
  for (let i = 0; i < (w * h) / 60; i++) {
    g.fillStyle = `rgba(60,35,15,${0.05 + alea() * 0.1})`;
    g.fillRect(x + alea() * w, y + alea() * h, 1 + alea() * 3, 0.6);
  }
}

function chene(base: [number, number, number], contraste = 1): THREE.CanvasTexture {
  const [c, g] = canvas(1024);
  dessinerChene(g, 0, 0, 1024, 1024, base, contraste);
  return texture(c);
}

/** Lames (parquet ou lambris) : largeur de lame en fraction de la tuile, joints sombres, aboutages décalés. */
function lames(base: [number, number, number], nbLames: number, joint: string, aboutages = true): THREE.CanvasTexture {
  const [c, g] = canvas(1024);
  const hL = 1024 / nbLames;
  for (let i = 0; i < nbLames; i++) {
    let x = -alea() * 600;
    while (x < 1024) {
      const l = aboutages ? 380 + alea() * 500 : 2048;
      const k = 1 + (alea() - 0.5) * 0.16;
      dessinerChene(g, Math.max(0, x), i * hL, Math.min(l, 1024 - Math.max(0, x)), hL, [base[0] * k, base[1] * k, base[2] * k]);
      g.fillStyle = joint;
      if (x > 0) g.fillRect(x, i * hL, 2, hL);
      x += l;
    }
    g.fillStyle = joint; g.fillRect(0, i * hL, 1024, 2.5);
  }
  return texture(c);
}

/** Tissage : trame croisée fine et chinée. */
function tissu(base: [number, number, number], chine = 0.12): THREE.CanvasTexture {
  const [c, g] = canvas(256);
  const [r, v, b] = base;
  g.fillStyle = `rgb(${r},${v},${b})`; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) for (let x = 0; x < 256; x += 2) {
    const k = 1 + (alea() - 0.5) * chine + (((x + y) / 2) % 2 ? 0.04 : -0.04);
    g.fillStyle = `rgb(${Math.min(255, r * k) | 0},${Math.min(255, v * k) | 0},${Math.min(255, b * k) | 0})`;
    g.fillRect(x, y, 2, 2);
  }
  const t = texture(c);
  t.repeat.set(6, 6);
  return t;
}

const cache = new Map<string, THREE.Material>();

const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o);
const DEFS: Record<string, () => THREE.Material> = {
  // Meubles en contreplaqué plaqué chêne clair
  'cp-bouleau': () => std({ map: chene([222, 192, 148]), roughness: 0.62 }),
  'bois': () => std({ map: chene([205, 172, 126]), roughness: 0.7 }),
  'chene': () => std({ map: chene([196, 156, 106], 1.3), roughness: 0.45 }),
  'lambris': () => std({ map: lames([226, 199, 158], 9, 'rgba(90,60,30,0.55)', false), roughness: 0.75, side: THREE.DoubleSide }),
  'vinyle-bois': () => std({ map: lames([178, 136, 92], 5, 'rgba(50,30,14,0.7)'), roughness: 0.5 }),
  'tissu-terracotta': () => std({ map: tissu([178, 92, 62]), roughness: 0.95 }),
  'blanc-tissu': () => std({ map: tissu([238, 233, 222], 0.06), roughness: 0.95 }),
  'lin': () => std({ map: tissu([214, 204, 186], 0.1), roughness: 0.95 }),
  'tole': () => std({ color: '#e6e5e0', roughness: 0.45, metalness: 0.2, side: THREE.DoubleSide }),
  'pneu': () => std({ color: '#1d1f22', roughness: 0.9 }),
  'inox': () => std({ color: '#cdd1d5', roughness: 0.2, metalness: 0.95 }),
  'alu': () => std({ color: '#b8bec5', roughness: 0.3, metalness: 0.85 }),
  'laiton': () => std({ color: '#c9a55c', roughness: 0.3, metalness: 0.85 }),
  'vitre': () => new THREE.MeshPhysicalMaterial({ color: '#9cc3dc', roughness: 0.03, metalness: 0, transparent: true, opacity: 0.25, depthWrite: false }),
  'toile': () => std({ color: '#f7f7f5', roughness: 0.9, side: THREE.DoubleSide }),
  'led': () => std({ color: '#fff4dc', emissive: '#ffd9a0', emissiveIntensity: 0.15 }),
  'led-ambre': () => std({ color: '#ffd29a', emissive: '#f0a24e', emissiveIntensity: 0.15 }),
  'noir': () => std({ color: '#222326', roughness: 0.55 }),
  'chant-noir': () => std({ color: '#1c1c1e', roughness: 0.6 }),
  'gris': () => std({ color: '#7d848c', roughness: 0.6 }),
  'blanc': () => std({ color: '#f3f2ee', roughness: 0.45 }),
  'bleu': () => std({ color: '#2b5fae', roughness: 0.5 }),
  'rouge': () => std({ color: '#c62828', roughness: 0.4 }),
  'poignee': () => std({ color: '#1f1f21', roughness: 0.5, metalness: 0.3 }),
  'feuillage': () => std({ color: '#5f7d4a', roughness: 0.85 }),
  'ceramique': () => std({ color: '#efe9df', roughness: 0.35 }),
};

export function materiau(nom: string | undefined, couleurSecours = '#bbbbbb'): THREE.Material {
  const cle = nom && DEFS[nom] ? nom : `couleur:${couleurSecours}`;
  let m = cache.get(cle);
  if (!m) {
    m = nom && DEFS[nom] ? DEFS[nom]() : std({ color: couleurSecours, roughness: 0.6 });
    cache.set(cle, m);
  }
  return m;
}

/** Matériaux émissifs pilotés par l'ambiance lumineuse. */
export function materiauxEmissifs(): THREE.MeshStandardMaterial[] {
  return ['led', 'led-ambre'].map(n => materiau(n) as THREE.MeshStandardMaterial);
}

/** Matières souples, rendues en boîtes arrondies. */
export const SOUPLES = new Set(['tissu-terracotta', 'blanc-tissu', 'lin']);
