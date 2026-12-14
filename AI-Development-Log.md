# AI-Assisted Development Log

**Project Name:** Campus Workspace  
**Course:** Software Development I (CSE-2340)

## 1. Task Understanding
The objective of this project was to develop a Campus Workspace web application using React, Vite, Firebase Authentication and Firestore. The application allows institutional users to register, log in and manage their personal notes securely.

## 2. AI Assistance Used
AI tools were used to understand project requirements, plan the application structure, troubleshoot coding errors, configure Firebase, implement features and assist with deployment.

## 3. Implementation Decisions
- React and Vite were used for the frontend.
- React Router was used for navigation.
- Reusable components and ShadCN/ui components were used for the interface.
- Firebase Authentication was used for email/password authentication and email verification.
- Firestore was used to store personal notes.
- Firestore Security Rules were implemented to protect user data.
- Vercel was used for deployment.

## 4. Testing Performed
The following features were tested:
- User registration and email verification.
- Institutional email validation.
- Login and logout.
- Protected routes.
- Persistent authentication after browser refresh.
- Adding, viewing, editing and deleting notes.
- User-specific note access.
- Firestore Security Rules.
- Live website functionality after deployment.

## 5. Error Investigated and Fixed
**Problem 1: Blank White Page**

Error: The web application displayed a completely blank white page instead of showing the Campus Workspace interface.

Investigation: The Vite development server was running successfully, but the React application was not rendering its components properly. This indicated a possible issue in the React application code or JavaScript execution rather than a problem with the development server.

Solution: The browser's Developer Tools and Console were used to investigate the issue. The application code was checked to identify and correct the rendering problem. After the correction, the Campus Workspace interface became visible.


**Problem 2: Page Displaying Strange Symbols Instead of Text**

Error: After the application interface appeared, all the text, including headings, navigation menus, buttons, and descriptions, was displayed as strange symbols instead of readable English letters.

Investigation: The problem was suspected to be related to incorrect font rendering or an inappropriate font-family setting in the CSS stylesheet. An icon font or unsupported custom font might have been applied globally to the application.

Solution: The CSS font settings were checked and corrected by applying a standard font family, such as Arial, Helvetica, and sans-serif, to the body and other text elements. This restored normal text rendering and improved the readability of the application.

## 6. Personal Reflection
This project helped me improve my understanding of React development, Firebase Authentication, Firestore database management, application security and web deployment. I also learned how to use AI tools as development assistance while understanding and verifying the implementation myself.
