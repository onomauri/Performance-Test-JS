# Workspace Reservation Management System

A robust and fluid Single Page Application (**SPA**) developed with **Vanilla JavaScript**, optimized with **Vite** for the development lifecycle, and styled with **Tailwind CSS**. It utilizes **JSON Server** as a fully functional mock backend for RESTful data persistence.

The application implements a clean architecture inspired by the **MVC (Model-View-Controller)** pattern, isolating HTML templates (Views), event handlers (Controllers), and complex business/validation logic (Services).

---

## Key Features

* **Authentication & Secure Session Lifecycle:** Functional login pipeline based on user records stored in the database.
* **Role-Based Access Control (RBAC):**
    * **Administrator:** Control panel with complete platform visibility. Can oversee, approve, reject, or delete any reservation entry within the system.
    * **Collaborator:** Personal workspace dashboard. Can create new scheduling requests, monitor real-time statuses, and modify or cancel entries *only* if they remain in a `pending` state.
* **Anti-Overlap Scheduling Algorithm:** The booking engine mathematically validates in real time that no workspace (`Workspace`) can be reserved on the same date if there is an overlapping time window with an already approved or pending request.
* **Modern Card-Based Interface:** Responsive grid layout structured with dynamic component bindings and interactive modals for clean, modern workflows.

---

## Tech Stack

* **Frontend:** Vanilla JavaScript (ES6+), Advanced Tailwind CSS Utility Classes.
* **Build Tooling:** Vite (Ultra-fast HMR compilation and alias module resolution).
* **Database Simulation:** JSON Server (REST API mocking).
* **Process Orchestration:** Concurrently (Spins up client and server parallel execution contexts).

---

## Project Structure

```text
src/
├── api/
│   └── http.js                      # Centralized fetch-based HTTP client wrapper
├── components/
│   └── Sidebar.js                   # Modular global navigation layout component
├── controllers/
│   ├── home.controller.js           # Dashboard flow orchestration and DOM events
│   └── login.controller.js          # Authentication form event handler
├── router/
│   └── router.js                    # Dynamic SPA router for client-side view management
├── services/
│   └── reservations.service.js      # Core business logic and anti-conflict validation engine
├── views/
│   ├── homeView.js                  # HTML Template featuring the modal and reservation grid
│   └── loginView.js                 # Login screen HTML string layout template
├── utils.js                         # LocalStorage persistence layer and session helpers
├── main.js                          # Application bootstraper and entry point
├── index.html                       # Root DOM entry container node (`#app`)
└── db.json                          # Local database records (Users and Reservations JSON data)

```

---

## Installation & Setup

Follow these operational steps to clone, configure, and execute the project context locally across Windows, macOS, or Ubuntu environments:

### 1. Install Project Dependencies

Open your terminal execution window inside the project's root folder directory and run:

```bash
npm install

```

### 2. Start the Application (Development Mode)

To spin up both the **Vite** development pipeline asset server and the **JSON Server** API instance simultaneously using a single command pipeline, execute:

```bash
npm run dev

```

### 3. Browser Access Routes

Once your terminal confirmation log paints the active network status hooks, you can access the running instances through the following URLs:

* **Web Client Application (Vite):** `http://localhost:5173/`
* **Mock REST API Database (JSON Server):** `http://localhost:3000/`

---

## Test Credentials

You can validate the layout constraints, conditional view renders, and operational role access boundaries using the pre-configured accounts within the `db.json` dataset:

| Role Scope | Email Address | Password |
| --- | --- | --- |
| **Administrator** | `admin@test.com` | `A123456` |
| **Collaborator** | `user@test.com` | `A123456` |

---

## Implemented Business Logic Validation Rules

1. **Temporal Matrix Consistency:** Saving or modifying an entry is explicitly blocked if the start window parameter is equal to or later than the conclusion boundary (`startHour >= endHour`).
2. **State Transition Isolation:** Collaborators have editing and cancellation capabilities completely stripped from UI cards the exact moment an admin processes the request state away from `pending` (moving to `approved` or `rejected`).
3. **Pre-Flight Validation Engine:** Schedule intersection checks evaluate the current state array elements *before* dispatching any backend `POST` or `PUT` payloads, protecting data integrity.

```

```