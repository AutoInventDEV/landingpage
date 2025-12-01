# AutoInvent Landing Page

AI-Powered Patent Protection landing page with waitlist signup functionality.

## Setup

1. Clone this repository
2. Copy `config.example.js` to `config.js`
3. Fill in your Firebase credentials in `config.js`
4. Serve the files using a local web server:
   ```bash
   python3 -m http.server 8001
   ```
5. Open `http://localhost:8001/index.html` in your browser

## Firebase Configuration

This project uses Firebase Firestore to store waitlist signups. You'll need to:

1. Create a Firebase project at https://console.firebase.google.com
2. Enable Firestore Database
3. Copy your Firebase config credentials to `config.js`
4. Set up Firestore security rules (see below)

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /waitlist/{document} {
      allow create: if request.resource.data.keys().hasAll(['email', 'timestamp', 'source'])
                    && request.resource.data.email is string
                    && request.resource.data.email.matches('^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$')
                    && request.resource.data.timestamp == request.time
                    && request.resource.data.source is string;

      // Allow reading only for duplicate checking (limited queries)
      allow read: if request.query.limit <= 10;
    }
  }
}
```

## Features

- Pixel-perfect recreation of Figma design
- Email validation
- Duplicate email detection
- Firebase Firestore integration
- Responsive design
- Success/error messaging

## Privacy

- `config.js` contains sensitive Firebase credentials and is gitignored
- Never commit your actual credentials to the repository
- Use `config.example.js` as a template
