# My Todo List

A clean, responsive to-do app built with **React** and **Vite**. Add tasks, tick them off, filter them by status, restore anything you delete by mistake, and watch a progress ring fill up as you get things done.

**Live demo:** [https://my-todo-list-app-by-mughees-alvi.vercel.app/](https://my-todo-list-app-by-mughees-alvi.vercel.app/)

## Screenshots

### Desktop
[![Desktop view](screenshots/desktop.png)](screenshots/desktop.png)

### Tablet
[![Tablet view](screenshots/tablet.png)](screenshots/tablet.png)

### Mobile
[![Mobile view](screenshots/mobile.png)](screenshots/mobile.png)

## Features

- **Add tasks** with the button or the Enter key (empty and whitespace-only tasks are ignored)
- **Complete or un-complete** any task with its checkbox
- **Progress ring** showing the percentage of completed tasks (for example, 3 of 5 done = 60%)
- **Quick Access filters:** All, Active, Completed, Pending and Deleted
- **Trash with restore:** deleting a task moves it to *Deleted Todos*, where you can bring it back with one click
- **Bulk actions:** *All Completed* and *Delete All* act on the tasks in the current view
- **Remove All Permanently** wipes every saved task, after a confirmation prompt
- **Saved in your browser:** tasks, completion state and deleted tasks survive a page refresh
- **Date and time stamp** on every task
- **Responsive design:** a three-column dashboard on desktop that stacks neatly on tablets and phones

## Tech Stack

- [React 19](https://react.dev/) (hooks only: `useState`, `useEffect`)
- [Vite 8](https://vite.dev/) for development and builds
- Plain CSS (custom properties, Grid, Flexbox and media queries, with no UI library)
- [Remix Icon](https://remixicon.com/) for the GitHub and LinkedIn icons
- ESLint for code quality

## Getting Started

You need Node.js **20.19+** or **22.12+** (required by Vite).

bash

```bash
# 1. Clone the repository
git clone https://github.com/M-Mughees-Alvi/todo-list-app.git

# 2. Go into the project folder
cd todo-list-app

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open the local address shown in your terminal (usually [http://localhost:5173](http://localhost:5173)).

### Available Scripts

| Command           | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the development server         |
| `npm run build`   | Creates an optimized production build |
| `npm run preview` | Serves the production build locally   |
| `npm run lint`    | Checks the code with ESLint           |

## Project Structure

```
src/
├── assets/                  # logo and hero images
├── components/
│   ├── header/              # top bar, About popups, social links
│   ├── footer/
│   └── Main/
│       ├── AddTask/         # input form for new tasks
│       ├── List/            # task list, bulk actions, trash view
│       ├── Progress/        # SVG progress ring
│       └── Quick Access/    # filters and "remove all" button
├── App.jsx                  # app state and all task logic
├── App.css                  # layout and dashboard grid
├── index.css                # shared colour variables
└── main.jsx
```

## How It Works

- **One source of truth.** All tasks live in a single `todos` array in `App.jsx`.
- **Soft delete.** Deleting a task doesn't remove it. It sets `deleteInfo.isDeleted` and records `deletedAt`, which makes restoring trivial and keeps the task in its original position.
- **Derived lists.** The active, deleted and currently visible lists are computed on every render from `todos` and the selected filter, so they can never fall out of sync.
- **Progress ring.** It is calculated from the active (non-deleted) tasks only, so changing the filter never changes the percentage.
- **Persistence.** The `todos` array is saved to `localStorage` whenever it changes and loaded again on startup.

> Tasks are stored in your own browser, so they are not shared between devices or browsers.

## Author

**Mughees Alvi**

- GitHub: [@M-Mughees-Alvi](https://github.com/M-Mughees-Alvi)
- LinkedIn: [Mughees Alvi](https://www.linkedin.com/in/mughees-alvi/)
