import express from 'express';
import Examination from '../models/Examination.js';
import Result from '../models/Result.js';
import Student from '../models/Student.js';
import { auth, isAdmin, isFaculty, isStudent } from '../middleware/auth.js';
import { sendEmail } from '../config/nodemailer.js';
import openai from '../config/openai.js';

const router = express.Router();

// Create examination
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    const { examName, examType, course, semester, academicYear, startDate, endDate, subjects } =
      req.body;

    const examination = new Examination({
      examName,
      examType,
      course,
      semester,
      academicYear,
      startDate,
      endDate,
      subjects,
    });

    await examination.save();
    res.status(201).json({ message: 'Examination created successfully', examination });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all examinations
router.get('/', auth, async (req, res) => {
  try {
    const examinations = await Examination.find()
      .populate('course', 'courseName courseCode')
      .populate('subjects.subject', 'subjectName subjectCode')
      .sort({ startDate: -1 });

    res.json({ examinations });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get examination by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const examination = await Examination.findById(req.params.id)
      .populate('course')
      .populate('subjects.subject');

    if (!examination) {
      return res.status(404).json({ error: 'Examination not found' });
    }

    res.json({ examination });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Enter marks
router.post('/marks', auth, isFaculty, async (req, res) => {
  try {
    const { studentId, examinationId, marks } = req.body;

    // Calculate total marks and percentage
    let totalMarks = 0;
    let obtainedMarks = 0;

    const marksWithGrade = marks.map((mark) => {
      totalMarks += mark.totalMarks;
      obtainedMarks += mark.obtainedMarks;

      // Calculate grade
      const percentage = (mark.obtainedMarks / mark.totalMarks) * 100;
      let grade = 'F';
      if (percentage >= 90) grade = 'A+';
      else if (percentage >= 80) grade = 'A';
      else if (percentage >= 70) grade = 'B+';
      else if (percentage >= 60) grade = 'B';
      else if (percentage >= 50) grade = 'C';
      else if (percentage >= 40) grade = 'D';

      return { ...mark, grade };
    });

    const percentage = (obtainedMarks / totalMarks) * 100;
    let overallGrade = 'F';
    if (percentage >= 90) overallGrade = 'A+';
    else if (percentage >= 80) overallGrade = 'A';
    else if (percentage >= 70) overallGrade = 'B+';
    else if (percentage >= 60) overallGrade = 'B';
    else if (percentage >= 50) overallGrade = 'C';
    else if (percentage >= 40) overallGrade = 'D';

    const result = new Result({
      student: studentId,
      examination: examinationId,
      marks: marksWithGrade,
      totalMarks,
      obtainedMarks,
      percentage: percentage.toFixed(2),
      grade: overallGrade,
      status: percentage >= 40 ? 'pass' : 'fail',
    });

    await result.save();
    res.status(201).json({ message: 'Marks entered successfully', result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get result by student
router.get('/result/student/:studentId', auth, async (req, res) => {
  try {
    const results = await Result.find({ student: req.params.studentId })
      .populate('examination')
      .populate('marks.subject', 'subjectName subjectCode')
      .sort({ createdAt: -1 });

    res.json({ results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get result by examination
router.get('/result/examination/:examId', auth, isFaculty, async (req, res) => {
  try {
    const results = await Result.find({ examination: req.params.examId })
      .populate('student')
      .sort({ percentage: -1 });

    // Calculate ranks
    results.forEach((result, index) => {
      result.rank = index + 1;
    });

    await Promise.all(results.map((result) => result.save()));

    res.json({ results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Publish result
router.put('/result/:resultId/publish', auth, isAdmin, async (req, res) => {
  try {
    const result = await Result.findById(req.params.resultId).populate('student');

    if (!result) {
      return res.status(404).json({ error: 'Result not found' });
    }

    result.publishedAt = new Date();
    await result.save();

    // Send result notification email
    const student = await Student.findById(result.student);
    await sendEmail(
      student.personalInfo.email,
      'Examination Result Published',
      `<h2>Result Published</h2>
       <p>Dear ${student.personalInfo.name},</p>
       <p>Your examination result has been published.</p>
       <ul>
         <li>Total Marks: ${result.totalMarks}</li>
         <li>Obtained Marks: ${result.obtainedMarks}</li>
         <li>Percentage: ${result.percentage}%</li>
         <li>Grade: ${result.grade}</li>
         <li>Status: ${result.status.toUpperCase()}</li>
       </ul>
       <p>Login to view detailed results.</p>`
    );

    res.json({ message: 'Result published successfully', result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// AI-based performance prediction
router.get('/predict/:studentId', auth, async (req, res) => {
  try {
    const results = await Result.find({ student: req.params.studentId })
      .populate('examination')
      .sort({ createdAt: -1 })
      .limit(5);

    if (results.length < 2) {
      return res.json({ prediction: 'Not enough data for prediction' });
    }

    const performanceData = results.map((r) => ({
      exam: r.examination.examName,
      percentage: r.percentage,
      grade: r.grade,
    }));

    const prompt = `Based on the following student performance data, provide a prediction and recommendations:
    ${JSON.stringify(performanceData, null, 2)}
    
    Please provide:
    1. Performance trend (improving/declining/stable)
    2. Predicted performance in next exam
    3. Subject-wise recommendations
    4. Study suggestions`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 500,
    });

    const prediction = completion.choices[0].message.content;

    res.json({ prediction, performanceData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;