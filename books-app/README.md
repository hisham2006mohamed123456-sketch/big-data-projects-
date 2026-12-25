# Simple Books Library Web App

Big Data Management - Node.js + Express.js + MongoDB (Mongoose) + EJS, organized with the MVC pattern.

## Run

1. Make sure MongoDB is running on `mongodb://127.0.0.1:27017`
2. Install the dependencies and start the server:

```bash
npm install
node app.js
```

3. Open http://localhost:3000

## Routes

| Method | Route         | Action                         |
|--------|---------------|--------------------------------|
| GET    | `/`           | Show all books (index.ejs)     |
| GET    | `/add`        | Show the add form (add.ejs)    |
| POST   | `/add`        | Save the new book, redirect /  |
| GET    | `/edit/:id`   | Show the edit form (edit.ejs)  |
| PUT    | `/edit/:id`   | Update the book, redirect /    |
| DELETE | `/delete/:id` | Delete the book, redirect /    |
