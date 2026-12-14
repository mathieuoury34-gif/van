import * as THREE from 'three';
import { MM, depuisThree, versThree } from '../modele/repere';
import type { Projet, Vec3 } from '../modele/types';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { construireCaisse, type PartieCaisse } from './caisse';
import { Gestes } from './gestes';
import { materiauxEmissifs } from './materiaux';
import { construireObjet } from './objets';
import { construireSol, construireVehicule } from './vehicule';

export type Ambiance = 'jour' | 'soir' | 'nuit' | 'cinema';
export type Vue = 'iso' | 'dessus' | 'dessous' | 'avant' | 'arriere' | 'gauche' | 'droite';
/** Vues en coupe du véhicule, comme une maquette dont on retire le toit, un flanc ou les portes. */
export type ModeVue = 'exterieur' | 'interieur' | 'arriere' | 'toit' | 'rayonsx';

/** Parties masquées par chaque mode de vue. */
const MASQUES: Record<ModeVue, string[]> = {
  exterieur: [],
  interieur: ['ext-toit', 'ext-toit-cabine', 'ext-flanc-droit'],
  toit: ['ext-toit', 'ext-toit-cabine', 'panneaux'],
  arriere: ['ext-arriere', 'caisse-portes-ar'],
  rayonsx: [],
};

