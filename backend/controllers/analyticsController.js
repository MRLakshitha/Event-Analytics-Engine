const Event = require('../models/Event');
const App = require('../models/App');
const mongoose = require('mongoose');

exports.collect = async (req, res) => {
  try {
    const payload = req.body;
    const app = req.appRecord;
    if(!app || app.revoked) return res.status(403).json({ error: 'invalid api key' });
    if(!payload.event || !payload.timestamp) return res.status(400).json({ error: 'event and timestamp required' });

    const ev = await Event.create({
      appId: app._id,
      eventType: payload.event,
      url: payload.url || null,
      referrer: payload.referrer || null,
      device: payload.device || null,
      ipAddress: payload.ipAddress || req.ip,
      userId: payload.userId || null,
      timestamp: new Date(payload.timestamp),
      metadata: payload.metadata || {}
    });

    return res.status(202).json({ status: 'accepted', id: ev._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.eventSummary = async (req, res) => {
  try {
    const { event, startDate, endDate, app_id } = req.query;
    const match = {};
    if(event) match.eventType = event;
    if(app_id) match.appId = mongoose.Types.ObjectId(app_id);
    if(startDate || endDate) match.timestamp = {};
    if(startDate) match.timestamp.$gte = new Date(startDate);
    if(endDate) match.timestamp.$lte = new Date(endDate);

    const pipeline = [
      { $match: match },
      { $group: {
        _id: { eventType: '$eventType', device: '$device' },
        count: { $sum: 1 },
        uniqueUsers: { $addToSet: '$userId' }
      }},
      { $group: {
        _id: '$_id.eventType',
        total: { $sum: '$count' },
        devices: { $push: { k: '$_id.device', v: '$count' } },
        uniqueUsers: { $addToSet: '$uniqueUsers' }
      }}
    ];

    const resAgg = await Event.aggregate(pipeline);
    const out = resAgg.map(r => {
      const deviceData = {};
      r.devices.forEach(d => { if(d.k) deviceData[d.k] = d.v; });
      const u = new Set((r.uniqueUsers || []).flat());
      return { event: r._id, count: r.total, uniqueUsers: u.size, deviceData };
    });

    res.json(out);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.userStats = async (req, res) => {
  try {
    const { userId } = req.query;
    if(!userId) return res.status(400).json({ error: 'userId required' });
    const events = await Event.find({ userId }).sort({ timestamp: -1 }).limit(50);
    const total = await Event.countDocuments({ userId });
    const deviceDetails = events[0] ? { device: events[0].device, ipAddress: events[0].ipAddress } : {};
    res.json({ userId, totalEvents: total, recentEvents: events, deviceDetails });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
