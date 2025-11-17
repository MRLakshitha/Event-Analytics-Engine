const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
  const h = req.header('authorization') || '';
  const token = h.split(' ')[1];
  if(!token) return res.status(401).json({ error: 'token required' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    if(!user) return res.status(401).json({ error: 'invalid token' });
    req.user = { id: user._id, email: user.email, name: user.name };
    next();
  } catch (err) {
    res.status(401).json({ error: 'invalid token' });
  }
};
