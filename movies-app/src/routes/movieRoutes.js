const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');
const { isLoggedIn, isAdmin } = require('../middleware/auth');

router.get('/', isLoggedIn, movieController.getMovies);
router.get('/stats', isLoggedIn, movieController.getStats);

router.get('/add', isLoggedIn, isAdmin, movieController.getAdd);
router.post('/add', isLoggedIn, isAdmin, movieController.postAdd);
router.get('/edit/:id', isLoggedIn, isAdmin, movieController.getEdit);
router.put('/edit/:id', isLoggedIn, isAdmin, movieController.putEdit);
router.delete('/delete/:id', isLoggedIn, isAdmin, movieController.deleteMovie);

module.exports = router;
