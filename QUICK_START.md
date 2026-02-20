# 🚀 Quick Start Guide - Backend Setup

This guide will help you get the backend up and running in under 5 minutes.

## Step 1: Install Dependencies

```bash
cd backend
npm install
```

This will install all required packages:

- express, mongoose, socket.io
- bcryptjs, jsonwebtoken
- cors, morgan, dotenv, uuid

## Step 2: Configure Environment

The `.env` file should already exist. **IMPORTANT**: Update these values:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database - CHANGE THIS TO YOUR MONGODB URI
MONGO_URI=mongodb://localhost:27017/women-safety

# JWT Secret - CHANGE THIS TO A RANDOM STRING
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### MongoDB Options:

**Option A: Local MongoDB**

```
MONGO_URI=mongodb://localhost:27017/women-safety
```

**Option B: MongoDB Atlas (Cloud)**

1. Create free cluster at https://www.mongodb.com/cloud/atlas
2. Get connection string
3. Replace in .env:

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/women-safety
```

## Step 3: Create Admin User

```bash
npm run seed
```

This creates:

- Email: `admin@test.com`
- Password: `test123`
- Role: `admin`

**Output:**

```
✅ Admin user created successfully!
ℹ️ Email: admin@test.com
ℹ️ Password: test123
ℹ️ Role: admin
```

## Step 4: Start the Server

```bash
npm start
```

**You should see:**

```
✅ MongoDB Connected: localhost
✅ Socket.IO handlers initialized
✅ Server running in development mode on port 5000
ℹ️ HTTP: http://localhost:5000
ℹ️ Socket.IO ready for connections
```

## Step 5: Test the API

Open browser or Postman and visit:

```
http://localhost:5000/health
```

**Expected Response:**

```json
{
  "success": true,
  "status": "healthy",
  "uptime": 10.5,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Step 6: Login to Admin Portal

Now your admin portal can connect!

1. Navigate to admin portal: `cd ../admin-portal`
2. Start admin portal: `npm run dev`
3. Open: `http://localhost:3001`
4. Login with:
   - Email: `admin@test.com`
   - Password: `test123`

## 🎉 Done!

Your backend is now running with:

- ✅ REST API on http://localhost:5000
- ✅ Socket.IO real-time server ready
- ✅ MongoDB connected
- ✅ Admin user created
- ✅ JWT authentication enabled

## 🔧 Troubleshooting

### "Cannot connect to MongoDB"

**Problem:** MongoDB is not running

**Solution:**

- **Local MongoDB:** Start MongoDB service
  - Windows: `net start MongoDB`
  - Mac: `brew services start mongodb-community`
  - Linux: `sudo systemctl start mongod`
- **MongoDB Atlas:** Check internet connection and URI

### "Port 5000 already in use"

**Problem:** Another process is using port 5000

**Solution:**

```bash
# Option 1: Kill the process (Windows)
npx kill-port 5000

# Option 2: Change port in .env
PORT=5001
```

### "Admin user already exists"

**Problem:** Admin was already seeded

**Solution:** This is fine! You can use the existing admin:

- Email: `admin@test.com`
- Password: `test123`

To reset:

1. Delete from MongoDB: `db.users.deleteOne({email: "admin@test.com"})`
2. Run seed again: `npm run seed`

### "JWT must be provided"

**Problem:** No JWT_SECRET in .env

**Solution:**

```bash
# Add to .env
JWT_SECRET=my-super-secret-random-string-12345
```

## 📝 Next Steps

1. **Test REST API**: Use Postman collection (see README.md)
2. **Test Socket.IO**: Login to admin portal and trigger SOS
3. **Create regular users**: Use `/api/auth/register` endpoint
4. **Integrate Flutter app**: Point API_BASE_URL to http://localhost:5000

## 🔗 Useful Links

- Full documentation: `README.md`
- API endpoints: See `README.md` → API Endpoints section
- Socket.IO events: See `README.md` → Socket.IO Events section

## 🆘 Need Help?

Check console logs:

- ✅ Green = Success
- ℹ️ Blue = Info
- ⚠️ Yellow = Warning
- ❌ Red = Error
- 🔌 Purple = Socket events

---

**Ready to build something amazing! 🚀**
