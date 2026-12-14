import { chargerFirebase, type Utilisateur } from './auth';

/** État personnel de l'utilisateur sur le projet (ce qui n'est pas dans le modèle du dépôt). */
export interface EtatUtilisateur {
  /** Visibilité choisie par l'utilisateur quand elle diffère de celle par défaut. */
  visibilite: Record<string, boolean>;
  notes: Record<string, string>;
  majLe: number;
}

const CLE = 'van-etat-v1';
export const etatVide = (): EtatUtilisateur => ({ visibilite: {}, notes: {}, majLe: 0 });

export function lireLocal(): EtatUtilisateur {
  try { return { ...etatVide(), ...JSON.parse(localStorage.getItem(CLE) ?? '{}') }; } catch { return etatVide(); }
}

function ecrireLocal(e: EtatUtilisateur) {
  try { localStorage.setItem(CLE, JSON.stringify(e)); } catch { /* stockage indisponible */ }
}

let minuteur = 0;
let compte: Utilisateur | null = null;

/** Dernier échange réussi avec le cloud (pour l'afficher dans la carte du compte). */
export const statutSynchro: { le: number | null; erreur: string | null } = { le: null, erreur: null };
let auChangement: () => void = () => {};
export function surStatutSynchro(f: () => void) { auChangement = f; }
const marquer = (erreur: string | null = null) => {
  if (!erreur) statutSynchro.le = Date.now();
  statutSynchro.erreur = erreur;
  auChangement();
};

/** Enregistre tout de suite en local, puis dans Firestore après quelques secondes de calme. */
export function sauver(e: EtatUtilisateur) {
  e.majLe = Date.now();
  ecrireLocal(e);
  clearTimeout(minuteur);
  if (compte) minuteur = window.setTimeout(() => void pousser(e), 3000);
}

async function pousser(e: EtatUtilisateur) {
  const s = chargerFirebase();
  if (!s || !compte) return;
  const { db, f } = await s;
  try {
    await f.setDoc(f.doc(db, 'users', compte.uid, 'van', 'etat'), e);
    marquer();
  } catch (err) { marquer((err as Error).message ?? 'Échec de la synchronisation'); }
}

/** À la connexion : garde la version la plus récente entre le local et le cloud. */
export async function synchroniser(u: Utilisateur | null, local: EtatUtilisateur): Promise<EtatUtilisateur> {
  compte = u;
  const s = chargerFirebase();
  if (!s || !u) return local;
  const { db, f } = await s;
  let snap;
  try { snap = await f.getDoc(f.doc(db, 'users', u.uid, 'van', 'etat')); } catch (err) { marquer((err as Error).message ?? 'Hors ligne'); return local; }
  const distant = snap.exists() ? ({ ...etatVide(), ...snap.data() } as EtatUtilisateur) : null;
  if (distant && distant.majLe > local.majLe) { ecrireLocal(distant); marquer(); return distant; }
  await pousser(local);
  return local;
}
