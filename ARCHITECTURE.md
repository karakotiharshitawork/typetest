# TypenTest - Visual Architecture Guide

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT BROWSER                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │             NEXT.JS FRONTEND (React)                │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │                                                      │  │
│  │  Pages:                                             │  │
│  │  • Landing Page (Hero, Features)                   │  │
│  │  • Login / Signup (Auth)                           │  │
│  │  • Typing Test (Real-time)                         │  │
│  │  • Dashboard (Charts, Stats)                       │  │
│  │  • Leaderboard (Rankings)                          │  │
│  │  • Profile (User Info)                             │  │
│  │  • Practice (Drills)                               │  │
│  │                                                      │  │
│  │  Components:                                        │  │
│  │  • Button, Card, Input, Skeleton, Toast           │  │
│  │                                                      │  │
│  │  State Management:                                  │  │
│  │  • Zustand Stores (Auth, Typing, Theme)           │  │
│  │                                                      │  │
│  │  Styling:                                           │  │
│  │  • Tailwind CSS + Framer Motion                    │  │
│  │                                                      │  │
│  └──────────────────────────────────────────────────────┘  │
│                           ↓                                  │
│                    HTTP/HTTPS                               │
│                      (REST API)                              │
│                                                              │
└──────────────────────┬──────────────────────────────────────┘
                       │
              ┌────────┴────────┐
              │                 │
       ┌──────▼──────┐   ┌──────▼──────┐
       │  Localhost  │   │   Remote    │
       │    :3000    │   │   Server    │
       │  (Dev)      │   │ (Production)│
       └──────┬──────┘   └──────┬──────┘
              │                 │
┌─────────────▼─────────────────▼──────────────────────────────┐
│                    NEXT.JS BACKEND                           │
├────────────────────────────────────────────────────────────  │
│                                                              │
│  API Routes (/api):                                         │
│  • /auth/signup   - Register user                          │
│  • /auth/login    - Login user                             │
│  • /auth/verify   - Verify JWT token                       │
│  • /typing/submit - Save test results                      │
│  • /users/profile - Get user stats (Protected)             │
│  • /users/public  - Get public profile                     │
│  • /leaderboard   - Get rankings                           │
│                                                              │
│  Authentication:                                            │
│  • JWT Token Generation                                    │
│  • Password Hashing (bcrypt)                               │
│  • Token Verification                                      │
│                                                              │
│  Business Logic:                                            │
│  • WPM Calculation                                         │
│  • Accuracy Analysis                                       │
│  • Leaderboard Ranking                                     │
│  • Error Handling                                          │
│                                                              │
│  Validation:                                                │
│  • Zod Schema Validation                                   │
│  • Request Body Validation                                 │
│                                                              │
└────────┬────────────────────────────────────────────────────┘
         │
         │  Prisma ORM
         │  SQL Queries
         │
┌────────▼────────────────────────────────────────────────────┐
│              DATABASE (PostgreSQL)                          │
├────────────────────────────────────────────────────────────┤
│                                                             │
│  Tables:                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │    Users     │  │ TestResults  │  │Leaderboard   │   │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤   │
│  │ id           │  │ id           │  │ id           │   │
│  │ email        │  │ userId (FK)  │  │ userId (FK)  │   │
│  │ username     │  │ testId (FK)  │  │ wpm          │   │
│  │ password     │  │ wpm          │  │ accuracy     │   │
│  │ displayName  │  │ accuracy     │  │ rank         │   │
│  │ avatar       │  │ duration     │  │ timeframe    │   │
│  │ bio          │  │ errors       │  │ updatedAt    │   │
│  │ role         │  │ totalKeys    │  │              │   │
│  │ createdAt    │  │ correctKeys  │  │              │   │
│  │ updatedAt    │  │ createdAt    │  │              │   │
│  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │TypingTests  │  │Achievements  │  │Notifications │   │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤   │
│  │ id           │  │ id           │  │ id           │   │
│  │ title        │  │ userId (FK)  │  │ type         │   │
│  │ content      │  │ name         │  │ title        │   │
│  │ difficulty   │  │ description  │  │ message      │   │
│  │ source       │  │ unlockedAt   │  │ read         │   │
│  │ createdAt    │  │              │  │ createdAt    │   │
│  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 User Flow Diagram

