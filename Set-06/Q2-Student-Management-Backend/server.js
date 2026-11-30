const express = require('express');
const mongoose = require('mongoose');
const EventEmitter = require('events');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

// EventEmitter setup
const studentEvents = new EventEmitter();
studentEvents.on('Student Created', (student) => {
  console.log(`[Event: Student Created] ${student.name} (Roll: ${student.rollNo})`);
});

// Demonstrate blocking vs non-blocking file read
const noticePath = path.join(__dirname, 'notice.txt');
if (!fs.existsSync(noticePath)) {
  fs.writeFileSync(noticePath, 'Welcome to the Student Management System.\n');
}

const syncContent = fs.readFileSync(noticePath, 'utf8');
console.log('[FS Blocking Read]:', syncContent.trim());

fs.readFile(noticePath, 'utf8', (err, asyncContent) => {
  if (!err) {
    console.log('[FS Non-Blocking Read]:', asyncContent.trim());
  }
});
console.log('[FS Demo] Non-blocking read initiated; server setup continues...');

// Mongoose Schema & Model
const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rollNo: { type: String, required: true, unique: true },
    department: { type: String, default: 'CSE' },
    marks: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Student = mongoose.model('Student', studentSchema);

// Callback-based async DB helper functions
function fetchAllStudents(callback) {
  Student.find()
    .then((students) => callback(null, students))
    .catch((err) => callback(err));
}

function createStudentRecord(data, callback) {
  const student = new Student(data);
  student
    .save()
    .then((saved) => callback(null, saved))
    .catch((err) => callback(err));
}

// Redirect root / to /students
app.get('/', (req, res) => {
  res.redirect('/students');
});

// GET /students
app.get('/students', (req, res) => {
  fetchAllStudents((err, students) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(students);
  });
});

// POST /students
app.post('/students', (req, res) => {
  createStudentRecord(req.body, (err, savedStudent) => {
    if (err) return res.status(400).json({ error: err.message });
    studentEvents.emit('Student Created', savedStudent);
    res.status(201).json(savedStudent);
  });
});

// PUT /students/:id
app.put('/students/:id', async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Student not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /students/:id
app.delete('/students/:id', async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted successfully', deleted });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student_management';
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Student API running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });
