const Student = require("../models/Student");

// ObjectId valid hai ya nahi, ye check karne ke liye
const isValidObjectId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

// Errors ko handle karne ka common function
const handleError = (res, error) => {
  // Duplicate email (MongoDB unique index)
  if (error.code === 11000) {
    return res.status(400).json({ error: "A student with this email already exists" });
  }
  // Schema validation (required, min age, etc.)
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({ error: messages.join(", ") });
  }
  return res.status(500).json({ error: "Server error" });
};

// POST /students
exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    handleError(res, error);
  }
};

// GET /students  (optional: ?minAge=20)
exports.getStudents = async (req, res) => {
  try {
    const filter = {};

    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({ error: "minAge must be a number" });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter);
    res.json(students);
  } catch (error) {
    handleError(res, error);
  }
};

// GET /students/:id
exports.getStudentById = async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }

  try {
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    handleError(res, error);
  }
};

// PUT /students/:id
exports.updateStudent = async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }

  try {
    const student = await Student.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    handleError(res, error);
  }
};

// DELETE /students/:id
exports.deleteStudent = async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid student ID" });
  }

  try {
    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json({ message: "Student deleted successfully", student });
  } catch (error) {
    handleError(res, error);
  }
};