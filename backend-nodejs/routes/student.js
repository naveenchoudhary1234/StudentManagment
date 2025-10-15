import express from 'express';
import Student from '../models/Student.js';
import User from '../models/User.js';
import { auth, isAdmin, isFaculty } from '../middleware/auth.js';

const router = express.Router();

// Create student profile
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    const { userId, admissionId, personalInfo, familyInfo, academicInfo, healthInfo } = req.body;

    // Generate student ID
    const studentId = 'STU' + Date.now();

    const student = new Student({
      studentId,
      userId,
      admissionId,
      personalInfo,
      familyInfo,
      academicInfo,
      healthInfo,
    });

    await student.save();

    // Update user with studentId
    await User.findByIdAndUpdate(userId, { studentId: student._id });

    res.status(201).json({ message: 'Student profile created', student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all students
router.get('/', auth, isFaculty, async (req, res) => {
  try {
    const students = await Student.find({ status: 'active' })
      .populate('userId', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({ students });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get student by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('userId', 'name email phone');

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update student profile
router.put('/:id', auth, async (req, res) => {
  try {
    const { personalInfo, familyInfo, academicInfo, healthInfo, documents } = req.body;

    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    if (personalInfo) student.personalInfo = { ...student.personalInfo, ...personalInfo };
    if (familyInfo) student.familyInfo = { ...student.familyInfo, ...familyInfo };
    if (academicInfo) student.academicInfo = { ...student.academicInfo, ...academicInfo };
    if (healthInfo) student.healthInfo = { ...student.healthInfo, ...healthInfo };
    if (documents) student.documents = documents;

    await student.save();

    res.json({ message: 'Student profile updated', student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get student dashboard data
router.get('/:id/dashboard', auth, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate('userId', 'name email phone avatar')
      .populate('admissionId');

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;