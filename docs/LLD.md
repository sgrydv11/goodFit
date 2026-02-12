## ShreeMatch - Low Level Design (LLD)

### 1. Folder-Level Breakdown

#### Backend (`server/`)

- `server.js`
  - Initializes Express app.
  - Uses `helmet`, `cors`, `morgan`, JSON body parser.
  - Connects MongoDB via `config/db.js`.
  - Sets up rate limiter on `/api/auth`.
  - Registers route modules: `authRoutes`, `profileRoutes`, `interestRoutes`, `adminRoutes`.
  - Applies `notFound` and `errorHandler`.
  - Exports Express `app` for Jest/Supertest.

- `config/db.js`
  - Reads `MONGO_URI` / `MONGO_URI_TEST` based on `NODE_ENV`.
  - Connects via `mongoose.connect`.

- `models/`
  - `User.js` - schema, unique email, hidden password, role enum.
  - `Profile.js` - schema for detailed profile and `profileStatus`.
  - `Interest.js` - schema for interest with `(fromUser, toUser)` unique index.

- `controllers/`
  - `authController.js` - `register`, `login`.
  - `profileController.js` - `createProfile`, `listProfiles`, `getMyProfile`, `getProfileById`, `updateProfile`, `deleteProfile`.
  - `interestController.js` - `sendInterest`, `acceptInterest`, `rejectInterest`, `getReceivedInterests`, `getSentInterests`, `getMatches`.
  - `adminController.js` - `listUsers`, `approveProfile`, `rejectProfile`, `deleteUser`, `getStats`.

- `routes/`
  - `authRoutes.js` - uses Zod validation and `authController`.
  - `profileRoutes.js` - public browse + authenticated CRUD + admin delete.
  - `interestRoutes.js` - all protected, uses `interestController`.
  - `adminRoutes.js` - protected + `requireRole("admin")`.

- `middleware/`
  - `authMiddleware.js` - reads JWT from `Authorization: Bearer`, attaches `req.user`.
  - `roleMiddleware.js` - ensures roles (`admin`).
  - `errorMiddleware.js` - 404 + generic error JSON responses.

- `validations/`
  - `authValidation.js` - Zod `registerSchema`, `loginSchema`, generic `validateBody`.
  - `profileValidation.js` - profile body and query Zod schemas, and middleware wrappers.
  - `interestValidation.js` - Zod body schema for send-interest.

- `utils/`
  - `generateToken.js` - central JWT generator.

- `tests/app.test.js`
  - Uses Supertest against Express `app`.
  - Covers:
    - Auth register/login.
    - Profile CRUD for a user.
    - Interest send/accept/matches.
    - Admin role-based access.

- `seed.js`
  - Connects to MongoDB.
  - Clears collections.
  - Inserts:
    - Admin + normal user.
    - 10 named users & profiles per spec.

---

### 2. Auth Flow (Backend + Frontend)

#### Backend Auth Flow

1. **Register**
   - `POST /api/auth/register`.
   - Request validated using Zod `registerSchema`.
   - Check if email exists in `User`.
   - Hash password with bcrypt (`saltRounds=10`).
   - Create `User` with role `user`.
   - Generate JWT using `generateToken(user._id, user.role)`.
   - Return `{ token, user }` (no password).

2. **Login**
   - `POST /api/auth/login`.
   - Request validated using `loginSchema`.
   - Find user by email, select password.
   - Compare bcrypt hash.
   - Generate JWT and return `{ token, user }`.

3. **Protected routes**
   - `authMiddleware.protect` checks `Authorization` header, verifies JWT, loads user, attaches `{ id, role, name }` to `req.user`.
   - `requireRole(["admin"])` checks `req.user.role`.

#### Frontend Auth Flow (Zustand)

1. **Login page**
   - `Login.jsx` calls `loginRequest` → `/api/auth/login`.
   - On success, calls `authStore.setAuth(token, user)` which:
     - Saves `{ token, user }` to `localStorage`.
     - Sets `isAuthenticated = true`.
   - Redirects to `/dashboard` or original `location.state.from`.

2. **Register page**
   - `Register.jsx` calls `registerRequest` → `/api/auth/register`.
   - Same storage in `authStore`, redirect to `/dashboard`.

3. **App bootstrap**
   - `authStore.hydrate()` reads from `localStorage` and restores token/user/isAuthenticated.
   - Axios interceptor reads `authStore` token and injects `Authorization: Bearer`.

