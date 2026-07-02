import { initializeApp, getApp, getApps } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  getFirestore,
  getDocs as fbGetDocs, 
  getDoc as fbGetDoc, 
  doc, 
  collection, 
  setDoc as fbSetDoc, 
  addDoc as fbAddDoc, 
  updateDoc as fbUpdateDoc, 
  deleteDoc as fbDeleteDoc, 
  query, 
  where, 
  orderBy,
  limit,
  serverTimestamp,
  runTransaction,
  getDocFromServer,
  CollectionReference,
  DocumentReference,
  Query,
  DocumentSnapshot,
  QuerySnapshot
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { initialCategories, initialProducts, initialBlogPosts, initialSiteSettings } from './data';
import { Product, Category, BlogPost, SiteSettings, UserProfile, Order, ActivityLog, UserRole } from '../types';

// --- ERROR HANDLER & OPERATION TYPE FOR FORTRESS SECURE RULES ---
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
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Initialize Firebase using values from configuration file
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Test connection on boot to validate setup
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}
testConnection();

// --- WRAPPED FIRESTORE METHODS TO AUTOMATICALLY CAPTURE ERRORS ---
export async function getDocs(queryOrCol: CollectionReference<any, any> | Query<any, any>): Promise<QuerySnapshot<any, any>> {
  try {
    return await fbGetDocs(queryOrCol);
  } catch (error) {
    let path = 'unknown';
    if ('path' in queryOrCol) {
      path = (queryOrCol as any).path;
    }
    handleFirestoreError(error, OperationType.GET, path);
    throw error;
  }
}

export async function getDoc(docRef: DocumentReference<any, any>): Promise<DocumentSnapshot<any, any>> {
  try {
    return await fbGetDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, docRef.path);
    throw error;
  }
}

export async function setDoc(docRef: DocumentReference<any, any>, data: any, options?: any): Promise<void> {
  try {
    return await fbSetDoc(docRef, data, options);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docRef.path);
    throw error;
  }
}

export async function addDoc(colRef: CollectionReference<any, any>, data: any): Promise<DocumentReference<any, any>> {
  try {
    return await fbAddDoc(colRef, data);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, colRef.path);
    throw error;
  }
}

export async function updateDoc(docRef: DocumentReference<any, any>, data: any): Promise<void> {
  try {
    return await fbUpdateDoc(docRef, data);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docRef.path);
    throw error;
  }
}

export async function deleteDoc(docRef: DocumentReference<any, any>): Promise<void> {
  try {
    return await fbDeleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docRef.path);
    throw error;
  }
}

const googleProvider = new GoogleAuthProvider();

/**
 * Seeding the database with initial products, categories, settings and blog posts.
 */
export async function seedDatabaseIfEmpty() {
  try {
    // 1. Seed Categories
    const categoriesCol = collection(db, 'categories');
    const categoriesSnap = await getDocs(categoriesCol);
    if (categoriesSnap.empty) {
      console.log('Seeding categories...');
      for (const cat of initialCategories) {
        await setDoc(doc(categoriesCol, cat.id), cat);
      }
    }

    // 2. Seed Products
    const productsCol = collection(db, 'products');
    const productsSnap = await getDocs(productsCol);
    if (productsSnap.empty) {
      console.log('Seeding products...');
      for (const prod of initialProducts) {
        await setDoc(doc(productsCol, prod.id), prod);
      }
    }

    // 3. Seed Blog Posts
    const blogCol = collection(db, 'blog_posts');
    const blogSnap = await getDocs(blogCol);
    if (blogSnap.empty) {
      console.log('Seeding blog posts...');
      for (const post of initialBlogPosts) {
        await setDoc(doc(blogCol, post.id), post);
      }
    }

    // 4. Seed Settings
    const settingsDocRef = doc(db, 'settings', 'general');
    const settingsSnap = await getDoc(settingsDocRef);
    if (!settingsSnap.exists()) {
      console.log('Seeding site settings...');
      await setDoc(settingsDocRef, initialSiteSettings);
    }

    // 5. Seed Orders (if empty)
    const ordersCol = collection(db, 'orders');
    const ordersSnap = await getDocs(ordersCol);
    if (ordersSnap.empty) {
      console.log('Seeding dummy orders...');
      const dummyOrders: Order[] = [
        {
          id: 'ord-1001',
          userId: 'dealer-demo-user',
          customerName: 'Aydın Məmmədov (Baku Electronics)',
          customerPhone: '+994 50 234 56 78',
          customerEmail: 'aydin@bakuelectronics.az',
          customerRole: 'dealer',
          items: [
            {
              productId: 'hik-dome-4mp',
              name: 'Hikvision DS-2CD2143G0-I 4MP IP Dome Kamera',
              code: 'HIK-D2143',
              price: 130,
              quantity: 5,
              variantSelected: '4mm'
            },
            {
              productId: 'dahua-bullet-4mp',
              name: 'Dahua DH-IPC-HFW1431S 4MP Entry Bullet Kamera',
              code: 'DAH-HFW1431',
              price: 95,
              quantity: 10
            }
          ],
          totalAmount: 1600,
          status: 'completed',
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          channel: 'web'
        },
        {
          id: 'ord-1002',
          userId: 'guest',
          customerName: 'Samir Əliyev',
          customerPhone: '+994 70 987 65 43',
          customerEmail: 'samir.aliyev@mail.ru',
          customerRole: 'customer',
          items: [
            {
              productId: 'hik-dome-4mp',
              name: 'Hikvision DS-2CD2143G0-I 4MP IP Dome Kamera',
              code: 'HIK-D2143',
              price: 175,
              quantity: 2,
              variantSelected: '2.8mm'
            }
          ],
          totalAmount: 350,
          status: 'pending',
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          channel: 'whatsapp'
        },
        {
          id: 'ord-1003',
          userId: 'customer-demo-user',
          customerName: 'Nigar Rüstəmova',
          customerPhone: '+994 55 543 21 09',
          customerEmail: 'nigar@rustamova.me',
          customerRole: 'customer',
          items: [
            {
              productId: 'dahua-biometric',
              name: 'Dahua DHI-ASI1212D Biometrik Keçid Terminalı',
              code: 'DAH-ASI1212',
              price: 280,
              quantity: 1
            }
          ],
          totalAmount: 280,
          status: 'cancelled',
          createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
          channel: 'web'
        }
      ];
      for (const ord of dummyOrders) {
        await setDoc(doc(ordersCol, ord.id), ord);
      }
    }
  } catch (error) {
    console.error('Error seeding Firestore database:', error);
  }
}

/**
 * Logging system activity
 */
export async function logActivity(action: string, details: string, userEmail?: string) {
  try {
    const logsCol = collection(db, 'activity_logs');
    const log: Omit<ActivityLog, 'id'> = {
      action,
      details,
      timestamp: new Date().toISOString(),
      userEmail: userEmail || 'Guest'
    };
    await addDoc(logsCol, log);
  } catch (err) {
    console.error('Error writing activity log:', err);
  }
}

export {
  auth,
  db,
  googleProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  doc,
  collection,
  query,
  where,
  orderBy,
  limit
};
