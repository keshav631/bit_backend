# 🔧 .env Configuration for Deployment

## WHAT TO CHANGE IN YOUR .env

### Current .env (Local Development)

```dotenv
PORT=5000
MONGO_URI=mongodb://localhost:27017/women-safety
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:3001
```

---

## ✅ New .env (For Render Deployment)

```dotenv
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/women-safety?retryWrites=true&w=majority
JWT_SECRET=generate-strong-random-string-here
NODE_ENV=production
FRONTEND_URL=http://localhost:3001
```

---

## 🔑 Step-by-Step Changes

### 1️⃣ PORT

```
BEFORE: PORT=5000
AFTER:  PORT=5000
```

✅ **No change needed** (Render uses dynamic port automatically)

---

### 2️⃣ MONGO_URI ⚠️ IMPORTANT

```
BEFORE: mongodb://localhost:27017/women-safety
AFTER:  mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/women-safety?retryWrites=true&w=majority
```

**Where to get this:**

1. Go to MongoDB Atlas: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster (M0 free tier)
4. Click "Connect" → "Drivers"
5. Copy connection string
6. Replace `username` and `password` with your MongoDB credentials

**Example:**

```
mongodb+srv://kesha123:myPassword456@cluster0.abcde.mongodb.net/women-safety?retryWrites=true&w=majority
```

---

### 3️⃣ JWT_SECRET ⚠️ IMPORTANT

```
BEFORE: your-super-secret-jwt-key-change-this-in-production
AFTER:  abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567...
```

**Generate strong secret:**

1. Go to: https://www.uuidgenerator.net/
2. Click **Generate 5 times** to get long string
3. Copy the full output
4. Use as JWT_SECRET

**Example:**

```
JWT_SECRET=550e8400e29b41d4a716446655440000550e8400e29b41d4a716446655440000
```

---

### 4️⃣ NODE_ENV ⚠️ IMPORTANT

```
BEFORE: development
AFTER:  production
```

✅ **Change this** (enables optimizations, disables verbose logging)

---

### 5️⃣ FRONTEND_URL

```
BEFORE: http://localhost:3001
AFTER:  http://localhost:3001,https://your-admin-portal-deployed.vercel.app
```

✅ **Keep localhost for now** (you can update later when admin portal is deployed)

---

## 📋 Quick Checklist

- [ ] Get MongoDB Atlas connection string
- [ ] Generate strong JWT_SECRET
- [ ] Change NODE_ENV to "production"
- [ ] Update MONGO_URI in .env
- [ ] Update JWT_SECRET in .env
- [ ] Push changes to GitHub
- [ ] Add same env variables to Render dashboard
- [ ] Deploy on Render

---

## 🔐 Security Notes

1. **Never** commit `.env` to Git (add to `.gitignore` ✅ already done)
2. **Never** share JWT_SECRET publicly
3. **Never** commit MongoDB password to Git
4. **Use strong passwords** for MongoDB (min 8 chars, mix case/numbers/symbols)
5. Set MongoDB IP whitelist to **0.0.0.0/0** for Render servers

---

## 📝 Summary

| Item             | Local                                    | Production                             |
| ---------------- | ---------------------------------------- | -------------------------------------- |
| **PORT**         | 5000                                     | 5000                                   |
| **MONGO_URI**    | `mongodb://localhost:27017/women-safety` | `mongodb+srv://...` (Atlas)            |
| **JWT_SECRET**   | Weak string                              | Strong 64-char string                  |
| **NODE_ENV**     | development                              | production                             |
| **FRONTEND_URL** | localhost:3001                           | localhost:3001 (+ deployed URLs later) |

---

**Ready to deploy? Follow RENDER_DEPLOYMENT.md next! 🚀**
