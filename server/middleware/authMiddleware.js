const jwt = require('jsonwebtoken');

function protect(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ message: 'Please log in to continue.' });
  try {
    const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
    req.user = { id: decoded.id };
    next();
  } catch (error) { res.status(401).json({ message: 'Your session has expired. Please log in again.' }); }
}

module.exports = protect;
