// Firebase Storage service for file uploads
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject, 
  uploadBytesResumable,
  UploadTaskSnapshot 
} from 'firebase/storage';
import { storage } from '@/lib/firebase';

// Upload progress callback type
export type UploadProgressCallback = (progress: number) => void;

// Upload image to Firebase Storage
export const uploadImage = async (
  file: File, 
  path: string, 
  onProgress?: UploadProgressCallback
): Promise<string> => {
  try {
    // Create a reference to the file location
    const storageRef = ref(storage, `images/${path}/${file.name}`);
    
    if (onProgress) {
      // Upload with progress tracking
      const uploadTask = uploadBytesResumable(storageRef, file);
      
      return new Promise((resolve, reject) => {
        uploadTask.on(
          'state_changed',
          (snapshot: UploadTaskSnapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            onProgress(progress);
          },
          (error) => {
            console.error('Upload failed:', error);
            reject(error);
          },
          async () => {
            try {
              const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
              resolve(downloadURL);
            } catch (error) {
              reject(error);
            }
          }
        );
      });
    } else {
      // Simple upload without progress tracking
      const snapshot = await uploadBytes(storageRef, file);
      return await getDownloadURL(snapshot.ref);
    }
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
};

// Upload PDF document to Firebase Storage
export const uploadDocument = async (
  file: File, 
  path: string, 
  onProgress?: UploadProgressCallback
): Promise<string> => {
  try {
    // Create a reference to the file location
    const storageRef = ref(storage, `documents/${path}/${file.name}`);
    
    if (onProgress) {
      // Upload with progress tracking
      const uploadTask = uploadBytesResumable(storageRef, file);
      
      return new Promise((resolve, reject) => {
        uploadTask.on(
          'state_changed',
          (snapshot: UploadTaskSnapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            onProgress(progress);
          },
          (error) => {
            console.error('Upload failed:', error);
            reject(error);
          },
          async () => {
            try {
              const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
              resolve(downloadURL);
            } catch (error) {
              reject(error);
            }
          }
        );
      });
    } else {
      // Simple upload without progress tracking
      const snapshot = await uploadBytes(storageRef, file);
      return await getDownloadURL(snapshot.ref);
    }
  } catch (error) {
    console.error('Error uploading document:', error);
    throw error;
  }
};

// Delete file from Firebase Storage
export const deleteFile = async (url: string): Promise<void> => {
  try {
    const fileRef = ref(storage, url);
    await deleteObject(fileRef);
  } catch (error) {
    console.error('Error deleting file:', error);
    throw error;
  }
};

// Validate file type and size
export const validateFile = (file: File, allowedTypes: string[], maxSizeMB: number): string | null => {
  // Check file type
  if (!allowedTypes.includes(file.type)) {
    return `Invalid file type. Allowed types: ${allowedTypes.join(', ')}`;
  }
  
  // Check file size
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return `File size too large. Maximum size: ${maxSizeMB}MB`;
  }
  
  return null; // No validation errors
};

// Common file type constants
export const IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
export const DOCUMENT_TYPES = ['application/pdf'];

// File size limits (in MB)
export const MAX_IMAGE_SIZE = 5; // 5MB
export const MAX_DOCUMENT_SIZE = 10; // 10MB