```
┌─────────────────────────────────────────────────────┐
│              START: Landing Page                    │
└────┬────────────────────────────────────────────────┘
     │
     ├──────────────┬────────────────┬──────────────┐
     │              │                │              │
     ▼              ▼                ▼              ▼
  SIGNUP         LOGIN            TRY DEMO      FEATURES
   (New)       (Existing)        (Anonymous)   (Read)
     │              │                │              │
     ├──────────────┴────────────────┴──────────────┤
     │                                              │
     ▼                                              ▼
 AUTHENTICATED                              NOT AUTHENTICATED
     │                                              │
     ▼                                              ▼
  DASHBOARD                                  /test (Demo)
     │                                              │
     ├────┬─────────┬─────────┬──────────┤         │
     │    │         │         │          │         │
     ▼    ▼         ▼         ▼          ▼         │
   TEST PRACTICE LEADERBOARD PROFILE   STATS     │
     │    │         │         │          │         │
     └────┴─────────┴─────────┴──────────┴─────────┘
                      │
                      ▼
              View Results & Stats
                      │
          ┌───────────┴──────────┐
          │                      │
          ▼                      ▼
      TRY AGAIN            IMPROVE (Practice)
          │                      │
          └──────────┬───────────┘
                     │
                     ▼
                REPEAT
```

## 🔐 Authentication Flow

```
┌─────────────────────────────────────────────┐
│          USER REGISTRATION/LOGIN             │
└────┬────────────────────────────────────────┘
     │
     ▼
┌────────────────────────────────────────────┐
│ Email & Password Form (Frontend)           │
└────┬────────────────────────────────────────┘
     │ Form Submission
     ▼
┌────────────────────────────────────────────┐
│ /api/auth/signup or /api/auth/login       │
├────────────────────────────────────────────┤
│ • Validate Input (Zod)                    │
│ • Hash Password (bcryptjs)                │
│ • Query Database (Prisma)                 │
│ • Generate JWT Token                      │
└────┬────────────────────────────────────────┘
     │ Return Token
     ▼
┌────────────────────────────────────────────┐
│ Store Token in localStorage                │
│ Redirect to Dashboard                      │
└────┬────────────────────────────────────────┘
     │
     ▼ Protected Request
┌────────────────────────────────────────────┐
│ Include Token in Authorization Header      │
└────┬────────────────────────────────────────┘
     │ Authorization: Bearer <token>
     ▼
┌────────────────────────────────────────────┐
│ /api/users/profile (Protected)            │
├────────────────────────────────────────────┤
│ • Verify JWT Token                        │
│ • Extract userId from token               │
│ • Query user data                         │
│ • Return protected resource               │
└────────────────────────────────────────────┘
```

## ⌨️ Typing Test Flow

```
┌─────────────────────────────────────────────┐
│      USER VISITS /test PAGE                 │
└────┬────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────┐
│  Display Test Interface                     │
│  • Timer (60s default)                     │
│  • Test Text Area                          │
│  • Stats Display (WPM, Accuracy)           │
│  • User Input Field                        │
└────┬────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────┐
│  GET /api/typing/submit                    │
│  → Fetch Random Test Paragraph             │
└────┬────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────┐
│  USER CLICKS INPUT (Start)                  │
│  • Timer begins                            │
│  • Real-time calculation starts            │
└────┬────────────────────────────────────────┘
     │
     ├─ OnKeyPress Event Every Character
     │  └──► Calculate:
     │       • WPM = (Keystrokes / 5) / Minutes
     │       • Accuracy = (Correct / Total) × 100
     │       • Update UI in Real-Time
     │
     ▼
┌─────────────────────────────────────────────┐
│  TIMER REACHES 0 or USER CLICKS FINISH     │
└────┬────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────┐
│  POST /api/typing/submit                   │
│  Send Test Result:                         │
│  • wpm, accuracy, duration                 │
│  • totalKeystrokes, correctKeystrokes      │
│  • errors, rawText                         │
└────┬────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────┐
│  Database Storage                           │
│  • Create TestResult record                │
│  • Update LeaderboardEntry                 │
│  • Check for achievements                  │
└────┬────────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────────┐
│  Display Results Screen                    │
│  • Final WPM & Accuracy                   │
│  • Character Statistics                   │
│  • Comparison to Previous Tests            │
│  • Option to Retry or Practice             │
└─────────────────────────────────────────────┘
```

## 📊 Database Relationships

