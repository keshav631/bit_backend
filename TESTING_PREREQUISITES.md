# ✅ Backend Testing Prerequisites Checklist

## Before Testing in Postman

### 1. ✅ Environment File (.env)

Your `.env` file is already configured:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/women-safety
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:3001
```

**Status:** ✅ Ready to use

---

### 2. 📦 Install Dependencies

Run this command in the `backend` folder:

```bash
cd backend
npm install
```

**What it installs:**

- express, mongoose, socket.io
- bcryptjs, jsonwebtoken
- cors, morgan, dotenv, uuid

---

### 3. 🗄️ MongoDB Setup

**Option A: Local MongoDB (Recommended for testing)**

- Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
- Start MongoDB service:
  - Windows: Already running after install, or `net start MongoDB`
  - Mac: `brew services start mongodb-community`
  - Linux: `sudo systemctl start mongod`

**Option B: MongoDB Atlas (Cloud - Free)**

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `.env`:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/women-safety
   ```

**Test connection:**

```bash
# MongoDB should be accessible at:
mongodb://localhost:27017/women-safety
```

---

### 4. 🔑 Create Admin User

Run this command to create test admin account:

```bash
npm run seed
```

**Output you should see:**

```
✅ MongoDB Connected: localhost
✅ Admin user created successfully!
ℹ️ Email: admin@test.com
ℹ️ Password: test123
```

**Admin Credentials for Postman:**

- Email: `admin@test.com`
- Password: `test123`
- Role: `admin`

---

### 5. 🚀 Start Backend Server

```bash
npm start
```

**Expected output:**

```
✅ MongoDB Connected: localhost
✅ Socket.IO handlers initialized
✅ Server running in development mode on port 5000
ℹ️ HTTP: http://localhost:5000
ℹ️ Socket.IO ready for connections
```

**Test if server is running:**
Open browser or Postman: `http://localhost:5000/health`

Expected response:

```json
{
  "success": true,
  "status": "healthy",
  "uptime": 5.234,
  "timestamp": "2026-02-20T10:30:00.000Z"
}
```

---

### 6. 📮 Setup Postman

1. **Download Postman** (if not installed)
   - https://www.postman.com/downloads/

2. **Create New Collection**
   - Name: "Women Safety Backend API"

3. **Set Base URL Variable**
   - Collection → Variables
   - Variable: `base_url`
   - Value: `http://localhost:5000`

4. **Ready to test!** Use the test requests from `POSTMAN_TESTS.md`

---

## 📋 Quick Testing Checklist

Before running Postman tests, verify:

- [x] `.env` file exists with valid values
- [ ] `npm install` completed successfully
- [ ] MongoDB is running (local or Atlas)
- [ ] Admin user created (`npm run seed`)
- [ ] Backend server started (`npm start`)
- [ ] Health check returns success: `http://localhost:5000/health`
- [ ] Postman is installed

---

## 🚨 Common Issues & Solutions

### "Cannot connect to MongoDB"

**Problem:** MongoDB is not running

**Solution:**

```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### "Port 5000 already in use"

**Solution 1:** Kill the process

```bash
npx kill-port 5000
```

**Solution 2:** Change port in `.env`

```env
PORT=5001
```

### "JWT_SECRET must be defined"

**Problem:** .env not loaded

**Solution:** Make sure `.env` file is in `backend/` folder (not `backend/src/`)

### "Admin user already exists"

**Solution:** This is fine! Use existing credentials:

- Email: `admin@test.com`
- Password: `test123`

---

## ✅ You're Ready When...

1. Server console shows: `✅ Server running in development mode on port 5000`
2. Health check returns: `{"success": true, "status": "healthy"}`
3. No error messages in console
4. MongoDB shows: `✅ MongoDB Connected`

---

**Next Step:** Use `POSTMAN_TESTS.md` for ready-to-use API test requests!
