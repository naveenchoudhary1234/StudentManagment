import express from 'express';
import Admission from '../models/Admission.js';
import Student from '../models/Student.js';
import User from '../models/User.js';
import { sendEmail } from '../config/nodemailer.js';
import razorpayInstance from '../config/razorpay.js';
import crypto from 'crypto';

const router = express.Router();

// Submit admission application
router.post('/apply', async (req, res) => {
  try {
    const {
      studentName,
      email,
      phone,
      dateOfBirth,
      gender,
      course,
      previousSchool,
      previousMarks,
      fatherName,
      motherName,
      guardianPhone,
      address,
      documents,
    } = req.body;

    // Generate application number
    const applicationNumber = 'APP' + Date.now();

    const admission = new Admission({
      applicationNumber,
      studentName,
      email,
      phone,
      dateOfBirth,
      gender,
      course,
      previousSchool,
      previousMarks,
      fatherName,
      motherName,
      guardianPhone,
      address,
      documents,
      admissionFee: 5000,
    });

    await admission.save();

    // Send confirmation email
    await sendEmail(
      email,
      'Admission Application Received',
      `<h2>Application Submitted Successfully</h2>
       <p>Dear ${studentName},</p>
       <p>Your admission application has been received.</p>
       <p><strong>Application Number:</strong> ${applicationNumber}</p>
       <p>We will review your application and get back to you soon.</p>`
    );

    res.status(201).json({
      message: 'Application submitted successfully',
      applicationNumber,
      admissionId: admission._id,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all admissions (admin only)
router.get('/', async (req, res) => {
  try {
    const admissions = await Admission.find().sort({ createdAt: -1 });
    res.json({ admissions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get admission by application number
router.get('/:applicationNumber', async (req, res) => {
  try {
    const admission = await Admission.findOne({
      applicationNumber: req.params.applicationNumber,
    });

    if (!admission) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ admission });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update admission status (admin only)
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const admission = await Admission.findById(req.params.id);

    if (!admission) {
      return res.status(404).json({ error: 'Application not found' });
    }

    admission.status = status;
    await admission.save();

    // Send status update email
    await sendEmail(
      admission.email,
      'Admission Status Update',
      `<h2>Application Status Updated</h2>
       <p>Dear ${admission.studentName},</p>
       <p>Your admission application status has been updated to: <strong>${status}</strong></p>
       <p>Application Number: ${admission.applicationNumber}</p>`
    );

    res.json({ message: 'Status updated successfully', admission });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create Razorpay order for admission fee
router.post('/:id/create-order', async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id);

    if (!admission) {
      return res.status(404).json({ error: 'Application not found' });
    }

    const options = {
      amount: admission.admissionFee * 100,
      currency: 'INR',
      receipt: admission.applicationNumber,
    };

    const order = await razorpayInstance.orders.create(options);

    res.json({ order, admissionFee: admission.admissionFee });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify payment
router.post('/:id/verify-payment', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const admission = await Admission.findById(req.params.id);

    if (!admission) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Verify signature
    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest('hex');

    if (razorpay_signature === expectedSign) {
      admission.paymentStatus = 'completed';
      admission.paymentId = razorpay_payment_id;
      admission.status = 'approved';
      await admission.save();

      // Send payment confirmation email
      await sendEmail(
        admission.email,
        'Admission Fee Payment Successful',
        `<h2>Payment Confirmed</h2>
         <p>Dear ${admission.studentName},</p>
         <p>Your admission fee payment of ₹${admission.admissionFee} has been received successfully.</p>
         <p>Payment ID: ${razorpay_payment_id}</p>
         <p>Your admission process is now complete.</p>`
      );

      res.json({ message: 'Payment verified successfully' });
    } else {
      admission.paymentStatus = 'failed';
      await admission.save();
      res.status(400).json({ error: 'Invalid signature' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;