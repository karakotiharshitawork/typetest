# TypenTest - Full-Stack Typing Test Platform

Welcome to **TypenTest** - a premium, production-ready typing speed test and practice platform built with modern web technologies.

## 📦 What You Get

This is a **complete, fully functional web application** with:

### ✅ Backend
- Next.js API routes (serverless)
- PostgreSQL database with Prisma ORM
- JWT authentication with bcrypt
- Real-time data processing
- Database models for all features

### ✅ Frontend
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Framer Motion for animations
- Recharts for data visualization
- Zustand for state management

### ✅ Features Implemented
- 🔐 User authentication (signup/login)
- ⌨️ Real-time typing test engine with live WPM/accuracy
- 📊 Dashboard with performance charts
- 🏆 Global leaderboards
- 👤 User profiles with statistics
- 🎯 Practice modes
- 📱 Fully responsive mobile design
- 🌓 Dark mode support

### ✅ Database
- User accounts and profiles
- Test results with detailed metrics
- Leaderboard rankings
- Achievements system
- Notifications
- Session management

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up database (PostgreSQL):**
   ```bash
   createdb typentest
   ```

3. **Configure environment:**
   Create `.env.local`:
   ```
   DATABASE_URL="postgresql://postgres:password@localhost:5432/typentest"
   JWT_SECRET="dev-key"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="dev-secret"
   NEXT_PUBLIC_API_URL="http://localhost:3000/api"
   NODE_ENV="development"
   ```

4. **Initialize database:**
   ```bash
   npm run db:push
   npm run db:seed
   ```

5. **Start development:**
   ```bash
   npm run dev
   ```

Visit **http://localhost:3000** and start typing! 🎉

## 📖 Documentation

- **[SETUP.md](./SETUP.md)** - Detailed setup instructions
- **[README.md](./README.md)** - Complete feature documentation

## 🏗️ Project Structure

```
app/                 # Pages and API routes
├── api/             # Backend endpoints
├── page.tsx         # Landing page
├── test/            # Typing test page
├── dashboard/       # User dashboard
├── leaderboard/     # Rankings
└── profile/         # User profile

components/         # Reusable UI components
lib/               # Utilities and helpers
prisma/            # Database schema & seed
styles/            # Global styles
public/            # Static assets
```

## 🎨 Key Pages

| Page | URL | Purpose |
|------|-----|---------|
| Landing | `/` | Hero, features, stats |
| Typing Test | `/test` | Real-time typing engine |
| Dashboard | `/dashboard` | User stats & charts |
| Leaderboard | `/leaderboard` | Global rankings |
| Profile | `/profile` | User information |
| Practice | `/practice` | Training modes |
| Login | `/login` | Authentication |
| Signup | `/signup` | Registration |

## 🔌 API Endpoints

**Authentication:**
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login
- `POST /api/auth/verify` - Verify token

**Typing:**
- `GET /api/typing/submit` - Get random text
- `POST /api/typing/submit` - Save results

**Users:**
- `GET /api/users/profile` - Get user stats
- `PUT /api/users/profile` - Update profile
- `GET /api/users/public` - Get public profile

**Leaderboard:**
- `GET /api/leaderboard` - Get rankings

## 💾 Database Models

- **User** - User accounts, profiles, roles
- **TestResult** - Individual test metrics
- **LeaderboardEntry** - Rankings by timeframe
- **TypingTest** - Predefined typing texts
- **Achievement** - User badges
- **Notification** - User alerts
- **Session** - Login sessions

## 🔧 Development Commands

```bash
npm run dev              # Start dev server
npm run build            # Production build
npm run start            # Run production server
npm run lint             # Check code quality

npm run db:push          # Sync schema
npm run db:migrate       # Run migrations
npm run db:seed          # Add sample data
npm run db:studio        # Prisma Studio UI
npm run generate         # Generate client
```

## 🎯 Test Accounts (After Seeding)

```
charlie@example.com / password123 (Top ranked - 156 WPM)
alice@example.com / password123 (145 WPM)
bob@example.com / password123 (92 WPM)
```

## 🌟 Key Features

### Real-Time Typing Engine
- Live WPM calculation
- Accuracy tracking
- Character-by-character error detection
- Support for multiple durations (15s, 30s, 60s, 120s)

### Analytics & Tracking
- Performance charts with Recharts
- Best/average WPM
- Accuracy trends
- Error analysis
- Test history

### Leaderboards
- Global rankings
- Multiple timeframes (Daily, Weekly, Monthly, All-Time)
- Real-time rank updates
- Top 100 tracking

### User Experience
- Smooth animations (Framer Motion)
- Gradient designs
- Loading skeletons
- Toast notifications
- Responsive grid layouts
- Professional dark theme

## 🔐 Security Features

✅ JWT-based authentication
✅ Bcrypt password hashing
✅ Input validation (Zod)
✅ Protected API routes
✅ Environment variable encryption
✅ SQL injection prevention (Prisma)
✅ XSS protection (React)

## 📱 Responsive Design

- ✅ Desktop (1920px+)
- ✅ Laptop (1200px)
- ✅ Tablet (768px)
- ✅ Mobile (320px)

## 🚢 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Docker
```bash
docker build -t typentest .
docker run -p 3000:3000 typentest
```

### Traditional Hosting
```bash
npm run build
npm start
```

## 🎁 What's Ready to Deploy

This application is **production-ready**:
- ✅ Type-safe TypeScript codebase
- ✅ Optimized performance
- ✅ Error handling
- ✅ Logging ready
- ✅ Security best practices
- ✅ SEO optimized
- ✅ Mobile optimized

## 🛣️ Next Steps

1. **Customize** - Update colors, fonts, branding
2. **Deploy** - Push to Vercel, Railway, or your server
3. **Monitor** - Add analytics, error tracking
4. **Expand** - Add social features, tournaments, etc.
5. **Scale** - Optimize database, add caching

## 📚 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 💡 Tips

1. **Development**: Use `npm run dev` with hot reload
2. **Database**: Check `npm run db:studio` for visual editor
3. **Styling**: Extend Tailwind in `tailwind.config.ts`
4. **Components**: Create new components in `/components`
5. **API**: Add new routes in `/app/api`

## 🤝 Support & Feedback

This is a complete, feature-rich application. For customization or issues:

1. Check the documentation files
2. Review environment variables
3. Verify database is connected
4. Check browser console for errors
5. Review server logs during `npm run dev`

## 📄 License

MIT - Use freely for personal or commercial projects

---

## 🎉 You're All Set!

Your premium typing test platform is ready. Start the dev server and begin typing!

```bash
npm run dev
```

Happy typing! ⌨️✨
