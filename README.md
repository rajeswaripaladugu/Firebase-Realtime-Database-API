# Firebase Realtime Database API

A simple Node.js API built with Express to interact with Firebase Realtime Database.

## Features
- **POST `/api/data`**: Saves JSON data to the `posts/` node in Firebase.
- **Auto-IDs**: Uses Firebase's `.push()` to generate unique, timestamp-ordered keys.
- **Robust Error Handling**: Checks for credentials and database connectivity.

## Prerequisites
- Node.js (v14+)
- A Firebase Project with Realtime Database enabled.

## Setup Instructions

### 1. Credentials
1. Go to **Firebase Console > Project Settings > Service accounts**.
2. Click **Generate new private key**.
3. Download the JSON file, rename it to `serviceAccountKey.json`, and place it in the project root.

### 2. Configuration
Open `.env` and set your Firebase Database URL:
```env
FIREBASE_DATABASE_URL=https://your-project-id.firebaseio.com
```

### 3. Installation
```bash
npm install
```

### 4. Running the Server
```bash
npm start
```
The server will start on `http://localhost:3000`.

## API Usage

### Save Data (POST)
**Endpoint:** `http://localhost:3000/api/data`  
**Body (JSON):**
```json
{
  "title": "My Post",
  "content": "This is sample data saved to Firebase."
}
```

**Example Curl:**
```bash
curl -X POST http://localhost:3000/api/data \
     -H "Content-Type: application/json" \
     -d '{"title": "Test", "author": "Antigravity"}'
```

## Author
Built by Antigravity.
