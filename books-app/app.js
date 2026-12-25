const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');

const bookRoutes = require('./routes/bookRoutes');

const app = express();

// ---- MongoDB connection ----
mongoose.connect('mongodb://127.0.0.1:27017/booksDB')
  .then(() => console.log('Connected to MongoDB (booksDB)'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// ---- Middleware & view engine ----
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));   // read form data
app.use(express.static('public'));                 // CSS files
app.use(methodOverride('_method'));                // allow PUT & DELETE from forms

// ---- Routes ----
app.use('/', bookRoutes);

// ---- 404 page ----
app.use((req, res) => {
  res.status(404).send('404 - Page not found. <a href="/">Back to the library</a>');
});

// ---- Start server ----
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
