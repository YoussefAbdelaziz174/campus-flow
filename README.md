# 🎓 Campus Flow – Student Productivity Platform

**Campus Flow** is a modern, web-based productivity platform designed to help university students organize their courses, manage academic tasks, track deadlines, and monitor their overall progress in one place.

> **Team Size:** 5 Students  
> **Inspiration:** MyStudyLife (Student planner), Notion (Dashboard design), Trello (Task management), and Todoist (Task organization).

---

## 📋 Table of Contents
- [Functional Requirements](#-functional-requirements)
- [Technical Requirements](#-technical-requirements)
- [Bonus Features](#-bonus-features)
- [Getting Started](#-getting-started)
- [Deliverables & Team](#-deliverables--team)

---

## ✨ Functional Requirements

### A. Dashboard
- Display total courses and tasks overview.
- Visualize task statistics categorized by status (**To Do**, **In Progress**, **Completed**).
- Highlight upcoming deadlines and recently updated tasks.
- Provide quick navigation to all core application sections.

### B. Courses Management
- View a complete list of enrolled courses.
- **CRUD Operations:** Add, edit, and delete courses.
- View individual course details along with all tasks associated with that specific course.
- **Course Data Model:** `Name`, `Code`, `Instructor`, and `Description`.

### C. Tasks Management
- View all academic tasks across courses.
- **CRUD Operations:** Add, edit, and delete tasks.
- View detailed information for individual tasks and quickly update task statuses.
- **Task Data Model:** `Title`, `Description`, `Associated Course`, `Due Date`, `Priority` (*Low, Medium, High*), and `Status` (*To Do, In Progress, Completed*).

### D. Search, Filtering & Sorting
- **Search:** Real-time task search by title.
- **Multi-Filter Support:** Filter tasks simultaneously by `Status`, `Priority`, and `Course`.
- **Sorting:** Sort tasks dynamically by `Due Date` or `Priority`.

### E. User Profile & Settings
- View and edit basic student profile information.
- Customize application preferences (e.g., Light/Dark theme selection).

---

## 🛠 Technical Requirements

This project demonstrates core and advanced **React.js** concepts:

- **React Fundamentals & State Management:** Functional components, React Hooks (`useState`, `useEffect`, `useMemo`, `useCallback`), and **Context API** for global state management (Theme, Courses, Tasks, User Profile).
- **API Integration:**
  - Built with **Axios** for HTTP requests.
  - Full implementation of `GET`, `POST`, `PUT`/`PATCH`, and `DELETE` operations.
  - Proper handling of **Loading**, **Error**, and **Success** states, maintaining UI/data consistency after mutations.
- **Routing:**
  - Powered by **React Router**.
  - Dedicated routes for all main views (Dashboard, Courses, Tasks, Profile/Settings).
  - Dynamic routes for individual details (`/courses/:id`, `/tasks/:id`).
  - Custom **404 Not Found** page for invalid URLs.

---

## 🌟 Bonus Features

- **React Portals (`createPortal`):** A reusable confirmation modal rendered outside the main DOM hierarchy for destructive actions (e.g., deleting a course or task).
- **Refs (`useRef`):** Automatic input focusing when opening forms or modals to enhance keyboard accessibility and UX.

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/campus-flow.git](https://github.com/your-username/campus-flow.git)
   cd campus-flow
