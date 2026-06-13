Starting with a tightly scoped, highly structured Minimum Viable Product (MVP) is the absolute best way to ensure this project launches successfully. By locking down the core mechanics first—auth, data modeling, and the primary "paper spread" layout—you build a rock-solid foundation before adding complex features.

Here is a refined Product Requirement Document (PRD) tailored for your Angular (CSR) + Firebase stack, designed to get your first MVP running.

---

# Product Requirement Document (PRD): MVP Phase 1

## 1. Objective & Scope

The objective of this MVP is to create a digital daily planner that mimics the focus and tactile nature of a physical paper journal. It targets users who want a distraction-free, structured environment to plan their day using three primary pillars: Schedule, Tasks, and Notes.

### Out of Scope for MVP

* Rich-text formatting for notes (keep it plain text first).
* Calendar synchronization (Google/Outlook integrations).
* Recurring tasks or complex reminders.
* Multi-device real-time sync conflict resolution (assume single-session usage).

---

## 2. Core User Workflows & Features

### Feature 1: Authentication & User Sandboxing

* **Requirement:** Users must be able to sign up and log in securely. Their planner data must be completely isolated and private.
* **Tech Implementation:** Firebase Authentication (Email/Password or Google Sign-In).
* **UI/UX Feel:** A minimal, elegant login screen that uses your paper color palette (`#FDFBF7`), avoiding standard boxy, corporate login forms.

### Feature 2: The "Daily Spread" View (The Paper Core)

* **Requirement:** The core interface represents a single calendar day. The data updates dynamically when changing dates, and every day’s state is saved automatically to Firestore.
* **Layout Blocks:**
* **The Header:** Displays the current active date in a prominent serif font (e.g., *Monday, June 8, 2026*), alongside a minimal date-picker element to turn pages.
* **Meetings/Timeline Block:** A fixed vertical list tracking hours from 8:00 AM to 8:00 PM. Users can click a slot to type a meeting or event name.
* **Daily To-Do Block:** A checklist where users can add tasks specific to *only* that day. Checking an item triggers a smooth pen-strike animation across the text.
* **Notes Block:** A wide, open, lined text area for free-form scratchpad notes.



### Feature 3: Master Task List & Drag-and-Drop Integration

* **Requirement:** A side drawer or floating panel representing a "backlog" of tasks that aren't assigned to a specific day yet. Users must be able to drag a task from this master list and drop it directly into their active Daily To-Do block.
* **Tech Implementation:** Angular CDk Drag and Drop (`@angular/cdk/drag-drop`).
* **UI/UX Feel:** Moving a task should feel like picking up a post-it note or drawing an arrow to migrate a task in a bullet journal.

---

## 3. Proposed Firestore Data Architecture

To ensure your queries are light, fast, and secure, structure your Firestore collections hierarchically around the user's ID (`uid`).

### `users` (Collection)

```json
{
  "uid": "USER_UNIQUE_ID",
  "createdAt": "2026-06-06T12:00:50Z",
  "preferences": {
    "theme": "vintage-cream"
  }
}

```

### `users/{uid}/masterTasks` (Sub-collection)

Holds items in the backlog that have not yet been allocated to a specific calendar date.

```json
{
  "id": "task_abc123",
  "title": "Refactor database architecture layer",
  "createdAt": "2026-06-06T10:00:00Z",
  "status": "pending" 
}

```

### `users/{uid}/dailyPages` (Sub-collection)

Each document represents a unique day. Using the date string (`YYYY-MM-DD`) as the **Document ID** makes data fetching incredibly instantaneous without complex filtering queries.

```json
// Document ID: "2026-06-08"
{
  "dateString": "2026-06-08",
  "meetings": [
    { "time": "09:00", "title": "Team Standup Meeting" },
    { "time": "11:30", "title": "Architecture Review" }
  ],
  "dailyTasks": [
    { "id": "dtask_1", "title": "Review candidate performance review sheets", "completed": true },
    { "id": "task_abc123", "title": "Refactor database architecture layer", "completed": false, "migratedFromMaster": true }
  ],
  "notes": "Brainstorming session notes go here...\n- Remember to keep typography clean.\n- Investigate custom SVG noise maps for texture."
}

```

---

## 4. Technical Constraints & Success Metrics

* **Zero-Save UI:** There should be no "Save" buttons. Use RxJS operators like `debounceTime(500)` or `distinctUntilChanged()` on text inputs to automatically update Firestore documents quietly in the background as the user types or alters checklists.
* **Optimistic UI Updates:** When a user drops a master task onto the daily view, the UI must update **immediately** locally before the Firebase promise resolves. If the network write fails, gracefully roll back the state.
* **Bundle Optimization:** Keep the initial JavaScript payload under 250kb to guarantee that the app boots up instantly on any network connection, reinforcing that lightweight "instant-on" feel of opening a physical book.

