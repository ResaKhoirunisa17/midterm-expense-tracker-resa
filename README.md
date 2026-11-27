# Personal Expense Tracker API

## 1. Project Description

Personal Expense Tracker API is a REST API application developed using Node.js and Express 5. This application is designed to manage personal expense records, allowing users to create, view, update, and delete their daily expenses.

The project uses an array of JavaScript object literals to store expense data without using a database.

## 2. Student Information

- **Name:** Resa Khoirunisa
- **Student ID:** 20250040061
- **Study Program:** Informatics Engineering
- **University:** Universitas Nusa Putra
- **Course:** Platform-Based Programming

## 3. Technologies Used

- Node.js
- Express 5
- Nodemon
- JavaScript
- Postman

## 4. Main Features

- Create new expense records.
- Retrieve all expense records.
- Retrieve a specific expense by ID.
- Update existing expense records.
- Delete expense records with authentication.
- Filter expenses by category.
- Route parameter and optional route matching.
- Named wildcard route.
- Logger middleware.
- Authentication middleware.
- Centralized error handling.
- Input validation.

## 5. Project Structure

```text
midterm-expense-tracker-resa/
├── routes/
│   └── expenses.js
├── screenshots/
│   ├── 01-welcome.png
│   ├── 02-get-all.png
│   ├── 03-get-by-id.png
│   ├── 04-post.png
│   ├── 05-put.png
│   ├── 06-unauthorized.png
│   ├── 07-delete.png
│   ├── 08-filter-all.png
│   ├── 09-filter-category.png
│   ├── 10-wildcard.png
│   ├── 11-not-found.png
│   ├── 12-validation-error.png
│   └── 13-unknown-id.png
├── index.js
├── middleware.js
├── package.json
├── package-lock.json
└── README.md
```

## 6. Installation and Setup

First, clone or download this project.

Install the project dependencies by running:

`npm install`

## 7. Running the Application

Run the development server using:

`npm run dev`

The server will run at:

http://localhost:3000

## 8. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Welcome message |
| GET | /expenses | Get all expenses |
| GET | /expenses/:id | Get expense by ID |
| POST | /expenses | Create a new expense |
| PUT | /expenses/:id | Update an expense |
| DELETE | /expenses/:id | Delete an expense |
| GET | /expenses/category | Get all expenses through optional route |
| GET | /expenses/category/:name | Filter expenses by category |
| GET | /files/*path | Test named wildcard route |

## 9. Authentication

The DELETE endpoint requires a Bearer Token for authentication.

Add the following header in Postman:

- **Key:** Authorization
- **Value:** Bearer resa-expense-secret-2026

Requests without a valid token will receive a `401 Unauthorized` response.

## 10. Error Handling

The application handles several error conditions:

- **400 Bad Request:** Invalid or incomplete input data.
- **401 Unauthorized:** Missing or invalid authentication token.
- **404 Not Found:** Requested resource or endpoint does not exist.
- **500 Internal Server Error:** Unexpected server errors.

## 11. Testing

All API endpoints were tested using Postman.

The testing screenshots are available in the `screenshots` folder. They include CRUD operations, category filtering, authentication, wildcard routing, and error handling.

## 12. Data Storage

Expense records are stored in a JavaScript array of object literals. The data is temporary and will reset to the initial records whenever the server restarts.

---

**Developed by Resa Khoirunisa**

Informatics Engineering – Universitas Nusa Putra
