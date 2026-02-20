# 📮 Complete Postman Testing Guide

Ready-to-use API test requests for all 16 endpoints. Copy and paste directly into Postman!

---

## 🌐 Base URL Setup

In Postman, set collection variable:

- Variable: `base_url`
- Value: `http://localhost:5000`

Or use full URLs: `http://localhost:5000/api/...`

---

## 📋 Test Flow (Recommended Order)

1. Health Check → 2. Register User → 3. Login User → 4. Login Admin → 5. Test with tokens

---

# 🔍 HEALTH CHECK ENDPOINTS

## 1. Health Check ✅ Public

**No authentication required**

```
GET http://localhost:5000/health
```

**Expected Response:**

```json
{
  "success": true,
  "status": "healthy",
  "uptime": 10.5,
  "timestamp": "2026-02-20T10:30:00.000Z"
}
```

---

## 2. API Info ✅ Public

```
GET http://localhost:5000/
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Women Safety Platform API",
  "version": "1.0.0",
  "timestamp": "2026-02-20T10:30:00.000Z"
}
```

---

# 🔐 AUTHENTICATION ENDPOINTS

## 3. Register User ✅ Public

```
POST http://localhost:5000/api/auth/register
```

**Headers:**

```
Content-Type: application/json
```

**Body (raw JSON):**

```json
{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "password123"
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "user": {
      "userId": "65f1234567890abcdef12345",
      "email": "testuser@example.com",
      "name": "Test User",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "User registered successfully"
}
```

**⚠️ IMPORTANT:** Save the `token` value for next requests!

---

## 4. Login User ✅ Public

```
POST http://localhost:5000/api/auth/login
```

**Headers:**

```
Content-Type: application/json
```

**Body (raw JSON):**

```json
{
  "email": "testuser@example.com",
  "password": "password123"
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "user": {
      "userId": "65f1234567890abcdef12345",
      "email": "testuser@example.com",
      "name": "Test User",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login successful"
}
```

**⚠️ Save this USER token as `{{user_token}}`**

---

## 5. Login Admin ✅ Public

```
POST http://localhost:5000/api/auth/login
```

**Headers:**

```
Content-Type: application/json
```

**Body (raw JSON):**

```json
{
  "email": "admin@test.com",
  "password": "test123"
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "user": {
      "userId": "65f9876543210fedcba98765",
      "email": "admin@test.com",
      "name": "Admin User",
      "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login successful"
}
```

**⚠️ Save this ADMIN token as `{{admin_token}}`**

---

## 6. Get User Profile 🔒 Private

```
GET http://localhost:5000/api/auth/profile
```

**Headers:**

```
Authorization: Bearer YOUR_USER_TOKEN_HERE
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "_id": "65f1234567890abcdef12345",
    "name": "Test User",
    "email": "testuser@example.com",
    "role": "user",
    "createdAt": "2026-02-20T10:00:00.000Z"
  },
  "message": "Profile retrieved successfully"
}
```

---

# 🆘 SOS MANAGEMENT ENDPOINTS

## 7. Start SOS Event 🔒 Private (User)

```
POST http://localhost:5000/api/sos/start
```

**Headers:**

```
Authorization: Bearer YOUR_USER_TOKEN_HERE
Content-Type: application/json
```

**Body (raw JSON):**

```json
{
  "latitude": 28.6139,
  "longitude": 77.209,
  "batteryLevel": 85,
  "mode": "manual",
  "isSilent": false
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "sosId": "65f3456789abcdef01234567",
    "sosEvent": {
      "_id": "65f3456789abcdef01234567",
      "user": {
        "_id": "65f1234567890abcdef12345",
        "name": "Test User",
        "email": "testuser@example.com"
      },
      "location": {
        "type": "Point",
        "coordinates": [77.209, 28.6139]
      },
      "mode": "manual",
      "isSilent": false,
      "status": "active",
      "policeNotified": false,
      "startTime": "2026-02-20T10:30:00.000Z"
    }
  },
  "message": "SOS started successfully"
}
```

