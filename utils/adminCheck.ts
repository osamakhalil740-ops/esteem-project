import { db, auth } from '../firebase';
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';

/**
 * Check if a user is an admin by checking their UID in Firestore
 * @param uid - User UID to check
 * @returns Promise<boolean> - True if user is admin
 */
export const isUserAdminByUid = async (uid: string): Promise<boolean> => {
  if (!uid || !db) return false;

  try {
    const adminDocRef = doc(db, 'admins', uid);
    const adminDoc = await getDoc(adminDocRef);
    
    return adminDoc.exists();
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
};

/**
 * Check if a user email is an admin by querying Firestore (deprecated - use isUserAdminByUid)
 * @param email - User email to check
 * @returns Promise<boolean> - True if user is admin
 */
export const isUserAdmin = async (email: string): Promise<boolean> => {
  if (!email || !db) return false;

  try {
    // Get current user UID from auth
    const currentUser = auth.currentUser;
    if (currentUser) {
      return await isUserAdminByUid(currentUser.uid);
    }
    
    // Fallback to email query (less secure)
    const adminsRef = collection(db, 'admins');
    const q = query(adminsRef, where('email', '==', email.toLowerCase()));
    const querySnapshot = await getDocs(q);
    
    return !querySnapshot.empty;
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
};

/**
 * Get admin role for a user
 * @param email - User email to check
 * @returns Promise<'admin' | 'super-admin' | null>
 */
export const getAdminRole = async (email: string): Promise<'admin' | 'super-admin' | null> => {
  if (!email || !db) return null;

  try {
    const adminsRef = collection(db, 'admins');
    const q = query(adminsRef, where('email', '==', email.toLowerCase()));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) return null;
    
    const adminDoc = querySnapshot.docs[0];
    return adminDoc.data().role || 'admin';
  } catch (error) {
    console.error('Error getting admin role:', error);
    return null;
  }
};
