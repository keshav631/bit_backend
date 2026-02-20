# Women Safety Platform - Backend API

Real-time emergency monitoring backend built with Node.js, Express, MongoDB, and Socket.IO for the Women Safety Platform.

## 🚀 Features

- **RESTful API** with Express.js
- **Real-time Communication** via Socket.IO
- **JWT Authentication** with role-based access control
- **MongoDB Database** with Mongoose ODM
- **Geospatial Indexing** for location tracking
- **MVC Architecture** for clean code organization
- **Comprehensive Error Handling** with custom middleware
- **Request Logging** with Morgan
- **Password Hashing** with bcryptjs

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation

1. **Navigate to backend directory:**

   ```bash
   cd backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Create a `.env` file in the backend root directory:

   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database
   MONGO_URI=mongodb://localhost:27017/women-safety

   # JWT Secret (use a strong random string in production)
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

4. **Seed admin user:**

   ```bash
   npm run seed
   ```

   This creates an admin account:
   - Email: `admin@test.com`
   - Password: `test123`

5. **Start the server:**

   ```bash
   npm start
   ```

   The server will run on `http://localhost:5000`

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── env.js             # Environment configuration
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   ├── sosController.js   # SOS management
│   │   └── adminController.js # Admin operations
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT verification
│   │   ├── roleMiddleware.js      # Role-based access
│   │   ├── validateMiddleware.js  # Input validation
│   │   └── errorMiddleware.js     # Global error handler
│   ├── models/
│   │   ├── User.js            # User schema
│   │   └── SosEvent.js        # SOS event schema
│   ├── routes/
│   │   ├── authRoutes.js      # Auth endpoints
│   │   ├── sosRoutes.js       # SOS endpoints
│   │   └── adminRoutes.js     # Admin endpoints
│   ├── sockets/
│   │   └── socketHandler.js   # Socket.IO handlers
│   ├── utils/
│   │   ├── logger.js          # Custom logger
│   │   └── responseHandler.js # Standardized responses
│   ├── seed/
│   │   └── seedAdmin.js       # Admin user seeder
│   └── server.js              # Main entry point
├── .env                       # Environment variables
├── .env.example               # Environment template
└── package.json
```

## 🔌 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint    | Access  | Description       |
| ------ | ----------- | ------- | ----------------- |
| POST   | `/register` | Public  | Register new user |
| POST   | `/login`    | Public  | Login user        |
| GET    | `/profile`  | Private | Get user profile  |

### SOS Management (`/api/sos`)

| Method | Endpoint                  | Access               | Description             |
| ------ | ------------------------- | -------------------- | ----------------------- |
| POST   | `/start`                  | Private (User)       | Start new SOS event     |
| POST   | `/update-location`        | Private (User)       | Update SOS location     |
| POST   | `/resolve`                | Private (User/Admin) | Resolve SOS event       |
| GET    | `/active`                 | Private (Admin)      | Get active SOS events   |
| GET    | `/resolved`               | Private (Admin)      | Get resolved SOS events |
| GET    | `/my-sos`                 | Private (User)       | Get user's SOS history  |
| PATCH  | `/:sosId/police-notified` | Private (Admin)      | Mark police notified    |

### Admin Operations (`/api/admin`)

| Method | Endpoint                       | Access          | Description              |
| ------ | ------------------------------ | --------------- | ------------------------ |
| GET    | `/stats`                       | Private (Admin) | Get dashboard statistics |
| GET    | `/users`                       | Private (Admin) | Get all users            |
| PATCH  | `/mark-police-notified/:sosId` | Private (Admin) | Mark police notified     |
| GET    | `/user/:userId/sos-history`    | Private (Admin) | Get user SOS history     |

### Health Check

| Method | Endpoint  | Access | Description  |
| ------ | --------- | ------ | ------------ |
| GET    | `/`       | Public | API info     |
| GET    | `/health` | Public | Health check |

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Example Login Request

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"test123"}'
```

**Response:**

```json
{
  "success": true,
  "data": {
    "user": {
      "userId": "...",
      "email": "admin@test.com",
      "name": "Admin User",
      "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login successful"
}
```

## 🌐 Socket.IO Events

### Client → Server

| Event                | Description             | Payload                 |
| -------------------- | ----------------------- | ----------------------- |
| `connection`         | Client connects         | Auth token in handshake |
| `request-active-sos` | Request active SOS list | None                    |
| `ping`               | Connection health check | None                    |

### Server → Client

