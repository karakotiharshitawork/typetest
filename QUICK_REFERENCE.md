# TypenTest - Quick Reference Guide

## 🚀 5-Minute Setup

```bash
# 1. Install and configure
npm install
cp .env.example .env.local

# 2. Setup database
npx prisma db push

# 3. Start dev server
npm run dev

# 4. Open browser
# Visit http://localhost:3000
```

---

## 📍 QUICK NAVIGATION

### Pages
| Page | Path | Purpose |
|------|------|---------|
| Home | `/` | Landing with 10 sections |
| Typing Test | `/typing-test` | Real-time test |
| Practice | `/practice` | 6 lessons |
| Games | `/games` | 4 mini-games |
| Features | `/features` | 9 features |
| Media | `/media` | Blogs/videos |
| FAQ | `/faq` | 32 Q&As |
| About | `/about` | Company info |
| Leaderboard | `/leaderboard` | Rankings |
| Shortcuts | `/shortcuts` | Shortcuts |
| Keyboard Checker | `/keyboard-checker` | Diagnostics |
| Dashboard | `/dashboard` | Analytics |
| Profile | `/profile` | User profile |
| Login/Signup | `/login`, `/signup` | Auth |

### API Routes
```
POST /api/auth/signup
POST /api/auth/login
POST /api/auth/verify
POST /api/auth/logout
POST /api/typing/submit
GET /api/typing/results/[userId]
GET /api/leaderboard
```

---

## 🔧 KEY FILES

### Core Logic
- `lib/typing-engine.ts` - WPM/accuracy calculator
- `lib/auth.ts` - Authentication utilities
- `lib/types.ts` - TypeScript types
- `lib/store.ts` - Zustand store

### Components
- `components/Header.tsx` - Navigation
- `components/Footer.tsx` - Footer
- `components/ui/Button.tsx` - Button
- `components/ui/Card.tsx` - Card
- `components/ui/Input.tsx` - Input
- `components/ui/Toast.tsx` - Toast
- `components/ui/Skeleton.tsx` - Skeleton

### Configuration
- `tailwind.config.js` - Styles
- `next.config.js` - Build config
- `tsconfig.json` - TypeScript
- `prisma/schema.prisma` - Database

### Styling
- `styles/globals.css` - Global styles
- Includes: fonts, animations, utilities

---

## 💻 DEVELOPMENT COMMANDS

```bash
# Development
npm run dev           # Start dev server

# Build & Run
npm run build         # Build for production
npm start             # Start production server

# Database
npx prisma db push   # Sync schema
npx prisma studio   # View database
npx prisma migrate dev  # Create migration

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # TypeScript check

# Clean Install
npm install          # Install dependencies
rm -rf .next node_modules  # Clean everything
```

---

## 🎨 COLOR PALETTE

```css
/* Primary */
--pastel-purple-light: #E9D5FF
--pastel-purple-dark: #C084FC

/* Secondary */
--pastel-blue-light: #BFDBFE
--pastel-blue-dark: #60A5FA

/* Accent */
--pastel-pink: #F472B6
--pastel-mint: #5EEAD4

/* Background */
--cream: #FFFBEB
--white: #FFFFFF
```

---

## 🧩 COMPONENT USAGE

### Button
```tsx
<Button variant="gradient" size="lg">
  Get Started
</Button>
```

### Card
```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

### Input
```tsx
<Input 
  label="Email" 
  icon={Mail}
  placeholder="Enter email"
/>
```

### Toast
```tsx
<Toast type="success" title="Success!" message="Task completed" />
```

---

## 📊 TYPING ENGINE API

```typescript
const engine = new TypingEngine(testText);

// Methods
engine.start()              // Begin test
engine.recordInput(input)   // Record typing
engine.calculateWPM()       // WPM number
engine.calculateAccuracy()  // Accuracy 0-100
engine.countErrors()        // Error count
engine.analyzeMistakes()    // Mistake details
engine.getStats()           // Full statistics
engine.isTestComplete()     // Boolean
engine.getProgress()        // Progress 0-100
engine.getConsistency()     // Consistency 0-100
```

---

## 🔐 AUTHENTICATION FLOW

```
1. User signs up at /signup
   ↓
2. POST /api/auth/signup validates & creates user
   ↓
3. JWT token returned
   ↓
4. Token stored in local storage
   ↓
5. All API requests include: Authorization: Bearer {token}
   ↓
