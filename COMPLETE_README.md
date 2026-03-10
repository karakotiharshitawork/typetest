# TypenTest - Premium Typing Speed Platform

![TypenTest](https://img.shields.io/badge/TypenTest-v1.0.0-blueviolet)
![Next.js](https://img.shields.io/badge/Next.js-14.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-06B6D4)
![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748)

A modern, premium typing improvement platform where users can test, analyze, and improve their typing speed with real-time analytics, progress tracking, keyboard diagnostics, and gamified learning.

## 🚀 Features

### Core Features
- **Real-Time Typing Test** - Advanced typing engine with live WPM and accuracy tracking
- **Multiple Duration Modes** - 15s, 30s, 60s, and 120-second tests
- **Detailed Analytics** - WPM, accuracy, error analysis, and consistency scores
- **Practice Lessons** - Structured lessons for home row, top row, bottom row, words, sentences, and paragraphs
- **Keyboard Shortcuts** - Comprehensive searchable shortcut library (Windows, Mac, Developer)
- **Keyboard Health Checker** - Detect stuck keys and analyze response latency
- **Global Leaderboard** - Compete with users worldwide (Daily, Weekly, Monthly, All-Time)
- **User Dashboard** - Track progress, view stats, and manage profile
- **Achievement System** - Unlock badges and achievements
- **Dark/Light Theme** - Smooth theme switching with persistent preference storage

### Design Features
- **Premium UI** - Beautiful glassmorphism design with smooth animations
- **Pastel Color Palette** - Elegant purple, blue, pink, and mint color scheme
- **Fully Responsive** - Perfect on mobile, tablet, and desktop
- **Smooth Animations** - Framer Motion animations throughout
- **Toast Notifications** - User feedback for actions

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with SSR
- **TypeScript** - Type-safe development
- **TailwindCSS 3.3** - Utility-first CSS framework
- **Framer Motion** - Advanced animations and interactions
- **React Hook Form** - Efficient form handling
- **Recharts** - Data visualization charts
- **Zustand** - Lightweight state management
- **Lucide React** - Beautiful icon library

### Backend
- **Node.js + Next.js API Routes** - Serverless backend
- **Prisma ORM** - Type-safe database access
- **PostgreSQL/SQLite** - Database
- **JWT Authentication** - Secure session management
- **bcryptjs** - Password hashing
- **Zod** - Schema validation

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL (optional, SQLite used by default for development)

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd typentest
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
# Database URL (SQLite for development)
DATABASE_URL="file:./prisma/dev.db"

# JWT Secret (Change in production!)
JWT_SECRET="your-super-secret-jwt-key-change-this"

# API URL
NEXT_PUBLIC_API_URL="http://localhost:3000/api"

# Node Environment
NODE_ENV="development"
```

4. **Initialize the database**
```bash
npx prisma db push
```

5. **Start development server**
```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

## 🎮 Usage Guide

### Starting a Typing Test
1. Navigate to **Typing Test** from the navigation
2. Select test duration (15s, 30s, 60s, 120s)
3. Click **Start Test**
4. Type the provided text as quickly and accurately as possible
5. View your results with detailed statistics

### Practice Lessons
1. Go to **Practice**
2. Select a lesson from the left sidebar
3. Read the instruction and content
4. Type in the practice area
5. Track your WPM and accuracy in real-time

### Keyboard Checker
1. Navigate to **Keyboard Checker**
2. Click **Start Test**
3. Press every key on your keyboard
4. See which keys have response issues

### Checking Shortcuts
1. Go to **Shortcuts** page
2. Search or browse keyboard shortcuts
3. Click on a shortcut to copy it

## 📊 Project Structure

```
typentest/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx               # Root layout with Header/Footer
│   ├── page.tsx                 # Home/Landing page
│   ├── typing-test/page.tsx     # Typing test page
│   ├── practice/page.tsx        # Practice lessons
│   ├── shortcuts/page.tsx       # Keyboard shortcuts
│   ├── keyboard-checker/page.tsx # Keyboard diagnostics
│   ├── leaderboard/page.tsx     # Global leaderboard
│   └── api/                     # API routes
├── components/                   # React components
│   ├── Header.tsx               # Navigation header
│   ├── Footer.tsx               # Footer
│   └── ui/                      # UI components
├── lib/                          # Utilities & logic
│   ├── auth.ts                  # Authentication utilities
│   ├── types.ts                 # TypeScript types
│   ├── typing-engine.ts         # Typing test engine
│   └── utils/
├── prisma/                       # Prisma ORM
│   └── schema.prisma            # Database schema
├── styles/                       # Global styles
│   └── globals.css              # Global CSS
├── tailwind.config.js           # TailwindCSS config
└── package.json                 # Dependencies
```

## 🎨 Premium Design Features

### Color Palette
- **Pastel Purple** - Primary accent color
- **Pastel Blue** - Secondary accent
- **Pastel Pink** - Tertiary accent
- **Soft Mint** - Success states
- **Light Cream** - Background
- **Dark Slate** - Dark mode background

### Glassmorphism Effects
- Frosted glass cards with backdrop blur
- Semi-transparent backgrounds
- Subtle borders and shadows
- Smooth hover animations

### Animations
- Page transition animations
- Hover card animations
- Animated counter transitions
- Loading skeleton animations
- Smooth scrolling

## 🔐 Security

- **Password Security** - bcryptjs hashing with 10 salt rounds
- **JWT Tokens** - Secure token-based authentication
- **Input Validation** - Zod schema validation
- **CORS Protection** - Configured API routes
- **Environment Variables** - Sensitive data in .env.local

## 📈 Performance Optimizations

- Server-side rendering with Next.js
- Image optimization
- CSS minification and purging
- Code splitting and lazy loading
- Optimized animations

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
1. Build: `npm run build`
2. Start: `npm start`
3. Set environment variables
4. Setup PostgreSQL database
5. Run migrations: `npx prisma migrate deploy`

## 📱 Mobile Optimization

- Fully responsive design
- Touch-friendly interface
- Mobile-optimized navigation
- Optimized for all screen sizes

## 🎯 Key Features Implementation

### Typing Engine
Located in `lib/typing-engine.ts`
- Real-time WPM calculation
- Accuracy percentage tracking
- Error analysis and reporting
- Keystroke timing analysis
- Progress percentage tracking

### Authentication System
Located in `lib/auth.ts`
- Password hashing with bcryptjs
- JWT token generation and verification
- Input validation
- Secure session management

### UI Components
Built with TailwindCSS and Framer Motion
- Reusable Button component with variants
- Card component with glass effect
- Input component with validation
- Toast notification system
- Skeleton loaders

## 🐛 Troubleshooting

### Database Issues
```bash
npx prisma db push --skip-generate
```

### Build Errors
```bash
rm -rf .next
npm run build
```

### Dependency Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data

## 📄 License

MIT License - See LICENSE file for details

## 🙏 Built With

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [TailwindCSS](https://tailwindcss.com/) - Utility CSS
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Prisma](https://www.prisma.io/) - Database ORM
- [Zustand](https://github.com/pmndrs/zustand) - State management

---

**Built with ❤️ for typing enthusiasts**

Visit our site: [typentest.com](https://typentest.com)
