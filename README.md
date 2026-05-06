# Personal Portfolio Website

A full-stack personal portfolio to showcase your projects and skills.

## Tech Stack
- **Frontend**: React.js + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT
- **Email**: Nodemailer

## Quick Start

```bash
# 1. Install all dependencies
npm run install:all

# 2. Set up environment
cp .env.example server/.env
# Edit server/.env with your values

# 3. Seed the database (optional)
cd database && node seed.js

# 4. Run both frontend and backend
npm run dev
```

## Deployment
- Frontend → Vercel or Netlify
- Backend → Render or Railway
- Database → MongoDB Atlas
