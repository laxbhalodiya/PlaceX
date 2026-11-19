# PlaceX — Student Job & Placement Portal (MERN Stack)

Professional blue-and-white themed MERN application for student placements. Students can register, browse/filter jobs, apply, and track applications. Admins manage jobs and applications via protected dashboards.

## Tech Stack
- **Frontend:** React 19 + Vite, React Router 7, Axios, jwt-decode, blue/white responsive CSS
- **Backend:** Node.js + Express 5, Mongoose, JWT, bcrypt, Nodemailer, MVC architecture
- **Database:** MongoDB (Mongoose models: User, Job, Application)

## Features
- **Auth:** Registration (name, email, stream [BCA/B.Sc.IT/B.Tech/BBA], 10-digit contact, password + confirm), login/logout, JWT + bcrypt, protected routes, role-based (student/admin), forgot-password → email link via Nodemailer, 15-min token expiry
- **Student:** Profile view/edit/delete (contact validation), circular avatar (first letter) in Navbar, view/filter jobs (Full-Time/Part-Time/Internship), job details & apply (prevent duplicates), My Applications with status
- **Admin:** Dashboard (stats), CRUD jobs, Applications table (student name/email/stream/job/company/status/actions), search by name/email/stream, stream filters, Accept/Reject. Clicking student name shows read-only profile card
- **Pages:** Home (Navbar, Hero with Find Jobs/Register Now, stats, illustration), About, Contact (info + form → email to PlaceX team)
- **Other:** Reusable components, Express middleware (auth, admin, logger), proper HTTP codes, error handling, environment variables

## Folder Structure
```
PlaceX/
├── client/               # React frontend
│   ├── src/
│   │   ├── api/api.js
│   │   ├── components/{layout/Navbar, homePage/{Hero,Features,Companies,Testimonials,Footer}, jobsPage/{Filter,JobCard,SearchBar}, ProtectedRoute}
│   │   ├── pages/{Home,About,Contact,Jobs,JobDetails,Login,Register,ForgotPassword,ResetPassword,Profile,MyApplications,AdminDashboard,AdminJobs,AdminCreateJob,AdminApplications}
│   │   ├── App.jsx, main.jsx
│   │   └── assets/
│   └── vite.config.js
└── server/               # Express backend
    ├── config/db.js
    ├── controllers/{users,jobs,application,admin,contact}.controller.js
    ├── middleware/{auth,admin,logger}.js
    ├── models/{user,job,application}.js
    ├── routes/{users,jobs,application,admin,contact}.routes.js
    ├── utils/email.js
    ├── server.js
    └── .env
```

## Environment Variables
Create `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/placex
JWT_SECRET=mysecretkey123
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_app_password
```
> Gmail App Password: Google Account → 2-Step Verification → App passwords.

Frontend API base: `client/src/api/api.js` defaults to `http://localhost:5000/api`. Override via Vite env if deploying (`VITE_API_URL`).

## Run Locally
```bash
# Backend
cd server
npm install
npm run dev    # nodemon server.js → http://localhost:5000

# Frontend (new terminal)
cd client
npm install
npm run dev    # → http://localhost:5173

# Build frontend for production
npm run build
npm run preview
```

## Default Roles
- Registration creates `student`. Create admin via DB: `db.users.updateOne({email:"admin@placex.com"}, {$set:{role:"admin"}})` or seed script.

## Deployment
- Frontend: Vercel/Netlify (`npm run build` → `dist/`), set `VITE_API_URL` to backend URL
- Backend: Render/Railway/Heroku, set env vars, allow CORS origin to frontend URL (update `server.js` cors origin)
- DB: MongoDB Atlas → update `MONGO_URI`

## API Routes
- `POST /api/users/register`, `POST /api/users/login`, `POST /api/users/forgot-password`, `POST /api/users/reset-password/:token`, `GET/PUT/DELETE /api/users/profile` (auth)
- `GET /api/jobs` (auth), `POST /api/jobs` (admin), `GET /api/jobs/:id`, `PUT/DELETE /api/jobs/:id` (admin)
- `POST /api/applications/:jobId` (student), `GET /api/applications/my-applications`, `GET /api/applications` (admin), `PUT /api/applications/:id/status` (admin)
- `GET /api/admin/dashboard` (admin), `POST /api/contact` (public)

## Responsive & Theme
Blue (#2563eb) + white, modern cards, responsive navbar, hero illustration, tables/cards adapt to mobile via media queries.
