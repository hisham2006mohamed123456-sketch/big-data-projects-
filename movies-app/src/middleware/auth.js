// If there is no user in the session, send them to the login page
function isLoggedIn(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  next();
}

// Runs after isLoggedIn. Only admins can continue
function isAdmin(req, res, next) {
  if (req.session.user.role !== 'admin') {
    return res
      .status(403)
      .render('error', { status: 403, message: 'Forbidden: only admins can do this.' });
  }
  next();
}

module.exports = { isLoggedIn, isAdmin };
