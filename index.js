const express = require('express');
const admin = require('firebase-admin');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const SERVICE_ACCOUNT_PATH = process.env.SERVICE_ACCOUNT_PATH || './serviceAccountKey.json';
const DATABASE_URL = process.env.FIREBASE_DATABASE_URL;

// Check if service account file exists
const serviceAccountKeyPath = path.resolve(SERVICE_ACCOUNT_PATH);
let firebaseInitialized = false;

if (!fs.existsSync(serviceAccountKeyPath)) {
  console.error('\x1b[31m%s\x1b[0m', 'ERROR: serviceAccountKey.json not found!');
  console.log('\x1b[33m%s\x1b[0m', 'Please place your Firebase service account key file in the root directory or update SERVICE_ACCOUNT_PATH in .env');
  console.log('You can download this file from Firebase Console > Project Settings > Service accounts > Generate new private key.');
} else {
  try {
    const serviceAccount = require(serviceAccountKeyPath);

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: DATABASE_URL
    });

    firebaseInitialized = true;
    console.log('Firebase Admin initialized successfully.');
  } catch (error) {
    console.error('Failed to initialize Firebase Admin:', error.message);
  }
}

const db = firebaseInitialized ? admin.database() : null;

/**
 * POST Endpoint: /api/data
 * Description: Saves a JSON object to the Firebase Realtime Database
 */
app.post('/api/data', async (req, res) => {
  if (!db) {
    return res.status(503).json({ 
      error: 'Firebase service not initialized', 
      message: 'Please ensure your serviceAccountKey.json is valid and DATABASE_URL is correct.' 
    });
  }

  try {
    const data = req.body;

    if (!data || Object.keys(data).length === 0) {
      return res.status(400).json({ error: 'Invalid data', message: 'Request body must be a non-empty JSON object.' });
    }

    // Create a new reference with a unique ID
    const ref = db.ref('posts').push();
    
    // Set the data
    await ref.set({
      ...data,
      timestamp: admin.database.ServerValue.TIMESTAMP
    });

    res.status(201).json({ 
      success: true, 
      id: ref.key, 
      message: 'Data saved successfully' 
    });
  } catch (error) {
    console.error('Error saving to Firebase:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal Server Error', 
      message: error.message 
    });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.send('Node.js Firebase API is running. Use POST /api/data to save data.');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
