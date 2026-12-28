const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Local MongoDB ya Atlas ka connection string
// Atlas use karte ho to yahan apna string daalo
const MONGO_URL = 'mongodb://127.0.0.1:27017/studentDB';

// Schema: student ka structure
const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    age: { type: Number, required: true },
    course: String,
    email: String
  },
  { collection: 'students' }
);

const Student = mongoose.model('Student', studentSchema);

// POST /students - naya student add karo
app.post('/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /students - saare students
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /students/:id - ID se student update karo
app.put('/students/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid ID' });
  }
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ error: 'Student nahi mila' });
    res.json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /students/:id - ID se student delete karo
app.delete('/students/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid ID' });
  }
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student nahi mila' });
    res.json({ message: 'Student deleted', student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Database connect karke server start karo
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(3000, () => console.log('Server: http://localhost:3000'));
  })
  .catch((err) => console.error('MongoDB connection error:', err));