import { firebaseConfig } from './firebase-config';

export interface Utilisateur { uid: string; nom: string; email?: string; photo?: string }

type Ecouteur = (u: Utilisateur | null) => void;

let sdk: Promise<{
  auth: import('firebase/auth').Auth;
  db: import('firebase/firestore').Firestore;
  a: typeof import('firebase/auth');
  f: typeof import('firebase/firestore');
}> | null = null;

/** Charge le SDK Firebase à la demande (il n'alourdit pas le premier affichage). */
export function chargerFirebase() {
  if (!firebaseConfig) return null;
  if (!sdk) {
    sdk = (async () => {
      const [{ initializeApp }, a, f] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')]);
      const app = initializeApp(firebaseConfig!);
      return { auth: a.getAuth(app), db: f.getFirestore(app), a, f };
    })();
  }
  return sdk;
}

export const authDisponible = () => !!firebaseConfig;

export async function ecouterCompte(cb: Ecouteur) {
  const s = chargerFirebase();
  if (!s) { cb(null); return; }
  const { auth, a } = await s;
  await a.getRedirectResult(auth).catch(() => null);
  a.onAuthStateChanged(auth, u => cb(u ? { uid: u.uid, nom: u.displayName ?? u.email ?? 'Compte Google', email: u.email ?? undefined, photo: u.photoURL ?? undefined } : null));
}

/** Fenêtre Google, puis redirection si la fenêtre est bloquée ; choix du compte à chaque fois. */
export async function seConnecter() {
  const s = chargerFirebase();
  if (!s) throw new Error('Connexion indisponible : configuration Firebase absente.');
  const { auth, a } = await s;
  const fournisseur = new a.GoogleAuthProvider();
  fournisseur.setCustomParameters({ prompt: 'select_account' });
  try {
    await a.signInWithPopup(auth, fournisseur);
  } catch (e) {
    const code = (e as { code?: string }).code ?? '';
    if (code.includes('popup-blocked') || code.includes('operation-not-supported')) await a.signInWithRedirect(auth, fournisseur);
    else if (!code.includes('popup-closed')) throw e;
  }
}

export async function seDeconnecter() {
  const s = chargerFirebase();
  if (!s) return;
  const { auth, a } = await s;
  await a.signOut(auth);
}
