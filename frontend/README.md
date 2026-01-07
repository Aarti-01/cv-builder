 # CV Builder (Frontend)

 A React-based CV / resume builder frontend.

 ## Overview

 This repository contains the frontend for a CV Builder application. It provides user authentication, a multi-step editor to enter personal details, education, experience, projects, skills, social profiles, live preview templates, PDF export, and payment integration for premium features.

 ## Key Features

 - User authentication (register, login, OAuth)
 - Multi-step editor with autosave and preview
 - Multiple CV templates (Classic, Modern, Professional)
 - Export CV as PDF
- Dashboard showing saved CVs (infinite scroll for large lists)
- Profile picture upload and management
 - React Router
 - Axios

 ## Project Structure (important files)

 - [src/App.js](src/App.js) — App entry and layout
 - [src/index.js](src/index.js) — React bootstrap
 - [src/routes/AppRoutes.js](src/routes/AppRoutes.js) — Route definitions
 - [src/app/store.js](src/app/store.js) — Redux store
 - [src/api/axiosInstance.js](src/api/axiosInstance.js) — Axios instance for API calls
 - [src/hooks/usePDF.js](src/hooks/usePDF.js) — PDF generation hook
 - [src/features/editor/Editor.js](src/features/editor/Editor.js) — Main editor UI
 - [src/features/editor/preview/template.js](src/features/editor/preview/template.js) — Template renderer
 - [src/components/cv/Preview.js](src/components/cv/Preview.js) — Live CV preview
 - [src/utils/downloadPdf.js](src/utils/downloadPdf.js) — PDF download helper
- [src/features/auth/Profile.js](src/features/auth/Profile.js) — Profile view and photo upload
- [src/features/dashboard/dashboardSlice.js](src/features/dashboard/dashboardSlice.js) — Dashboard list with pagination/infinite scroll
 npm start
 ```

 3. Run tests

 ```bash
 npm test
 ```

 Notes:

 - This frontend expects a backend API. Configure the API base URL in `src/api/axiosInstance.js` or via your environment variables before running.

- Relevant backend endpoints used:
  - `GET /api/cv?page=1&limit=6` — list CVs (paged). The frontend uses `hasMore` in the response to enable infinite scroll.
  - `POST /api/cv` — create CV (used when choosing a layout)
  - `POST /api/payment/create-session` and `GET /payment/confirm` — payment flow
  - `POST /api/auth/:id/avatar` — upload profile avatar (multipart/form-data)
  - `DELETE /api/auth/:id/avatar` — remove profile avatar

- If your backend exposes different endpoints or field names, adapt `src/features/auth/Profile.js` and `src/features/dashboard/dashboardSlice.js` accordingly.
 ```bash
 npm run build
 ```

 ## Contributing

 1. Fork the repo
 2. Create a feature branch
 3. Open a pull request with a clear description

 ## Tests

 - There is at least one test in [src/tests/auth.test.js](src/tests/auth.test.js). Add tests for new features and run `npm test`.

 ## Files to review when debugging

 - Authentication logic: [src/features/auth/authSlice.js](src/features/auth/authSlice.js)
 - Editor state: [src/features/editor/editorSlice.js](src/features/editor/editorSlice.js)
 - Routes & protected routes: [src/components/common/PrivateRoute.js](src/components/common/PrivateRoute.js)