**⚠️ Save the `sosId` value for next requests!**

**Socket.IO Event Emitted:** `new-sos` to admin-room

---

## 8. Update SOS Location 🔒 Private (User)

```
POST http://localhost:5000/api/sos/update-location
```

**Headers:**

```
Authorization: Bearer YOUR_USER_TOKEN_HERE
Content-Type: application/json
```

**Body (raw JSON):**

```json
{
  "sosId": "YOUR_SOS_ID_FROM_START_SOS",
  "latitude": 28.615,
  "longitude": 77.21,
  "batteryLevel": 80
}
```

**Example with real sosId:**

```json
{
  "sosId": "65f3456789abcdef01234567",
  "latitude": 28.615,
  "longitude": 77.21,
  "batteryLevel": 80
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "sosEvent": {
      "_id": "65f3456789abcdef01234567",
      "location": {
        "type": "Point",
        "coordinates": [77.21, 28.615]
      },
      "locationHistory": [
        {
          "latitude": 28.6139,
          "longitude": 77.209,
          "batteryLevel": 85,
          "timestamp": "2026-02-20T10:30:00.000Z"
        },
        {
          "latitude": 28.615,
          "longitude": 77.21,
          "batteryLevel": 80,
          "timestamp": "2026-02-20T10:32:00.000Z"
        }
      ],
      "status": "active"
    }
  },
  "message": "Location updated successfully"
}
```

**Socket.IO Event Emitted:** `location-update` to admin-room

---

## 9. Resolve SOS Event 🔒 Private (User/Admin)

```
POST http://localhost:5000/api/sos/resolve
```

**Headers:**

```
Authorization: Bearer YOUR_USER_OR_ADMIN_TOKEN_HERE
Content-Type: application/json
```

**Body (raw JSON):**

```json
{
  "sosId": "YOUR_SOS_ID_FROM_START_SOS"
}
```

**Example:**

```json
{
  "sosId": "65f3456789abcdef01234567"
}
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "sosEvent": {
      "_id": "65f3456789abcdef01234567",
      "status": "resolved",
      "startTime": "2026-02-20T10:30:00.000Z",
      "endTime": "2026-02-20T10:45:00.000Z"
    }
  },
  "message": "SOS resolved successfully"
}
```

**Socket.IO Event Emitted:** `sos-resolved` to admin-room

---

## 10. Get My SOS History 🔒 Private (User)

```
GET http://localhost:5000/api/sos/my-sos
```

**Headers:**

```
Authorization: Bearer YOUR_USER_TOKEN_HERE
```

**Optional Query Parameters:**

```
GET http://localhost:5000/api/sos/my-sos?status=active
GET http://localhost:5000/api/sos/my-sos?status=resolved
```

**Expected Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "65f3456789abcdef01234567",
      "user": "65f1234567890abcdef12345",
      "location": {
        "type": "Point",
        "coordinates": [77.209, 28.6139]
      },
      "status": "resolved",
      "mode": "manual",
      "startTime": "2026-02-20T10:30:00.000Z",
      "endTime": "2026-02-20T10:45:00.000Z"
    }
  ],
  "message": "Your SOS events retrieved successfully"
}
```

---

## 11. Get Active SOS Events 🔒 Private (Admin Only)

```
GET http://localhost:5000/api/sos/active
```

**Headers:**

```
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

**Expected Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "65f3456789abcdef01234567",
      "user": {
        "_id": "65f1234567890abcdef12345",
        "name": "Test User",
        "email": "testuser@example.com"
      },
      "location": {
        "type": "Point",
        "coordinates": [77.209, 28.6139]
      },
      "status": "active",
      "mode": "manual",
      "isSilent": false,
      "policeNotified": false,
      "startTime": "2026-02-20T10:30:00.000Z",
      "locationHistory": [
        {
          "latitude": 28.6139,
          "longitude": 77.209,
          "batteryLevel": 85,
          "timestamp": "2026-02-20T10:30:00.000Z"
        }
      ]
    }
  ],
  "message": "Active SOS events retrieved successfully"
}
```

---

## 12. Get Resolved SOS Events 🔒 Private (Admin Only)

```
GET http://localhost:5000/api/sos/resolved
```

**Headers:**

```
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

