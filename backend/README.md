# PRISM Backend (Express + MongoDB) - JS

## Setup

1. Copy `.env.example` to `.env` and set values.
2. Install dependencies:
   npm install

3. Start dev server:
   npm run dev

4. Seed sample data:
   npm run seed

API base: http://localhost:5000/api

Key endpoints:

- POST /api/auth/register
- POST /api/auth/login
- GET /api/users (admin)
- Students: /api/students
- Enrollments: /api/enrollments
- Classes: /api/classes
- Grades: /api/grades
- Attendance: /api/attendance
- Billing: /api/billing
- Payments webhook: /api/payments/webhook
- Docs upload: /api/docs/upload (multipart/form-data -> file)
