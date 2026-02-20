# �배 Deploy Backend to Render

Complete step-by-step guide to deploy your backend to Render and test with admin portal & Flutter app.

---

## 📋 Your Current .env File

```dotenv
# Environment Configuration
PORT=5000
MONGO_URI=mongodb://localhost:27017/women-safety
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development

# CORS - Frontend URLs (comma separated if multiple)
FRONTEND_URL=http://localhost:3001
```

---

## ⚠️ What to REPLACE for Deployment

### 1. **MONGO_URI** ❌ → ✅

**Current (Local):**

```env
MONGO_URI=mongodb://localhost:27017/women-safety
```

**Replace with MongoDB Atlas:**

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/women-safety?retryWrites=true&w=majority
```

---

### 2. **JWT_SECRET** ❌ → ✅

**Current (Weak):**

```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**Replace with Strong Secret:**

```env
JWT_SECRET=your-random-64-character-string-generated-here
```

Generate random string: https://www.uuidgenerator.net/ (use the entire output)

---

### 3. **NODE_ENV** ❌ → ✅

**Current:**

```env
NODE_ENV=development
```

**Change to:**

```env
NODE_ENV=production
```

---

### 4. **PORT** ❌ → ✅

**Current:**

```env
PORT=5000
```

**Change to (Render will override):**

```env
PORT=5000
```

_(Render automatically uses dynamic port, but keep this for fallback)_

---

### 5. **FRONTEND_URL** ❌ → ✅

**Current (Localhost):**

```env
FRONTEND_URL=http://localhost:3001
```