| Event             | Description               | Payload                            |
| ----------------- | ------------------------- | ---------------------------------- |
| `new-sos`         | New SOS event started     | `{_id, user, location, mode, ...}` |
| `location-update` | SOS location updated      | `{sosId, location}`                |
| `sos-resolved`    | SOS event resolved        | `{sosId}`                          |
| `police-notified` | Police marked as notified | `{sosId, policeNotified}`          |
| `active-sos-list` | Active SOS events list    | `[sosEvent, ...]`                  |
| `pong`            | Response to ping          | `{timestamp}`                      |

### Socket Authentication

Connect with JWT token:

```javascript
const socket = io("http://localhost:5000", {
  auth: {
    token: "Bearer your-jwt-token",
  },
});
```

## 🗄️ Database Models

### User Model

```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'user' | 'admin',
  createdAt: Date,
  updatedAt: Date
}
```

### SosEvent Model

```javascript
{
  user: ObjectId (ref: User),
  location: {
    type: 'Point',
    coordinates: [longitude, latitude]
  },
  locationHistory: [{
    latitude: Number,
    longitude: Number,
    batteryLevel: Number,
    timestamp: Date
  }],
  status: 'active' | 'resolved',
  mode: 'manual' | 'volume-button' | 'shake' | 'power-button',
  isSilent: Boolean,
  policeNotified: Boolean,
  startTime: Date,
  endTime: Date
}
```

## 🧪 Testing the API

### 1. Register a User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### 2. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 3. Start SOS (use token from login)

```bash
curl -X POST http://localhost:5000/api/sos/start \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"latitude":28.6139,"longitude":77.2090,"batteryLevel":85}'
```

### 4. Get Active SOS (admin only)

```bash
curl -X GET http://localhost:5000/api/sos/active \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

## 📊 Logging

The backend uses a custom emoji-based logger:

- ℹ️ **INFO**: General information
- ✅ **SUCCESS**: Successful operations
- ⚠️ **WARN**: Warnings
- ❌ **ERROR**: Errors
- 🔌 **SOCKET**: Socket.IO events

## 🚨 Error Handling

All errors return a standardized format:

```json
{
  "success": false,
  "message": "Error message",
  "stack": "Stack trace (development only)"
}
```

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: 7-day expiration
- **Role-Based Access**: User vs Admin permissions
- **Input Validation**: Required field checks
- **CORS**: Configured for admin portal origin
- **Error Sanitization**: No sensitive data in production errors

## 🌍 Environment Variables

| Variable     | Description               | Default     | Required |
| ------------ | ------------------------- | ----------- | -------- |
| `PORT`       | Server port               | 5000        | No       |
| `NODE_ENV`   | Environment               | development | No       |
| `MONGO_URI`  | MongoDB connection string | -           | Yes      |
| `JWT_SECRET` | JWT signing secret        | -           | Yes      |

## 📝 Scripts

| Script | Command        | Description              |
| ------ | -------------- | ------------------------ |
| Start  | `npm start`    | Start production server  |
| Dev    | `npm run dev`  | Start development server |
| Seed   | `npm run seed` | Create admin user        |

## 🔧 Development

When making changes:

1. The server runs in development mode by default
2. Morgan logs all HTTP requests
3. Error stack traces are included in responses
4. Nodemon is recommended for auto-restart (optional)

## 🤝 Integration with Admin Portal

1. Ensure backend is running on `http://localhost:5000`
2. Admin portal (React) connects to this backend
3. Socket.IO client connects automatically when admin logs in
4. Real-time events update the dashboard instantly

## 📚 Technologies Used

- **Express.js**: Web framework
- **MongoDB**: Database
- **Mongoose**: ODM
- **Socket.IO**: Real-time communication
- **JWT**: Authentication
- **bcryptjs**: Password hashing
- **Morgan**: HTTP logging
- **CORS**: Cross-origin support

## 🐛 Troubleshooting

### Cannot connect to MongoDB

- Check if MongoDB is running
- Verify `MONGO_URI` in `.env`
- Try: `mongodb://localhost:27017/women-safety`

### JWT Token errors

- Ensure `JWT_SECRET` is set in `.env`
- Check token format: `Bearer <token>`
- Verify token hasn't expired (7 days)

### Socket.IO connection fails

- Check CORS settings in `server.js`
- Verify admin portal URL matches CORS origin
- Ensure token is passed in handshake

### Port already in use

- Change `PORT` in `.env`
- Kill existing process: `npx kill-port 5000`

## 📄 License

MIT

## 👨‍💻 Support

For issues or questions, check the logs or debug with:

```bash
NODE_ENV=development npm start
```

---

**Built with ❤️ for Women Safety**
