// Hybrid image service that can use either Firebase Storage or Cloudinary
import { uploadImage as uploadToFirebase, validateFile as validateFirebaseFile, IMAGE_TYPES as FIREBASE_IMAGE_TYPES, MAX_IMAGE_SIZE as FIREBASE_MAX_SIZE } from './storage';
import { uploadImageToCloudinary, validateFile as validateCloudinaryFile, IMAGE_TYPES as CLOUDINARY_IMAGE_TYPES, MAX_IMAGE_SIZE as CLOUDINARY_MAX_SIZE, isCloudinaryConfigured } from './cloudinary';

// Use Cloudinary types and limits (more generous)
export const IMAGE_TYPES = CLOUDINARY_IMAGE_TYPES;
export const MAX_IMAGE_SIZE = CLOUDINARY_MAX_SIZE;

// Validate file using Cloudinary validation (more permissive)
export const validateFile = validateCloudinaryFile;

// Smart image upload - uses Cloudinary if configured, falls back to Firebase
export const uploadImage = async (
  file: File,
  folder: string = 'images',
  onProgress?: (progress: number) => void
): Promise<string> => {
  // Check if Cloudinary is configured
  if (isCloudinaryConfigured()) {
    console.log('Uploading to Cloudinary...');
    return uploadImageToCloudinary(file, folder, onProgress);
  } else {
    console.log('Cloudinary not configured, falling back to Firebase Storage...');
    return uploadToFirebase(file, folder, onProgress);
  }
};

// Get the preferred upload service
export const getUploadService = (): 'cloudinary' | 'firebase' => {
  return isCloudinaryConfigured() ? 'cloudinary' : 'firebase';
};

// Upload multiple images
export const uploadMultipleImages = async (
  files: File[],
  folder: string = 'images',
  onProgress?: (fileIndex: number, progress: number) => void
): Promise<string[]> => {
  const uploadPromises = files.map((file, index) => 
    uploadImage(
      file, 
      folder, 
      onProgress ? (progress) => onProgress(index, progress) : undefined
    )
  );

  return Promise.all(uploadPromises);
};