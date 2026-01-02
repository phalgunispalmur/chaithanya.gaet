import { getWebsiteData, addVisionVersion, getVisionVersions } from '@/services/firestore';

export const migrateExistingVision = async (): Promise<void> => {
  try {
    // Check if there are already vision versions
    const existingVersions = await getVisionVersions();
    if (existingVersions.length > 0) {
      console.log('Vision versions already exist, no migration needed');
      return;
    }

    // Get existing website data
    const websiteData = await getWebsiteData();
    if (websiteData?.about?.vision && websiteData.about.vision.trim()) {
      // Migrate the existing vision to a version
      await addVisionVersion({
        title: 'Original Vision',
        content: websiteData.about.vision,
        isActive: true
      });
      console.log('✅ Successfully migrated existing vision to version system');
    } else {
      console.log('No existing vision found to migrate');
    }
  } catch (error) {
    console.error('❌ Error migrating existing vision:', error);
    throw error;
  }
};