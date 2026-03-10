# ✅ NEXT COMMANDS TO RUN AFTER npm install COMPLETES

When you see "added X packages" message in the terminal, run these commands in order:

## Step 1: Sync Database Schema
```bash
npm run db:push
```

This will:
- Create the PostgreSQL database if it doesn't exist
- Sync your Prisma schema with the database
- Create all tables (User, TestResult, LeaderboardEntry, etc.)

Expected output: "✓ Database synced"

## Step 2: Seed Test Data (Optional)
```bash
npm run db:seed
```

This will:
- Add 3 test user accounts
- Add sample typing test results
- Populate leaderboards
- Ready for immediate testing

Test accounts created:
- charlie@example.com / password123
- alice@example.com / password123
- bob@example.com / password123

## Step 3: Start Development Server
```bash
npm run dev
```

This will:
- Start Next.js development server on port 3000
- Compile all code
- Watch for file changes
- Show in terminal: "ready started server on 0.0.0.0:3000"

## Step 4: Open Application
```
http://localhost:3000
```

Visit in your browser to see your TypenTest application!

---

## ⚠️ IMPORTANT NOTES:

1. **PostgreSQL Required**: Make sure PostgreSQL server is running
   - Default connection: localhost:5432
   - User: postgres
   - Password: password (from .env.local)

2. **Database Name**: "typentest" (created automatically by db:push)

3. **Environment Variables**: Already configured in .env.local
   - DATABASE_URL set ✓
   - JWT_SECRET set ✓
   - NEXTAUTH_URL set ✓

4. **Ctrl+C**: To stop the dev server, press Ctrl+C in terminal

---

## 📊 Quick Reference

| Command | What it does | Time |
|---------|-------------|------|
| npm install | Download & install packages | 1-2 min |
| npm run db:push | Sync database schema | 10 sec |
| npm run db:seed | Add test data | 5 sec |
| npm run dev | Start dev server | 30 sec |

**Total time: 2-3 minutes to go from "added packages" to live application!**

---

## ✨ YOU'RE ALL SET!

Once npm install finishes:
1. Run db:push
2. Run db:seed (optional)
3. Run npm run dev
4. Visit http://localhost:3000
5. Enjoy your TypenTest application!
