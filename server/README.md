# Productr Backend

Backend API for the Productr Assignment.

Built with:

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* Nodemailer (Email OTP)
* Multer (Image Upload)

---

# Prerequisites

Install:

* Node.js (v18+ recommended)
* npm
* MongoDB Atlas Account
* Gmail Account (for OTP emails)

---

# Installation

Move into server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

---

# Environment Variables

Create a file named:

```text
.env
```

inside the server root.

Example:

```env
PORT=5001

MONGODB_URI=

EMAIL_USER=
EMAIL_PASS=

JWT_SECRET=

CLIENT_URL=http://localhost:5173
```

---

# How To Get MONGODB_URI

## Step 1

Go to:

https://www.mongodb.com/cloud/atlas

Create account and login.

---

## Step 2

Create a Free Cluster.

Choose:

```text
M0 Sandbox
```

---

## Step 3

Create Database User

Navigate:

```text
Security
↓
Database Access
↓
Add New Database User
```

Example:

```text
Username: productradmin
Password: Productr123
```

Save credentials safely.

---

## Step 4

Allow Network Access

Navigate:

```text
Security
↓
Network Access
↓
Add IP Address
```

Choose:

```text
Allow Access From Anywhere
```

Atlas will add:

```text
0.0.0.0/0
```

---

## Step 5

Get Connection String

Navigate:

```text
Database
↓
Connect
↓
Drivers
↓
Node.js
```

Copy the connection string.

Example:

```env
mongodb+srv://productradmin:Productr123@cluster0.xxxxx.mongodb.net/productr?retryWrites=true&w=majority&appName=Cluster0
```

Paste it into:

```env
MONGODB_URI=
```

Example:

```env
MONGODB_URI=mongodb+srv://productradmin:Productr123@cluster0.xxxxx.mongodb.net/productr?retryWrites=true&w=majority&appName=Cluster0
```

---

# How To Get EMAIL_USER

Use the Gmail account that will send OTP emails.

Example:

```env
EMAIL_USER=yourgmail@gmail.com
```

---

# How To Get EMAIL_PASS

Do NOT use your normal Gmail password.

Use a Google App Password.

---

## Step 1

Open:

https://myaccount.google.com

---

## Step 2

Navigate:

```text
Security
↓
2-Step Verification
```

Enable 2-Step Verification.

---

## Step 3

Search:

```text
App Passwords
```

Open:

```text
Security
↓
App Passwords
```

---

## Step 4

Create App Password

Choose:

```text
App Name:
Productr Backend
```

Google will generate:

```text
abcd efgh ijkl mnop
```

---

## Step 5

Add to .env

```env
EMAIL_PASS=abcdefghijklmnop
```

Remove spaces if desired.

---

# How To Create JWT_SECRET

Any random string is acceptable.

Example:

```env
JWT_SECRET=productr_backend_secret_2026
```

Recommended:

Generate using:

https://www.uuidgenerator.net/

Example:

```env
JWT_SECRET=5cfe42e8-b4f1-4c8a-9d47-cf4d2d8b90e2
```

---

# Running The Project

Development Mode:

```bash
npm run dev
```

Expected:

```text
MongoDB Connected: cluster...
Server running on port 5001
```

---

# API Base URL

```text
http://localhost:5001/api
```

---

# Uploads

Uploaded product images are stored in:

```text
uploads/
```

Images are served publicly through:

```text
http://localhost:5001/uploads/<filename>
```

---

# Available APIs

Authentication:

```http
POST /api/auth/send-otp
POST /api/auth/verify-otp
```

Products:

```http
GET    /api/products

GET    /api/products?status=published

GET    /api/products?status=unpublished

GET    /api/products/search?q=keyword

POST   /api/products

PUT    /api/products/:id

DELETE /api/products/:id

PATCH  /api/products/:id/publish

PATCH  /api/products/:id/unpublish
```

---

# Project Structure

```text
server/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── utils/
│
├── uploads/
│
├── .env
├── package.json
└── server.js
```

---

# Troubleshooting

## MongoDB Connection Failed

Verify:

* MONGODB_URI is correct
* Database user exists
* Password is correct
* Network Access contains:

```text
0.0.0.0/0
```

---

## OTP Email Not Sending

Verify:

* EMAIL_USER is correct
* EMAIL_PASS is App Password
* Gmail 2-Step Verification is enabled

---

## Invalid Token

Verify:

* JWT_SECRET exists
* Authorization header format:

```http
Authorization: Bearer YOUR_TOKEN
```

---

# Author

Productr Assignment Backend

Node.js + Express.js + MongoDB Atlas
