# API Documentation - Finance Tracker Pro

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "SecurePassword123",
  "confirmPassword": "SecurePassword123",
  "businessName": "John's Lending Business"
}

Response: 201 Created
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "64f7c5d1e5d5f7e8c9d0e1f2",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePassword123"
}

Response: 200 OK
{
  "success": true,
  "message": "Login successful",
  "user": {...},
  "token": "..."
}
```

### Get Current User
```
GET /auth/me
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "user": {...}
}
```

### Update Profile
```
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "9876543210",
  "businessName": "Updated Business"
}

Response: 200 OK
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {...}
}
```

### Forgot Password
```
POST /auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}

Response: 200 OK
{
  "success": true,
  "message": "OTP sent to your email"
}
```

### Reset Password
```
POST /auth/reset-password
Content-Type: application/json

{
  "email": "john@example.com",
  "otp": "123456",
  "newPassword": "NewPassword123",
  "confirmPassword": "NewPassword123"
}

Response: 200 OK
{
  "success": true,
  "message": "Password reset successful",
  "token": "..."
}
```

---

## Lending Endpoints

### Create Lending Record
```
POST /lending
Authorization: Bearer <token>
Content-Type: application/json

{
  "borrowerName": "Ram Kumar",
  "borrowerPhone": "9876543210",
  "borrowerAddress": "123 Main St",
  "amountGiven": 10000,
  "interestRate": 10,
  "interestType": "monthly",
  "dueDate": "2024-06-30",
  "notes": "Business loan"
}

Response: 201 Created
{
  "success": true,
  "message": "Lending record created successfully",
  "lending": {...}
}
```

### Get All Lending Records
```
GET /lending?page=1&limit=10&status=active
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "lendings": [...],
  "summary": {
    "totalGiven": 50000,
    "totalRepaid": 10000,
    "totalPending": 40000,
    "count": 5
  },
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

### Get Specific Lending
```
GET /lending/{id}
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "lending": {...}
}
```

### Update Lending
```
PUT /lending/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed",
  "notes": "Paid in full"
}

Response: 200 OK
{
  "success": true,
  "message": "Lending record updated successfully",
  "lending": {...}
}
```

### Delete Lending
```
DELETE /lending/{id}
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "message": "Lending record deleted successfully"
}
```

### Get Overdue Lendings
```
GET /lending/overdue
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "lendings": [...]
}
```

---

## Borrowing Endpoints

### Create Borrowing Record
```
POST /borrowing
Authorization: Bearer <token>
Content-Type: application/json

{
  "lenderName": "ABC Bank",
  "lenderPhone": "9876543210",
  "lenderAddress": "456 Bank St",
  "amountBorrowed": 50000,
  "interestRate": 5,
  "interestType": "yearly",
  "dueDate": "2024-12-31",
  "notes": "Business expansion loan"
}

Response: 201 Created
```

### Get All Borrowing Records
```
GET /borrowing?page=1&limit=10&status=active
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "borrowings": [...],
  "summary": {
    "totalBorrowed": 150000,
    "totalRepaid": 50000,
    "totalRemaining": 100000,
    "count": 3
  }
}
```

---

## Customer Endpoints

### Create Customer
```
POST /customers
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Ramesh Kumar",
  "phone": "9876543210",
  "email": "ramesh@example.com",
  "address": {
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001"
  },
  "aadharNumber": "1234 5678 9012",
  "notes": "Regular customer"
}

Response: 201 Created
```

### Get All Customers
```
GET /customers?page=1&limit=10&search=Ramesh
Authorization: Bearer <token>

Response: 200 OK
```

### Get Specific Customer
```
GET /customers/{id}
Authorization: Bearer <token>
```

---

## Transaction Endpoints

### Create Transaction
```
POST /transactions
Authorization: Bearer <token>
Content-Type: application/json

{
  "customerId": "64f7c5d1e5d5f7e8c9d0e1f2",
  "lendingId": "64f7c5d1e5d5f7e8c9d0e1f3",
  "amount": 5000,
  "transactionType": "lending",
  "paymentMethod": "upi",
  "remarks": "Payment received"
}

Response: 201 Created
```

### Get All Transactions
```
GET /transactions?page=1&limit=10&type=lending
Authorization: Bearer <token>

Response: 200 OK
```

---

## Dashboard Endpoints

### Get Dashboard Statistics
```
GET /dashboard/stats
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "stats": {
    "lending": {
      "totalGiven": 100000,
      "totalRepaid": 30000,
      "totalPending": 70000,
      "activeCount": 5,
      "overdueCount": 1
    },
    "borrowing": {
      "totalBorrowed": 50000,
      "totalRepaid": 10000,
      "totalRemaining": 40000,
      "activeCount": 2,
      "overdueCount": 0
    },
    "totalCustomers": 10,
    "recentTransactions": [...],
    "overdueLoans": [...]
  }
}
```

### Get Monthly Cash Flow
```
GET /dashboard/cash-flow
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "cashFlow": [
    {
      "_id": "2024-01",
      "lending": 15000,
      "borrowing": 5000
    },
    ...
  ]
}
```

### Get Interest Income
```
GET /dashboard/interest
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "interest": {
    "totalInterest": 5000,
    "activeInterest": 2000
  }
}
```

### Get Collection Rate
```
GET /dashboard/collection-rate
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "collectionRate": 30,
  "totalGiven": 100000,
  "totalRepaid": 30000
}
```

### Get Top Borrowers
```
GET /dashboard/top-borrowers
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "topBorrowers": [
    {
      "_id": "64f7c5d1e5d5f7e8c9d0e1f2",
      "name": "Ramesh Kumar",
      "totalAmount": 50000,
      "count": 5
    },
    ...
  ]
}
```

---

## Error Handling

All errors return appropriate HTTP status codes:

### Error Response Format
```json
{
  "success": false,
  "message": "Error message describing what went wrong"
}
```

### Common Error Codes
- `400` - Bad Request (Invalid input)
- `401` - Unauthorized (Missing or invalid token)
- `403` - Forbidden (Insufficient permissions)
- `404` - Not Found (Resource doesn't exist)
- `409` - Conflict (Duplicate email/phone)
- `500` - Internal Server Error

---

## Rate Limiting

API requests are rate limited to prevent abuse:
- **Window:** 15 minutes
- **Max Requests:** 100 per window
- **Response Header:** `X-RateLimit-Remaining`

---

## Pagination

List endpoints support pagination:
```
GET /endpoint?page=1&limit=10
```

Response includes:
```json
{
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

---

## Data Types

### Amounts (Currency)
All monetary amounts are in Indian Rupees (₹) as numbers:
```
"amountGiven": 10000.50
```

### Dates
Dates are in ISO 8601 format:
```
"dueDate": "2024-06-30"
```

### Phone Numbers
Indian phone numbers without country code (10 digits):
```
"phone": "9876543210"
```

---

## Sample cURL Commands

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password"
  }'
```

### Create Lending
```bash
curl -X POST http://localhost:5000/api/lending \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "borrowerName": "Ram Kumar",
    "borrowerPhone": "9876543210",
    "amountGiven": 10000,
    "dueDate": "2024-06-30"
  }'
```

---

For more information, refer to [README.md](README.md) and [DEPLOYMENT.md](DEPLOYMENT.md)
