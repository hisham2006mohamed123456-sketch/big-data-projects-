const Book = require('../models/Book');

// Pick only the fields we allow from the submitted form
const pickBookFields = (body) => ({
  title:  body.title,
  author: body.author,
  year:   body.year,
  price:  body.price
});

// Turn a Mongoose validation error into a readable message
const validationMessage = (err) =>
  Object.values(err.errors).map((e) => e.message).join(', ');

// GET /  -> list all books
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ _id: 1 });
    res.render('index', { books });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error while loading the books.');
  }
};

// GET /add  -> show the "add book" form
exports.showAddForm = async (req, res) => {
  res.render('add', { book: {}, error: null });
};

// POST /add  -> save the new book, then redirect to /
exports.addBook = async (req, res) => {
  try {
    await Book.create(pickBookFields(req.body));
    res.redirect('/');
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).render('add', {
        book: req.body,
        error: validationMessage(err)
      });
    }
    console.error(err);
    res.status(500).send('Server error while adding the book.');
  }
};

// GET /edit/:id  -> show the edit form filled with the book's data
exports.showEditForm = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.redirect('/');
    res.render('edit', { book, error: null });
  } catch (err) {
    // e.g. an invalid ObjectId in the URL
    res.redirect('/');
  }
};

// PUT /edit/:id  -> update the book, then redirect to /
exports.updateBook = async (req, res) => {
  try {
    await Book.findByIdAndUpdate(req.params.id, pickBookFields(req.body), {
      runValidators: true
    });
    res.redirect('/');
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).render('edit', {
        book: { ...req.body, _id: req.params.id },
        error: validationMessage(err)
      });
    }
    console.error(err);
    res.status(500).send('Server error while updating the book.');
  }
};

// DELETE /delete/:id  -> delete the book, then redirect to /
exports.deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error while deleting the book.');
  }
};
