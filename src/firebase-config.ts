import type { FirebaseOptions } from 'firebase/app';

/**
 * Configuration web du projet Firebase « convertedvan ».
 * Cette clé n'est pas secrète : la sécurité repose sur les règles Firestore
 * (chaque compte n'accède qu'à users/{uid}) et sur les domaines autorisés.
 * Mettre null pour faire tourner l'appli en mode « sans compte » uniquement.
 */
export const firebaseConfig: FirebaseOptions | null = {
  apiKey: 'AIzaSyBvRS86orT4WeRw2yrij5xby_GG4X6xqcI',
  authDomain: 'convertedvan.firebaseapp.com',
  projectId: 'convertedvan',
  storageBucket: 'convertedvan.firebasestorage.app',
  messagingSenderId: '1092883859524',
  appId: '1:1092883859524:web:263723405d2b8f4c7b5411',
};
