import mongoose from 'mongoose';

const examinationSchema = new mongoose.Schema(
  {
    examName: {
      type: String,
      required: true,
    },
    examType: {
      type: String,
      enum: ['mid-term', 'end-term', 'internal', 'final'],
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    semester: {
      type: Number,
      required: true,
    },
    academicYear: {
      type: String,
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    subjects: [
      {
        subject: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Subject',
        },
        examDate: Date,
        examTime: String,
        duration: Number,
        totalMarks: Number,
        passingMarks: Number,
      },
    ],
    status: {
      type: String,
      enum: ['scheduled', 'ongoing', 'completed'],
      default: 'scheduled',
    },
  },
  { timestamps: true }
);

const Examination = mongoose.model('Examination', examinationSchema);
export default Examination;