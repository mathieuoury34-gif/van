import * as THREE from 'three';
import { MM, depuisThree, versThree } from '../modele/repere';
import type { Projet, Vec3 } from '../modele/types';
import { construireCaisse, type PartieCaisse } from './caisse';
import { Gestes } from './gestes';
import { materiauxEmissifs } from './materiaux';
import { construireObjet } from './objets';

export type Ambiance = 'jour' | 'soir' | 'nuit' | 'cinema';
export type Vue = 'iso' | 'dessus' | 'dessous' | 'avant' | 'arriere' | 'gauche' | 'droite';

export interface EvenementsScene {
  selection: (id: string | null) => void;
  menu: (id: string | null, cx: number, cy: number) => void;
  mesure: (texte: string | null) => void;
}

export class Scene3D {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly persp: THREE.PerspectiveCamera;
  readonly ortho: THREE.OrthographicCamera;
  camera: THREE.Camera;
  readonly gestes: Gestes;
  readonly objets = new Map<string, THREE.Object3D>();
  parties: PartieCaisse[] = [];
  private racine = new THREE.Group();
  private aretes = new THREE.Group();
  private lumieresJour = new THREE.Group();
  private lumieresSoir = new THREE.Group();
  private lumieresNuit = new THREE.Group();
  private lumieresCinema = new THREE.Group();
  private surbrillance: THREE.BoxHelper | null = null;
  private pivot: THREE.Mesh;
  private aRendre = true;
  private anim: ((t: number) => boolean) | null = null;
  private ray = new THREE.Raycaster();
  private coupe = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 100);
  modeMesure = false;
  private pointsMesure: THREE.Vector3[] = [];
  private traitMesure = new THREE.Group();
  selectionId: string | null = null;

  constructor(private conteneur: HTMLElement, private projet: Projet, private ev: EvenementsScene) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.localClippingEnabled = true;
    conteneur.appendChild(this.renderer.domElement);
    this.persp = new THREE.PerspectiveCamera(50, 1, 0.02, 200);
    this.ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 100);
    this.camera = this.persp;
    this.scene.background = new THREE.Color('#e9edf1');
    this.scene.add(this.racine, this.aretes, this.traitMesure);
    this.aretes.visible = false;
    this.pivot = new THREE.Mesh(new THREE.SphereGeometry(0.018, 16, 12), new THREE.MeshBasicMaterial({ color: '#e0453a', depthTest: false }));
    this.pivot.renderOrder = 999; this.pivot.visible = false;
    this.scene.add(this.pivot);
    this.construire();
    this.lumieres();
    this.gestes = new Gestes({
      dom: this.renderer.domElement,
      camera: () => this.camera,
      viser: (x, y) => this.viser(x, y)?.point ?? null,
      changement: () => this.rendre(),
      tap: (x, y) => this.tap(x, y),
      doubleTap: (x, y) => { const h = this.viser(x, y); if (h) { this.selectionner(h.id); this.centrerSur(h.id); } },
      appuiLong: (x, y) => { const h = this.viser(x, y); if (h) this.selectionner(h.id); this.ev.menu(h?.id ?? null, x, y); },
      pivotVisible: p => { this.pivot.visible = !!p; if (p) this.pivot.position.copy(p); },
    });
    new ResizeObserver(() => this.redimensionner()).observe(conteneur);
    this.redimensionner();
    this.vue('iso', false);
    this.ambiance('jour');
    const boucle = (t: number) => {
      if (this.anim && !this.anim(t)) this.anim = null;
      if (this.aRendre || this.anim) { this.renderer.render(this.scene, this.camera); this.aRendre = false; this.apresRendu?.(); }
      requestAnimationFrame(boucle);
    };
    requestAnimationFrame(boucle);
  }

  apresRendu?: () => void;

  rendre() { this.aRendre = true; }

  private construire() {
    const { porteur, couches } = this.projet;
    this.parties = construireCaisse(porteur, couches.paroi, couches.sol, couches.plafond);
    for (const p of this.parties) {
      p.objet.visible = p.visible;
      this.racine.add(p.objet);
      this.objets.set(p.id, p.objet);
    }
    for (const o of this.projet.objets) {
      const obj = construireObjet(o);
      if (!obj) continue;
      this.racine.add(obj);
      this.objets.set(o.id, obj);
    }
    // Arêtes pour le style « plan »
    this.racine.traverse(c => {
      if (!(c instanceof THREE.Mesh) || c.userData.nonSelectionnable) return;
      const l = new THREE.LineSegments(new THREE.EdgesGeometry(c.geometry, 25), new THREE.LineBasicMaterial({ color: '#1b2430' }));
      l.matrixAutoUpdate = false;
      c.updateWorldMatrix(true, false);
      l.matrix.copy(c.matrixWorld);
      l.userData.source = c;
      this.aretes.add(l);
    });
  }

  private lumieres() {
    const ciel = new THREE.HemisphereLight('#ffffff', '#8d8577', 1.6);
    const soleil = new THREE.DirectionalLight('#fff6e8', 2.2);
    soleil.position.set(-3, 6, -4);
    const remplissage = new THREE.DirectionalLight('#dfe8ff', 0.8);
    remplissage.position.set(5, 3, 4);
    this.lumieresJour.add(ciel, soleil, remplissage);
    // Soir : sources réelles aux spots et corniches
    this.lumieresSoir.add(new THREE.HemisphereLight('#2a3550', '#120d08', 0.25));
    for (const o of this.projet.objets) {
      if (!o.lumiere || !o.pos || !o.dims) continue;
      const c = versThree([o.pos[0] + o.dims[0] / 2, o.pos[1] + o.dims[1] / 2, o.pos[2] + o.dims[2] / 2]);
      const couleur = new THREE.Color().setHSL(o.lumiere.K < 2200 ? 0.08 : 0.1, o.lumiere.K < 2200 ? 1 : 0.55, 0.62);
      if (o.forme === 'spot') {
        // intensité en candelas : flux réparti dans le cône (demi-angle 60°, angle solide π sr)
        const s = new THREE.SpotLight(couleur, o.lumiere.lm / (2 * Math.PI), 5, Math.PI / 3, 0.7, 2);
        s.position.set(...c);
        s.target.position.set(c[0], c[1] - 1, c[2]);
        (o.categorie === 'eclairage' && o.lumiere.K < 2200 ? this.lumieresNuit : this.lumieresSoir).add(s, s.target);
      } else {
        const l = new THREE.PointLight(couleur, o.lumiere.lm / (2 * Math.PI), 4, 2);
        l.position.set(...c);
        (o.lumiere.K < 2200 ? this.lumieresNuit : this.lumieresSoir).add(l);
      }
    }
    this.lumieresNuit.add(new THREE.HemisphereLight('#1a2238', '#0a0705', 0.12));
    // Cinéma : faisceau du projecteur vers la toile
    const pr = this.projet.objets.find(o => o.id === 'projecteur');
    const toile = this.projet.objets.find(o => o.id === 'toile');
    this.lumieresCinema.add(new THREE.HemisphereLight('#1a2238', '#0a0705', 0.15));
    if (pr?.pos && pr.dims && toile?.pos && toile.dims) {
      const c = versThree([pr.pos[0], pr.pos[1] + pr.dims[1] / 2, pr.pos[2] + pr.dims[2] / 2]);
      const t = versThree([toile.pos[0] + 20, toile.pos[1] + toile.dims[1] / 2, toile.pos[2] + toile.dims[2] / 2]);
      const s = new THREE.SpotLight('#cfe0ff', 40, 5, Math.atan((toile.dims[1] / 2) / (pr.pos[0] - toile.pos[0])) * 1.05, 0.2, 2);
      s.position.set(...c); s.target.position.set(...t);
      this.lumieresCinema.add(s, s.target);
    }
    this.scene.add(this.lumieresJour, this.lumieresSoir, this.lumieresNuit, this.lumieresCinema);
  }

  ambiance(a: Ambiance) {
    this.lumieresJour.visible = a === 'jour';
    this.lumieresSoir.visible = a === 'soir';
    this.lumieresNuit.visible = a === 'nuit' || a === 'soir';
    this.lumieresCinema.visible = a === 'cinema';
    const [led, ambre] = materiauxEmissifs();
    led.emissiveIntensity = a === 'soir' ? 3 : 0.2;
    ambre.emissiveIntensity = a === 'soir' || a === 'nuit' ? 3 : 0.2;
    this.scene.background = new THREE.Color(a === 'jour' ? '#e9edf1' : '#0b0e14');
    const route = this.scene.getObjectByName('route');
    if (route) route.visible = a === 'jour';
    this.renderer.toneMappingExposure = a === 'jour' ? 1 : 1.2;
    this.rendre();
  }

  private redimensionner() {
    const w = this.conteneur.clientWidth, h = this.conteneur.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.persp.aspect = w / h;
    this.persp.updateProjectionMatrix();
    const demi = 2.4;
    this.ortho.left = -demi * w / h; this.ortho.right = demi * w / h;
    this.ortho.top = demi; this.ortho.bottom = -demi;
    this.ortho.updateProjectionMatrix();
    this.rendre();
  }

  /** Objet sélectionnable sous (cx, cy). */
  viser(cx: number, cy: number): { id: string; point: THREE.Vector3 } | null {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), this.camera);
    const plans = this.renderer.clippingPlanes;
    for (const h of this.ray.intersectObject(this.racine, true)) {
      if (h.object.userData.nonSelectionnable || !visibleDansArbre(h.object)) continue;
      if (plans.length && plans.some(p => p.distanceToPoint(h.point) < 0)) continue;
      const m = h.object as THREE.Mesh;
      const mat = m.material as THREE.Material;
      if (mat.transparent && mat.opacity < 0.3) continue;
      return { id: h.object.userData.objetId, point: h.point };
    }
    return null;
  }

  private tap(cx: number, cy: number) {
    const h = this.viser(cx, cy);
    if (this.modeMesure) {
      if (h) this.ajouterPointMesure(h.point);
      return;
    }
    this.selectionner(h?.id ?? null);
  }

  selectionner(id: string | null) {
    this.selectionId = id;
    if (this.surbrillance) { this.scene.remove(this.surbrillance); this.surbrillance.dispose(); this.surbrillance = null; }
    const o = id ? this.objets.get(id) : null;
    if (o) {
      this.surbrillance = new THREE.BoxHelper(o, '#e0453a');
      (this.surbrillance.material as THREE.LineBasicMaterial).depthTest = false;
      this.surbrillance.renderOrder = 998;
      this.scene.add(this.surbrillance);
    }
    this.ev.selection(id);
    this.rendre();
  }

  // ---------- Mesure ----------
  private ajouterPointMesure(p: THREE.Vector3) {
    if (this.pointsMesure.length >= 2) { this.pointsMesure = []; this.traitMesure.clear(); }
    this.pointsMesure.push(p.clone());
    const pt = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 8), new THREE.MeshBasicMaterial({ color: '#e0453a', depthTest: false }));
    pt.position.copy(p); pt.renderOrder = 999;
    this.traitMesure.add(pt);
    if (this.pointsMesure.length === 2) {
      const [a, b] = this.pointsMesure;
      const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.LineBasicMaterial({ color: '#e0453a', depthTest: false }));
      l.renderOrder = 999;
      this.traitMesure.add(l);
      const va = depuisThree(a.x, a.y, a.z), vb = depuisThree(b.x, b.y, b.z);
      const d = [0, 1, 2].map(i => Math.abs(vb[i] - va[i]));
      this.ev.mesure(`${Math.round(a.distanceTo(b) / MM)} mm  (ΔX ${Math.round(d[0])}, ΔY ${Math.round(d[1])}, ΔZ ${Math.round(d[2])})`);
    } else this.ev.mesure('Touchez le second point');
    this.rendre();
  }

  basculerMesure(actif: boolean) {
    this.modeMesure = actif;
    this.pointsMesure = []; this.traitMesure.clear();
    this.ev.mesure(actif ? 'Touchez le premier point' : null);
    this.rendre();
  }

  // ---------- Visibilité ----------
  afficher(id: string, visible: boolean) {
    const o = this.objets.get(id);
    if (o) o.visible = visible;
    this.majAretes();
    this.rendre();
  }

  majAretes() {
    for (const l of this.aretes.children) l.visible = visibleDansArbre(l.userData.source as THREE.Object3D);
  }

  stylePlan(actif: boolean) {
    this.aretes.visible = actif;
    this.majAretes();
    this.rendre();
  }

  // ---------- Coupe ----------
  definirCoupe(axe: 'aucune' | 'X' | 'Y' | 'Z', valeurMm: number) {
    if (axe === 'aucune') { this.renderer.clippingPlanes = []; this.rendre(); return; }
    // On garde la partie « avant / droite / basse » ; normale orientée vers la partie conservée.
    const n = axe === 'X' ? new THREE.Vector3(-1, 0, 0) : axe === 'Y' ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, -1, 0);
    this.coupe.set(n, valeurMm * MM);
    this.renderer.clippingPlanes = [this.coupe];
    this.rendre();
  }

  // ---------- Caméras et vues ----------
  private centreVan(): THREE.Vector3 {
    const p = this.projet.porteur;
    return new THREE.Vector3(...versThree([p.Lpl / 2 - 300, 0, p.Hint / 2]));
  }

  vue(v: Vue, animer = true) {
    const c = this.centreVan();
    const d = 6.5;
    const dirs: Record<Vue, [number, number, number]> = {
      iso: [0.35, 0.55, -0.75], dessus: [0, 1, 0], dessous: [0, -1, 0],
      avant: [-1, 0, 0], arriere: [1, 0, 0], gauche: [0, 0, 1], droite: [0, 0, -1],
    };
    const dir = new THREE.Vector3(...dirs[v]).normalize();
    const pos = c.clone().add(dir.multiplyScalar(d));
    const haut = v === 'dessus' ? new THREE.Vector3(0, 0, 1) : v === 'dessous' ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0);
    this.allerA(pos, c, haut, animer);
  }

  allerA(pos: THREE.Vector3, cible: THREE.Vector3, haut = new THREE.Vector3(0, 1, 0), animer = true) {
    const cam = this.camera;
    const m = new THREE.Matrix4().lookAt(pos, cible, haut);
    const qFin = new THREE.Quaternion().setFromRotationMatrix(m);
    this.gestes.cible.copy(cible);
    if (!animer) { cam.position.copy(pos); cam.quaternion.copy(qFin); this.rendre(); return; }
    const p0 = cam.position.clone(), q0 = cam.quaternion.clone();
    let t0 = -1;
    this.anim = t => {
      if (t0 < 0) t0 = t;
      const k = Math.min(1, (t - t0) / 450), e = k * k * (3 - 2 * k);
      cam.position.lerpVectors(p0, pos, e);
      cam.quaternion.slerpQuaternions(q0, qFin, e);
      return k < 1;
    };
  }

  centrerSur(id: string) {
    const o = this.objets.get(id);
    if (!o) return;
    const b = new THREE.Box3().setFromObject(o);
    const c = b.getCenter(new THREE.Vector3());
    const r = Math.max(b.getSize(new THREE.Vector3()).length() / 2, 0.15);
    if (this.camera instanceof THREE.OrthographicCamera) {
      const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
      this.allerA(c.clone().sub(dir.multiplyScalar(10)), c, new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion));
      this.camera.zoom = THREE.MathUtils.clamp(2.5 / r, 0.2, 40); this.camera.updateProjectionMatrix();
      return;
    }
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    const dist = r / Math.sin(THREE.MathUtils.degToRad(this.persp.fov / 2)) * 1.2;
    this.allerA(c.clone().sub(dir.multiplyScalar(dist)), c);
  }

  /** Bascule perspective / orthographique (vues 2D). */
  plan(actif: boolean, v: Vue = 'dessus') {
    this.gestes.mode = actif ? 'plan' : 'orbite';
    this.camera = actif ? this.ortho : this.persp;
    this.ortho.zoom = 1; this.ortho.updateProjectionMatrix();
    this.vue(actif ? v : 'iso', false);
    this.rendre();
  }

  /** Visite à hauteur d'yeux (mm au-dessus du sol fini). */
  visite(actif: boolean, yeux = 1700) {
    this.gestes.mode = actif ? 'visite' : 'orbite';
    this.camera = this.persp;
    if (!actif) { this.persp.fov = 50; this.persp.updateProjectionMatrix(); this.vue('iso'); return; }
    this.persp.fov = 75; this.persp.updateProjectionMatrix();
    const z = this.projet.couches.sol + yeux;
    const pos = new THREE.Vector3(...versThree([500, -250, z]));
    const cible = new THREE.Vector3(...versThree([3000, 0, z - 250]));
    this.allerA(pos, cible);
  }

  /** Point de vue dans le repère van (pour l'affichage). */
  positionCamera(): Vec3 {
    const p = this.camera.position;
    return depuisThree(p.x, p.y, p.z);
  }
}

function visibleDansArbre(o: THREE.Object3D): boolean {
  for (let c: THREE.Object3D | null = o; c; c = c.parent) if (!c.visible) return false;
  return true;
}
