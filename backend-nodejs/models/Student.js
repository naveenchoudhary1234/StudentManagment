import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      unique: true,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    admissionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admission',
    },
    personalInfo: {
      name: String,
      email: String,
      phone: String,
      dateOfBirth: Date,
      gender: String,
      bloodGroup: String,
      address: String,
      photo: String,
    },
    familyInfo: {
      fatherName: String,
      fatherOccupation: String,
      fatherPhone: String,
      motherName: String,
      motherOccupation: String,
      motherPhone: String,
      guardianName: String,
      guardianPhone: String,
    },
    academicInfo: {
      course: String,
      semester: Number,
      section: String,
      rollNumber: String,
      admissionDate: Date,
      previousSchool: String,
      previousMarks: Number,
    },
    healthInfo: {
      allergies: [String],
      medicalConditions: [String],
      emergencyContact: String,
    },
    documents: [
      {
        name: String,
        type: String,
        url: String,
        uploadedAt: Date,
      },
    ],
    status: {
      type: String,
      enum: ['active', 'inactive', 'graduated', 'dropout'],
      default: 'active',
    },
  },
  { timestamps: true }
);

const Student = mongoose.model('Student', studentSchema);
export default Student;