**Optional Query Parameters:**

```
GET http://localhost:5000/api/sos/resolved?limit=10
```

**Expected Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "65f3456789abcdef01234567",
      "user": {
        "_id": "65f1234567890abcdef12345",
        "name": "Test User",
        "email": "testuser@example.com"
      },
      "status": "resolved",
      "startTime": "2026-02-20T10:30:00.000Z",
      "endTime": "2026-02-20T10:45:00.000Z"
    }
  ],
  "message": "Resolved SOS events retrieved successfully"
}
```

---

## 13. Mark Police Notified (SOS Route) 🔒 Private (Admin Only)

```
PATCH http://localhost:5000/api/sos/YOUR_SOS_ID/police-notified
```

**Headers:**

```
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

**Example:**

```
PATCH http://localhost:5000/api/sos/65f3456789abcdef01234567/police-notified
```

**No Body Required**

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "sosEvent": {
      "_id": "65f3456789abcdef01234567",
      "policeNotified": true
    }
  },
  "message": "Police notification status updated"
}
```

---

# 👨‍💼 ADMIN ENDPOINTS

## 14. Get Dashboard Stats 🔒 Private (Admin Only)

```
GET http://localhost:5000/api/admin/stats
```

**Headers:**

```
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "totalUsers": 5,
    "activeSosCount": 2,
    "resolvedSosCount": 15,
    "recentSosCount": 3
  },
  "message": "Statistics retrieved successfully"
}
```

---

## 15. Get All Users 🔒 Private (Admin Only)

```
GET http://localhost:5000/api/admin/users
```

**Headers:**

```
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

**Expected Response:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "65f1234567890abcdef12345",
      "name": "Test User",
      "email": "testuser@example.com",
      "role": "user",
      "createdAt": "2026-02-20T10:00:00.000Z"
    },
    {
      "_id": "65f1234567890abcdef12346",
      "name": "Jane Doe",
      "email": "jane@example.com",
      "role": "user",
      "createdAt": "2026-02-19T09:30:00.000Z"
    }
  ],
  "message": "Users retrieved successfully"
}
```

---

## 16. Mark Police Notified (Admin Route) 🔒 Private (Admin Only)

```
PATCH http://localhost:5000/api/admin/mark-police-notified/YOUR_SOS_ID
```

**Headers:**

```
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

**Example:**

```
PATCH http://localhost:5000/api/admin/mark-police-notified/65f3456789abcdef01234567
```

**No Body Required**

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "sosEvent": {
      "_id": "65f3456789abcdef01234567",
      "policeNotified": true
    }
  },
  "message": "Police notification status updated"
}
```

**Socket.IO Event Emitted:** `police-notified` to admin-room

---

## 17. Get User SOS History 🔒 Private (Admin Only)

```
GET http://localhost:5000/api/admin/user/YOUR_USER_ID/sos-history
```

**Headers:**

```
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

**Example:**

```
GET http://localhost:5000/api/admin/user/65f1234567890abcdef12345/sos-history
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "65f1234567890abcdef12345",
      "name": "Test User",
      "email": "testuser@example.com",
      "role": "user"
    },
    "sosEvents": [
      {
        "_id": "65f3456789abcdef01234567",
        "user": {
          "_id": "65f1234567890abcdef12345",
          "name": "Test User",
          "email": "testuser@example.com"
        },
        "status": "resolved",
        "startTime": "2026-02-20T10:30:00.000Z",
        "endTime": "2026-02-20T10:45:00.000Z"
      }
    ]
  },
  "message": "User SOS history retrieved successfully"
}
```

---

# 🔥 QUICK TEST SCENARIOS

## Scenario 1: Complete User Flow (5 minutes)

```bash
1. Register User     → POST /api/auth/register
2. Login User        → POST /api/auth/login (save token)
3. Get Profile       → GET /api/auth/profile
4. Start SOS         → POST /api/sos/start (save sosId)
5. Update Location   → POST /api/sos/update-location
6. Get My SOS        → GET /api/sos/my-sos
7. Resolve SOS       → POST /api/sos/resolve
```

