# Campus Flow – Student Productivity Platform

A React.js web application that helps university students organize courses, manage academic tasks, track deadlines, and monitor their progress.

## Features
- **Dashboard**: Total courses & tasks, task statistics by status (`To Do`, `In Progress`, `Completed`), upcoming deadlines, and recently updated tasks.
- **Courses Management**: Full CRUD (Add, Edit, Delete, View Details) with tasks linked to each course.
- **Tasks Management**: Full CRUD, quick status updates (`PATCH`), dynamic task details page, combined search & filters (status, priority, course), and sorting (due date / priority).
- **Profile & Settings**: Edit student profile and toggle Light/Dark theme persisted via API.
- **Bonus Features**:
  - Reusable confirmation modal using **React Portals** (`createPortal`).
  - Automatic input focus on modal open using **Refs** (`useRef`).

## Tech Stack
- **Frontend**: React 18, Vite, React Router v7, Axios, Lucide React
- **Mock REST API**: `json-server` (`db.json`)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run both the mock API server (`http://localhost:3001`) and the React dev server (`http://localhost:5173`):
   ```bash
   npm run dev:all
   ```
   *(On Windows PowerShell if `npm` script execution is restricted, use `npm.cmd run dev:all`.)*
