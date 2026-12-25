const Movie = require('../models/Movie');

function showError(res, err) {
  res.status(500).render('error', { status: 500, message: err.message });
}

exports.getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.render('index', { movies });
  } catch (err) {
    showError(res, err);
  }
};

exports.getStats = async (req, res) => {
  try {
    const stats = await Movie.aggregate([
      {
        $group: {
          _id: '$genre',
          count: { $sum: 1 },
          avgRating: { $avg: '$rating' },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    res.render('stats', { stats });
  } catch (err) {
    showError(res, err);
  }
};

exports.getAdd = (req, res) => {
  res.render('add', { error: null });
};

exports.postAdd = async (req, res) => {
  try {
    const { title, genre, year, rating } = req.body;
    await Movie.create({ title, genre, year, rating });
    res.redirect('/');
  } catch (err) {
    res.render('add', { error: err.message });
  }
};

exports.getEdit = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).render('error', { status: 404, message: 'Movie not found.' });
    }
    res.render('edit', { movie, error: null });
  } catch (err) {
    showError(res, err);
  }
};

exports.putEdit = async (req, res) => {
  try {
    const { title, genre, year, rating } = req.body;
    await Movie.findByIdAndUpdate(
      req.params.id,
      { title, genre, year, rating },
      { runValidators: true }
    );
    res.redirect('/');
  } catch (err) {
    showError(res, err);
  }
};

exports.deleteMovie = async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    showError(res, err);
  }
};