6. GET /api/auth/verify validates token
```

---

## 📱 RESPONSIVE BREAKPOINTS

```typescript
sm: 640px    // Mobile
md: 768px    // Tablet
lg: 1024px   // Desktop
xl: 1280px   // Large
2xl: 1536px  // Extra Large
```

---

## 🌓 DARK MODE

```tsx
// Automatic with Tailwind
<div className="bg-white dark:bg-slate-900">
  Content adapts to light/dark mode
</div>
```

---

## 🚀 DEPLOYMENT TIPS

### Before Deploying
1. Run `npm run build` - Check for errors
2. Set production environment variables
3. Configure PostgreSQL database
4. Test all API routes
5. Verify responsive design

### Vercel Deployment
```bash
npm install -g vercel
vercel
# Follow prompts
```

### Environment Variables
```env
DATABASE_URL="postgresql://user:pass@host/db"
JWT_SECRET="production-secret-key"
NEXT_PUBLIC_API_URL="https://typentest.com/api"
NODE_ENV="production"
```

---

## 🐛 DEBUGGING

### Check Database
```bash
npx prisma studio   # Open database viewer
```

### View Types
```bash
npm run type-check  # Find type errors
```

### Build Errors
```bash
rm -rf .next
npm run build        # Rebuild
```

### API Testing
```bash
# Test signup
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Test123!"}'
```

---

## 📚 IMPORTANT LINKS

| Resource | Link |
|----------|------|
| Next.js Docs | https://nextjs.org/docs |
| Prisma Docs | https://prisma.io/docs |
| TailwindCSS | https://tailwindcss.com/docs |
| Framer Motion | https://www.framer.com/motion |
| TypeScript | https://www.typescriptlang.org/docs |
| React Hooks | https://react.dev/reference/react |

---

## ⚡ PERFORMANCE TIPS

1. **Image Optimization** - Use Next.js Image component
2. **Code Splitting** - Pages auto-split
3. **CSS Purging** - TailwindCSS removes unused CSS
4. **API Caching** - Add cache headers to API
5. **Database Indexes** - Already configured in Prisma

---

## 🔒 SECURITY CHECKLIST

- [x] Password hashing (bcryptjs)
- [x] JWT tokens
- [x] Input validation (Zod)
- [x] Environment variables hidden
- [x] HTTPS ready
- [x] CORS configured
- [x] SQL injection protected (Prisma)
- [x] XSS protection

---

## ⚙️ ARCHITECTURE

```
User Browser
     ↓
Next.js App (SSR)
     ↓
React Components
     ↓
API Routes
     ↓
Prisma ORM
     ↓
PostgreSQL/SQLite
```

---

## 📊 DATABASE MODELS

```
User → TypingResult
    → PracticeLog
    → Achievement
    → LeaderboardEntry
    → Session
```

---

## 🎯 CODE STYLE

### File Naming
- Pages: `page.tsx`
- Components: `PascalCase.tsx`
- Utils: `camelCase.ts`
- Types: `types.ts`

### Import Order
```typescript
1. React imports
2. Next imports
3. Third-party
4. Local components
5. Local utilities
6. Types
```

### Component Structure
```typescript
'use client';  // Client directive if needed

// Imports
import React from 'react';
import { motion } from 'framer-motion';

// Component
export default function Component() {
  return (
    // JSX
  );
}
```

---

## 🚨 COMMON ISSUES & FIXES

| Issue | Solution |
|-------|----------|
| Build fails | Run `npm run build` to see errors |
| Database error | Check `DATABASE_URL` in `.env.local` |
| Types missing | Run `npm run type-check` |
| Page 404 | Check file path in `app/` |
| API 401 | Missing/invalid JWT token |
| Styles not working | Rebuild with `rm -rf .next && npm run dev` |
| Port 3000 in use | Change: `npm run dev -- -p 3001` |

---

## 📞 SUPPORT RESOURCES

- 📖 **Full Guide**: Read `IMPLEMENTATION_GUIDE.md`
- 📋 **Overview**: Check `README_NEW.md`
- 📊 **Summary**: See `PROJECT_COMPLETION_SUMMARY.md`
- 💬 **Code Comments**: Read inline documentation
- 🔍 **Types**: Check `lib/types.ts`

---

## ✨ QUICK WINS FOR ENHANCEMENT

- [ ] Add user avatars
- [ ] Implement social sharing
- [ ] Add email notifications
- [ ] Create admin dashboard
- [ ] Add payment system
- [ ] Implement WebSockets for live leaderboard
- [ ] Create mobile app
- [ ] Add AI typing suggestions

---

**TypenTest - Quick Reference v1.0**  
*Last Updated: March 2026*
