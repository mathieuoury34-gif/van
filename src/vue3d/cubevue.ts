import * as THREE from 'three';
import type { Vue } from './scene';

/** Cube de vue (coin de l'écran) : suit l'orientation de la caméra, un tap sur une face oriente la vue. */
export class CubeVue {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.OrthographicCamera(-1.6, 1.6, 1.6, -1.6, 0.1, 10);
  private cube: THREE.Mesh;
  private faces: Vue[] = ['arriere', 'avant', 'dessus', 'dessous', 'gauche', 'droite'];

  constructor(conteneur: HTMLElement, choisir: (v: Vue) => void) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(96, 96);
    conteneur.appendChild(this.renderer.domElement);
    const noms = ['Arrière', 'Avant', 'Dessus', 'Dessous', 'Gauche', 'Droite'];
    const mats = noms.map(n => new THREE.MeshBasicMaterial({ map: etiquette(n, n === 'Dessus' || n === 'Dessous') }));
    this.cube = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), mats);
    this.cube.add(new THREE.LineSegments(new THREE.EdgesGeometry(this.cube.geometry), new THREE.LineBasicMaterial({ color: '#33415c' })));
    this.scene.add(this.cube);
    this.camera.position.set(0, 0, 4);
    const ray = new THREE.Raycaster();
    this.renderer.domElement.addEventListener('pointerup', e => {
      const r = this.renderer.domElement.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), this.camera);
      const h = ray.intersectObject(this.cube, false)[0];
      if (h?.face) choisir(this.faces[h.face.materialIndex]);
    });
  }

  maj(camera: THREE.Camera) {
    this.cube.quaternion.copy(camera.quaternion).invert();
    this.renderer.render(this.scene, this.camera);
  }
}

function etiquette(texte: string, retourner = false): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f3f5f8'; g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#1b2430'; g.font = '600 24px system-ui, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(texte, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (retourner) { t.center.set(0.5, 0.5); t.rotation = Math.PI; }
  return t;
}
