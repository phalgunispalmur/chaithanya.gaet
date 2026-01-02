// Helper script to add initial vision version to Firestore
// Run this with: node scripts/add-initial-vision.js

// This script requires Firebase Admin SDK
// Install: npm install firebase-admin

const admin = require('firebase-admin');

// Initialize Firebase Admin (you'll need to download service account key)
// Download from: Firebase Console > Project Settings > Service Accounts > Generate New Private Key

// For now, using a placeholder path - replace with your actual service account key path
try {
  const serviceAccount = require('./path-to-your-service-account-key.json');

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });

  const db = admin.firestore();

  const addInitialVision = async () => {
    try {
      const visionData = {
        title: 'Vision 2024',
        content: 'To build an inclusive, empowered, and healthy society where rural communities, youth, and women have equal access to education, opportunities, and resources for sustainable development.',
        isActive: true,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      };

      const docRef = await db.collection('visionVersions').add(visionData);
      console.log(`✅ Initial vision version added successfully with ID: ${docRef.id}`);
    } catch (error) {
      console.error('❌ Error adding initial vision version:', error);
    }
  };

  addInitialVision();
} catch (error) {
  console.error('❌ Please download your Firebase service account key and update the path in this script.');
  console.log('Download from: Firebase Console > Project Settings > Service Accounts > Generate New Private Key');
  console.log('Then update line 13 with the correct path to your key file.');
}
