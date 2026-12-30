# MERN Hospital Demo

A beginner-friendly MERN CRUD project:
- React + Vite frontend
- Node.js + Express backend
- MongoDB + Mongoose database
- Patient registration, list, search, and delete

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- Git
- MongoDB Atlas account for cloud deployment (or local MongoDB for local development)

## Folder structure
```
mern-hospital-demo/
  backend/
  frontend/
```

## 1. Run locally

### Backend
1. Open a terminal in `backend`.
2. Install packages:
   `npm install`
3. Copy `.env.example` to `.env`.
4. Set `MONGO_URI` to your local MongoDB URI or Atlas connection string.
5. Start:
   `npm run dev`
6. API health check: http://localhost:5000/api/health

### Frontend
1. Open another terminal in `frontend`.
2. Install packages:
   `npm install`
3. Copy `.env.example` to `.env`.
4. Keep `VITE_API_URL=http://localhost:5000`.
5. Start:
   `npm run dev`
6. Open the URL Vite prints (normally http://localhost:5173).

## 2. Create MongoDB Atlas database
1. Sign up at https://www.mongodb.com/products/platform/atlas-database
2. Create a **Free** cluster (M0).
3. Create a database user and save its password.
4. In Network Access, add the IP address from which you connect. For a simple demo, `0.0.0.0/0` permits access from all IPs; use it only with a strong database password and least-privilege database user.
5. Select Connect > Drivers > Node.js and copy the connection string.
6. Replace `<password>` and set the database name, e.g. `hospital_demo`.
7. Put the full URI in `backend/.env` as `MONGO_URI=...`.
8. Do not commit `.env` to GitHub.

## 3. Push project to GitHub
Create a new empty GitHub repository. From the project root:
```
git init
git add .
git commit -m "Initial MERN hospital demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```
Replace the URL with your repository URL.

## 4. Deploy backend to Render
1. Sign in at https://render.com/
2. Choose New > Web Service and connect your GitHub repository.
3. If this is a monorepo, set **Root Directory** to `backend`.
4. Runtime: Node.
5. Build Command: `npm install`
6. Start Command: `npm start`
7. Select the Free instance if offered.
8. Add environment variables:
   - `MONGO_URI` = your Atlas connection string
   - `CLIENT_URL` = your Vercel frontend URL (add after deploying frontend; initially you can set `*` for a temporary test, then replace it)
   - `NODE_ENV` = `production`
9. Deploy. Copy the service URL, e.g. `https://your-api.onrender.com`.
10. Test `https://YOUR-API.onrender.com/api/health`.

Render free web services can spin down after 15 minutes without inbound traffic; the first request after sleeping may take about a minute. Free instances are intended for testing and hobby use, not production.

## 5. Deploy frontend to Vercel
1. Sign in at https://vercel.com/
2. Add New > Project and import the same GitHub repository.
3. Set **Root Directory** to `frontend`.
4. Framework preset: Vite.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Add environment variable:
   - `VITE_API_URL` = `https://YOUR-API.onrender.com` (no trailing slash)
8. Deploy.
9. Copy the deployed URL, e.g. `https://your-hospital-demo.vercel.app`.

## 6. Final CORS configuration
1. Go back to Render > your backend service > Environment.
2. Set `CLIENT_URL` to the exact Vercel URL, e.g. `https://your-hospital-demo.vercel.app`.
3. Save changes / redeploy.
4. Test patient registration and listing on the Vercel site.

If you use a Vercel preview URL or add a different domain later, update `CLIENT_URL` accordingly. This demo allows one configured frontend origin.

## 7. How long are the free URLs valid?
- Vercel `*.vercel.app`: Vercel automatically assigns this URL to a deployment. The Hobby plan is free with usage limits; there is no stated fixed 30-day expiry. It is not a guaranteed permanent domain and remains subject to account, usage, and platform terms.
- Render `*.onrender.com`: no fixed 7-day or 30-day expiry is stated for a normal deployed service, but free service limitations apply. It sleeps after 15 minutes idle and has monthly free-instance-hour limits.
- MongoDB Atlas Free cluster: MongoDB says Free clusters do not expire, subject to current limits and terms.
- These are provider subdomains, not a domain you own. A custom `.com` domain normally costs money.

## Security notes
- Never upload `.env` files or passwords to GitHub.
- Do not put `MONGO_URI` in the React frontend.
- Use a unique strong Atlas database password.
- For production, add authentication, validation, rate limiting, logging, backups, and stronger CORS rules.
- This is a learning/demo project. Do not enter real patient or sensitive medical information.
