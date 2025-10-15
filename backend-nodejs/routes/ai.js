import express from 'express';
import openai from '../config/openai.js';
import { auth } from '../middleware/auth.js';
import Student from '../models/Student.js';
import Subject from '../models/Subject.js';
import Course from '../models/Course.js';

const router = express.Router();

// AI Chatbot
router.post('/chat', auth, async (req, res) => {
  try {
    const { message, context } = req.body;

    const systemPrompt = `You are an AI assistant for a School/College ERP system. Help users with:
    - General queries about the system
    - Academic information
    - Fee and payment queries
    - Attendance information
    - Examination schedules
    - Course details
    Provide helpful, concise, and friendly responses.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        ...(context || []),
        { role: 'user', content: message },
      ],
      max_tokens: 500,
    });

    const response = completion.choices[0].message.content;

    res.json({ response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// AI Timetable Suggestion
router.post('/timetable-suggestion', auth, async (req, res) => {
  try {
    const { courseId, semester, constraints } = req.body;

    const course = await Course.findById(courseId).populate('subjects');
    const subjects = await Subject.find({ course: courseId, semester, isActive: true }).populate(
      'faculty',
      'name'
    );

    const subjectsData = subjects.map((s) => ({
      code: s.subjectCode,
      name: s.subjectName,
      credits: s.credits,
      faculty: s.faculty?.name || 'Not assigned',
    }));

    const prompt = `Create an optimal weekly timetable for the following subjects:
    ${JSON.stringify(subjectsData, null, 2)}
    
    Constraints:
    - Working days: Monday to Friday
    - Class duration: 1 hour
    - Total hours per day: 6 hours (9 AM to 3 PM with 1-hour lunch break)
    - Distribute subjects evenly throughout the week
    - Avoid back-to-back heavy subjects
    ${constraints ? `Additional constraints: ${constraints}` : ''}
    
    Provide the timetable in a structured format with day-wise schedule.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1000,
    });

    const timetable = completion.choices[0].message.content;

    res.json({ timetable, subjects: subjectsData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// AI Academic Insights
router.post('/academic-insights', auth, async (req, res) => {
  try {
    const { studentId, data } = req.body;

    const student = await Student.findById(studentId);

    const prompt = `Analyze the following student academic data and provide insights:
    Student: ${student.personalInfo.name}
    Course: ${student.academicInfo.course}
    Semester: ${student.academicInfo.semester}
    
    Data: ${JSON.stringify(data, null, 2)}
    
    Provide:
    1. Overall academic performance analysis
    2. Strengths and weaknesses
    3. Areas needing improvement
    4. Personalized recommendations`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 800,
    });

    const insights = completion.choices[0].message.content;

    res.json({ insights });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;