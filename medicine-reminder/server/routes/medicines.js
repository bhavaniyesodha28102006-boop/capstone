const express = require('express');
const Medicine = require('../models/Medicine');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth); // every route below needs a logged-in user

const FIELDS = ['medicineName', 'dosage', 'date', 'time', 'notes', 'status'];

// Copy only the allowed fields, so a client can never change the "user" field
function pickFields(body = {}) {
  const data = {};
  FIELDS.forEach((field) => {
    if (body[field] !== undefined) data[field] = body[field];
  });
  return data;
}

// GET /api/medicines
router.get('/', async (req, res) => {
  const medicines = await Medicine.find({ user: req.userId }).sort({ date: 1, time: 1 });
  res.json(medicines);
});

// GET /api/medicines/:id
router.get('/:id', async (req, res) => {
  const medicine = await Medicine.findOne({ _id: req.params.id, user: req.userId });
  if (!medicine) return res.status(404).json({ message: 'Medicine not found' });
  res.json(medicine);
});

// POST /api/medicines
router.post('/', async (req, res) => {
  const medicine = await Medicine.create({ ...pickFields(req.body), user: req.userId });
  res.status(201).json(medicine);
});

// PUT /api/medicines/:id  (also used for "Mark as Taken")
router.put('/:id', async (req, res) => {
  const medicine = await Medicine.findOne({ _id: req.params.id, user: req.userId });
  if (!medicine) return res.status(404).json({ message: 'Medicine not found' });

  medicine.set(pickFields(req.body));
  await medicine.save(); // runs schema validation
  res.json(medicine);
});

// DELETE /api/medicines/:id
router.delete('/:id', async (req, res) => {
  const medicine = await Medicine.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!medicine) return res.status(404).json({ message: 'Medicine not found' });
  res.json({ message: 'Medicine deleted' });
});

module.exports = router;
