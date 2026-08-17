const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const userResponse = (user) => ({ token: createToken(user._id), user: { id: user._id, username: user.username } });

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Username and password are required.' });
    const exists = await User.findOne({ username: username.trim() });
    if (exists) return res.status(400).json({ message: 'This username is already taken.' });
    const user = await User.create({ username: username.trim(), password });
    res.status(201).json(userResponse(user));
  } catch (error) { res.status(400).json({ message: error.message }); }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username: username?.trim() });
    if (!user || !(await user.comparePassword(password || ''))) return res.status(401).json({ message: 'Username or password is incorrect.' });
    res.json(userResponse(user));
  } catch (error) { res.status(500).json({ message: 'Could not log in. Please try again.' }); }
};
