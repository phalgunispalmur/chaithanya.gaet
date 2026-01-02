// Firestore service functions for CRUD operations
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  query,
  orderBy,
  where,
  Timestamp,
  DocumentData
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Types for our data structures
export interface WebsiteData {
  about: {
    vision: string;
    objectives: string[];
  };
  impact: {
    totalPrograms: number;
    yearsActive: number;
    villagesReached: string;
    livesImpacted: string;
  };
}

export interface Program {
  id?: string;
  title: string;
  category: string;
  description: string;
  year: string;
  location: string;
  imageUrl?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface GalleryItem {
  id?: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  createdAt: Timestamp;
}

export interface Feedback {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: Timestamp;
  isRead: boolean;
}

export interface VisionVersion {
  id?: string;
  title: string;
  content: string;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Website Data Functions
export const getWebsiteData = async (): Promise<WebsiteData | null> => {
  try {
    const aboutDoc = await getDoc(doc(db, 'website', 'about'));
    const impactDoc = await getDoc(doc(db, 'website', 'impact'));
    
    if (aboutDoc.exists() && impactDoc.exists()) {
      return {
        about: aboutDoc.data() as WebsiteData['about'],
        impact: impactDoc.data() as WebsiteData['impact']
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching website data:', error);
    throw error;
  }
};

export const updateAboutData = async (aboutData: WebsiteData['about']): Promise<void> => {
  try {
    await setDoc(doc(db, 'website', 'about'), aboutData);
  } catch (error) {
    console.error('Error updating about data:', error);
    throw error;
  }
};

export const updateImpactData = async (impactData: WebsiteData['impact']): Promise<void> => {
  try {
    await setDoc(doc(db, 'website', 'impact'), impactData);
  } catch (error) {
    console.error('Error updating impact data:', error);
    throw error;
  }
};

// Programs Functions
export const getPrograms = async (): Promise<Program[]> => {
  try {
    const q = query(collection(db, 'programs'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Program));
  } catch (error) {
    console.error('Error fetching programs:', error);
    throw error;
  }
};

export const addProgram = async (program: Omit<Program, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const now = Timestamp.now();
    const docRef = await addDoc(collection(db, 'programs'), {
      ...program,
      createdAt: now,
      updatedAt: now
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding program:', error);
    throw error;
  }
};

export const updateProgram = async (id: string, program: Partial<Program>): Promise<void> => {
  try {
    await updateDoc(doc(db, 'programs', id), {
      ...program,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error updating program:', error);
    throw error;
  }
};

export const deleteProgram = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'programs', id));
  } catch (error) {
    console.error('Error deleting program:', error);
    throw error;
  }
};

// Gallery Functions
export const getGalleryItems = async (): Promise<GalleryItem[]> => {
  try {
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as GalleryItem));
  } catch (error) {
    console.error('Error fetching gallery items:', error);
    throw error;
  }
};

export const addGalleryItem = async (item: Omit<GalleryItem, 'id' | 'createdAt'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'gallery'), {
      ...item,
      createdAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding gallery item:', error);
    throw error;
  }
};

export const deleteGalleryItem = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'gallery', id));
  } catch (error) {
    console.error('Error deleting gallery item:', error);
    throw error;
  }
};

// Feedback Functions
export const getFeedback = async (): Promise<Feedback[]> => {
  try {
    const q = query(collection(db, 'feedback'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Feedback));
  } catch (error) {
    console.error('Error fetching feedback:', error);
    throw error;
  }
};

export const addFeedback = async (feedback: Omit<Feedback, 'id' | 'createdAt' | 'isRead'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'feedback'), {
      ...feedback,
      createdAt: Timestamp.now(),
      isRead: false
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding feedback:', error);
    throw error;
  }
};

export const markFeedbackAsRead = async (id: string): Promise<void> => {
  try {
    await updateDoc(doc(db, 'feedback', id), {
      isRead: true
    });
  } catch (error) {
    console.error('Error marking feedback as read:', error);
    throw error;
  }
};

// Vision Version Functions
export const getVisionVersions = async (): Promise<VisionVersion[]> => {
  try {
    const q = query(collection(db, 'visionVersions'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const versions = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as VisionVersion));
    return versions;
  } catch (error) {
    console.error('Error fetching vision versions:', error);
    throw error;
  }
};

export const addVisionVersion = async (version: Omit<VisionVersion, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const now = Timestamp.now();
    const docRef = await addDoc(collection(db, 'visionVersions'), {
      ...version,
      createdAt: now,
      updatedAt: now
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding vision version:', error);
    throw error;
  }
};

export const updateVisionVersion = async (id: string, version: Partial<VisionVersion>): Promise<void> => {
  try {
    await updateDoc(doc(db, 'visionVersions', id), {
      ...version,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error updating vision version:', error);
    throw error;
  }
};

export const deleteVisionVersion = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'visionVersions', id));
  } catch (error) {
    console.error('Error deleting vision version:', error);
    throw error;
  }
};

export const setActiveVisionVersion = async (id: string): Promise<void> => {
  try {
    // First, set all versions to inactive
    const versions = await getVisionVersions();
    const batch = [];

    for (const version of versions) {
      if (version.id) {
        batch.push(updateDoc(doc(db, 'visionVersions', version.id), {
          isActive: version.id === id,
          updatedAt: Timestamp.now()
        }));
      }
    }

    await Promise.all(batch);
  } catch (error) {
    console.error('Error setting active vision version:', error);
    throw error;
  }
};

export const getActiveVisionVersion = async (): Promise<VisionVersion | null> => {
  try {
    const q = query(collection(db, 'visionVersions'), where('isActive', '==', true));
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      return {
        id: doc.id,
        ...doc.data()
      } as VisionVersion;
    }
    return null;
  } catch (error) {
    console.error('Error fetching active vision version:', error);
    throw error;
  }
};