// News service with bilingual support
import { 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  addDoc, 
  query, 
  orderBy, 
  Timestamp 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { BilingualText } from './bilingualFirestore';

export interface NewsArticle {
  id?: string;
  title: BilingualText;
  content: BilingualText;
  excerpt: BilingualText;
  category: string;
  author: string;
  imageUrl?: string;
  featured: boolean;
  published: boolean;
  publishedAt: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

const NEWS_COLLECTION = 'news';

// Get all news articles
export const getNewsArticles = async (): Promise<NewsArticle[]> => {
  try {
    const q = query(collection(db, NEWS_COLLECTION), orderBy('publishedAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as NewsArticle));
  } catch (error) {
    console.error('Error fetching news articles:', error);
    throw error;
  }
};

// Get published news articles only
export const getPublishedNewsArticles = async (): Promise<NewsArticle[]> => {
  try {
    const articles = await getNewsArticles();
    return articles.filter(article => article.published);
  } catch (error) {
    console.error('Error fetching published news articles:', error);
    throw error;
  }
};

// Add new news article
export const addNewsArticle = async (articleData: Omit<NewsArticle, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const now = Timestamp.now();
    const docRef = await addDoc(collection(db, NEWS_COLLECTION), {
      ...articleData,
      createdAt: now,
      updatedAt: now
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding news article:', error);
    throw error;
  }
};

// Update news article
export const updateNewsArticle = async (id: string, updates: Partial<NewsArticle>): Promise<void> => {
  try {
    const docRef = doc(db, NEWS_COLLECTION, id);
    await updateDoc(docRef, {
      ...updates,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error updating news article:', error);
    throw error;
  }
};

// Delete news article
export const deleteNewsArticle = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, NEWS_COLLECTION, id));
  } catch (error) {
    console.error('Error deleting news article:', error);
    throw error;
  }
};

// News categories
export const NEWS_CATEGORIES = [
  'Health',
  'Women Empowerment', 
  'Education',
  'Environment',
  'Child Welfare',
  'Legal Awareness',
  'Community Development',
  'Awards & Recognition'
];