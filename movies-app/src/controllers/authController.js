const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.getRegister = (req, res) => {
  res.render('register', { error: null });
};

exports.postRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    // role is never read from the form: every new user is a normal user
    await User.create({ name, email, password: hash });
    res.redirect('/login');
  } catch (err) {
    const error =
      err.code === 11000 ? 'This email is already registered.' : 'Could not register: ' + err.message;
    res.render('register', { error });
  }
};

exports.getLogin = (req, res) => {
  res.render('login', { error: null });
};

exports.postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    const ok = user && (await bcrypt.compare(password, user.password));
    if (!ok) {
      return res.render('login', { error: 'Wrong email or password.' });
    }
    req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
    res.redirect('/');
  } catch (err) {
    res.status(500).render('error', { status: 500, message: err.message });
  }
};

exports.postLogout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};
