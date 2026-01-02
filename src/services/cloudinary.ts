// Cloudinary service for image upload and management
// This service uploads images to Cloudinary and stores the URLs in Firestore

// Supported image types
export const IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
export const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB

// Validate file before upload
export const validateFile = (file: File, allowedTypes: string[], maxSize: number): string | null => {
  if (!allowedTypes.includes(file.type)) {
    return `Invalid file type. Allowed types: ${allowedTypes.join(', ')}`;
  }
  
  if (file.size > maxSize) {
    return `File size too large. Maximum size: ${Math.round(maxSize / (1024 * 1024))}MB`;
  }
  
  return null;
};

// Upload image to Cloudinary using unsigned upload
export const uploadImageToCloudinary = async (
  file: File,
  folder: string = 'cgae-trust',
  onProgress?: (progress: number) => void
): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Validate file
    const validationError = validateFile(file, IMAGE_TYPES, MAX_IMAGE_SIZE);
    if (validationError) {
      reject(new Error(validationError));
      return;
    }

    // Check if Cloudinary is configured
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      reject(new Error('Cloudinary configuration missing. Please set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET'));
      return;
    }

    // Create form data
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    formData.append('folder', folder);

    // Create XMLHttpRequest for progress tracking
    const xhr = new XMLHttpRequest();
    
    // Track upload progress
    if (onProgress) {
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const progress = Math.round((event.loaded / event.total) * 100);
          onProgress(progress);
        }
      });
    }

    // Handle response
    xhr.addEventListener('load', () => {
      if (xhr.status === 200) {
        try {
          const response = JSON.parse(xhr.responseText);
          resolve(response.secure_url);
        } catch (error) {
          reject(new Error('Failed to parse upload response'));
        }
      } else {
        reject(new Error(`Upload failed with status: ${xhr.status}`));
      }
    });

    // Handle errors
    xhr.addEventListener('error', () => {
      reject(new Error('Upload failed due to network error'));
    });

    // Send request to Cloudinary
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`);
    xhr.send(formData);
  });
};

// Get optimized image URL with transformations
export const getOptimizedImageUrl = (
  imageUrl: string,
  options: {
    width?: number;
    height?: number;
    quality?: 'auto' | number;
    format?: 'auto' | 'webp' | 'jpg' | 'png';
    crop?: 'fill' | 'fit' | 'scale' | 'crop';
  } = {}
): string => {
  // Check if it's a Cloudinary URL
  if (!imageUrl.includes('cloudinary.com')) {
    return imageUrl; // Return original URL if not Cloudinary
  }

  const {
    width,
    height,
    quality = 'auto',
    format = 'auto',
    crop = 'fill'
  } = options;

  let transformation = `q_${quality},f_${format}`;
  
  if (width || height) {
    transformation += `,c_${crop}`;
    if (width) transformation += `,w_${width}`;
    if (height) transformation += `,h_${height}`;
  }

  // Insert transformation into existing Cloudinary URL
  return imageUrl.replace('/upload/', `/upload/${transformation}/`);
};

// Extract public_id from Cloudinary URL
export const extractPublicIdFromUrl = (url: string): string => {
  if (!url.includes('cloudinary.com')) {
    return ''; // Not a Cloudinary URL
  }
  
  const matches = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[^.]+$/);
  return matches ? matches[1] : '';
};

// Check if Cloudinary is configured
export const isCloudinaryConfigured = (): boolean => {
  return !!(import.meta.env.VITE_CLOUDINARY_CLOUD_NAME && import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);
};