## Scenario 2: Admin Dashboard Flow (3 minutes)

```bash
1. Login Admin       → POST /api/auth/login (admin credentials)
2. Get Stats         → GET /api/admin/stats
3. Get Active SOS    → GET /api/sos/active
4. Get All Users     → GET /api/admin/users
5. Get Resolved SOS  → GET /api/sos/resolved
```

## Scenario 3: Real-Time SOS Flow (7 minutes)

```bash
1. Register User     → POST /api/auth/register
2. Login User        → POST /api/auth/login
3. Start SOS         → POST /api/sos/start
4. Update Location   → POST /api/sos/update-location (repeat 2-3 times)
5. Login Admin       → POST /api/auth/login (admin)
6. Get Active SOS    → GET /api/sos/active (see new SOS)
7. Mark Police       → PATCH /api/admin/mark-police-notified/:sosId
8. Resolve SOS       → POST /api/sos/resolve (as admin)
9. Get Resolved      → GET /api/sos/resolved
```

---

# 🚨 Common Error Responses

## 401 Unauthorized

```json
{
  "success": false,
  "message": "Authentication required"
}
```

**Solution:** Add Authorization header with Bearer token

## 403 Forbidden

```json
{
  "success": false,
  "message": "Access denied: admin role required"
}
```

**Solution:** Use admin token instead of user token

## 400 Bad Request - Missing Fields

```json
{
  "success": false,
  "message": "Validation failed: latitude, longitude are required"
}
```

**Solution:** Check request body has all required fields

## 404 Not Found

```json
{
  "success": false,
  "message": "SOS event not found"
}
```

**Solution:** Verify the sosId or userId exists

## 409 Conflict - Duplicate Email

```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

**Solution:** Use different email or login instead

---

# 📝 Testing Checklist

Use this to verify all endpoints:

### Health Check

- [ ] GET /health
- [ ] GET /

### Authentication (Public)

- [ ] POST /api/auth/register
- [ ] POST /api/auth/login (user)
- [ ] POST /api/auth/login (admin)
- [ ] GET /api/auth/profile

### SOS Management

- [ ] POST /api/sos/start
- [ ] POST /api/sos/update-location
- [ ] POST /api/sos/resolve
- [ ] GET /api/sos/my-sos
- [ ] GET /api/sos/active (admin)
- [ ] GET /api/sos/resolved (admin)
- [ ] PATCH /api/sos/:sosId/police-notified (admin)

### Admin Operations

- [ ] GET /api/admin/stats
- [ ] GET /api/admin/users
- [ ] PATCH /api/admin/mark-police-notified/:sosId
- [ ] GET /api/admin/user/:userId/sos-history

---

# 🎯 Pro Tips

1. **Save Tokens in Postman Variables**
   - Collection → Variables
   - Add: `user_token`, `admin_token`, `sos_id`, `user_id`
   - Use: `{{user_token}}` in Authorization headers

2. **Use Postman Environment**
   - Create environment: "Local Development"
   - Add variable: `base_url` = `http://localhost:5000`
   - Use: `{{base_url}}/api/auth/login`

3. **Test Scripts**
   Add to Tests tab to auto-save tokens:

   ```javascript
   if (pm.response.code === 200 || pm.response.code === 201) {
     const response = pm.response.json();
     if (response.data && response.data.token) {
       pm.collectionVariables.set("user_token", response.data.token);
     }
   }
   ```

4. **Use Different Emails**
   For testing multiple users:
   - `user1@test.com`
   - `user2@test.com`
   - `user3@test.com`

5. **Console Logs**
   Watch backend console for:
   - ℹ️ INFO logs
   - ✅ SUCCESS logs
   - 🔌 SOCKET events
   - ❌ ERROR logs

---

**Happy Testing! 🚀**

All endpoints are ready to test. Follow the scenarios above for a complete API walkthrough.
