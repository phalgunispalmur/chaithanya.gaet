# Firebase Setup Instructions

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `cgae-trust-website`
4. Enable Google Analytics (optional)
5. Create project

## 2. Enable Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** provider
3. Create your first admin user:
   - Go to **Authentication** > **Users**
   - Click **Add user**
   - Enter admin email and password
   - Copy the **User UID** (you'll need this)

## 3. Setup Firestore Database

1. Go to **Firestore Database** > **Create database**
2. Choose **Start in test mode** (we'll add security rules later)
3. Select a location (choose closest to your users)
4. Create the following collections manually:

### Create Admin User Document
1. Go to **Firestore Database**
2. Create collection: `admins`
3. Add document with ID = **User UID from step 2**
4. Add field: `isAdmin` (boolean) = `true`

### Initialize Website Data
Create collection `website` with these documents:

**Document ID: `about`**
```json
{
  "vision": "To build an inclusive, empowered, and healthy society where rural communities, youth, and women have equal access to education, opportunities, and resources for sustainable development.",
  "objectives": [
    "Provide computer and skill training to rural youth and women",
    "Promote health awareness and preventive healthcare",
    "Support women empowerment through sewing and vocational training",
    "Create awareness about child protection laws, POCSO Act, and child marriage prevention",
    "Encourage social responsibility and community participation"
  ]
}
```

**Document ID: `impact`**
```json
{
  "totalPrograms": 24,
  "yearsActive": 4,
  "villagesReached": "Multiple",
  "livesImpacted": "100s"
}
```

## 4. Setup Firebase Storage

1. Go to **Storage** > **Get started**
2. Choose **Start in test mode**
3. Select same location as Firestore

## 5. Configure Security Rules

### Firestore Rules
1. Go to **Firestore Database** > **Rules**
2. Replace the rules with content from `firestore.rules` file
3. Click **Publish**

### Storage Rules
1. Go to **Storage** > **Rules**
2. Replace the rules with content from `storage.rules` file
3. Click **Publish**

## 6. Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll down to **Your apps**
3. Click **Add app** > **Web app** (</> icon)
4. Register app name: `Chaithanya Website`
5. Copy the configuration object

## 7. Update Firebase Configuration

1. Open `src/lib/firebase.ts`
2. Replace the `firebaseConfig` object with your actual configuration:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-actual-sender-id",
  appId: "your-actual-app-id"
};
```

## 8. Test the Setup

1. Start your development server: `npm run dev`
2. Go to `/admin` and login with your admin credentials
3. Test creating/editing content in the admin panel
4. Verify data appears in Firebase Console

## 9. Deploy Security Rules (Production)

When ready for production:

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize project: `firebase init`
4. Deploy rules: `firebase deploy --only firestore:rules,storage`

## 10. Environment Variables (Optional)

For additional security, you can use environment variables:

Create `.env.local`:
```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

Then update `firebase.ts` to use these variables.

## Troubleshooting

### Common Issues:

1. **Permission Denied**: Check Firestore rules and ensure admin user is properly set up
2. **Auth Errors**: Verify Email/Password provider is enabled
3. **Storage Upload Fails**: Check storage rules and file size limits
4. **Admin Access Denied**: Ensure user UID matches document ID in admins collection

### Admin Panel Access:
- URL: `https://yourdomain.com/admin`
- Only users in the `admins` collection with `isAdmin: true` can access

### Adding More Admins:
1. Create user account in Firebase Auth
2. Add document in `admins` collection with user's UID as document ID
3. Set `isAdmin: true` in the document