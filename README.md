# Finance Backend API 🚀

## 📌 Overview
This project is a Finance Data Processing Backend that provides secure REST APIs for managing financial records with role-based access control.

---

## ⚙️ Tech Stack
- Node.js
- Express.js
- MySQL
- JWT Authentication
- Joi Validation

---

## 🔐 Features
- User Authentication using JWT
- Role-Based Access Control (Admin, Analyst)
- Input Validation using Joi
- Centralized Error Handling
- Secure APIs using Helmet & Rate Limiting

---

## 🛠️ Setup Instructions

### 1. Install dependencies
npm install

### 2. Configure environment variables
Copy:
.env.example → .env

Update:
DB_HOST=localhost  
DB_USER=root  
DB_PASSWORD=your_password  
DB_NAME=finance_db  
JWT_SECRET=your_secret  

---

### 3. Setup Database
Run:
sql/schema.sql

---

### 4. Start Server
npm start

---

## 📡 API Endpoints

### 🔑 Authentication
POST /api/auth/login  

### 📊 Records
GET /api/records (Admin, Analyst)  
POST /api/records (Admin only)  

---

## 📁 Project Structure
src/
 ├── controllers/
 ├── services/
 ├── middleware/
 ├── routes/
 ├── validators/
 ├── config/

sql/
docs/

---

## 👨‍💻 Author
Sai Vamsi
