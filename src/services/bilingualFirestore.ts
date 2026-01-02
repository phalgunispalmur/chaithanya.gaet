// Enhanced Firestore service with automatic bilingual support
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
  Timestamp,
  onSnapshot
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Bilingual content structure
export interface BilingualText {
  en: string;
  kn?: string; // Auto-translated Kannada
  lastTranslated?: string; // ISO timestamp
}

// Enhanced types with bilingual support
export interface BilingualProgram {
  id?: string;
  title: BilingualText;
  description: BilingualText;
  category: string;
  year: string;
  location: BilingualText;
  imageUrl?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface BilingualGalleryItem {
  id?: string;
  title: BilingualText;
  description: BilingualText;
  category: string;
  imageUrl: string;
  createdAt: Timestamp;
}

export interface BilingualFeedback {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: BilingualText;
  message: BilingualText;
  createdAt: Timestamp;
  isRead: boolean;
}

// Auto-translation helper
const autoTranslate = async (text: string): Promise<string> => {
  if (!text || text.trim().length === 0) return text;

  try {
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|kn`
    );
    
    const data = await response.json();
    
    if (data.responseStatus === 200 && data.responseData?.translatedText) {
      return data.responseData.translatedText;
    }
    
    return text;
  } catch (error) {
    console.error('Auto-translation error:', error);
    return text;
  }
};

// Create bilingual text object
export const createBilingualText = async (englishText: string): Promise<BilingualText> => {
  const kannadaText = await autoTranslate(englishText);
  
  return {
    en: englishText,
    kn: kannadaText,
    lastTranslated: new Date().toISOString()
  };
};

// Programs with bilingual support
export const addBilingualProgram = async (programData: {
  title: string;
  description: string;
  category: string;
  year: string;
  location: string;
  imageUrl?: string;
}): Promise<string> => {
  const bilingualProgram: Omit<BilingualProgram, 'id'> = {
    title: await createBilingualText(programData.title),
    description: await createBilingualText(programData.description),
    location: await createBilingualText(programData.location),
    category: programData.category,
    year: programData.year,
    imageUrl: programData.imageUrl,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now()
  };

  const docRef = await addDoc(collection(db, 'programs'), bilingualProgram);
  return docRef.id;
};

export const getBilingualPrograms = async (): Promise<BilingualProgram[]> => {
  const q = query(collection(db, 'programs'), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as BilingualProgram));
};

// Real-time listener for programs
export const subscribeToBilingualPrograms = (
  callback: (programs: BilingualProgram[]) => void
): (() => void) => {
  const q = query(collection(db, 'programs'), orderBy('createdAt', 'desc'));
  
  const unsubscribe = onSnapshot(q, (querySnapshot) => {
    const programs = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as BilingualProgram));
    callback(programs);
  }, (error) => {
    console.error('Error listening to programs:', error);
    callback([]);
  });
  
  return unsubscribe;
};

// Gallery with bilingual support
export const addBilingualGalleryItem = async (itemData: {
  title: string;
  description: string;
  category: string;
  imageUrl: string;
}): Promise<string> => {
  const bilingualItem: Omit<BilingualGalleryItem, 'id'> = {
    title: await createBilingualText(itemData.title),
    description: await createBilingualText(itemData.description),
    category: itemData.category,
    imageUrl: itemData.imageUrl,
    createdAt: Timestamp.now()
  };

  const docRef = await addDoc(collection(db, 'gallery'), bilingualItem);
  return docRef.id;
};

export const updateBilingualGalleryItem = async (id: string, itemData: {
  title: string;
  description: string;
  category: string;
  imageUrl: string;
}): Promise<void> => {
  const docRef = doc(db, 'gallery', id);
  await updateDoc(docRef, {
    title: await createBilingualText(itemData.title),
    description: await createBilingualText(itemData.description),
    category: itemData.category,
    imageUrl: itemData.imageUrl,
    updatedAt: Timestamp.now()
  });
};

export const getBilingualGalleryItems = async (): Promise<BilingualGalleryItem[]> => {
  const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as BilingualGalleryItem));
};

// Feedback with bilingual support
export const addBilingualFeedback = async (feedbackData: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}): Promise<string> => {
  const bilingualFeedback: Omit<BilingualFeedback, 'id'> = {
    name: feedbackData.name,
    email: feedbackData.email,
    phone: feedbackData.phone,
    subject: await createBilingualText(feedbackData.subject),
    message: await createBilingualText(feedbackData.message),
    createdAt: Timestamp.now(),
    isRead: false
  };

  const docRef = await addDoc(collection(db, 'feedback'), bilingualFeedback);
  return docRef.id;
};

export const getBilingualFeedback = async (): Promise<BilingualFeedback[]> => {
  const q = query(collection(db, 'feedback'), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as BilingualFeedback));
};

export const deleteBilingualFeedback = async (feedbackId: string): Promise<void> => {
  await deleteDoc(doc(db, 'feedback', feedbackId));
};

// Update existing content to add translations
export const addTranslationToExistingProgram = async (programId: string) => {
  const docRef = doc(db, 'programs', programId);
  const docSnap = await getDoc(docRef);
  
  if (docSnap.exists()) {
    const data = docSnap.data();
    
    // Check if it's already bilingual
    if (typeof data.title === 'object' && data.title.en) {
      return; // Already bilingual
    }
    
    // Convert to bilingual format
    const updates = {
      title: await createBilingualText(data.title || ''),
      description: await createBilingualText(data.description || ''),
      location: await createBilingualText(data.location || ''),
      updatedAt: Timestamp.now()
    };
    
    await updateDoc(docRef, updates);
  }
};

// Utility function to get text in current language
export const getBilingualText = (bilingualText: BilingualText | string, language: 'en' | 'kn' = 'en'): string => {
  // Handle legacy string format
  if (typeof bilingualText === 'string') {
    return bilingualText;
  }
  
  // Return appropriate language version
  if (language === 'kn' && bilingualText.kn) {
    return bilingualText.kn;
  }
  
  return bilingualText.en;
};