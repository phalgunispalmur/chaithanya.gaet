/**
 * Utility to set up admin user in Firestore
 * This should be run once to create the initial admin user
 */

import { doc, setDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';

export const setupAdminUser = async (email: string, password: string) => {
  try {
    console.log('Creating admin user...');
    
    // Create the user account
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    console.log('User created with UID:', user.uid);
    
    // Add admin privileges to Firestore
    await setDoc(doc(db, 'admins', user.uid), {
      isAdmin: true,
      email: email,
      createdAt: new Date(),
      role: 'admin'
    });
    
    console.log('✅ Admin user setup complete!');
    console.log('Email:', email);
    console.log('UID:', user.uid);
    
    return {
      success: true,
      uid: user.uid,
      email: email
    };
  } catch (error: any) {
    console.error('❌ Error setting up admin user:', error);
    throw error;
  }
};

// Helper function to add admin privileges to existing user
export const makeUserAdmin = async (uid: string, email?: string) => {
  try {
    await setDoc(doc(db, 'admins', uid), {
      isAdmin: true,
      email: email || 'unknown',
      createdAt: new Date(),
      role: 'admin'
    });
    
    console.log('✅ User', uid, 'is now an admin');
    return { success: true };
  } catch (error) {
    console.error('❌ Error making user admin:', error);
    throw error;
  }
};