Does this structured breakdown capture the exact workflow boundaries you have in mind for your first coding sprint?

1. Login Screen Wireframe (Mobile-First / Centered Card)
The login screen should feel like the minimal front cover or opening page of a high-end journal. No flashy banners, just absolute calm.

+-------------------------------------------------------------+
|                                                             |
|                      [ TECHO LOGO ]                         |
|                           TECHO                             |
|                 "Your day, structured."                     |
|                                                             |
|               +-----------------------------+               |
|               |  Email Address              |               |
|               |  [ user@example.com       ] |               |
|               +-----------------------------+               |
|                                                             |
|               +-----------------------------+               |
|               |  Password                   |               |
|               |  [ ************ ] |               |
|               +-----------------------------+               |
|                                                             |
|               +-----------------------------+               |
|               |          Sign In            |  (Solid Button)
|               +-----------------------------+               |
|                                                             |
|                     - or continue with -                    |
|                                                             |
|               +-----------------------------+               |
|               |      G  Sign in with Google |  (Muted Border)
|               +-----------------------------+               |
|                                                             |
|                Don't have an account? Sign Up               |
|                                                             |
+-------------------------------------------------------------+
Tailwind Setup for Login Cover:
Use a soft background (bg-[#FAF6EE]) for the entire viewport.

The input fields should have smooth, rounded edges (rounded-xl), an ink-colored text color (text-[#2C2A29]), and a subtle border that matches traditional paper rules (border-[#E1DCD3]).

2. Main Screen Wireframe (The Desktop "Daily Spread")
On desktop screens, the layout opens up like an A5 notebook laid flat on a desk. The Master Task List floats on the right or acts as a slide-out drawer, allowing you to easily grab items and drop them into your daily view.

+-------------------------------------------------------------------------------------------------+
|  [TECHO]                                                                   June 6, 2026 | Log Out|
+-------------------------------------------------------------------------------------------------+
|                                                                                                 |
|   LEFT PAGE: SCHEDULE & TASKS                       RIGHT PAGE: DAILY CANVAS                    |
|  +-----------------------------------------------+ +-------------------------------------------+ |
|  |  (Lined Paper Background)                     | |  (Lined Paper Background)                 | |
|  |                                               | |                                           | |
|  |  🕒 SCHEDULE                                  | |  [ < ]     Saturday, June 6, 2026     [ > ] | |
|  |  08:00 AM  _________________________________  | |                                           | |
|  |  09:00 AM  [ Standup Meeting               ]  | |  📝 NOTES & REFLECTIONS                   | |
|  |  10:00 AM  _________________________________  | |  - Brainstorming the new UI components... | |
|  |  11:00 AM  [ Sprint Planning               ]  | |  - Keep typography clean with serif fonts | |
|  |  12:00 PM  _________________________________  | |  - Focus on drag and drop performance     | |
|  |  01:00 PM  [ Lunch Break                   ]  | |  ________________________________________ | |
|  |                                               | |  ________________________________________ | |
|  |  -------------------------------------------  | |  ________________________________________ | |
|  |                                               | |  ________________________________________ | |
|  |  ☑️ DAILY TO-DO                               | |                                           | |
|  |  [x] ~~Complete daily coding target~~         | |                                           | |
|  |  [ ] Review intern pull requests              | |                                           | |
|  |  [ ] [ Drop Master Task Here ]                | |                                           | |
|  +-----------------------------------------------+ +-------------------------------------------+ |
|                                                                                                 |
|                                                    +--------------------------------------------+ |
|                                                    | 🗂️ MASTER TASK BACKLOG                    | |
|                                                    | [ + Add a master task...                 ] | |
|                                                    | ------------------------------------------ | |
|                                                    | ::: (Drag) Develop Auth Flow               | |
|                                                    | ::: (Drag) Create Cloud Firestore Models   | |
|                                                    | ::: (Drag) Configure Tailwind Design System| |
|                                                    +--------------------------------------------+ |
+-------------------------------------------------------------------------------------------------+
Key UI Features for Component Construction:
The Left Page (app-schedule-tasks):

The timeline rows are fixed heights. Clicking an empty line turns it into an inline input field, letting the user type a meeting instantly.

The Daily To-Do area uses the Angular CDK drop list (cdkDropList). When a task is dropped here, its scope changes from "Master" to the specific dateString document in Firestore.

The Right Page (app-daily-canvas):

Features large, elegant date pagination controls ([ < ] and [ > ]) using a Serif font family to feel like a premium printed calendar.

The Notes area is a full-height, borderless <textarea> overlaid on top of a custom CSS linear-gradient background to perfectly replicate lined notebook paper.

The Backlog Dock (app-master-tasks):

This acts as a floating "sticky note" pad or a sidebar. It houses unassigned items. You can use a grab icon (:::) to give users a visual cue that items can be pulled out and placed onto the left page.