import express from 'express';
import Attendance from '../models/Attendance.js';
import Student from '../models/Student.js';
import Subject from '../models/Subject.js';
import { auth, isFaculty, isStudent } from '../middleware/auth.js';
import { sendEmail } from '../config/nodemailer.js';

const router = express.Router();

// Mark attendance
router.post('/mark', auth, isFaculty, async (req, res) => {
  try {
    const { studentId, subjectId, date, status, remarks } = req.body;

    const attendance = new Attendance({
      student: studentId,
      subject: subjectId,
      date,
      status,
      markedBy: req.userId,
      remarks,
    });

    await attendance.save();

    // Check attendance percentage and send alert if low
    const totalAttendance = await Attendance.countDocuments({
      student: studentId,
      subject: subjectId,
    });

    const presentCount = await Attendance.countDocuments({
      student: studentId,
      subject: subjectId,
      status: 'present',
    });

    const percentage = (presentCount / totalAttendance) * 100;

    if (percentage < 75) {
      const student = await Student.findById(studentId).populate('userId');
      const subject = await Subject.findById(subjectId);

      // Send low attendance alert
      await sendEmail(
        student.personalInfo.email,
        'Low Attendance Alert',
        `<h2>Attendance Alert</h2>
         <p>Dear ${student.personalInfo.name},</p>
         <p>Your attendance in <strong>${subject.subjectName}</strong> is low: ${percentage.toFixed(2)}%</p>
         <p>Minimum required attendance is 75%. Please ensure regular attendance.</p>`
      );
    }

    res.status(201).json({ message: 'Attendance marked successfully', attendance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark bulk attendance
router.post('/mark-bulk', auth, isFaculty, async (req, res) => {
  try {
    const { subjectId, date, attendanceList } = req.body;

    const attendanceRecords = attendanceList.map((record) => ({
      student: record.studentId,
      subject: subjectId,
      date,
      status: record.status,
      markedBy: req.userId,
      remarks: record.remarks || '',
    }));

    await Attendance.insertMany(attendanceRecords);

    res.status(201).json({ message: 'Bulk attendance marked successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get attendance by student
router.get('/student/:studentId', auth, async (req, res) => {
  try {
    const attendance = await Attendance.find({ student: req.params.studentId })
      .populate('subject', 'subjectName subjectCode')
      .populate('markedBy', 'name')
      .sort({ date: -1 });

    res.json({ attendance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get attendance by subject
router.get('/subject/:subjectId', auth, isFaculty, async (req, res) => {
  try {
    const attendance = await Attendance.find({ subject: req.params.subjectId })
      .populate('student')
      .sort({ date: -1 });

    res.json({ attendance });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get attendance report for a student
router.get('/report/:studentId', auth, async (req, res) => {
  try {
    const { subjectId } = req.query;

    const query = { student: req.params.studentId };
    if (subjectId) {
      query.subject = subjectId;
    }

    const totalAttendance = await Attendance.countDocuments(query);
    const presentCount = await Attendance.countDocuments({ ...query, status: 'present' });
    const absentCount = await Attendance.countDocuments({ ...query, status: 'absent' });
    const lateCount = await Attendance.countDocuments({ ...query, status: 'late' });

    const percentage = totalAttendance > 0 ? (presentCount / totalAttendance) * 100 : 0;

    res.json({
      totalClasses: totalAttendance,
      present: presentCount,
      absent: absentCount,
      late: lateCount,
      percentage: percentage.toFixed(2),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get attendance statistics by subject
router.get('/stats/subject/:subjectId', auth, isFaculty, async (req, res) => {
  try {
    const students = await Student.find({ status: 'active' });
    const stats = [];

    for (const student of students) {
      const total = await Attendance.countDocuments({
        student: student._id,
        subject: req.params.subjectId,
      });

      const present = await Attendance.countDocuments({
        student: student._id,
        subject: req.params.subjectId,
        status: 'present',
      });

      const percentage = total > 0 ? (present / total) * 100 : 0;

      stats.push({
        studentId: student._id,
        studentName: student.personalInfo.name,
        totalClasses: total,
        present,
        percentage: percentage.toFixed(2),
      });
    }

    res.json({ stats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;