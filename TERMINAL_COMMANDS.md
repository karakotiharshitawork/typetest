# 📟 TERMINAL COMMANDS - Copy & Paste These

## 🚀 FASTEST WAY TO RUN (Windows)

```powershell
cd C:\Users\harsh\Documents\TypenTest
npm install
npm run db:push
npm run db:seed
npm run dev
```

Then open browser to: **http://localhost:3000**

---

## 🚀 FASTEST WAY TO RUN (macOS/Linux)

```bash
cd ~/Documents/TypenTest  # or wherever you have the project
npm install
npm run db:push
npm run db:seed
npm run dev
```

Then open browser to: **http://localhost:3000**

---

## ⚡ ONE-LINER SETUP (All Platforms)

Copy entire block and paste into terminal:

```bash
npm install && npm run db:push && npm run db:seed && npm run dev
```

Wait for: `ready started server on 0.0.0.0:3000`

---

## 📊 WHAT EACH COMMAND DOES

| Command | What it does |
|---------|-------------|
| `npm install` | Downloads all dependencies (2-3 min) |
| `npm run db:push` | Creates database tables (10 sec) |
| `npm run db:seed` | Adds test users & sample data (5 sec) |
| `npm run dev` | Starts the server on port 3000 |

---

## ✅ EXPECTED OUTPUT

### After `npm install`:
```
added 234 packages in 2m 45s
```

### After `npm run db:push`:
```
✓ Database synced
```

### After `npm run db:seed`:
```
✓ Seed complete
```

### After `npm run dev`:
```
> ready started server on 0.0.0.0:3000, url: http://localhost:3000
```

Then **CLICK**: http://localhost:3000 or **VISIT**: http://localhost:3000 in browser

---

## 🛑 TO STOP THE SERVER

Press in terminal:
```
Ctrl + C
```

---

## 🔄 TO START AGAIN

Just run again:
```bash
npm run dev
```

No need to reinstall or reseed!

---

## 🆘 IF PORT 3000 IS ALREADY IN USE

Kill the process and try again:

**Windows:**
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
npm run dev
```

**macOS/Linux:**
```bash
lsof -i :3000
kill -9 <PID>
npm run dev
```

---

## 🧪 IMMEDIATE TEST

Once server is running (http://localhost:3000), you can:

1. **Create Account**: Click "Sign Up"
2. **Or Login**: Use test account
   - Email: `charlie@example.com`
   - Password: `password123`
3. **Take Test**: Click "Start Test"
4. **View Results**: See WPM & accuracy
5. **Check Leaderboard**: Global rankings

---

## 📖 READ THESE AFTER RUNNING

- `START.md` - Full setup guide
- `QUICK_START.md` - Quick reference
- `README.md` - All features explained
- `RUN_THIS.md` - Detailed setup steps

---

**That's it! Your app will be running at http://localhost:3000 🎉**