export const COULEUR_FOND: Record<Ambiance, string> = { jour: '#efe8dc', soir: '#1a1c22', nuit: '#121318', cinema: '#0c0d10' };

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
  private composer: EffectComposer;
  private bloom: UnrealBloomPass;
  private bloomActif = false;
  private voulu = new Map<string, boolean>();
  private masques = new Set<string>();
  private fantome = new THREE.MeshStandardMaterial({ color: '#d9e2ea', transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide });
  modeVueActif: ModeVue = 'interieur';
  ambianceActive: Ambiance = 'jour';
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
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    conteneur.appendChild(this.renderer.domElement);
    RectAreaLightUniformsLib.init();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    this.persp = new THREE.PerspectiveCamera(50, 1, 0.04, 60);
    this.ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 100);
    this.camera = this.persp;
    this.scene.background = new THREE.Color(COULEUR_FOND.jour);
    this.scene.add(this.racine, this.aretes, this.traitMesure);
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.persp));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.35, 0.3, 0.9);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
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
    this.modeVue('interieur', true, false);
    this.ambiance('jour');
    const boucle = (t: number) => {
      if (this.anim && !this.anim(t)) { this.anim = null; this.aRendre = true; } // dernière image de l'animation
      if (this.aRendre || this.anim) { this.dessiner(); this.aRendre = false; this.apresRendu?.(); }
      requestAnimationFrame(boucle);
    };
    requestAnimationFrame(boucle);
  }

  apresRendu?: () => void;

  rendre() { this.aRendre = true; }

  /** Rendu direct le jour ; de nuit, passe de halo (bloom) pour faire rayonner les LED. */
  dessiner() {
    if (this.bloomActif) {
      (this.composer.passes[0] as RenderPass).camera = this.camera;
      this.composer.render();
    } else this.renderer.render(this.scene, this.camera);
  }

  private construire() {
    const { porteur, couches } = this.projet;
    this.parties = construireCaisse(porteur, couches.paroi, couches.sol, couches.plafond);
    for (const v of construireVehicule(this.projet)) this.parties.push({ ...v, visible: true });
    this.racine.add(construireSol());
    for (const p of this.parties) {
      p.objet.visible = p.visible;
      this.racine.add(p.objet);
      this.objets.set(p.id, p.objet);
    }
    this.racine.traverse(c => { if (c instanceof THREE.Mesh && c.userData.exterieur) c.userData.matOrig = c.material; });
    for (const o of this.projet.objets) {
      const obj = construireObjet(o);
      if (!obj) continue;
      this.racine.add(obj);
      this.objets.set(o.id, obj);
    }
    // Arêtes pour le style « plan »
    this.racine.traverse(c => {
      if (!(c instanceof THREE.Mesh) || c.userData.nonSelectionnable || c.userData.exterieur) return;
      const l = new THREE.LineSegments(new THREE.EdgesGeometry(c.geometry, 25), new THREE.LineBasicMaterial({ color: '#1b2430' }));
      l.matrixAutoUpdate = false;
      c.updateWorldMatrix(true, false);
      l.matrix.copy(c.matrixWorld);
      l.userData.source = c;
      this.aretes.add(l);
    });
  }

  private lumieres() {
    const c = this.centreVan();
    // Jour : ciel, soleil avec ombres douces, débouchage
    const ciel = new THREE.HemisphereLight('#fffaf0', '#a8957a', 0.9);
    const soleil = new THREE.DirectionalLight('#fff3df', 2.6);
    soleil.position.set(c.x - 3, 7, c.z - 4.5);
    soleil.target.position.copy(c);
    soleil.castShadow = true;
    soleil.shadow.mapSize.set(2048, 2048);
    Object.assign(soleil.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 });
    soleil.shadow.bias = -0.0004; soleil.shadow.normalBias = 0.025; soleil.shadow.radius = 4;
    const remplissage = new THREE.DirectionalLight('#e4ecff', 0.6);
    remplissage.position.set(c.x + 5, 3, c.z + 4);
    this.lumieresJour.add(ciel, soleil, soleil.target, remplissage);

    // Soir / nuit : les vraies sources de l'aménagement, en unités photométriques (lm → cd ou cd/m²)
    const lune = (g: THREE.Group, k: number) => {
      const l = new THREE.DirectionalLight('#9fb4ff', k);
      l.position.set(c.x + 4, 6, c.z + 3);
      g.add(l, new THREE.HemisphereLight('#2a3550', '#0e0b08', k * 0.6));
    };
    lune(this.lumieresSoir, 0.08);
    lune(this.lumieresNuit, 0.04);
    lune(this.lumieresCinema, 0.03);
    // Échelle d'exposition : les flux réels (lm) sont ramenés à l'échelle d'éclairement de la scène de jour,
    // comme un appareil photo qui allonge son temps de pose la nuit.
    const POSE = 0.022;
    for (const o of this.projet.objets) {
      if (!o.lumiere || !o.pos || !o.dims) continue;
      const [x, y, z] = o.pos, [L, l, H] = o.dims;
      const centre = versThree([x + L / 2, y + l / 2, z + H / 2]);
      // Ambre doux (≈ 2 000 K) plutôt qu'orange saturé : lumière de bougie, pas de néon
      const ambreLum = o.lumiere.K < 2200;
      const couleur = new THREE.Color().setHSL(ambreLum ? 0.085 : 0.095, ambreLum ? 0.7 : 0.6, ambreLum ? 0.68 : 0.72);
      const doux = ambreLum ? 0.75 : 1;
      const groupe = o.lumiere.K < 2200 ? this.lumieresNuit : this.lumieresSoir;
      if (o.forme === 'spot') {
        // Spot encastré : demi-angle 50°, pénombre douce ; liseuses orientées vers le lit
        const liseuse = /liseuse/.test(o.id);
        const angle = liseuse ? Math.PI / 7 : THREE.MathUtils.degToRad(50);
        const cd = o.lumiere.lm / (2 * Math.PI * (1 - Math.cos(angle)));
        const s = new THREE.SpotLight(couleur, cd * POSE * doux, 6, angle, 0.75, 2);
        s.position.set(...centre);
        s.position.y -= 0.01;
        s.target.position.set(centre[0] + (liseuse ? 0.15 : 0), centre[1] - 1, centre[2] - (liseuse ? 0.5 : 0));
        groupe.add(s, s.target);
      } else if (o.forme === 'led-ruban') {
        // Ruban LED derrière diffuseur : source surfacique (luminance = flux / (π × aire))
        const longueur = Math.max(L, l) * MM, largeur = 0.03;
        const r = new THREE.RectAreaLight(couleur, (o.lumiere.lm / (Math.PI * longueur * largeur)) * POSE * 0.6 * doux, longueur, largeur);
        r.position.set(...centre);
        const vers = o.id.startsWith('corniche') ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, -1, 0);
        if (L < l) r.rotation.y = Math.PI / 2;
        r.lookAt(r.position.clone().add(vers));
        if (L < l) r.rotateZ(Math.PI / 2);
        groupe.add(r);
      } else {
        const p = new THREE.PointLight(couleur, (o.lumiere.lm / (4 * Math.PI)) * POSE * doux, 4, 2);
        p.position.set(...centre);
        groupe.add(p);
      }
    }
    // Cinéma : faisceau du projecteur vers la toile
    const pr = this.projet.objets.find(o => o.id === 'projecteur');
    const toile = this.projet.objets.find(o => o.id === 'toile');
    if (pr?.pos && pr.dims && toile?.pos && toile.dims) {
      const cp = versThree([pr.pos[0], pr.pos[1] + pr.dims[1] / 2, pr.pos[2] + pr.dims[2] / 2]);
      const t = versThree([toile.pos[0] + 20, toile.pos[1] + toile.dims[1] / 2, toile.pos[2] + toile.dims[2] / 2]);
      const s = new THREE.SpotLight('#dfe8ff', 2.5, 6, Math.atan((toile.dims[1] / 2) / (pr.pos[0] - toile.pos[0])) * 1.05, 0.15, 2);
      s.position.set(...cp); s.target.position.set(...t);
      this.lumieresCinema.add(s, s.target);
    }
    this.scene.add(this.lumieresJour, this.lumieresSoir, this.lumieresNuit, this.lumieresCinema);
  }

  /** Couleur de fond de jour, accordée au thème de l'interface (clair ou sombre). */
  fondJour(couleur: string, sol: string) {
    COULEUR_FOND.jour = couleur;
    const r = this.scene.getObjectByName('route') as THREE.Mesh | undefined;
    const m = (r?.userData.matJour ?? r?.material) as THREE.MeshStandardMaterial | undefined;
    m?.color.set(sol);
    this.ambiance(this.ambianceActive);
  }

  ambiance(a: Ambiance) {
    this.ambianceActive = a;
    this.lumieresJour.visible = a === 'jour';
    this.lumieresSoir.visible = a === 'soir';
    this.lumieresNuit.visible = a === 'nuit' || a === 'soir' || a === 'cinema';
    this.lumieresCinema.visible = a === 'cinema';
    const [led, ambre] = materiauxEmissifs();
    led.emissiveIntensity = a === 'soir' ? 2.5 : 0.15;
    ambre.emissiveIntensity = a === 'jour' ? 0.15 : a === 'cinema' ? 0.6 : a === 'nuit' ? 0.9 : 1.4;
    // Le sol extérieur ne reçoit pas la lumière intérieure (pas d'ombres portées par les LED) : sol mat sombre la nuit
    const sol = this.scene.getObjectByName('route') as THREE.Mesh | undefined;
    if (sol) {
      sol.userData.matJour ??= sol.material;
      sol.userData.matNuit ??= new THREE.MeshBasicMaterial({ color: '#1a1c22', transparent: true, alphaMap: (sol.material as THREE.MeshStandardMaterial).alphaMap });
      sol.material = a === 'jour' ? sol.userData.matJour : sol.userData.matNuit;
    }
    this.scene.background = new THREE.Color(COULEUR_FOND[a]);
    this.scene.environmentIntensity = a === 'jour' ? 0.9 : 0.04;
    this.renderer.toneMappingExposure = a === 'jour' ? 1 : a === 'nuit' ? 1.2 : 1.25;
    this.bloom.strength = a === 'nuit' ? 0.15 : a === 'cinema' ? 0.2 : 0.3;
    this.bloomActif = a !== 'jour';
    this.rendre();
  }

  private redimensionner() {
    const w = this.conteneur.clientWidth, h = this.conteneur.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.persp.aspect = w / h;
    this.persp.updateProjectionMatrix();
    const demi = Math.max(2.2, 3.3 / (w / h)); // tout le véhicule tient dans la largeur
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
    this.voulu.set(id, visible);
    const o = this.objets.get(id);
    if (o) o.visible = visible && !this.masques.has(id);
    this.majAretes();
    this.rendre();
  }

  /** Visibilité voulue par l'utilisateur, indépendamment du mode de vue. */
  estVoulu(id: string): boolean {
    return this.voulu.get(id) ?? this.objets.get(id)?.visible ?? false;
  }

  /** Masque temporairement des parties (vue en coupe), sans toucher aux choix de l'utilisateur. */
  private masquer(ids: string[]) {
    for (const [id, o] of this.objets) if (!this.voulu.has(id)) this.voulu.set(id, o.visible || this.masques.has(id));
    this.masques = new Set(ids);
    for (const [id, o] of this.objets) o.visible = (this.voulu.get(id) ?? o.visible) && !this.masques.has(id);
    this.majAretes();
  }

  /** Vues en coupe du véhicule : extérieur, intérieur (toit et flanc droit retirés), arrière, toit, rayons X. */
  modeVue(m: ModeVue, deplacer = true, animer = true) {
    this.modeVueActif = m;
    this.masquer(MASQUES[m]);
    this.racine.traverse(c => {
      if (c instanceof THREE.Mesh && c.userData.matOrig) c.material = m === 'rayonsx' ? this.fantome : c.userData.matOrig;
      if (c instanceof THREE.Mesh && c.userData.exterieur) c.castShadow = m !== 'rayonsx';
    });
    this.majAretes();
    if (deplacer && this.camera === this.persp) {
      const p = this.projet.porteur;
      const centre = new THREE.Vector3(...versThree([m === 'exterieur' || m === 'rayonsx' ? (p.essieuAV_X - 948 + p.Lpl) / 2 : p.Lpl / 2 - 400, 0, m === 'exterieur' ? 500 : 700]));
      // Direction et rayon apparent à cadrer pour chaque vue
      const dirs: Record<ModeVue, [number, number, number, number]> = {
        exterieur: [-0.62, 0.32, -0.72, 3.4], interieur: [0.3, 0.8, -0.62, 2.7], arriere: [1, 0.32, -0.42, 2.5],
        toit: [0.04, 1, -0.2, 3], rayonsx: [0.45, 0.5, -0.75, 3.3],
      };
      const [dx, dy, dz, rayon] = dirs[m];
      const vfov = THREE.MathUtils.degToRad(this.persp.fov);
      const hfov = 2 * Math.atan(Math.tan(vfov / 2) * this.persp.aspect);
      const d = rayon / Math.sin(Math.min(vfov, hfov) / 2);
      this.allerA(centre.clone().add(new THREE.Vector3(dx, dy, dz).normalize().multiplyScalar(d)), centre, new THREE.Vector3(0, 1, 0), animer);
    }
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
    if (actif) {
      // En plan, on retire ce qui cache l'aménagement depuis le point de vue choisi
      const masques: Partial<Record<Vue, string[]>> = {
        dessus: ['ext-toit', 'ext-toit-cabine', 'caisse-pavillon', 'panneaux'],
        droite: ['ext-flanc-droit', 'caisse-paroi-droite'],
        gauche: ['ext-flanc-gauche', 'caisse-paroi-gauche'],
        arriere: ['ext-arriere', 'caisse-portes-ar'],
        avant: ['ext-cabine', 'ext-toit-cabine', 'cabine-sieges'],
      };
      this.masquer(masques[v] ?? []);
      this.racine.traverse(c => { if (c instanceof THREE.Mesh && c.userData.matOrig) c.material = c.userData.matOrig; });
    }
    if (actif) this.vue(v, false); else this.modeVue(this.modeVueActif, true, false);
    this.rendre();
  }

  /** Visite à hauteur d'yeux (mm au-dessus du sol fini). */
  visite(actif: boolean, yeux = 1700) {
    this.gestes.mode = actif ? 'visite' : 'orbite';
    this.camera = this.persp;
    if (!actif) { this.persp.fov = 50; this.persp.updateProjectionMatrix(); this.modeVue(this.modeVueActif); return; }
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
