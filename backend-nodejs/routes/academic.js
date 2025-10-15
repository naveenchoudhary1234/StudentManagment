import express from 'express';
import Course from '../models/Course.js';
import Subject from '../models/Subject.js';
import { auth, isAdmin, isFaculty } from '../middleware/auth.js';

const router = express.Router();

// Create course
router.post('/course', auth, isAdmin, async (req, res) => {
  try {
    const { courseCode, courseName, department, duration, totalSemesters, description } = req.body;

    const course = new Course({
      courseCode,
      courseName,
      department,
      duration,
      totalSemesters,
      description,
    });

    await course.save();
    res.status(201).json({ message: 'Course created successfully', course });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all courses
router.get('/course', async (req, res) => {
  try {
    const courses = await Course.find({ isActive: true }).populate('subjects');
    res.json({ courses });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get course by ID
router.get('/course/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('subjects');
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.json({ course });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create subject
router.post('/subject', auth, isAdmin, async (req, res) => {
  try {
    const { subjectCode, subjectName, course, semester, credits, faculty, syllabus, description } =
      req.body;

    const subject = new Subject({
      subjectCode,
      subjectName,
      course,
      semester,
      credits,
      faculty,
      syllabus,
      description,
    });

    await subject.save();

    // Add subject to course
    await Course.findByIdAndUpdate(course, { $push: { subjects: subject._id } });

    res.status(201).json({ message: 'Subject created successfully', subject });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all subjects
router.get('/subject', async (req, res) => {
  try {
    const subjects = await Subject.find({ isActive: true })
      .populate('course', 'courseName courseCode')
      .populate('faculty', 'name email');
    res.json({ subjects });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get subjects by course
router.get('/subject/course/:courseId', async (req, res) => {
  try {
    const subjects = await Subject.find({ course: req.params.courseId, isActive: true }).populate(
      'faculty',
      'name email'
    );
    res.json({ subjects });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Assign faculty to subject
router.put('/subject/:id/assign-faculty', auth, isAdmin, async (req, res) => {
  try {
    const { faculty } = req.body;
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      { faculty },
      { new: true }
    ).populate('faculty', 'name email');

    if (!subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }

    res.json({ message: 'Faculty assigned successfully', subject });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;