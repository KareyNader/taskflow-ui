# TaskFlow UI

A minimal task management dashboard built with React and Vite. Organize your work into columns (To Do, In Progress, Done) with a clean, responsive interface.

![screenshot](docs/screenshot.png)

## Features

- Kanban-style board with three status columns
- Create, edit, and delete tasks inline
- Move tasks between columns via dropdown
- Priority labels (high / medium / low)
- Optimistic UI updates with API fallback
- Responsive layout — works on desktop and mobile
- Sample data loads automatically when the API is unavailable

## Tech Stack

- **React 18** with hooks
- **Vite 5** for fast dev/build
- **Tailwind CSS 3** for styling
- **Axios** for HTTP requests

## Getting Started

```bash
# Clone the repo
git clone https://github.com/KareyNader/taskflow-ui.git
cd taskflow-ui

# Install dependencies
npm install

# Start dev server
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

### API

By default the frontend proxies `/api` requests to `http://localhost:4000`. If no backend is running, the app falls back to built-in sample data so you can still explore the UI.

## Project Structure

```
src/
  api/
    tasks.js          # Axios HTTP helpers
  components/
    TaskCard.jsx      # Individual task card
    TaskList.jsx      # Column of cards for one status
  hooks/
    useTasks.js       # State + CRUD logic
  App.jsx             # Root layout
  main.jsx            # Entry point
  index.css           # Tailwind imports
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |

## License

MIT
