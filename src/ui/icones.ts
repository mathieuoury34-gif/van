import {
  Box, ChevronDown, CircleCheck, CloudOff, LogOut, RefreshCw, Clapperboard, Eye, Footprints, Gauge, ListTree, Map as Carte, Moon, PenLine, Ruler, Scan, Scissors, Search, Settings, Sun, Sunset, User, X,
  type IconNode,
} from 'lucide';

/** Icônes Lucide intégrées en SVG (trait 2 px arrondi, couleur courante). Aucune police d'icônes, aucun CDN. */
const ICONES: Record<string, IconNode> = {
  maquette: Box, plan: Carte, visite: Footprints, elements: ListTree, bilans: Gauge,
  mesure: Ruler, coupe: Scissors, traits: PenLine, recentrer: Scan, oeil: Eye,
  jour: Sun, soir: Sunset, nuit: Moon, cinema: Clapperboard,
  compte: User, reglages: Settings, synchro: RefreshCw, deconnexion: LogOut, valide: CircleCheck, horsLigne: CloudOff, chercher: Search, fermer: X, chevron: ChevronDown,
};

export function ico(nom: string, taille = 20): string {
  const n = ICONES[nom];
  if (!n) return '';
  const corps = n.map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('');
  return `<svg class="ico" xmlns="http://www.w3.org/2000/svg" width="${taille}" height="${taille}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${corps}</svg>`;
}

/** Remplace chaque <i data-ico="nom" data-t="20"> par son SVG. */
export function poserIcones(racine: ParentNode = document) {
  racine.querySelectorAll<HTMLElement>('i[data-ico]').forEach(i => { i.outerHTML = ico(i.dataset.ico!, Number(i.dataset.t ?? 20)); });
}
