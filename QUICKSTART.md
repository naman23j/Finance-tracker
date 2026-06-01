# 🚀 Quick Start Guide - Finance Tracker Pro

## 5-Minute Setup

### Step 1: Prerequisites
Ensure you have installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community)
- [Git](https://git-scm.com/)

### Step 2: Clone Repository
```bash
git clone https://github.com/yourusername/Finance_Tracker.git
cd Finance_Tracker
```

### Step 3: Automated Setup (Recommended)

**For Windows:**
```bash
setup.bat
```

**For Mac/Linux:**
```bash
bash setup.sh
```

### Step 4: Configure Environment

**Backend (.env):**
```bash
cd backend
nano .env  # or use your favorite editor
```

Copy from `.env.example` and fill in:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/finance_tracker
JWT_SECRET=your_secret_key_here
FRONTEND_URL=http://localhost:5173
```

**Frontend (.env):**
```bash
cd ../frontend
nano .env
```

```
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Start MongoDB
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Step 6: Start Backend
```bash
cd backend
npm run dev
```
✅ Backend running at `http://localhost:5000`

### Step 7: Start Frontend (New Terminal)
```bash
cd frontend
npm run dev
```
✅ Frontend running at `http://localhost:5173`

### Step 8: Access Application
Open your browser and go to:
```
http://localhost:5173
```

---

## Demo Credentials

For testing purposes:

**Email:** test@example.com  
**Password:** Test@123456

---

## Common Commands

### Development

```bash
# Backend
cd backend
npm run dev         # Start dev server
npm run lint        # Check code style
npm test            # Run tests

# Frontend
cd frontend
npm run dev         # Start dev server
npm run build       # Build for production
npm run preview     # Preview production build
```

### Production

```bash
# Backend
npm run build
npm start

# Frontend
npm run build
# Deploy dist/ folder
```

---

## Using Docker (Optional)

```bash
# Build and start all services
docker-compose up --build

# Or with environment file
docker-compose --env-file .env up

# Stop services
docker-compose down
```

Access application at `http://localhost`

---

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:**
- Make sure MongoDB is running
- Check MONGODB_URI in `.env`
- For MongoDB Atlas, ensure IP is whitelisted

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>
```

### Dependencies Installation Failed
```bash
# Clear cache
npm cache clean --force

# Delete node_modules and lock file
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### CORS Error in Frontend
- Check FRONTEND_URL in backend `.env`
- Restart backend server
- Clear browser cache (Ctrl+Shift+Delete)

---

## Key Features to Try

### 1. **User Registration**
- Go to Register page
- Fill in all details
- Verify email (if configured)

### 2. **Dashboard**
- View all statistics
- Check cash flow charts
- See recent transactions

### 3. **Add Lending**
- Click "New Lending"
- Fill borrower details
- Set amount and due date
- Save record

### 4. **Track Transactions**
- Go to Transactions page
- Add payment record
- View payment history

### 5. **Generate Reports**
- Navigate to Reports
- Select report type
- Download as PDF/Excel

---

## File Structure

```
Finance_Tracker/
├── backend/                 # Express.js API
│   ├── src/
│   │   ├── models/        # Database schemas
│   │   ├── routes/        # API endpoints
│   │   ├── controllers/   # Business logic
│   │   └── config/        # Configuration
│   ├── package.json
│   └── .env.example
│
├── frontend/               # React.js UI
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/        # Page components
│   │   ├── store/        # State management
│   │   └── utils/        # Utilities
│   ├── package.json
│   └── .env.example
│
└── README.md             # Full documentation
```

---

## API Quick Reference

### Authentication
```bash
# Register
POST /api/auth/register

# Login
POST /api/auth/login

# Get Profile
GET /api/auth/me
```

### Lending
```bash
# Create
POST /api/lending

# List
GET /api/lending

# Get One
GET /api/lending/:id

# Update
PUT /api/lending/:id

# Delete
DELETE /api/lending/:id
```

### Dashboard
```bash
# Statistics
GET /api/dashboard/stats

# Charts
GET /api/dashboard/cash-flow

# Rates
GET /api/dashboard/collection-rate
```

For complete API docs, see [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

---

## Next Steps

1. **Customize:** Modify colors, logo, and branding
2. **Deploy:** Follow [DEPLOYMENT.md](DEPLOYMENT.md)
3. **Contribute:** See [CONTRIBUTING.md](CONTRIBUTING.md)
4. **Extend:** Add WhatsApp, SMS, AI features

---

## Need Help?

- 📖 Read [README.md](README.md)
- 🔌 Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- 🚀 See [DEPLOYMENT.md](DEPLOYMENT.md)
- 🤝 Visit [CONTRIBUTING.md](CONTRIBUTING.md)
- 🐛 Report issues on GitHub

---

## Performance Tips

### Optimization
- Enable caching in production
- Use CDN for static files
- Implement database indexing
- Enable gzip compression
- Minimize JavaScript/CSS

### Monitoring
- Use PM2 for process management
- Setup error logging (Sentry)
- Monitor database performance
- Track API response times

---

**Happy tracking! 🎉**

*Last Updated: May 31, 2026*
