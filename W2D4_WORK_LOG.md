# Week 2 — Day 4: DOM Manipulation

## Work Summary
Built an interactive To-Do application using JavaScript DOM manipulation.

## Practical Work Completed
- Created todo_app/index.html, style.css and script.js.
- Added tasks dynamically using createElement() and appendChild().
- Used querySelector() to select DOM elements.
- Used classList to manage completed task styling.
- Used removeChild() to delete tasks.
- Implemented event delegation using a single click listener on the task list.
- Used event.target.closest() to identify clicked action buttons.
- Implemented add, complete, undo and delete functionality.
- Stored tasks in localStorage.
- Restored saved tasks when the page reloads.
- Tested task operations and browser refresh.

## CIA Research: Event Delegation

### Key Findings
1. Event delegation attaches one event listener to a common parent element.
2. Event bubbling allows child events to reach their parent.
3. event.target identifies the element that triggered the event.
4. closest() helps identify the relevant button or element.
5. Dynamically created elements work with the existing parent listener.
6. Delegation reduces repetitive event listener code and improves maintainability.

## Learning Outcome
Learned how DOM manipulation creates and updates interactive elements, how event bubbling enables event delegation, and how localStorage preserves application data across page reloads.

## Deliverables
- todo_app/index.html
- todo_app/style.css
- todo_app/script.js

## Status
Practical implementation, browser testing and CIA event delegation research completed.
