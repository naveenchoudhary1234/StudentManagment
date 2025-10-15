# School/College ERP System - Backend

## Overview
Complete School/College ERP System built with Node.js, Express, and MongoDB.

## Features
- ✅ Authentication & Authorization (JWT with role-based access)
- ✅ Admission Management (online form, document upload, fee payment)
- ✅ Student Information Management
- ✅ Academic Management (courses, subjects, faculty)
- ✅ Attendance Management (with email alerts)
- ✅ Fee Management (Razorpay integration)
- ✅ Examination & Evaluation (marks, grades, results)
- ✅ AI Integration (GPT-4 for chatbot, timetable suggestions, performance prediction)

## Installation

```bash
# Install dependencies
npm install
# or
yarn install

# Setup environment variables
cp .env.example .env
# Edit .env with your credentials

# Start development server
npm run dev
# or
yarn dev

# Start production server
npm start
# or
yarn start
```

## Environment Variables

Create a `.env` file with:

```
PORT=9000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
MAIL_HOST=smtp.gmail.com
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_app_password
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
OPENAI_API_KEY=your_openai_api_key
FRONTEND_URL=http://localhost:3000
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Admission
- `POST /api/admission/apply` - Submit admission application
- `GET /api/admission` - Get all admissions (admin)
- `GET /api/admission/:applicationNumber` - Get admission by application number
- `PUT /api/admission/:id/status` - Update admission status (admin)
- `POST /api/admission/:id/create-order` - Create Razorpay order
- `POST /api/admission/:id/verify-payment` - Verify payment

### Student
- `POST /api/student` - Create student profile (admin)
- `GET /api/student` - Get all students (faculty/admin)
- `GET /api/student/:id` - Get student by ID
- `PUT /api/student/:id` - Update student profile
- `GET /api/student/:id/dashboard` - Get student dashboard data

### Academic
- `POST /api/academic/course` - Create course (admin)
- `GET /api/academic/course` - Get all courses
- `GET /api/academic/course/:id` - Get course by ID
- `POST /api/academic/subject` - Create subject (admin)
- `GET /api/academic/subject` - Get all subjects
- `GET /api/academic/subject/course/:courseId` - Get subjects by course
- `PUT /api/academic/subject/:id/assign-faculty` - Assign faculty (admin)

### Attendance
- `POST /api/attendance/mark` - Mark attendance (faculty)
- `POST /api/attendance/mark-bulk` - Mark bulk attendance (faculty)
- `GET /api/attendance/student/:studentId` - Get attendance by student
- `GET /api/attendance/subject/:subjectId` - Get attendance by subject (faculty)
- `GET /api/attendance/report/:studentId` - Get attendance report
- `GET /api/attendance/stats/subject/:subjectId` - Get attendance statistics (faculty)

### Fee
- `POST /api/fee` - Create fee record (admin)
- `GET /api/fee/student/:studentId` - Get fees for student
- `GET /api/fee` - Get all fees (admin)
- `POST /api/fee/:feeId/create-order` - Create Razorpay order
- `POST /api/fee/:feeId/verify-payment` - Verify payment
- `GET /api/fee/:feeId/receipt` - Get fee receipt

### Examination
- `POST /api/examination` - Create examination (admin)
- `GET /api/examination` - Get all examinations
- `GET /api/examination/:id` - Get examination by ID
- `POST /api/examination/marks` - Enter marks (faculty)
- `GET /api/examination/result/student/:studentId` - Get results by student
- `GET /api/examination/result/examination/:examId` - Get results by examination (faculty)
- `PUT /api/examination/result/:resultId/publish` - Publish result (admin)
- `GET /api/examination/predict/:studentId` - AI performance prediction

### AI
- `POST /api/ai/chat` - AI chatbot
- `POST /api/ai/timetable-suggestion` - AI timetable suggestion
- `POST /api/ai/academic-insights` - AI academic insights

## Tech Stack
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Razorpay for payments
- Nodemailer for emails
- Cloudinary for file uploads
- OpenAI GPT-4 for AI features

## Deployment

This backend can be deployed on:
- AWS (EC2, Elastic Beanstalk)
- Render
- Vercel (Serverless)
- DigitalOcean
- Heroku

## License
MIT