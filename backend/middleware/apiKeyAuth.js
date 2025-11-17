const App = require('../models/App');

module.exports = async (req, res, next) => {
  try {
    const key = req.header('x-api-key');
    if(!key) return res.status(401).json({ error: 'x-api-key required' });
    const app = await App.findOne({ apiKey: key });
    if(!app) return res.status(401).json({ error: 'invalid api key' });
    if(app.revoked) return res.status(403).json({ error: 'api key revoked' });
    req.appRecord = app;
    next();
  } catch (err) {
    res.status(500).json({ error: 'internal error' });
  }
};
