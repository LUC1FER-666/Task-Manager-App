# Task Manager

A simple CRUD task management app with a React frontend and Node.js/Express backend.

---

## Project Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── tasks.js       # Route handlers + validation
│   │   ├── taskStore.js       # In-memory data store
│   │   └── server.js          # Express app entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── taskApi.js     # All API calls in one place
    │   ├── components/
    │   │   ├── TaskForm.jsx   # Add task form
    │   │   ├── TaskItem.jsx   # Single task row
    │   │   └── TaskList.jsx   # Filtered list renderer
    │   ├── App.jsx            # Root component + state
    │   ├── main.jsx           # React entry point
    │   └── index.css          # Global styles
    ├── index.html
    └── package.json
```

---

## Requirements

- Node.js v18 or higher
- npm v9 or higher

---

## Setup & Run

You need **two terminals open** — one for the backend, one for the frontend.

### Terminal 1 — Backend

```bash
cd task-manager/backend
npm install
npm run dev
```

Backend runs at: http://localhost:3001

### Terminal 2 — Frontend

```bash
cd task-manager/frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

Open http://localhost:5173 in your browser.

---

## API Endpoints

| Method | Endpoint       | Description          |
|--------|----------------|----------------------|
| GET    | /tasks         | Return all tasks     |
| POST   | /tasks         | Create a new task    |
| PATCH  | /tasks/:id     | Update task status   |
| DELETE | /tasks/:id     | Delete a task        |

### Example Requests

```bash
# Get all tasks
curl http://localhost:3001/tasks

# Create a task
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries"}'

# Mark as completed
curl -X PATCH http://localhost:3001/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete a task
curl -X DELETE http://localhost:3001/tasks/<id>
```

---

## Assumptions & Trade-offs

- **In-memory storage**: Tasks are lost on server restart. A real app would use a database (PostgreSQL, MongoDB, etc.). Chosen here for simplicity per the brief.
- **No auth**: No user sessions or JWT — all tasks are shared. Would add authentication in production.
- **UUIDs via crypto.randomUUID()**: Uses Node's built-in `crypto` module (available in Node 15+) rather than adding the `uuid` package as a dependency.
- **Frontend state sync**: After each mutation (add/toggle/delete), local state is updated directly rather than re-fetching from the server, which avoids an extra round trip.
- **CORS**: Configured to allow only `http://localhost:5173` (the Vite dev server). In production, this would be set to the actual deployed frontend URL.

---

## Bonus Features Implemented

- Filter tasks by all / active / completed status
- Task count badge per filter
- Remaining task count in header
