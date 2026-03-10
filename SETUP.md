# TypenTest - Complete Setup Guide

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up PostgreSQL
```bash
# Create database (using psql or pgAdmin)
createdb typentest

# Or use Docker
docker run --name postgres -e POSTGRES_PASSWORD=password -d -p 5432:5432 postgres
```

### 3. Configure Environment
Create `.env.local` file:
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/typentest"
JWT_SECRET="dev-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="dev-nextauth-secret"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
NODE_ENV="development"
```

### 4. Initialize Database
```bash
npm run db:push
npm run db:seed
```

### 5. Start Development Server
```bash
npm run dev
```

Visit http://localhost:3000

## 📋 What's Included

✅ **Complete Next.js 14 Application**
- App Router with TypeScript
- All pages fully styled
- Working authentication system
- Real-time typing engine
- Database integration

✅ **Database (Prisma + PostgreSQL)**
- User management
- Test results storage
- Leaderboard rankings
- Achievement tracking
- Seed data included

✅ **Authentication**
- JWT tokens
- Bcrypt password hashing
- Protected routes
- Session management

✅ **Features**
- Landing page with animations
- Real-time typing tests
- Dashboard with charts
- Global leaderboards
- User profiles
- Practice modes
- Fully responsive design

## 🔑 Test Accounts (After Seeding)

```
Account 1 (Top Ranked):
Email: charlie@example.com
Password: password123
Username: charlie_speed
WPM: 156.7

Account 2:
Email: alice@example.com
Password: password123
Username: alice_types
WPM: 145.5

Account 3:
Email: bob@example.com
Password: password123
Username: bob_fast
WPM: 92.3
```

## 📁 Project Files Overview

### Pages Created:
- `/app/page.tsx` - Landing page with hero, features, stats
- `/app/login/page.tsx` - Login form
- `/app/signup/page.tsx` - Signup form
- `/app/test/page.tsx` - Real-time typing test
- `/app/dashboard/page.tsx` - User dashboard with charts
- `/app/leaderboard/page.tsx` - Global rankings
- `/app/profile/page.tsx` - User profile
- `/app/practice/page.tsx` - Practice modes

### API Routes Created:
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify` - Token verification
- `GET /api/typing/submit` - Get test text
- `POST /api/typing/submit` - Save test results
- `GET /api/users/profile` - Get user stats
- `PUT /api/users/profile` - Update profile
- `GET /api/users/public` - Get public profile
- `GET /api/leaderboard` - Get rankings

### Components Created:
- `Button.tsx` - Reusable button with variants
- `Card.tsx` - Reusable card component
- `Input.tsx` - Form input with error handling
- `Skeleton.tsx` - Loading skeleton
- `Toast.tsx` - Toast notifications

### Utilities:
- `typing-engine.ts` - WPM, accuracy calculations
- `auth.ts` - JWT verification
- `store.ts` - Zustand stores
- `validation.ts` - Zod schemas
- `helpers.ts` - Helper functions

## 🔧 Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run lint             # Check code quality
npm run build            # Build for production
npm start                # Start production server

# Database
npm run db:push          # Sync schema with database
npm run db:migrate       # Run migrations
npm run db:seed          # Populate sample data
npm run db:studio        # Open Prisma Studio
npm run generate         # Generate Prisma client
```

## 🎨 UI/UX Features

✨ **Design Highlights:**
- Premium dark theme with gradients
- Smooth Framer Motion animations
- Glassmorphism effects
- Responsive grid layouts
- Custom scrollbar styling
- Glowing button effects
- Real-time stat updates
- Chart visualizations

## 🔐 Security

✅ **Implemented:**
- JWT token-based auth
- Bcrypt password hashing
- Input validation with Zod
- Protected API routes
- Secure environment variables
- HttpOnly cookie support (ready)
- CORS headers (ready)

## 📊 Database Models

**User** - Store user accounts and profiles
**TestResult** - Store individual typing test results
**LeaderboardEntry** - Rank users by performance
**TypingTest** - Store predefined typing texts
**Achievement** - Track user badges
**Notification** - Store user notifications
**Session** - Manage login sessions

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment for Production
Update `.env.production`:
```
DATABASE_URL=your-production-db-url
JWT_SECRET=generate-a-strong-secret
NEXTAUTH_SECRET=generate-a-strong-secret
NEXT_PUBLIC_API_URL=your-domain.com/api
NODE_ENV=production
```

## 🐛 Troubleshooting

**Database won't connect?**
```bash
# Check if PostgreSQL is running
psql -U postgres

# Create database manually
createdb typentest

# Test connection
echo "SELECT 1" | psql postgresql://postgres:password@localhost:5432/typentest
```

**Port 3000 in use?**
```bash
# Kill process on port 3000
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

**Build errors?**
```bash
rm -rf .next node_modules
npm install
npm run db:push
npm run dev
```

## 📈 Next Steps

1. **Customize branding** - Update colors, fonts, logo
2. **Add your domain** - Configure DNS and SSL
3. **Set up CI/CD** - GitHub Actions or GitLab CI
4. **Monitor performance** - Add analytics (Vercel Analytics, Sentry)
5. **Implement notifications** - Add email or push notifications
6. **Scale database** - Consider read replicas for leaderboard
7. **Add more features** - Social, achievements, tournaments

## 💡 Useful Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 📞 Support

For issues:
1. Check the troubleshooting section
2. Review error logs in browser console
3. Check server logs: `npm run dev`
4. Verify environment variables are set
5. Ensure database is accessible

## 📄 License

MIT - Free to use and modify

---

**You now have a fully functional, production-ready typing test platform! 🎉**

Start customizing and deploying your TypenTest app today.
