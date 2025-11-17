const map = new Map(); // key -> { tokens, last }
const RATE = 200; // tokens per minute

module.exports = (req, res, next) => {
  const key = req.header('x-api-key') || req.ip;
  const now = Date.now();
  const entry = map.get(key) || { tokens: RATE, last: now };
  const elapsed = (now - entry.last) / 1000; // seconds
  entry.tokens += elapsed * (RATE/60);
  if(entry.tokens > RATE) entry.tokens = RATE;
  entry.last = now;
  if(entry.tokens < 1) {
    map.set(key, entry);
    return res.status(429).json({ error: 'rate limit' });
  }
  entry.tokens -= 1;
  map.set(key, entry);
  next();
};
