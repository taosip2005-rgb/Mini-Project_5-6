# Campus Workspace — MP5 & MP6

A React single-page application for institutional students to sign in, access a private dashboard, and manage personal notes. Built with Vite, React, React Router, ShadCN-style UI components, Firebase Authentication and Cloud Firestore.

> This project is designed to satisfy the requirements in the CSE-2340 MP5–MP6 assignment. It must still be configured, tested and deployed using your own Firebase and hosting accounts before submission.

## Features

### MP5 — React SPA
- Vite + React application.
- React Router routes: `/`, `/login`, `/register`, `/dashboard`, `/notes`, and a not-found fallback.
- Shared application layout and reusable components.
- Props and React state for interactive behavior.
- ShadCN/ui-style Button, Card, Input, Alert and Dialog components.
- Active navigation state and responsive mobile navigation.
- Responsive landing, login, registration, dashboard and notes pages.

### MP6 — Firebase
- Email/password registration and login.
- Registration and login accept `@ac.bd` and institutional subdomains such as `@iiuc.ac.bd`.
- Verification email sent during registration.
- Only verified institutional users can enter protected pages.
- Firebase local authentication persistence survives page refresh.
- Sign-out action and protected routes.
- Exactly one application collection: `notes`.
- Note create, list, edit and delete operations.
- Every note stores `title`, `content`, `userId`, and `createdAt`.
- Firestore rules enforce verified institutional email and UID ownership.

## 1. Requirements

Install:
- Node.js LTS (includes npm)
- A code editor such as Visual Studio Code
- A Firebase account
- A GitHub account (for repository and deployment)

## 2. Run locally

1. Extract the project ZIP.
2. Open the extracted `campus-workspace` folder in VS Code.
3. Open a terminal in that folder.
4. Install packages:

   ```bash
   npm install
   ```

5. Copy `.env.example` and rename the copy to `.env`.
6. Add your Firebase Web App configuration values to `.env`.
7. Start the development server:

   ```bash
   npm run dev
   ```

8. Open the local URL shown in the terminal, usually `http://localhost:5173`.

## 3. Create and configure Firebase

1. Visit https://console.firebase.google.com/ and create a project.
2. In Project Overview, add a Web App (`</>`).
3. Register the app and copy the Firebase configuration values.
4. In **Authentication → Sign-in method**, enable **Email/Password**.
5. In **Authentication → Settings → Authorized domains**, ensure your deployed domain is listed.
6. In **Firestore Database**, create a database.
7. Choose an appropriate production region for your users.
8. Open **Project settings → General → Your apps → SDK setup and configuration** and copy the config values into `.env`.

Example `.env` format (use your own values):

