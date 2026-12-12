Smart Trip & Itinerary Planner
Setup
npm install
npm run dev

Other scripts: npm run lint, npm run build, npm run preview.

Seed data: press "Add 500 test activities".
Test errors: choose "Server: error 500" or "Server: conflict 409", then edit a card.

Architecture and engineering trade-offs
Component hierarchy

App wraps everything in ErrorBoundary and TripProvider, then shows ItineraryBoard. The board owns the interface state: filters, theme, currency and open dialogs. It renders Header, Toolbar and one DayColumn for each day that is not archived. Each column renders ActivityCard components. InlineEditor renames days, and ConfirmDialog confirms deleting and archiving.

State and persistence

Trip data lives in one useReducer and is shared through Context. All changes are reducer actions. The reducer keeps three parts: past, present and future, which gives multi-level undo and redo. Keeping whole snapshots is simple, but it uses more memory as history grows. The present state is saved in localStorage. It is easier to use than IndexedDB, but its size limit is smaller. Every day and card has a UUID, a version number and a last modified time.

URL synchronization

The search text and selected tag are first read from URLSearchParams. When they change, an effect writes them back using replaceState. A shared or refreshed link keeps the same view, and the stored trip is not changed by filtering.

Optimistic updates and conflicts

The screen changes immediately. The provider then compares the old and new state, puts changed items in a queue and sends them to a Mock Service Worker server. If the server returns error 500, the previous item is restored, so totals are recalculated, and a toast explains the failure. If it returns 409, a window lets the user keep their version or use the server version. The queue is retried when the browser comes back online and every 30 seconds. A limitation is that card order is only saved locally, and the app has no service worker for loading the page itself offline.

Performance

ActivityCard uses React.memo, callbacks use useCallback, and totals and filters use useMemo. Columns with more than 30 cards are virtualized, so only eight rows are drawn. Fixed row heights keep this code simple, but long content can be cut off. The detail and conflict modals are lazy-loaded, so they are built as separate files.

Accessibility

The native dialog element keeps keyboard focus inside modals and closes with Escape. Cards can be moved between days with a select menu and reordered with arrow buttons, without a mouse. Live regions announce moves, filter results and budget warnings.

Why this design

The project uses built-in React tools instead of a state or drag and drop library. This keeps the code small and easy to explain. The cost is that some features, such as virtualization and syncing, are simpler than what a dedicated library would give. Mock Service Worker is the only extra tool used at runtime.

Debugging challenge

WRITE HERE: a real UI problem you saw, what caused it, and how you fixed it.