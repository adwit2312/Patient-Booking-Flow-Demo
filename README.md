# Patient Booking Flow Demo

## What I Built

A light weight patient appointment scheduling app built with React and TypeScript. The application features:

- A patient-facing booking flow
- Physician selection with available appointment time slots
- An appointment request form taking in patient information and purpose of visit
- An admin/physician dashboard to view any booked appointments
- Booking status tracking with 3 statuses: `pending`, `confirmed`, and `cancelled`
- Local data persistence using `localStorage`

This project was intentionally designed in a straightforward demo application with no production infrastructure or third-party integration.

## How to Run the Project

### Requirements
- Visual Studio Code or any other IDE capable of running React and TypeScript applications
- Node.js installed

### Installation

In a new terminal window, run:
```npm install```

### Starting the Development Server

```npm run dev```

Then, open the local URL shown. For me, it was http://localhost:5173/

## Key Technical/Product Decisions

- React + TypeScript was selected for fast frontend development with the added benefit of type safety
- Vite was used to provide a fast and lightweight development environment
- `localStorage` was used instead of a backend database to keep the program simple and straightforward
- Mock physician and appointment time slot data were used to avoid any unnecessary infrastructure complexity
- The administration and physician flows were kept within the single application to streamline navigation and demonstration.

The project prioritizes simplicity, code readability, and demonstrates frontend workflow logic rather than production-scale infrastructure.

## What I would Improve with More Time

- Implement a real backend using Node.js, Express, Firebase, or Supabase
- Add authentication for both patients and physicians
- Implement a real calendar/date picker along with showing what time slots have been booked out and which are available
- Optimize the UI for better usage on mobile