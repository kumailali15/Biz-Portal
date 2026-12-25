# Task 4 - Enterprise Analytical Administration Portal

## About
A small multi-page business analytics portal built with React, React Router, and Chart.js. It uses sample data saved in `src/data.js`.

## Requirements covered
- React frontend with multiple views and React Router navigation.
- Chart.js charts for sales information.
- Mock JavaScript data displayed in charts and tables.
- Customer search by name, email, or city.
- Sorting customer rows by name, amount, or number of orders.
- Dark Mode / Light Mode toggle.
- Responsive layout for smaller screens.

## Pages
- **Dashboard:** sales totals, customer count, and a bar chart.
- **Sales:** sales line chart and monthly sales table.
- **Customers:** searchable and sortable customer table.

## How to run
You need Node.js installed.

1. Open this folder in VS Code.
2. Open the terminal in this folder.
3. Run `npm install` to install the packages.
4. Run `npm run dev`.
5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Project structure
- `index.html` - main HTML file.
- `src/main.jsx` - starts the React app.
- `src/App.jsx` - navigation and theme toggle.
- `src/data.js` - sample sales and customer data.
- `src/pages/` - Dashboard, Sales, and Customers pages.
- `src/style.css` - page styles and responsive design.

All names, emails, and sales amounts are sample data for this student project.
