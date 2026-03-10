# 🚀 How to Run TypenTest

## Prerequisites
- **Node.js** (v18+) - [Download here](https://nodejs.org/)
- **PostgreSQL** - [Download here](https://www.postgresql.org/download/)

---

## ⚡ Quick Start (Copy & Paste)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Setup Database
First, make sure PostgreSQL is running, then create the database:
```bash
createdb typentest
```

### Step 3: Configure Environment
Edit `.env.local` file and update:
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/typentest"
JWT_SECRET="your-secret-key-here"
```

Replace `postgres:password` with your PostgreSQL credentials.

### Step 4: Initialize Database
```bash
npm run db:push
npm run db:seed
```

### Step 5: Start Development Server
```bash
npm run dev
```

---

## 🌐 Access the Application

Once you see this in terminal:
```
> ready started server on 0.0.0.0:3000, url: http://localhost:3000
```

**Visit**: http://localhost:3000

---

## 🔑 Test Accounts (After Seeding)

| Email | Password | WPM |
|-------|----------|-----|
| charlie@example.com | password123 | 156.7 |
| alice@example.com | password123 | 145.5 |
| bob@example.com | password123 | 92.3 |

---

## 📝 Available Commands

```bash
# Development
npm run dev                  # Start dev server (port 3000)

# Build & Run Production
npm run build              # Build for production
npm start                  # Start production server

# Database
npm run db:push           # Sync database schema
npm run db:seed           # Populate with test data
npm run db:migrate        # Create migration
npm run db:studio         # Open Prisma Studio UI

# Other
npm run lint              # Run linter
npm run generate          # Generate Prisma client
```

---

## ✅ Troubleshooting

**Error: Cannot find module 'next'**
- Run: `npm install`

**Error: Database connection failed**
- Check PostgreSQL is running
- Verify DATABASE_URL in .env.local

**Error: Port 3000 already in use**
- Run: `lsof -i :3000` (on macOS/Linux) or `netstat -ano | findstr :3000` (Windows)
- Kill the process and run `npm run dev` again

**Error: JWT_SECRET not set**
- Edit `.env.local` and add any random string as JWT_SECRET

---

## 🎯 What to Do Next

1. **Home Page**: View features and hero section
2. **Sign Up**: Create your account
3. **Take Test**: Practice typing test (15s, 30s, 60s, 120s modes)
4. **Dashboard**: View your stats and charts
5. **Leaderboard**: See global rankings
6. **Profile**: Check your performance metrics

---

## 📞 Support

All documentation files are in the root directory:
- `README.md` - Full features list
- `QUICK_START.md` - Quick reference
- `SETUP.md` - Detailed setup
- `ARCHITECTURE.md` - System design
- `LEARNING_GUIDE.md` - Resources

---

**Enjoy your typing practice! ⌨️**
