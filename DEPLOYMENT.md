# Finance Tracker Pro - Installation & Deployment Guide

## Prerequisites

Before getting started, ensure you have the following installed:

- **Node.js** (v16.x or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v5.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)
- **npm** or **yarn** package manager

---

## Project Structure

```
Finance_Tracker/
├── backend/
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Express middleware
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Helper functions
│   │   ├── config/          # Configuration files
│   │   └── server.js        # Main server file
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── store/           # Zustand state management
│   │   ├── hooks/           # Custom hooks
│   │   ├── utils/           # Helper functions
│   │   ├── styles/          # CSS files
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
├── README.md
└── DEPLOYMENT.md
```

---

## Backend Setup

### 1. Configure Environment Variables

Navigate to the backend directory and create a `.env` file:

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your configuration:

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/finance_tracker
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
OPENAI_API_KEY=your_openai_api_key
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start MongoDB

Make sure MongoDB is running:

```bash
# Windows
mongod

# macOS (if installed via Homebrew)
brew services start mongodb-community

# Linux
sudo service mongod start
```

### 4. Run Backend Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The backend will be running at `http://localhost:5000`

---

## Frontend Setup

### 1. Configure Environment Variables

Navigate to the frontend directory:

```bash
cd frontend
cp .env.example .env
```

Edit `.env`:

```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Finance Tracker Pro
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

The frontend will be running at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Lending
- `POST /api/lending` - Create lending record
- `GET /api/lending` - Get all lending records
- `GET /api/lending/:id` - Get specific lending record
- `PUT /api/lending/:id` - Update lending record
- `DELETE /api/lending/:id` - Delete lending record
- `GET /api/lending/overdue` - Get overdue lendings

### Borrowing
- `POST /api/borrowing` - Create borrowing record
- `GET /api/borrowing` - Get all borrowing records
- `GET /api/borrowing/:id` - Get specific borrowing record
- `PUT /api/borrowing/:id` - Update borrowing record
- `DELETE /api/borrowing/:id` - Delete borrowing record

### Customers
- `POST /api/customers` - Create customer
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get specific customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Transactions
- `POST /api/transactions` - Create transaction
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/:id` - Get specific transaction
- `GET /api/transactions/monthly` - Get monthly transactions

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/cash-flow` - Get monthly cash flow
- `GET /api/dashboard/interest` - Get interest income
- `GET /api/dashboard/collection-rate` - Get collection rate
- `GET /api/dashboard/top-borrowers` - Get top borrowers

---

## Deployment to Production

### Option 1: Deploy on Heroku

#### Backend Deployment

1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
2. Login to Heroku:
   ```bash
   heroku login
   ```
3. Create Heroku app:
   ```bash
   cd backend
   heroku create your-app-name
   ```
4. Set environment variables:
   ```bash
   heroku config:set PORT=5000
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_mongodb_atlas_uri
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set FRONTEND_URL=your_frontend_url
   ```
5. Deploy:
   ```bash
   git push heroku main
   ```

#### Frontend Deployment (Vercel)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Deploy:
   ```bash
   cd frontend
   vercel
   ```
3. Set environment variables in Vercel dashboard

### Option 2: Deploy on AWS

#### Backend (EC2)
- Launch EC2 instance (Ubuntu 20.04 LTS)
- Install Node.js and MongoDB
- Clone repository
- Configure `.env` file
- Run with PM2 for process management
- Setup reverse proxy with Nginx

#### Frontend (CloudFront + S3)
- Build the project: `npm run build`
- Upload `dist/` folder to S3
- Configure CloudFront distribution

### Option 3: Deploy with Docker

Create `Dockerfile` in both backend and frontend directories.

**Backend Dockerfile:**
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

**Frontend Dockerfile:**
```dockerfile
FROM node:16-alpine as build
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t finance-tracker-backend ./backend
docker build -t finance-tracker-frontend ./frontend
docker run -p 5000:5000 finance-tracker-backend
docker run -p 3000:80 finance-tracker-frontend
```

---

## Database Setup

### MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Create database user
4. Whitelist IP address
5. Copy connection string
6. Update `MONGODB_URI` in `.env`

### Local MongoDB

```bash
# Verify MongoDB is running
mongosh

# Create database
use finance_tracker

# Collections will be created automatically by Mongoose
```

---

## Features Checklist

### Core Features
- [x] User authentication (Register, Login, Password Reset)
- [x] JWT token-based security
- [x] User profile management
- [x] Lending management (Create, Read, Update, Delete)
- [x] Borrowing management
- [x] Customer management
- [x] Transaction tracking
- [x] Dashboard with statistics
- [x] Charts and analytics
- [x] Responsive mobile design

### Advanced Features (To Implement)
- [ ] WhatsApp integration via Twilio
- [ ] SMS reminders
- [ ] AI-powered finance assistant
- [ ] Report generation (PDF, Excel)
- [ ] Biometric login
- [ ] Offline mode with PWA
- [ ] Multi-language support (Hindi, English)
- [ ] Role-based access control
- [ ] Document upload and storage
- [ ] Automated backup and restore

---

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify firewall settings

### API Connection Error
- Verify backend is running on port 5000
- Check CORS settings in `server.js`
- Verify API URL in frontend `.env`

### Build Errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Clear cache: `npm cache clean --force`

---

## Performance Optimization

### Backend
- Enable caching with Redis
- Implement database indexing
- Use pagination for large datasets
- Optimize queries with select()

### Frontend
- Code splitting for routes
- Lazy loading components
- Image optimization
- Minify CSS and JS

---

## Security Best Practices

1. Always use HTTPS in production
2. Rotate JWT secrets regularly
3. Implement rate limiting
4. Use strong passwords
5. Enable two-factor authentication
6. Regular security audits
7. Keep dependencies updated
8. Use environment variables for sensitive data

---

## Support & Maintenance

For issues or improvements, please:
1. Create an issue on GitHub
2. Submit pull requests
3. Contact the development team

---

## License

This project is licensed under the MIT License.

---

**Version:** 1.0.0  
**Last Updated:** May 31, 2026
