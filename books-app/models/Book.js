const mongoose = require('mongoose');

// Book schema (Model in MVC)
const bookSchema = new mongoose.Schema({
  title:  { type: String, required: [true, 'Title is required'],  trim: true },
  author: { type: String, required: [true, 'Author is required'], trim: true },
  year:   Number,
  price:  Number
});

module.exports = mongoose.model('Book', bookSchema);
