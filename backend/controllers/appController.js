const App = require('../models/App');
const crypto = require('crypto');

exports.registerApp = async (req, res) => {
  try {
    const { name } = req.body;
    if(!name) return res.status(400).json({ error: 'name required' });

    const key = crypto.randomBytes(32).toString('hex');
    const app = await App.create({ name, owner: req.user.id, apiKey: key });
    res.status(201).json({ appId: app._id, apiKey: key });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getApps = async (req, res) => {
  const apps = await App.find({ owner: req.user.id }).select('-__v -owner');
  res.json(apps);
};

exports.revokeApp = async (req, res) => {
  try {
    const { appId } = req.body;
    const app = await App.findOne({ _id: appId, owner: req.user.id });
    if(!app) return res.status(404).json({ error: 'app not found' });
    app.revoked = true;
    await app.save();
    res.json({ message: 'revoked' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
