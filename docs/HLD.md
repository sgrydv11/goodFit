## ShreeMatch - High Level Design (HLD)

### 1. Architecture Overview

Text-based architecture diagram:

- **Client (Browser)**
  - React SPA (Vite)
  - React Router for routing
  - Zustand for auth + global state
  - Axios for HTTP calls
  - Tailwind CSS for UI
  - React Helmet for SEO meta
  - React Hot Toast for notifications
        │
        ▼
- **API Gateway**
  - Nginx / Render proxy
        │
        ▼
- **Backend API (Node/Express)**
  - REST routes: Auth, Profile, Interest, Admin
  - JWT authentication middleware
  - Role-based authorization (admin/user)
  - Zod validation
  - Central error handling
        │
        ▼
- **MongoDB (Mongoose ODM)**
  - `User`, `Profile`, `Interest` collections

---

### 2. Modules Overview

- **Auth Module**
  - Register/Login endpoints.
  - Issues JWT tokens with expiry.
  - Password hashing with bcrypt.
  - Zod validation for payloads.

- **Profile Module**
  - Create/Edit Profile for users.
  - Browse/Search profiles (public) with filters:
    - Age range, gender, religion, city.
    - Pagination and sorting by age/createdAt.
  - Admin can approve/reject/delete profiles.

- **Interest Module**
  - Send interest between users.
  - Accept/Reject received interests.
  - View sent/received interests.
  - Matches are accepted interests connecting 2 users.

- **Admin Module**
  - Manage users (list, delete).
  - Manage profiles (approve/reject).
  - Statistics dashboard:
    - User count.
    - Profile status breakdown.
    - Interest status breakdown.

- **Frontend Modules**
  - Public pages: `Home`, `About`, `Contact`, `Login`, `Register`.
  - User pages: `Dashboard`, `ProfileForm`, `BrowseProfiles`, `ProfileDetails`, `Matches`, `Interests`.
  - Admin pages: `AdminDashboard`, `AdminUsers`, `AdminProfiles`.
  - State: `authStore`, `profileStore`, `interestStore`.
  - Services: `authService`, `profileService`, `interestService`, `adminService`.

---

### 3. Database Design (Mongoose)

- **User**
  - `name: String`
  - `email: String (unique)`
  - `password: String (hashed, not selected by default)`
  - `role: "admin" | "user"`
  - `createdAt`, `updatedAt` timestamps.

- **Profile**
  - `user: ObjectId<User> (unique)`
  - `gender: String`
  - `dob: Date`
  - `age: Number`
  - `height: Number`
  - `religion`, `motherTongue`, `caste`
  - `education`, `occupation`, `income`
  - `city`, `state`, `country`
  - `about: String`
  - `interests: [String]`
  - `photos: [String]`
  - `profileStatus: "pending" | "approved" | "rejected"`
  - `createdAt`, `updatedAt`.

- **Interest**
  - `fromUser: ObjectId<User>`
  - `toUser: ObjectId<User>`
  - `status: "sent" | "accepted" | "rejected"`
  - Unique compound index on `(fromUser, toUser)` to avoid duplicates.
  - `createdAt`, `updatedAt`.

---

### 4. API Overview

Base path: `/api`

- **Auth**
  - `POST /auth/register` - register user.
  - `POST /auth/login` - login user.

- **Profile**
  - `GET /profile` - browse/search profiles (query filters).
  - `POST /profile` - create profile (user).
  - `GET /profile/me` - current user profile.
  - `GET /profile/:id` - profile details.
  - `PUT /profile/:id` - update profile (owner/admin).
  - `DELETE /profile/:id` - delete profile (admin).

- **Interest**
  - `POST /interest/send` - send interest.
  - `PUT /interest/:id/accept` - accept interest.
  - `PUT /interest/:id/reject` - reject interest.
  - `GET /interest/received` - received interests.
  - `GET /interest/sent` - sent interests.
  - `GET /interest/matches` - accepted interest matches.

- **Admin**
  - `GET /admin/users` - list all users with pagination.
  - `PUT /admin/profile/:id/approve` - approve profile.
  - `PUT /admin/profile/:id/reject` - reject profile.
  - `DELETE /admin/user/:id` - delete user (and related data).
  - `GET /admin/stats` - stats for dashboard.

All protected endpoints use JWT via `Authorization: Bearer <token>`.

---

### 5. Deployment Architecture

- **Local**
  - Client on Vite dev server (`5173`).
  - Backend on Express server (`5000`).
  - Proxy `/api` from Vite to Express.

- **Production**
  - Backend deployed on **Render** (or similar):
    - Single Node/Express service.
    - Connected to MongoDB Atlas.
    - Environment variables for DB + JWT.
  - Frontend deployed on **Vercel**:
    - Static build of React SPA.
    - Environment variable for API base URL (e.g. `https://api.shreematch.com`).
  - Optional Nginx/Reverse proxy:
    - `https://shreematch.com` → Vercel frontend.
    - `https://api.shreematch.com` → Render backend.