**Change to (You'll add later after deployment):**

```env
FRONTEND_URL=http://your-render-frontend-url.onrender.com,http://localhost:3001
```

_(Keep localhost for local testing)_

---

## 🚀 Deployment Steps

### Step 1: Create MongoDB Atlas Account (Free)

1. Go to: https://www.mongodb.com/cloud/atlas
2. Click **"Try Free"**
3. Sign up with email
4. Create Organization (name: anything, e.g., "Women Safety")
5. Create Project (name: "women-safety-platform")
6. Click **"Create Deployment"** → Select **"Free" → "M0"**
7. Choose platform: **AWS**
8. Region: Choose closest to you (e.g., "us-east-1")
9. Click **"Create Deployment"**

**Wait 3-5 minutes for cluster creation...**

---

### Step 2: Get MongoDB Connection String

1. In MongoDB Atlas, go to **"Deployments" → Your Cluster**
2. Click **"Connect"**
3. Select **"Drivers"**
4. Copy the connection string:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace:
   - `username` with your MongoDB username
   - `password` with your MongoDB password
   - Add `/women-safety` before `?`:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/women-safety?retryWrites=true&w=majority
   ```

**Save this! You'll need it for Render.**

---

### Step 3: Push Code to GitHub

Render deploys from GitHub repositories.

1. **Initialize Git in your backend folder:**

   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial commit: Women Safety Backend"
   ```

2. **Create GitHub Account** (if you don't have one)
   - https://github.com/signup

3. **Create New Repository on GitHub:**
   - Go to https://github.com/new
   - Repository name: `women-safety-backend`
   - Make it **Public** (Render needs access)
   - Click **"Create repository"**

4. **Push your code:**
   ```bash
   git remote add origin https://github.com/your-username/women-safety-backend.git
   git branch -M main
   git push -u origin main
   ```

---

### Step 4: Deploy on Render

1. **Go to:** https://render.com
2. **Sign up with GitHub** (click "Github")
3. **Authorize Render** to access your repos
4. **Dashboard → New + → Web Service**
5. **Connect Repository:**
   - Search: `women-safety-backend`
   - Click **"Connect"**

6. **Configure:**
   - **Name:** `women-safety-backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free (or Pro for better performance)

7. **Add Environment Variables:**
   - Click **"Add Environment Variable"**
   - Add each variable:

   ```
   PORT=5000
   NODE_ENV=production
   MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/women-safety?retryWrites=true&w=majority
   JWT_SECRET=your-random-64-character-string
   FRONTEND_URL=http://localhost:3001
   ```

8. **Click "Deploy"**

**Wait 5-10 minutes for deployment...**

---

### Step 5: Get Your Deployed Backend URL

1. After deployment finishes, Render shows your URL:

   ```
   https://women-safety-backend-xxxxx.onrender.com
   ```

2. **Test it:**
   ```
   https://women-safety-backend-xxxxx.onrender.com/health
   ```
   Should return:
   ```json
   {
     "success": true,
     "status": "healthy",
     "uptime": ...
   }
   ```

---

## 🔧 Update Local .env (for testing connection)

Update your local `.env` for reference:

```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/women-safety?retryWrites=true&w=majority
JWT_SECRET=your-random-64-character-string
NODE_ENV=production
FRONTEND_URL=http://localhost:3001
```

---

## 📱 Update Admin Portal to Use Deployed Backend

1. **Open:** `admin-portal/src/context/AuthContext.jsx`
2. **Find:** `const API_BASE_URL`
3. **Replace:**

   ```javascript
   // Old
   const API_BASE_URL = "http://localhost:5000";

   // New
   const API_BASE_URL = "https://women-safety-backend-xxxxx.onrender.com";
   ```

4. **Save and run admin portal:**

   ```bash
   cd admin-portal
   npm run dev
   ```

5. **Test login with admin credentials:**
   - Email: `admin@test.com`
   - Password: `test123`

---

## 📱 Update Flutter App to Use Deployed Backend

1. **Open:** `lib/core/constants/api_constants.dart`
2. **Replace:**

   ```dart
   // Old
   static const String baseUrl = 'http://localhost:5000/api';

   // New
   static const String baseUrl = 'https://women-safety-backend-xxxxx.onrender.com/api';
   ```

3. **Rebuild and test:**
   ```bash
   flutter pub get
   flutter run
   ```

---

## 🎯 Testing Checklist After Deployment

- [ ] Backend URL returns `/health` → 200 OK
- [ ] Admin portal connects to deployed backend
- [ ] Login works (admin@test.com / test123)
- [ ] Can create SOS event from admin portal
- [ ] Flutter app can register/login
- [ ] Real-time Socket.IO events work
- [ ] Database queries work (check MongoDB Atlas)

---

## 📊 MongoDB Atlas Checklist

- [ ] Cluster created and running
- [ ] User created with username/password
- [ ] IP whitelist includes "0.0.0.0/0" (Render servers)
- [ ] Database "women-safety" exists
- [ ] Collection "users" has admin document
- [ ] Collection "sosevents" exists

---

## 🔌 Socket.IO Update (Important!)

Update admin portal Socket.IO connection:

**File:** `admin-portal/src/context/AuthContext.jsx`

```javascript
// Old
const socketUrl = "http://localhost:5000";

// New
const socketUrl = "https://women-safety-backend-xxxxx.onrender.com";
```

---

## 🚨 Troubleshooting

### "Build failed on Render"

- **Check:** Git has all files pushed
- **Solution:** Run `git push` again

### "MongoDB connection timeout"

- **Check:** IP whitelist in MongoDB Atlas
- **Solution:** Set to `0.0.0.0/0` (allows all IPs)

### "Admin portal can't connect to backend"

- **Check:** API_BASE_URL in AuthContext matches Render URL
- **Solution:** Verify exact URL without trailing slash

### "Real-time events not working"

- **Check:** Socket.IO URL is correct
- **Solution:** Should match backend URL (https)

### "CORS errors"

- **Check:** CORS origin in server.js
- **Solution:** Add deployed frontend URLs to CORS list:
  ```javascript
  origin: [
    "https://your-deployed-frontend.vercel.app",
    "http://localhost:3001",
  ];
  ```

---

## 📝 Final Environment Variables Summary

**For Render Deployment:**

| Variable       | Value                           | Example                                                  |
| -------------- | ------------------------------- | -------------------------------------------------------- |
| `PORT`         | 5000                            | 5000                                                     |
| `NODE_ENV`     | production                      | production                                               |
| `MONGO_URI`    | MongoDB Atlas connection        | mongodb+srv://user:pass@cluster.mongodb.net/women-safety |
| `JWT_SECRET`   | Strong random string (64 chars) | Generate from UUID tool                                  |
| `FRONTEND_URL` | Admin portal URL                | http://localhost:3001                                    |

---

## ✅ After Successful Deployment

1. Share deployed URL: `https://women-safety-backend-xxxxx.onrender.com`
2. Admin portal can login with `admin@test.com / test123`
3. All endpoints work from admin portal and Flutter app
4. Real-time SOS events broadcast to admins via Socket.IO
5. Database persists in MongoDB Atlas

---

**You're ready to deploy! 🚀**
