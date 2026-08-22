# 🎓 My E-Portal

> **An intelligent, interactive e-learning platform that combines structured courses, YouTube-based learning resources, AI-powered quizzes, authentication, progress tracking, and personalized study-time management.**

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)](https://react.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Authentication%20%2B%20Firestore-FFCA28?logo=firebase)](https://firebase.google.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-5.x-000000?logo=express)](https://expressjs.com/)
[![OpenRouter](https://img.shields.io/badge/AI-OpenRouter%20%2F%20LLM-purple)](https://openrouter.ai/)
[![YouTube API](https://img.shields.io/badge/API-YouTube%20Data%20API-red?logo=youtube)](https://developers.google.com/youtube/v3)
[![License](https://img.shields.io/badge/License-ISC-lightgrey)](#license)

---

## 📌 Overview

**My E-Portal** is a modern web-based learning platform designed to provide students with a centralized environment for studying technical subjects, watching curated learning resources, taking dynamically generated quizzes, and tracking their learning progress.

The platform combines a **React frontend**, **Firebase authentication and cloud data storage**, a lightweight **Node.js/Express backend**, **YouTube API integration** for educational video discovery, and **AI-powered quiz generation**.

The goal is to create a personalized learning experience where students can:

* 🔐 Create and manage accounts
* 📚 Explore technical courses
* 🎥 Watch topic-specific educational videos
* ✅ Track completed lessons
* 🤖 Generate AI-powered quizzes
* 🧠 Test their knowledge at different difficulty levels
* 📊 Review quiz results and history
* ⏱️ Track study time
* 👤 Manage their learning profile

The current React application exposes routes for Home, Authentication, Courses, Course Details, Quizzes, Quiz Taking, and Profile functionality.

---

# ✨ Key Features

## 🔐 Authentication & User Profiles

The application uses **Firebase Authentication** to manage user sessions.

A centralized `AuthContext` listens for authentication state changes and retrieves the corresponding user profile from Firestore.

### Authentication flow

```text
User
 │
 ├── Register
 │
 └── Login
       │
       ▼
 Firebase Authentication
       │
       ▼
 AuthContext
       │
       ▼
 Firestore User Profile
       │
       ▼
 Personalized E-Portal
```

Authenticated users can access their profile and learning information.

---

# 📚 Course Learning System

The Courses section provides an organized learning experience around technical topics.

Users can:

* Browse available topics
* Open individual courses
* Search for educational videos
* Select lessons
* Watch videos through the integrated player
* Mark lessons as completed
* Track course progress

The course detail page uses the YouTube API to search for tutorials based on the selected topic and retrieves up to 10 video results.

---

## 🎥 YouTube Learning Integration

Instead of requiring every educational video to be manually stored in the application, the platform dynamically searches YouTube for relevant tutorials.

The application creates a search query from the selected course topic:

```text
Course Topic
     │
     ▼
"Topic + tutorial"
     │
     ▼
YouTube Data API
     │
     ▼
Educational Videos
     │
     ├── Thumbnail
     ├── Title
     ├── Channel
     └── Video ID
```

This allows course content to remain dynamic and provides access to a broad collection of educational resources.

---

# 📈 Learning Progress Tracking

When an authenticated student completes a lesson, the corresponding YouTube video ID is stored in the user's Firestore document.

```text
User
 │
 ▼
Watch Lesson
 │
 ▼
Complete Video
 │
 ▼
Video ID
 │
 ▼
Firestore
 │
 ▼
completedVideos[]
```

The course page displays progress such as:

```text
Completed: 4 / 10
```

The implementation uses Firestore's `arrayUnion` operation to persist completed video IDs.

---

# 🤖 AI-Powered Quiz System

One of the main features of My E-Portal is its dynamically generated quiz system.

Instead of relying exclusively on a fixed question bank, the application generates quizzes based on:

* 📚 Topic
* 🎯 Difficulty
* 🔢 Number of questions

Supported topics currently include:

```text
JavaScript
Python
React
HTML & CSS
Data Structures
Algorithms
Computer Networks
Operating Systems
Database Systems
Machine Learning
```

The quiz generator supports:

```text
Easy
Medium
Hard
```

and allows between **1 and 10 questions** to be generated.

---

# 🧠 AI Quiz Generation Workflow

```text
Student
   │
   ▼
Select Topic
   │
   ▼
Select Difficulty
   │
   ▼
Select Question Count
   │
   ▼
AI Quiz Generator
   │
   ▼
LLM API
   │
   ▼
Generated JSON
   │
   ▼
Quiz Questions
   │
   ▼
Student Answers
   │
   ▼
Score Calculation
   │
   ▼
Quiz Results
```

The current implementation uses an OpenAI-compatible client configured against OpenRouter and requests the `meta-llama/llama-3.1-8b-instruct:free` model. The generated response is parsed into a JSON array containing the question, four options, and correct answer.

---

# 📝 Quiz Experience

The quiz system provides an interactive assessment flow.

For each quiz:

1. The selected topic is loaded.
2. The requested difficulty is applied.
3. The requested number of questions is generated.
4. Questions are presented one at a time.
5. The student's answer is evaluated.
6. The score is updated.
7. Results are displayed after completion.
8. The student's quiz history can be stored in Firebase.

The result page provides:

* Final score
* Total questions
* Percentage
* Topic
* Difficulty
* Answer review
* Correct answers for incorrect responses
* Option to take another quiz

---

# 📊 Quiz Result Tracking

Authenticated users can have quiz results stored in Firestore.

A stored quiz result contains information such as:

```text
Topic
Difficulty
Score
Total Questions
Timestamp
Answers
```

This enables the profile section to provide a history of the student's assessments.

---

# ⏱️ Study Timer

My E-Portal includes a built-in **Study Tracker** to help students monitor their study sessions.

The timer provides:

* ▶️ Start studying
* ⏸️ Pause
* 💾 Save session
* ⏱️ Session duration
* 📊 Total lifetime study hours

Study time is persisted in the browser using `localStorage`.

```text
Start Studying
      │
      ▼
   Timer
      │
      ▼
Save Session
      │
      ▼
Calculate Hours
      │
      ▼
localStorage
      │
      ▼
Total Lifetime Hours
```

The current implementation stores the accumulated value under:

```text
eportal_total_hours
```

and displays the student's total lifetime study hours.

---

# 👤 Student Profile

The profile section acts as a centralized learning dashboard.

It provides:

```text
                    ┌───────────────────┐
                    │      Profile      │
                    └─────────┬─────────┘
                              │
              ┌───────────────┼───────────────┐
              │               │               │
              ▼               ▼               ▼
        Profile Info    Course Progress   Quiz History
```

Authenticated users can view their account information along with course progress and quiz history.

---

# 🏗️ System Architecture

My E-Portal follows a modern client-cloud architecture with a lightweight backend service.

```text
                         ┌──────────────────┐
                         │     Student      │
                         └────────┬─────────┘
                                  │
                                  ▼
                    ┌─────────────────────────┐
                    │     React Frontend      │
                    │                         │
                    │  React Router           │
                    │  Components             │
                    │  Pages                  │
                    │  Auth Context            │
                    └───────────┬─────────────┘
                                │
               ┌────────────────┼─────────────────┐
               │                │                 │
               ▼                ▼                 ▼
        ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
        │   Firebase  │  │  YouTube    │  │ AI / LLM    │
        │             │  │     API     │  │   Service   │
        │ Auth        │  │             │  │             │
        │ Firestore   │  │ Tutorials   │  │ Quiz Gen.   │
        └─────────────┘  └─────────────┘  └─────────────┘
                               
                                │
                                ▼
                       ┌─────────────────┐
                       │ Node.js/Express │
                       │     Backend     │
                       └─────────────────┘
```

---

# 🧩 Technology Stack

| Technology                  | Purpose                         |
| --------------------------- | ------------------------------- |
| **React 18**                | Frontend application            |
| **React Router DOM**        | Client-side routing             |
| **Styled Components**       | Component styling               |
| **Firebase Authentication** | User authentication             |
| **Firebase Firestore**      | User data and learning progress |
| **Node.js**                 | Backend runtime                 |
| **Express.js**              | Backend API server              |
| **Axios**                   | HTTP requests                   |
| **YouTube Data API**        | Educational video discovery     |
| **OpenRouter / LLM API**    | AI-powered quiz generation      |
| **Formik**                  | Form management                 |
| **Yup**                     | Form validation                 |
| **JavaScript**              | Application development         |
| **localStorage**            | Study-time persistence          |

These dependencies are reflected in the project's frontend and backend package manifests.

---

# 📁 Project Structure

```text
my-eportal/
│
├── backend/
│   ├── package.json
│   └── server.js
│
├── public/
│   └── ...
│
├── src/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   └── Navbar
│   │   │
│   │   ├── courses/
│   │   │   ├── CourseList
│   │   │   └── VideoPlayer
│   │   │
│   │   ├── quizzes/
│   │   │   ├── QuizGenerator
│   │   │   └── QuizQuestion
│   │   │
│   │   ├── profile/
│   │   │   ├── ProfileInfo
│   │   │   ├── QuizHistory
│   │   │   └── CourseProgress
│   │   │
│   │   └── StudyTimer
│   │
│   ├── contexts/
│   │   └── AuthContext.js
│   │
│   ├── pages/
│   │   ├── home.js
│   │   ├── login.js
│   │   ├── register.js
│   │   ├── Courses.js
│   │   ├── CourseDetail.js
│   │   ├── Quizzes.js
│   │   ├── TakeQuiz.js
│   │   └── Profile.js
│   │
│   ├── services/
│   │   ├── firebase.js
│   │   ├── youtubeApi.js
│   │   └── OpenaiApi.js
│   │
│   ├── styles/
│   │   ├── App.css
│   │   ├── courses.css
│   │   ├── quizzes.css
│   │   └── profile.css
│   │
│   ├── App.js
│   └── index.js
│
├── .gitignore
├── .env.local
├── package.json
├── package-lock.json
└── README.md
```

The repository currently follows a React frontend structure with separate `backend`, `public`, and `src` directories.

---

# 🔀 Application Routes

The React application currently defines the following routes:

| Route               | Purpose                    |
| ------------------- | -------------------------- |
| `/`                 | Home page                  |
| `/login`            | User login                 |
| `/register`         | User registration          |
| `/courses`          | Course listing             |
| `/courses/:topicId` | Course details and lessons |
| `/quizzes`          | AI quiz configuration      |
| `/quizzes/take`     | Interactive quiz           |
| `/profile`          | User profile and progress  |

These routes are configured using React Router.

---

# ⚙️ Getting Started

## Prerequisites

Make sure you have the following installed:

* **Node.js 18+**
* **npm**
* A Firebase project
* YouTube Data API credentials
* An OpenRouter/LLM API key

Verify your Node.js installation:

```bash
node --version
```

Verify npm:

```bash
npm --version
```

---

# 📥 Installation

Clone the repository:

```bash
git clone https://github.com/Venksz12/my-eportal.git
```

Move into the project:

```bash
cd my-eportal
```

Install frontend dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

Return to the root:

```bash
cd ..
```

---

# 🔑 Environment Configuration

For security, API credentials should **not** be hard-coded into JavaScript source files.

Create a `.env.local` file in the project root:

```env
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id

REACT_APP_YOUTUBE_API_KEY=your_youtube_api_key

REACT_APP_OPENROUTER_API_KEY=your_openrouter_api_key
```

Then update the application services to read these values using:

```javascript
process.env.REACT_APP_YOUTUBE_API_KEY
```

and:

```javascript
process.env.REACT_APP_OPENROUTER_API_KEY
```

instead of embedding credentials directly in the source code.

---

# 🔥 Firebase Setup

Create a Firebase project and enable:

### Authentication

Enable the authentication provider required by the application.

For example:

```text
Firebase Console
      │
      ▼
Authentication
      │
      ▼
Enable Sign-in Provider
```

### Firestore

Create a Firestore database and configure the appropriate security rules.

The application uses a `users` collection and accesses user documents by Firebase UID. It stores profile information, completed videos, and quiz results.

---

# ▶️ Running the Application

## Start the Backend

Open a terminal:

```bash
cd backend
npm start
```

The Express backend listens on:

```text
http://localhost:5000
```

The current backend exposes:

```text
GET /api/content
```

which returns sample JSON content.

---

## Start the Frontend

Open another terminal:

```bash
npm start
```

The React development server runs at:

```text
http://localhost:3000
```

The project was originally bootstrapped using Create React App and currently uses `react-scripts` for development and production builds.

---

# 🧪 Available Scripts

### Start Development Server

```bash
npm start
```

Runs the application in development mode.

---

### Build for Production

```bash
npm run build
```

Creates an optimized production build.

---

### Run Tests

```bash
npm test
```

Runs the project's test runner.

---

# 🔄 Complete User Journey

```text
                     ┌──────────────┐
                     │    Visitor   │
                     └───────┬──────┘
                             │
                    Register / Login
                             │
                             ▼
                    ┌────────────────┐
                    │  Student Home  │
                    └───────┬────────┘
                            │
             ┌──────────────┼───────────────┐
             │              │               │
             ▼              ▼               ▼
        ┌─────────┐    ┌─────────┐    ┌──────────┐
        │ Courses │    │ Quizzes │    │ Profile  │
        └────┬────┘    └────┬────┘    └─────┬────┘
             │              │               │
             ▼              ▼               ▼
        YouTube API      AI Quiz       Progress
             │           Generator      History
             │              │               │
             ▼              ▼               ▼
        Watch Videos    Take Quiz      View Stats
             │              │
             ▼              ▼
        Track Progress   Save Results
             │              │
             └──────────┬───┘
                        ▼
                Personalized Learning
```

---

# 🔐 Security Architecture

The application uses multiple services to handle different responsibilities:

```text
Authentication
      │
      ▼
Firebase Auth
      │
      ▼
Authenticated User
      │
      ▼
Firestore
      │
      ├── Profile
      ├── Course Progress
      └── Quiz Results
```

External APIs provide learning and AI functionality:

```text
React Application
      │
      ├──────────────► YouTube Data API
      │                    │
      │                    ▼
      │              Course Videos
      │
      └──────────────► OpenRouter / LLM
                           │
                           ▼
                       AI Quizzes
```

---

# ⚠️ Security Considerations

**Important:** The current repository contains API credentials directly in frontend source code.

For example, the Firebase configuration is present in `src/services/firebase.js`, while the YouTube and OpenRouter credentials are also embedded in frontend service files.

### Recommended actions

* [ ] Rotate all exposed API credentials.
* [ ] Move secrets into environment variables.
* [ ] Never commit `.env.local`.
* [ ] Add `.env.local` to `.gitignore`.
* [ ] Restrict Firebase API access appropriately.
* [ ] Restrict YouTube API keys by application/API where possible.
* [ ] Move AI API requests to the backend.
* [ ] Never expose privileged AI API credentials in browser code.
* [ ] Configure strict Firebase Firestore security rules.
* [ ] Validate all user-provided data.
* [ ] Add rate limiting to backend endpoints.
* [ ] Configure production CORS rules instead of allowing unrestricted origins.
* [ ] Use HTTPS in production.

> **Especially important:** `dangerouslyAllowBrowser: true` is currently used for the OpenAI-compatible client. This means the AI API request is being made from browser-side code, which is not appropriate for protecting a secret API key.

A better architecture is:

```text
Browser
   │
   │ Quiz Request
   ▼
Express Backend
   │
   │ Protected API Key
   ▼
OpenRouter / LLM
   │
   ▼
Generated Quiz
   │
   ▼
Browser
```

---

# 🚀 Future Enhancements

## 🎓 Learning

* [ ] Structured course curriculum
* [ ] Course categories
* [ ] Lesson completion percentage
* [ ] Course certificates
* [ ] Learning streaks
* [ ] Personalized course recommendations
* [ ] Bookmark lessons
* [ ] Notes for individual lessons

## 🤖 AI

* [ ] AI study assistant
* [ ] AI explanations for incorrect answers
* [ ] AI-generated study plans
* [ ] Adaptive difficulty
* [ ] Personalized questions based on previous performance
* [ ] AI-generated summaries
* [ ] AI flashcards

## 📊 Analytics

* [ ] Learning dashboard
* [ ] Weekly study-time charts
* [ ] Quiz performance graphs
* [ ] Topic-wise performance
* [ ] Learning streak tracking
* [ ] Course completion statistics

## 🔐 Security

* [ ] Backend API proxy for external services
* [ ] Proper secret management
* [ ] Firebase security-rule hardening
* [ ] Rate limiting
* [ ] Input validation
* [ ] Secure CORS configuration
* [ ] Role-based authorization

## 🌐 Platform

* [ ] Responsive mobile interface
* [ ] Progressive Web App support
* [ ] Notifications
* [ ] Discussion forums
* [ ] Student leaderboard
* [ ] Instructor dashboard
* [ ] Course creation system

---

# 🧪 Testing Strategy

The platform can be tested across several areas.

### Authentication

```text
✓ User registration
✓ User login
✓ Invalid credentials
✓ Session persistence
✓ Logout
✓ Protected profile access
```

### Courses

```text
✓ Course listing
✓ Course selection
✓ YouTube search
✓ Video playback
✓ Lesson completion
✓ Firestore progress update
```

### AI Quizzes

```text
✓ Topic selection
✓ Difficulty selection
✓ Question count
✓ Quiz generation
✓ Answer evaluation
✓ Score calculation
✓ Answer review
✓ Quiz result persistence
```

### Study Tracker

```text
✓ Start timer
✓ Pause timer
✓ Save session
✓ Calculate study hours
✓ Persist hours after refresh
```

---

# 🧠 Educational Value

My E-Portal demonstrates several important concepts in modern web development:

* Component-based frontend architecture
* Client-side routing
* Context-based state management
* Authentication
* Cloud databases
* REST API integration
* Third-party API consumption
* AI/LLM integration
* Browser storage
* Asynchronous JavaScript
* CRUD-style cloud data operations
* Personalized learning systems

---

# 📚 Example Learning Workflow

A student can use the platform as follows:

```text
1. Create an account
        │
        ▼
2. Explore a technical subject
        │
        ▼
3. Select a course
        │
        ▼
4. Watch recommended tutorials
        │
        ▼
5. Mark completed lessons
        │
        ▼
6. Generate an AI quiz
        │
        ▼
7. Select difficulty
        │
        ▼
8. Complete the quiz
        │
        ▼
9. Review mistakes
        │
        ▼
10. Track progress
        │
        ▼
11. Continue learning
```

---

# 🤝 Contributing

Contributions and improvements are welcome.

### Development Workflow

```bash
git clone https://github.com/Venksz12/my-eportal.git

cd my-eportal

git checkout -b feature/your-feature

npm install

git add .

git commit -m "Add your feature"

git push origin feature/your-feature
```

Then open a pull request on GitHub.

### Contribution Ideas

You can contribute by improving:

* UI/UX
* Accessibility
* Security
* AI functionality
* Course management
* Testing
* Performance
* Documentation
* Mobile responsiveness

---

# 🐛 Bug Reports

If you discover an issue, please provide:

* A clear description
* Steps to reproduce
* Expected behavior
* Actual behavior
* Browser and version
* Operating system
* Console errors
* Screenshots where appropriate

For security vulnerabilities, avoid publicly exposing sensitive credentials or exploit details.

---

# 📌 Known Limitations

The current implementation has several areas that should be considered before production deployment:

1. External API credentials are currently present in frontend source files.
2. The OpenRouter/LLM request is currently performed directly from browser-side code.
3. The Express backend currently contains a small mock-content endpoint rather than serving as the primary API layer.
4. The study timer is stored locally in the browser rather than being synchronized with the user's cloud profile.
5. Course content is dynamically sourced from YouTube rather than being managed as a native course database.
6. Production-grade authorization and API protection should be strengthened.

These limitations are based on the current source implementation.

---

# 🚀 Production Architecture Recommendation

For a production version, the recommended architecture would be:

```text
                         ┌─────────────────────┐
                         │       Student       │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │   React Frontend    │
                         └──────────┬──────────┘
                                    │
                         HTTPS / REST / JSON
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │   Express Backend   │
                         └──────────┬──────────┘
                                    │
              ┌─────────────────────┼────────────────────┐
              │                     │                    │
              ▼                     ▼                    ▼
       ┌─────────────┐      ┌──────────────┐     ┌──────────────┐
       │   Firebase  │      │   YouTube    │     │  AI Service  │
       │ Auth/DB     │      │     API      │     │  OpenRouter  │
       └─────────────┘      └──────────────┘     └──────────────┘
                                    │                    │
                                    ▼                    ▼
                              Course Content       AI Questions
```

This approach keeps sensitive credentials away from the browser and gives the backend control over validation, authorization, rate limiting, and third-party API access.

---

# 📜 License

The backend package currently declares the **ISC** license. Before publishing the project as a complete open-source product, it is recommended to add a clear root-level `LICENSE` file and explicitly document the licensing terms for the entire project.

---

# 👨‍💻 Author

**Venksz12**

GitHub:

**https://github.com/Venksz12/my-eportal**

---

# ⭐ Support the Project

If you find **My E-Portal** useful or interesting:

* ⭐ Star the repository
* 🍴 Fork the project
* 🐛 Report bugs
* 💡 Suggest improvements
* 🤝 Contribute features

---

<div align="center">

## 🎓 My E-Portal

### Learn • Practice • Track • Improve

**An intelligent learning environment for modern students.**

Built with ❤️ using React, Firebase, Node.js, and AI.

</div>
