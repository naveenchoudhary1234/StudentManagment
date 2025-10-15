# School/College ERP System

A complete, full-stack ERP (Enterprise Resource Planning) system for schools and colleges built with **React** (frontend), **Node.js/Express** (backend), and **MongoDB** (database).

## 🚀 Features

### Core Modules

1. **Admission Management** - Online application, document upload, fee payment (Razorpay), email notifications
2. **Student Information Management** - Complete profiles, academic history, documents
3. **Academic Management** - Courses, subjects, faculty, AI-powered timetable
4. **Attendance Management** - Subject-wise tracking, reports, automated alerts
5. **Fee Management** - Online payment (Razorpay), receipts, dues tracking
6. **Examination & Evaluation** - Marks, grades, results, AI performance prediction

### AI Integration (OpenAI GPT-4)
- Intelligent chatbot, automated timetable, performance prediction, academic insights

## 🛠️ Tech Stack
- **Frontend**: React 19, Tailwind CSS, Shadcn UI
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Integrations**: Razorpay, Nodemailer, Cloudinary, OpenAI GPT-4
- **Auth**: JWT with role-based access (Admin, Student, Faculty, Parent)

## 📁 Structure
- `/backend-nodejs/` - Node.js backend with Express
- `/frontend/` - React frontend

## 🔧 Installation

### Backend
```bash
cd backend-nodejs
npm install
# Configure .env file (see backend-nodejs/.env)
npm start  # Runs on port 9000
```

### Frontend  
```bash
cd frontend
npm install
# Update .env with backend URL
npm start  # Runs on port 3000
```

## 🚀 Deployment
This system is designed for external deployment on:
- **AWS** (EC2, Elastic Beanstalk)
- **Render**
- **Vercel** (Serverless)
- **DigitalOcean**

Replace placeholder credentials in `.env` files before deployment.

## 📝 Note
This is an MVP implementation. Configure all environment variables (MongoDB, Razorpay, OpenAI, Email) for full functionality.

See `/backend-nodejs/README.md` for detailed API documentation.
