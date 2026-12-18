import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import Enquiry, { STATUSES } from '../models/Enquiry.js';

const router = Router();

// Only the tuition owner can read or update enquiries.
function requireAdmin(req, res, next) {
  const key = process.env.ADMIN_KEY;
  if (!key || req.get('x-admin-key') !== key) {
    return res.status(401).json({ error: 'Not allowed' });
  }
  next();
}

// Stops one person from flooding the form.
const submitLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many enquiries. Please try again after a few minutes.' },
});

// Parents send an enquiry or seat booking.
router.post('/', submitLimiter, async (req, res) => {
  try {
    const { name, phone, syllabus, classLevel, message } = req.body || {};
    const enquiry = await Enquiry.create({ name, phone, syllabus, classLevel, message });
    res.status(201).json({ ok: true, id: enquiry._id });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const first = Object.values(err.errors)[0];
      return res.status(400).json({ error: first ? first.message : 'Please check the form' });
    }
    console.error(err);
    res.status(500).json({ error: 'Something went wrong. Please WhatsApp us instead.' });
  }
});

// Owner: list enquiries, newest first. Optional ?status=new
router.get('/', requireAdmin, async (req, res) => {
  const filter = STATUSES.includes(req.query.status) ? { status: req.query.status } : {};
  const items = await Enquiry.find(filter).sort({ createdAt: -1 }).limit(500);
  res.json(items);
});

// Owner: mark an enquiry as contacted or joined.
router.patch('/:id', requireAdmin, async (req, res) => {
  const { status } = req.body || {};
  if (!STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' });
  const item = await Enquiry.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

export default router;
