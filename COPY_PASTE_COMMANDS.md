# 🎯 PASTE THESE COMMANDS IN YOUR TERMINAL

## Choose Your Platform:

---

## 💻 WINDOWS PowerShell / CMD

**Copy entire block below and paste into terminal:**

```
cd C:\Users\harsh\Documents\TypenTest
npm install
npm run db:push
npm run db:seed
npm run dev
```

**What to expect:**
1. Will download packages (takes ~2-3 min)
2. Creates database tables
3. Adds 3 test users
4. Starts server on port 3000
5. Terminal shows: `ready started server on 0.0.0.0:3000`

**Then visit:** http://localhost:3000

---

## 🍎 macOS Terminal / 🐧 Linux Bash

**Copy entire block below and paste into terminal:**

```bash
cd ~/Documents/TypenTest
npm install
npm run db:push
npm run db:seed
npm run dev
```

or if your project is elsewhere:
```bash
cd /path/to/TypenTest
npm install
npm run db:push
npm run db:seed
npm run dev
```

**Then visit:** http://localhost:3000

---

## ⚡ FASTEST - ONE LINE FOR ALL PLATFORMS

Copy and paste this single command:

```bash
npm install && npm run db:push && npm run db:seed && npm run dev
```

(Make sure you're in the TypenTest folder first!)

---

## 🔍 WHAT HAPPENS STEP-BY-STEP

### Step 1: `npm install` (2-3 minutes)
```
Terminal shows: added 234+ packages in 2m 45s
```
This installs all dependencies.

### Step 2: `npm run db:push` (10 seconds)
```
Terminal shows: Datasource "db": "***" - created
```
This creates database tables from Prisma schema.

### Step 3: `npm run db:seed` (5 seconds)
```
Terminal shows: Seed complete
```
This adds 3 test users with sample data.

### Step 4: `npm run dev` (30 seconds)
```
Terminal shows: ready started server on 0.0.0.0:3000
```
Your server is now running! 🚀

---

## 🌐 AFTER SERVER STARTS

You'll see:
```
> ready started server on 0.0.0.0:3000, url: http://localhost:3000
```

Click that link OR manually visit:
```
http://localhost:3000
```

---

## 🔑 LOGIN CREDENTIALS

Use any of these after `npm run db:seed`:

```
Email: charlie@example.com
Password: password123
(Top ranked - 156.7 WPM)

---

Email: alice@example.com
Password: password123
(2nd place - 145.5 WPM)

---

Email: bob@example.com
Password: password123
(3rd place - 92.3 WPM)
```

Or click "Sign Up" to create your own account.

---

## 🆘 TROUBLESHOOTING

### Problem: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/ (v18+)

### Problem: "Port 3000 already in use"
**Solution:** Kill existing process:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```
Then run `npm run dev` again.

### Problem: "Cannot connect to database"
**Solution:** 
1. Make sure PostgreSQL is running
2. Edit `.env.local` with correct DATABASE_URL
3. Run `npm run db:push` again

### Problem: "Cannot find module 'next'"
**Solution:** Run `npm install` again

---

## 🎮 FEATURES TO TRY

Once logged in:

1. **Take a Test** (15s, 30s, 60s, 120s modes)
2. **View Dashboard** (your stats and charts)
3. **Check Leaderboard** (global rankings)
4. **View Profile** (your performance)
5. **Practice Mode** (improve skills)

---

## 🛑 TO STOP THE SERVER

In your terminal, press:
```
Ctrl + C
```

---

## 🔄 TO START AGAIN

Just run:
```bash
npm run dev
```

(No need to reinstall or reseed!)

---

## 📋 PROJECT INFO

- **Framework:** Next.js 14
- **Database:** PostgreSQL
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Auth:** JWT
- **Total Files:** 68
- **Total Code:** 5000+ lines

---

## 📖 NEED HELP?

Check these files in the project root:
- `START.md` - Full setup guide
- `QUICK_START.md` - Quick reference
- `README.md` - Features list
- `ARCHITECTURE.md` - System design
- `RUN_THIS.md` - Detailed instructions

---

**You're ready to go! 🚀 Paste a command above and start your server!**
