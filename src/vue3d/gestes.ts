import * as THREE from 'three';

/**
 * Navigation tactile façon 3DEXPERIENCE :
 * - 1 doigt : orbite autour du point touché (ou regard libre en mode visite ; déplacement en vue 2D)
 * - 2 doigts : pincer = zoom vers le point, glisser = déplacement
 * - tap = sélection, double tap = centrer, appui long = menu
 * - souris : gauche orbite, droit / milieu déplacement, molette zoom vers le curseur
 */
export interface OptionsGestes {
  dom: HTMLElement;
  camera: () => THREE.Camera;
  /** Point 3D sous l'écran (coordonnées client), ou null. */
  viser: (cx: number, cy: number) => THREE.Vector3 | null;
  changement: () => void;
  tap: (cx: number, cy: number) => void;
  doubleTap: (cx: number, cy: number) => void;
  appuiLong: (cx: number, cy: number) => void;
  pivotVisible: (p: THREE.Vector3 | null) => void;
}

type Mode = 'orbite' | 'visite' | 'plan';

export class Gestes {
  mode: Mode = 'orbite';
  cible = new THREE.Vector3(1.8, 0.8, 0);
  private pts = new Map<number, { x: number; y: number; t0: number; x0: number; y0: number; bouton: number }>();
  private pivot = new THREE.Vector3();
  private dernierPinch = 0;
  private dernierMilieu = { x: 0, y: 0 };
  private dernierTap = 0;
  private timerLong = 0;
  private bouge = false;

  constructor(private o: OptionsGestes) {
    const d = o.dom;
    d.style.touchAction = 'none';
    d.addEventListener('pointerdown', e => this.down(e));
    d.addEventListener('pointermove', e => this.move(e));
    d.addEventListener('pointerup', e => this.up(e));
    d.addEventListener('pointercancel', e => this.up(e, true));
    d.addEventListener('wheel', e => this.molette(e), { passive: false });
    d.addEventListener('contextmenu', e => e.preventDefault());
  }

  private get cam() { return this.o.camera(); }

  private down(e: PointerEvent) {
    this.o.dom.setPointerCapture(e.pointerId);
    this.pts.set(e.pointerId, { x: e.clientX, y: e.clientY, t0: performance.now(), x0: e.clientX, y0: e.clientY, bouton: e.button });
    this.bouge = false;
    if (this.pts.size === 1) {
      const p = this.mode === 'visite' ? null : this.o.viser(e.clientX, e.clientY);
      this.pivot.copy(p ?? this.cible);
      clearTimeout(this.timerLong);
      this.timerLong = window.setTimeout(() => {
        if (!this.bouge && this.pts.size === 1) { this.pts.clear(); this.o.appuiLong(e.clientX, e.clientY); }
      }, 550);
    } else {
      clearTimeout(this.timerLong);
      const [a, b] = [...this.pts.values()];
      this.dernierPinch = Math.hypot(a.x - b.x, a.y - b.y);
      this.dernierMilieu = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const p = this.o.viser(this.dernierMilieu.x, this.dernierMilieu.y);
      if (p) this.pivot.copy(p);
    }
  }

