# Smart Bundle Builder

## Tech Stack

- React
- TypeScript
- Zustand (state management)
- Ant Design
- JSON Server (mock API)
- html2canvas + jsPDF

---

## Running the Project

### 1. Clone the repository

### 2. Start the mock API

```bash
npm run server
```
 server will run on:

```
http://localhost:3001/
```
Available endpoints: /parts  &   /builds/1

### 3. Start the development server

```bash
npm run dev
```
 available at:

```
http://localhost:5173
```

---

## Undo / Redo logic

The application keeps track of three pieces of state:

- **selectedParts** – the current bundle.
- **past** – previous bundle states.
- **future** – states that were undone and can be restored.

### When the user changes His Selection

Whenever a part is added or removed, the current bundle is first saved into the `past` history. The selected parts are then updated with the new change, and the `future` history is cleared.

Clearing the `future` history is intentional because once a new action is performed after an undo, the old redo history is no longer valid. This matches the behavior users expect from applications such as text editors.


### Undo

implemented in 4 steps u
1. Check if there is a previous state in `past`.
2. Save the current bundle into `future`.
3. Restore the latest state from `past`.
4. Remove that restored state from `past`.

### Redo

1. Check if there is a state available in `future`.
2. Save the current bundle into `past`.
3. Restore the first state from `future`.
4. Remove it from `future`.

both implemented using Technology: Zustand

## Features Implemented

- Fetch available parts from a mock API using **JSON Server**.
- Undo and Redo functionality using **Zustand**.
- Responsive user interface built with **Ant Design**.
- Light and dark theme support using **Ant Design**.
- Export the current bundle as a PDF by **html2canvas + jsPDF**.
---
