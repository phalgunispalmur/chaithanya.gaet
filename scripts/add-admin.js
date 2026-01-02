// Helper script to add admin user to Firestore
// Run this with: node scripts/add-admin.js

// This script requires Firebase Admin SDK
// Install: npm install firebase-admin

const admin = require('firebase-admin');
const readline = require('readline');

// Initialize Firebase Admin (you'll need to download service account key)
// Download from: Firebase Console > Project Settings > Service Accounts > Generate New Private Key

const serviceAccount = require('./path-to-your-service-account-key.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter the User UID: ', async (uid) => {
  try {
    await db.collection('admins').doc(uid).set({
      isAdmin: true,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    console.log(`✅ Admin user ${uid} added successfully!`);
  } catch (error) {
    console.error('❌ Error adding admin user:', error);
  }
  rl.close();
});


