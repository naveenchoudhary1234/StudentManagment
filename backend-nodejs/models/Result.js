import mongoose from 'mongoose';

const resultSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    examination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Examination',
      required: true,
    },
    marks: [
      {
        subject: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Subject',
        },
        obtainedMarks: Number,
        totalMarks: Number,
        grade: String,
        remarks: String,
      },
    ],
    totalMarks: {
      type: Number,
    },
    obtainedMarks: {
      type: Number,
    },
    percentage: {
      type: Number,
    },
    grade: {
      type: String,
    },
    rank: {
      type: Number,
    },
    status: {
      type: String,
      enum: ['pass', 'fail', 'pending'],
      default: 'pending',
    },
    publishedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

const Result = mongoose.model('Result', resultSchema);
export default Result;