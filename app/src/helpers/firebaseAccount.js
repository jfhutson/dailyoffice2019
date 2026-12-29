/*
  The Firebase half of the reader's account: Google sign-in, and one document
  per reader at settings/<uid> (access rules: firestore.rules). Imported only
  when needed (helpers/account.js), so readers who don't sign in never
  download it. Google refuses its sign-in page inside the Android app, which
  asks through Android instead (GoogleSignInPlugin.kt). Setup: "Signing in to sync settings" in app/README.md.
*/
import { Capacitor, registerPlugin } from '@capacitor/core';
import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  browserLocalPersistence,
  browserPopupRedirectResolver,
  deleteUser,
  indexedDBLocalPersistence,
  initializeAuth,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  signInWithCredential,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  deleteDoc,
  doc,
  getDoc,
  getFirestore,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore/lite';
import {
  packIntercessions,
  unpackIntercessions,
} from '@/helpers/syncedIntercessions';

const GoogleSignIn = registerPlugin('GoogleSignIn');
const native = Capacitor.isNativePlatform();

const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
});
const auth = initializeAuth(app, {
  persistence: [indexedDBLocalPersistence, browserLocalPersistence],
  ...(native ? {} : { popupRedirectResolver: browserPopupRedirectResolver }),
});
const db = getFirestore(app);
const settingsDoc = (uid) => doc(db, 'settings', uid);

function googleProvider() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return provider;
}

async function nativeCredential() {
  const { idToken } = await GoogleSignIn.signIn({
    clientId: import.meta.env.VITE_FIREBASE_GOOGLE_CLIENT_ID,
  });
  return GoogleAuthProvider.credential(idToken);
}

export async function currentUser() {
  await auth.authStateReady();
  return auth.currentUser;
}

export async function signIn() {
  const { user } = native
    ? await signInWithCredential(auth, await nativeCredential())
    : await signInWithPopup(auth, googleProvider());
  return user;
}

export async function signOut() {
  await firebaseSignOut(auth);
  if (native) await GoogleSignIn.signOut();
}

// The stored values of a settings document, or null if there is none.
const valuesIn = (snapshot) =>
  snapshot.exists() ? unpackIntercessions(snapshot.data().values || {}) : null;

/** The account's settings as { name: { v, t } }, or null if it has none. */
export async function readSettings(uid) {
  return valuesIn(await getDoc(settingsDoc(uid)));
}

/**
 * Merges into the account's settings. merge() gets the latest ones and
 * returns { upload }; it may run again if another device saves meanwhile.
 */
export async function updateSettings(uid, merge) {
  return runTransaction(db, async (transaction) => {
    const remote = valuesIn(await transaction.get(settingsDoc(uid)));
    const result = merge(remote);
    if (result && Object.keys(result.upload).length) {
      transaction.set(settingsDoc(uid), {
        values: packIntercessions({ ...remote, ...result.upload }),
        updatedAt: serverTimestamp(),
      });
    }
    return result;
  });
}

/** Google asks the reader to confirm, then everything stored is deleted. */
export async function deleteAccount() {
  const user = auth.currentUser;
  if (native) {
    await reauthenticateWithCredential(user, await nativeCredential());
  } else {
    await reauthenticateWithPopup(user, googleProvider());
  }
  await deleteDoc(settingsDoc(user.uid));
  await deleteUser(user);
  if (native) await GoogleSignIn.signOut();
}
