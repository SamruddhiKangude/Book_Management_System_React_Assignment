# Book Management System

A modern, React-based Book Management application supporting CRUD operations, advanced searching, filtering, and seamless offline fallback capabilities.

---

## 🌟 Features

- **CRUD Operations**: View, add, update, and delete books dynamically.
- **Dynamic Filtering**: Filter books instantly by genre.
- **Instant Search**: Search books dynamically by title or author.
- **Resilient Fallback (Demo Mode)**: If the backend API server is unreachable, the application automatically transitions to a localized browser-based `localStorage` database, ensuring a fully functional interactive experience at all times.
- **Status Badges**: Live indicators in the header showing whether the app is connected to the `"Live API"` or running in `"Demo Mode"`.
- **UI Notifications**: Modern success and error toast notifications.
- **Clean Architecture**: Built using custom React hooks, separation of concerns, and optimized props.

---

## 🛠️ Tech Stack

- **Frontend Framework**: React 19 (Vite)
- **API Communication**: Native Fetch API
- **Local API Mock Server**: JSON Server (for local development)
- **State Management**: React Hooks (`useState`, `useMemo`, `useCallback`, `useEffect`)
- **Styling**: Vanilla CSS with unified design tokens

---

## 🚀 Setup Instructions

### 1. Clone & Install Dependencies
First, install the project dependencies:
```bash
npm install
```

### 2. Start the Mock API Server
In a separate terminal tab, run the JSON Server which serves `db.json` on port `3001`:
```bash
npm run server
```

### 3. Run the React Dev Server
Start the frontend development server:
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser to view the application.

---

## 📦 Production Build & Deployment

### 1. Build the App
To compile the production build:
```bash
npm run build
```

### 2. Run Locally in Production Mode
To preview the compiled assets locally:
```bash
npm run preview
```

### 3. Deploying to Vercel or Netlify

When deploying to a public host, you can configure an external API backend or let it fallback automatically:
- **Zero Config (Recommended for simple evaluation)**: Deploy directly to Netlify or Vercel. Since no local server will be running, the app will automatically run in **Demo Mode (LocalStorage)**. This enables full CRUD operations (add, edit, delete, search, filter) directly in the evaluator's browser with pre-seeded data.
- **Configuring a Live API**: If you host the API online (using platforms like Render, Railway, or mockapi.io), set the environment variable **`VITE_API_URL`** to your live API endpoint in your host's dashboard (e.g., `VITE_API_URL=https://my-mock-api.com/books`).
