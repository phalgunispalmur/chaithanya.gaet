import { getVisionVersions, addVisionVersion } from '@/services/firestore';

export const initializeDefaultVision = async (): Promise<void> => {
  try {
    const existingVersions = await getVisionVersions();
    
    // Only add default vision if no versions exist
    if (existingVersions.length === 0) {
      await addVisionVersion({
        title: 'Original Vision',
        content: 'To build an inclusive, empowered, and healthy society where rural communities, youth, and women have equal access to education, opportunities, and resources for sustainable development.',
        isActive: true
      });
      console.log('✅ Default vision version initialized');
    }
  } catch (error) {
    console.error('❌ Error initializing default vision:', error);
  }
};