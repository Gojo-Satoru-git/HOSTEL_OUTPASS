const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect(
    'mongodb+srv://praveenchandru1209:1209@cluster1.dbb1j.mongodb.net/HostelOutpass',
  )
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error(err));

const studentSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: String,
  course: String,
});
const Student = mongoose.model('Student', studentSchema);

app.post('/register', async (req, res) => {
  try {
    console.log(req.body);
    const { userId, password, name, course } = req.body;

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({
      userId,
      password: hashedPassword,
      name,
      course,
    });
    await student.save();
    res.json({ success: true, student });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/login', async (req, res) => {
  const { userId, password } = req.body;

  try {
    const student = await Student.findOne({ userId });

    if (!student) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, student.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    res.json({ success: true, student });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(5000, () =>
  console.log('🚀 Server running on http://localhost:5000'),
);