```env
VITE_FIREBASE_API_KEY=AIzaSyExampleReplaceWithYourKey
VITE_FIREBASE_AUTH_DOMAIN=my-campus-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=my-campus-project
VITE_FIREBASE_STORAGE_BUCKET=my-campus-project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

These are example-shaped values, not working credentials. Do not copy them as real configuration.

Firebase web configuration identifies your Firebase project and is intended for client-side use; Firestore Security Rules are essential to protect data. Do not put service-account credentials or private server keys in this frontend project.

## 4. Publish Firestore Security Rules

1. Open **Firestore Database → Rules** in Firebase Console.
2. Open the `firestore.rules` file in this project.
3. Copy its full contents into the Firebase Rules editor.
4. Click **Publish**.

The rules:
- Require an authenticated user.
- Require `email_verified == true`.
- Require the email domain to be `ac.bd` or an institutional subdomain of `ac.bd`.
- Allow users to read, edit and delete only their own notes.
- Require exactly the four assignment fields on note documents.
- Prevent a user from changing the owner UID or original creation timestamp.

The app uses `serverTimestamp()` for `createdAt`, which is checked against `request.time` in the create rule.

## 5. Email verification workflow

1. Register using an email such as `student@iiuc.ac.bd`.
2. Open that inbox and click the Firebase verification link.
3. Return to the application and sign in.
4. If you registered with an email you cannot access, you will not be able to complete verification or enter the workspace.

Firebase Authentication sends the verification email. The app does not store passwords or authentication tokens in Firestore or localStorage.

## 6. Deploy the application

### Option A — Vercel
1. Push the project to a GitHub repository.
2. Sign in to https://vercel.com/ and import the repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add all six `VITE_FIREBASE_...` variables under Vercel Project Settings → Environment Variables.
7. Deploy.
8. Add the deployed domain to Firebase Authentication → Settings → Authorized domains.
9. Test all routes on the deployed URL.

### Option B — Netlify
1. Push the project to GitHub.
2. Import the repository at https://app.netlify.com/.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Add all six Firebase environment variables in Site configuration → Environment variables.
6. Deploy and test the routes.

The `public/_redirects` file sends SPA routes back to `index.html`, so direct route refreshes work on Netlify. `vercel.json` provides the equivalent fallback for Vercel.

## 7. Test checklist before submission

Do not mark a test as passed until you have personally completed it.

- [ ] Home page loads and links to login and registration.
- [ ] All required routes work.
- [ ] Unknown route displays the not-found page.
- [ ] Layout works on mobile and desktop.
- [ ] A non-`ac.bd` email is rejected by the interface.
- [ ] An `@iiuc.ac.bd` institutional email can register.
- [ ] Registration sends a verification email.
- [ ] Unverified user cannot enter `/dashboard` or `/notes`.
- [ ] Verified user can log in.
- [ ] Refreshing a protected page keeps a valid session.
- [ ] User can create a note.
- [ ] User can view their own notes.
- [ ] User can edit a note.
- [ ] User can delete a note.
- [ ] User A cannot read or modify User B's note (test using two accounts).
- [ ] Sign-out works and protected pages redirect to login.
- [ ] Deployed app works after direct refresh on `/dashboard` and `/notes`.
- [ ] Real `.env` is excluded from GitHub and the submission ZIP.

**Firestore note:** A compound query using `where(userId)` and `orderBy(createdAt)` may ask you to create a Firestore index. If Firebase shows an index-creation link in the browser console, open it, create the suggested index, and wait until it is enabled.

## 8. Submission package

Submit:
- GitHub repository URL.
- Live deployed application URL.
- ZIP containing the source code (without `node_modules`, `dist` if not required, or real `.env`).
- This `README.md`.
- Completed AI-assisted development log.

## 9. AI-assisted development log — complete this honestly

Use this as a starting template. Edit it to describe what you actually did, tested and learned.

### Task understanding
I understood that MP5–MP6 required extending the earlier Secure Login Portal and Notes work into a React SPA with institutional authentication, protected pages and persistent personal notes.

### AI assistance used
I used ChatGPT to help plan the React component structure, prepare starter code, understand Firebase Authentication, write Firestore Security Rules and prepare deployment instructions. I reviewed and adapted the code while configuring the project.

### Implementation decisions
- React Router is used for the required page routes.
- Reusable components are used for navigation, page headings, note cards and note forms.
- Firebase Authentication handles account creation, email verification, login and sign-out.
- Firestore stores notes in one collection named `notes`.
- Each note is linked to the signed-in user's UID.
- Firestore rules enforce verified institutional email and document ownership.

### Testing performed
Write down the actual tests you performed, the date, and the result. Include registration, verification, login, refresh, note CRUD, sign-out, security-rule checks and deployed-route tests. Do not claim a test passed unless you performed it.

### One error investigated and fixed
Describe one real error you encountered. Include its message, what caused it, how you investigated it and the change that fixed it. For example, if you actually encounter a Firestore index error, document the index requirement and how you resolved it.

### Personal reflection
Explain what you learned about React routing, component reuse, state, Firebase Authentication, Firestore CRUD and security rules. Mention one challenge you faced and how you solved it.

## Important project condition

The assignment says MP5 and MP6 must extend your earlier Secure Login Portal and Notes project. If you still have that earlier project, compare its structure and carry forward or merge its relevant work rather than presenting this starter as an unrelated application. Be ready to explain the implementation and demonstrate it yourself.
