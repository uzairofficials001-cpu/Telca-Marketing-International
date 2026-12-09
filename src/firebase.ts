import type { FirebaseApp } from 'firebase/app';
import type { Auth, GoogleAuthProvider } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

let cachedApp: FirebaseApp | null = null;
let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;
let cachedGoogleProvider: GoogleAuthProvider | null = null;
let initPromise: Promise<{
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  googleProvider: GoogleAuthProvider;
}> | null = null;

/**
 * Lazily initializes Firebase App, Auth, and Firestore so the ~450KB Firebase SDK
 * is excluded from the initial critical render bundle on anonymous visits.
 */
export async function getFirebaseServices() {
  if (cachedApp && cachedAuth && cachedDb && cachedGoogleProvider) {
    return {
      app: cachedApp,
      auth: cachedAuth,
      db: cachedDb,
      googleProvider: cachedGoogleProvider,
    };
  }

  if (!initPromise) {
    initPromise = (async () => {
      const [{ initializeApp, getApps, getApp }, { getAuth, GoogleAuthProvider }, { getFirestore }] =
        await Promise.all([
          import('firebase/app'),
          import('firebase/auth'),
          import('firebase/firestore'),
        ]);

      const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
      const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
      const auth = getAuth(app);
      const googleProvider = new GoogleAuthProvider();
      googleProvider.setCustomParameters({ prompt: 'select_account' });

      cachedApp = app;
      cachedAuth = auth;
      cachedDb = db;
      cachedGoogleProvider = googleProvider;

      return { app, auth, db, googleProvider };
    })();
  }

  return initPromise;
}

export async function getFirebaseAuth(): Promise<Auth> {
  const { auth } = await getFirebaseServices();
  return auth;
}

export async function getFirestoreDb(): Promise<Firestore> {
  const { db } = await getFirebaseServices();
  return db;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const currentUser = cachedAuth?.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
      tenantId: currentUser?.tenantId,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
