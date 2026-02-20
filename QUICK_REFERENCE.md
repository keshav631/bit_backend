# 🎯 Quick Reference - Backend Testing

## ⚡ Setup in 3 Steps

```bash
# 1. Install
cd backend
npm install

# 2. Create admin
npm run seed

# 3. Start server
npm start
```

**Server:** http://localhost:5000  
**Health Check:** http://localhost:5000/health

---

## 🔑 Test Credentials

**Admin:**

- Email: `admin@test.com`
- Password: `test123`

**Test User (create via /api/auth/register):**

- Email: `testuser@example.com`
- Password: `password123`

---

## 📮 All 17 Endpoints

### ✅ Public (No Auth)

```
GET    /health
GET    /
POST   /api/auth/register
POST   /api/auth/login
```

### 🔒 User Authentication Required

```
GET    /api/auth/profile
POST   /api/sos/start
POST   /api/sos/update-location
POST   /api/sos/resolve
GET    /api/sos/my-sos
```

### 👨‍💼 Admin Only

```
GET    /api/sos/active
GET    /api/sos/resolved
PATCH  /api/sos/:sosId/police-notified
GET    /api/admin/stats
GET    /api/admin/users
PATCH  /api/admin/mark-police-notified/:sosId
GET    /api/admin/user/:userId/sos-history
```

---

## 🚀 Quick Test Flow (Copy-Paste into Postman)

### 1. Register User

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "password123"
}
```

**→ Save the token!**

---

### 2. Login Admin

```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@test.com",
  "password": "test123"
}
```

**→ Save the admin token!**

---

### 3. Start SOS (User Token)

```
POST http://localhost:5000/api/sos/start
Authorization: Bearer YOUR_USER_TOKEN
Content-Type: application/json

{
  "latitude": 28.6139,
  "longitude": 77.2090,
  "batteryLevel": 85,
  "mode": "manual",
  "isSilent": false
}
```

**→ Save the sosId!**

---

### 4. Update Location (User Token)

```
POST http://localhost:5000/api/sos/update-location
Authorization: Bearer YOUR_USER_TOKEN
Content-Type: application/json

{
  "sosId": "YOUR_SOS_ID",
  "latitude": 28.6150,
  "longitude": 77.2100,
  "batteryLevel": 80
}
```

---

### 5. Get Active SOS (Admin Token)

```
GET http://localhost:5000/api/sos/active
Authorization: Bearer YOUR_ADMIN_TOKEN
```

---

### 6. Mark Police Notified (Admin Token)

```
PATCH http://localhost:5000/api/admin/mark-police-notified/YOUR_SOS_ID
Authorization: Bearer YOUR_ADMIN_TOKEN
```

---

### 7. Get Dashboard Stats (Admin Token)

```
GET http://localhost:5000/api/admin/stats
Authorization: Bearer YOUR_ADMIN_TOKEN
```

---

### 8. Resolve SOS (User or Admin Token)

```
POST http://localhost:5000/api/sos/resolve
Authorization: Bearer YOUR_USER_OR_ADMIN_TOKEN
Content-Type: application/json

{
  "sosId": "YOUR_SOS_ID"
}
```

---

## 🎯 Required Fields Cheat Sheet

### Register

- `name` (string)
- `email` (string)
- `password` (string)

### Login

- `email` (string)
- `password` (string)

### Start SOS

- `latitude` (number)
- `longitude` (number)
- `batteryLevel` (number, optional)
- `mode` (string, optional): "manual"|"volume-button"|"shake"|"power-button"
- `isSilent` (boolean, optional)

### Update Location

- `sosId` (string)
- `latitude` (number)
- `longitude` (number)
- `batteryLevel` (number, optional)

### Resolve SOS

- `sosId` (string)

---

## 🔥 Sample Test Data

### Users

```json
{
  "name": "Alice Smith",
  "email": "alice@example.com",
  "password": "alice123"
}
```

```json
{
  "name": "Bob Johnson",
  "email": "bob@example.com",
  "password": "bob123"
}
```

### Locations (India)

```json
// Delhi
{ "latitude": 28.6139, "longitude": 77.2090 }

// Mumbai
{ "latitude": 19.0760, "longitude": 72.8777 }

// Bangalore
{ "latitude": 12.9716, "longitude": 77.5946 }

// Chennai
{ "latitude": 13.0827, "longitude": 80.2707 }

// Kolkata
{ "latitude": 22.5726, "longitude": 88.3639 }
```

---

## 🚨 Common Errors & Fixes

| Error            | Meaning             | Fix                             |
| ---------------- | ------------------- | ------------------------------- |
| 401 Unauthorized | No token or invalid | Add Authorization: Bearer TOKEN |
| 403 Forbidden    | Not admin           | Use admin token                 |
| 400 Bad Request  | Missing fields      | Check required fields           |
| 404 Not Found    | ID doesn't exist    | Verify sosId/userId             |
| 409 Conflict     | Email exists        | Use different email             |
| 500 Server Error | Backend issue       | Check server logs               |

---

## 📊 Expected Response Format

### Success

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error

```json
{
  "success": false,
  "message": "Error description"
}
```

---

## 🔌 Socket.IO Events (For Real-Time Testing)

Connect to: `ws://localhost:5000`

**Auth:**

```javascript
{
  auth: {
    token: "Bearer YOUR_TOKEN";
  }
}
```

**Events Emitted by Server:**

- `new-sos` - When SOS starts
- `location-update` - When location updates
- `sos-resolved` - When SOS resolved
- `police-notified` - When police marked
- `active-sos-list` - List of active SOS

**Events to Send:**

- `request-active-sos` - Get active SOS list
- `ping` - Health check (responds with `pong`)

---

## ✅ Testing Checklist

**Prerequisites:**

- [ ] MongoDB running
- [ ] npm install done
- [ ] npm run seed done
- [ ] npm start running
- [ ] Health check returns 200

**Basic Flow:**

- [ ] Register user
- [ ] Login user
- [ ] Get profile
- [ ] Login admin

**SOS Flow:**

- [ ] Start SOS
- [ ] Update location
- [ ] Get my SOS
- [ ] Get active SOS (admin)
- [ ] Mark police notified
- [ ] Resolve SOS
- [ ] Get resolved SOS

**Admin Flow:**

- [ ] Get stats
- [ ] Get all users
- [ ] Get user SOS history

---

## 🎨 Postman Tips

**Save Tokens:**

```javascript
// In Tests tab of login request:
const token = pm.response.json().data.token;
pm.collectionVariables.set("user_token", token);
```

**Use Variables:**

```
{{base_url}}/api/auth/login
Authorization: Bearer {{user_token}}
```

**Base URL Variable:**

```
base_url = http://localhost:5000
```

---

## 📁 Files to Check

**Setup:**

- `backend/.env` - Environment variables
- `backend/package.json` - Dependencies

**Testing:**

- `TESTING_PREREQUISITES.md` - Setup guide
- `POSTMAN_TESTS.md` - Detailed requests
- `QUICK_REFERENCE.md` - This file

**Docs:**

- `README.md` - Full documentation
- `QUICK_START.md` - 5-min setup

---

**Need help?** Check server console for ℹ️ INFO, ✅ SUCCESS, ❌ ERROR logs!
