# Book Management System

A React-based book management application that supports CRUD operations with a mock REST API.

## Features

- View a list of books with title, author, genre, and publication year
- Add new books via a form
- Edit existing books
- Delete books
- Search books by title or author
- Filter books by genre
- Loading, error, and empty state handling

## Tech Stack

- React (Vite)
- JSON Server (mock REST API)

## Setup Instructions

```bash
# Install dependencies
npm install

# Start the mock API server (port 3001)
npm run server

# In a separate terminal, start the dev server
npm run dev
```

Open http://localhost:5173 in your browser.

### Production Build

```bash
npm run build
npm run preview
```