  private move(e: PointerEvent) {
    const p = this.pts.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (Math.hypot(p.x - p.x0, p.y - p.y0) > 6) { this.bouge = true; clearTimeout(this.timerLong); }
    if (!this.bouge) return;
    if (this.pts.size === 1) {
      const panne = p.bouton === 1 || p.bouton === 2 || this.mode === 'plan';
      if (panne) this.deplacer(dx, dy);
      else this.orbiter(dx, dy);
      this.o.pivotVisible(this.mode === 'orbite' && !panne ? this.pivot : null);
    } else if (this.pts.size === 2) {
      const [a, b] = [...this.pts.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mil = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (this.dernierPinch > 0) this.zoomer(dist / this.dernierPinch, mil.x, mil.y);
      this.deplacer(mil.x - this.dernierMilieu.x, mil.y - this.dernierMilieu.y);
      this.dernierPinch = dist; this.dernierMilieu = mil;
    }
    this.o.changement();
  }

  private up(e: PointerEvent, annule = false) {
    const p = this.pts.get(e.pointerId);
    this.pts.delete(e.pointerId);
    clearTimeout(this.timerLong);
    this.o.pivotVisible(null);
    if (!p || annule || this.bouge || this.pts.size > 0) {
      if (this.pts.size === 1) { const [r] = [...this.pts.values()]; r.x0 = r.x; r.y0 = r.y; }
      return;
    }
    const t = performance.now();
    if (t - p.t0 > 500) return;
    if (t - this.dernierTap < 320) { this.dernierTap = 0; this.o.doubleTap(e.clientX, e.clientY); }
    else { this.dernierTap = t; this.o.tap(e.clientX, e.clientY); }
  }

  private molette(e: WheelEvent) {
    e.preventDefault();
    const f = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015));
    this.zoomer(f, e.clientX, e.clientY);
    this.o.changement();
  }

  /** Orbite (ou regard libre en visite) autour du pivot. */
  orbiter(dx: number, dy: number) {
    const cam = this.cam;
    const centre = this.mode === 'visite' ? cam.position.clone() : this.pivot;
    const k = this.mode === 'visite' ? 0.004 : 0.006;
    const haut = new THREE.Vector3(0, 1, 0);
    const qYaw = new THREE.Quaternion().setFromAxisAngle(haut, -dx * k);
    const droite = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
    const qPitch = new THREE.Quaternion().setFromAxisAngle(droite, -dy * k);
    const q = qYaw.multiply(qPitch);
    const nouvelleQ = cam.quaternion.clone().premultiply(q);
    const vue = new THREE.Vector3(0, 0, -1).applyQuaternion(nouvelleQ);
    if (Math.abs(vue.y) > 0.995) return; // évite de basculer au-delà de la verticale
    cam.position.sub(centre).applyQuaternion(q).add(centre);
    cam.quaternion.copy(nouvelleQ);
    this.cible.sub(centre).applyQuaternion(q).add(centre);
  }

  /** Déplacement parallèle à l'écran (ou marche avant / latérale en visite). */
  deplacer(dx: number, dy: number) {
    const cam = this.cam;
    const h = this.o.dom.clientHeight || 1;
    let parPixel: number;
    if (cam instanceof THREE.OrthographicCamera) parPixel = (cam.top - cam.bottom) / cam.zoom / h;
    else {
      const pc = cam as THREE.PerspectiveCamera;
      const dist = this.mode === 'visite' ? 1.5 : cam.position.distanceTo(this.pivot);
      parPixel = (2 * Math.tan(THREE.MathUtils.degToRad(pc.fov / 2)) * dist) / h;
    }
    const droite = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
    let haut = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
    if (this.mode === 'visite') {
      // en visite : glisser vers le haut = avancer, sur le plancher
      haut = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion).setY(0).normalize().negate();
    }
    const v = droite.multiplyScalar(-dx * parPixel).add(haut.multiplyScalar(dy * parPixel));
    cam.position.add(v);
    this.cible.add(v);
  }

  /** Zoom vers le point visé sous (cx, cy). f > 1 rapproche. */
  zoomer(f: number, cx: number, cy: number) {
    const cam = this.cam;
    if (cam instanceof THREE.OrthographicCamera) {
      const avant = this.ecranVersMonde(cx, cy);
      cam.zoom = THREE.MathUtils.clamp(cam.zoom * f, 0.05, 60);
      cam.updateProjectionMatrix();
      const apres = this.ecranVersMonde(cx, cy);
      cam.position.add(avant.sub(apres));
      return;
    }
    if (this.mode === 'visite') {
      const pc = cam as THREE.PerspectiveCamera;
      pc.fov = THREE.MathUtils.clamp(pc.fov / f, 25, 100);
      pc.updateProjectionMatrix();
      return;
    }
    const p = this.o.viser(cx, cy) ?? this.cible;
    const v = p.clone().sub(cam.position);
    const d = v.length();
    const nd = THREE.MathUtils.clamp(d / f, 0.08, 40);
    cam.position.add(v.normalize().multiplyScalar(d - nd));
  }

  private ecranVersMonde(cx: number, cy: number): THREE.Vector3 {
    const r = this.o.dom.getBoundingClientRect();
    const v = new THREE.Vector3(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1, 0);
    return v.unproject(this.cam);
  }
}