4. **Route protection**
   - `ProtectedRoute` checks `isAuthenticated`, redirects to `/login` if false.
   - `AdminRoute` also checks `user.role === "admin"`, else redirects to `/dashboard`.

---

### 3. Profile Approval Flow

1. **User creates/edits profile**
   - `ProfileForm.jsx` collects profile data.
   - Sends to:
     - `POST /api/profile` (create).
     - `PUT /api/profile/:id` (update).
   - Body validated by `createProfileSchema`/`updateProfileSchema` via Zod.
   - Controller:
     - On create: sets `profileStatus = "pending"`.
     - On user update: reverts `profileStatus` to `"pending"` for re-approval.

2. **Admin reviews profiles**
   - `AdminProfiles.jsx` calls:
     - `GET /api/profile?sortBy=createdAt&sortOrder=desc` to show list.
   - For each profile:
     - `PUT /api/admin/profile/:id/approve` → sets `profileStatus = "approved"`.
     - `PUT /api/admin/profile/:id/reject` → sets `profileStatus = "rejected"`.

3. **Browsing**
   - Public `GET /api/profile` uses filter builder:
     - Always includes `profileStatus: "approved"` to hide pending/rejected profiles.
   - Frontend `BrowseProfiles` shows only approved profiles.

---

### 4. Interest Flow

1. **Send Interest**
   - Frontend:
     - `ProfileCard` or `Home`/`BrowseProfiles` components call `interestStore.sendInterest(toUserId)`.
     - `sendInterestRequest` hits `POST /api/interest/send`.
   - Backend:
     - Validated via `sendInterestSchema` (Zod).
     - Verifies recipient user exists and is not sender.
     - Creates `Interest { fromUser, toUser, status: "sent" }`.
     - Unique index prevents duplicate interest between same pair.

2. **Accept/Reject Interest**
   - Frontend `Interests.jsx`:
     - `PUT /api/interest/:id/accept` or `/reject`.
     - Refreshes received/sent lists.
   - Backend `interestController`:
     - Ensures `req.user.id === interest.toUser`.
     - Updates `status` to `"accepted"` or `"rejected"`.

3. **Matches**
   - `GET /api/interest/matches`:
     - Finds interests with `status = "accepted"` where `fromUser` or `toUser` = current user.
     - Populates both users.
   - Frontend `Matches.jsx`:
     - Shows both names and status in a list.
     - Displays static `ChatLayout` alongside for UI demonstration.

---

### 5. State Management (Zustand Stores)

#### `authStore`

- State:
  - `token: string | null`
  - `user: { id, name, email, role } | null`
  - `isAuthenticated: boolean`
- Actions:
  - `setAuth(token, user)` - persists to `localStorage`.
  - `logout()` - clears token/user.
  - `hydrate()` - loads from `localStorage` at app start.

#### `profileStore`

- State:
  - `profiles: Profile[]`
  - `pagination: { page, limit, total, totalPages }`
  - `filters: { minAge, maxAge, religion, city, gender, sortBy, sortOrder }`
  - `listLoading: boolean`
- Actions:
  - `setFilters(filters)` - update local filters.
  - `loadProfiles(page)` - calls `fetchProfiles({ page, ...filters })`.

#### `interestStore`

- State:
  - `sending: boolean`
  - `received: Interest[]`
  - `sent: Interest[]`
  - `matches: Interest[]`
  - `loading: boolean`
- Actions:
  - `sendInterest(toUserId)` - POST send interest.
  - `loadReceived()` - GET received.
  - `loadSent()` - GET sent.
  - `loadMatches()` - GET matches.

---

### 6. Validation Design (Zod)

#### Auth

- `registerSchema`
  - `name: string (2-100)`
  - `email: valid email`
  - `password: 6-100 chars`
- `loginSchema`
  - `email`, `password` with same constraints.
- Errors:
  - Normalized JSON: `{ message: "Validation error", errors: [{ field, message }] }`.

#### Profile

- `createProfileSchema`
  - Required: `gender`, `dob`, `age`.
  - Optional but validated:
    - `height` numeric boundaries.
    - `about` max length.
    - `photos` as valid URLs.
- `updateProfileSchema`
  - Makes all fields optional for partial updates.
- `profileQuerySchema`
  - Validates `page`, `limit`, `sortBy`, `sortOrder`, and filters.
- Middleware:
  - `validateProfileBody(schema)`.
  - `validateProfileQuery` for sanitizing and normalizing query strings.

#### Interest

- `sendInterestSchema`
  - `toUserId: string (non-empty)`.

All validators wrap controllers upstream, ensuring only sanitized data reaches business logic.

