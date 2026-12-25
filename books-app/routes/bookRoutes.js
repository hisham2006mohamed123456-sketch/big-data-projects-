const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

router.get('/',            bookController.getAllBooks);   // show all books
router.get('/add',         bookController.showAddForm);   // show add form
router.post('/add',        bookController.addBook);       // save new book
router.get('/edit/:id',    bookController.showEditForm);  // show edit form
router.put('/edit/:id',    bookController.updateBook);    // update book
router.delete('/delete/:id', bookController.deleteBook);  // delete book

module.exports = router;