```
User (1) ─────┬────── (Many) TestResult
              │
              ├────── (Many) Achievement
              │
              └────── (Many) LeaderboardEntry


TestResult (Many) ─────┬────── (1) User
                       │
                       └────── (1) TypingTest


Achievement (Many) ────── (1) User


LeaderboardEntry (Many) ────── (1) User


TypingTest (1) ─────┬────── (Many) TestResult
                    │
                    └────── (Reference in)


Session (Many) ────── (1) User


Notification (Many) ────── (0..1) Related Entity
```

## 🔄 Data Flow Diagram

```
Browser State (Zustand)
├── Auth Store (user, token)
├── Typing Store (testText, userInput, isActive)
└── Theme Store (isDark)
        │
        ├──────────────────┐
        │                  │
        ▼                  ▼
   Form Input         API Request
        │                  │
        │        ┌─────────┘
        │        │
        ▼        ▼
  Validation  Processing
        │        │
        └────┬───┘
             │
             ▼
      Database Update
             │
        ┌────┼────┐
        │         │
        ▼         ▼
     Query    Cache
        │         │
        └────┬────┘
             │
             ▼
   Response to Frontend
             │
             ▼
      Update Browser State
             │
             ▼
      Trigger Re-render
             │
             ▼
      Update UI
```

## 📁 Folder Structure Visual

```
TypenTest/
├── app/                          (Next.js App Router)
│   ├── api/                      (Backend)
│   │   ├── auth/                 (Authentication)
│   │   │   ├── signup/route.ts
│   │   │   ├── login/route.ts
│   │   │   └── verify/route.ts
│   │   ├── typing/               (Typing Tests)
│   │   │   └── submit/route.ts
│   │   ├── users/                (User Management)
│   │   │   ├── profile/route.ts
│   │   │   └── public/route.ts
│   │   └── leaderboard/          (Rankings)
│   │       └── route.ts
│   ├── layout.tsx                (Root Layout)
│   ├── page.tsx                  (Landing)
│   ├── login/                    (Login Page)
│   ├── signup/                   (Signup Page)
│   ├── test/                     (Typing Test)
│   ├── dashboard/                (User Dashboard)
│   ├── leaderboard/              (Rankings Page)
│   ├── profile/                  (User Profile)
│   └── practice/                 (Practice Modes)
│
├── components/                   (React Components)
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Card.tsx
│       ├── Skeleton.tsx
│       └── Toast.tsx
│
├── lib/                          (Utilities)
│   ├── typing-engine.ts          (WPM/Accuracy)
│   ├── auth.ts                   (JWT)
│   ├── api-utils.ts              (API Helpers)
│   ├── types.ts                  (Types)
│   ├── store.ts                  (Zustand Stores)
│   └── utils/
│       ├── helpers.ts
│       └── validation.ts
│
├── server/                       (Server Logic)
│   ├── db.ts                     (Prisma Client)
│   └── actions.ts                (Server Functions)
│
├── prisma/                       (Database)
│   ├── schema.prisma             (Models)
│   └── seed.js                   (Sample Data)
│
├── styles/                       (Styling)
│   └── globals.css
│
├── public/                       (Static Assets)
│   └── images/
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── .env.local
├── README.md
├── SETUP.md
├── QUICK_START.md
└── ...more docs
```

## 🔗 API Request/Response Flow

```
Frontend Component
       │
       ▼
    fetch()
       │
       ├─ Method: POST/GET/PUT
       ├─ URL: /api/endpoint
       ├─ Headers: { Authorization: Bearer <token> }
       └─ Body: { JSON Data }
       │
       ▼
   Next.js Route Handler
       │
       ├─ Extract Request Data
       ├─ Validate Input (Zod)
       ├─ Check Authentication
       ├─ Call Database (Prisma)
       └─ Return Response
       │
       ▼
   Database
       │
       ├─ Execute Query
       ├─ Return Results
       └─ Update State
       │
       ▼
   API Response
       │
       ├─ Status Code (200, 201, 400, 401, 500)
       ├─ Headers: { Content-Type: application/json }
       └─ Body: { success: true/false, data: {...} }
       │
       ▼
   Frontend Processing
       │
       ├─ Parse Response
       ├─ Update State (Zustand)
       ├─ Show Toast/Error
       └─ Update UI
```

---

This visual guide helps understand how TypenTest works at every level!
