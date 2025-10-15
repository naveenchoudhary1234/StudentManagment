import express from 'express';
import Fee from '../models/Fee.js';
import Student from '../models/Student.js';
import { auth, isAdmin, isStudent } from '../middleware/auth.js';
import { sendEmail } from '../config/nodemailer.js';
import razorpayInstance from '../config/razorpay.js';
import crypto from 'crypto';

const router = express.Router();

// Create fee record
router.post('/', auth, isAdmin, async (req, res) => {
  try {
    const { studentId, feeType, amount, dueDate, semester, academicYear, remarks } = req.body;

    const fee = new Fee({
      student: studentId,
      feeType,
      amount,
      dueDate,
      semester,
      academicYear,
      remarks,
    });

    await fee.save();

    // Send fee notification email
    const student = await Student.findById(studentId).populate('userId');
    await sendEmail(
      student.personalInfo.email,
      'Fee Notification',
      `<h2>Fee Payment Due</h2>
       <p>Dear ${student.personalInfo.name},</p>
       <p>A new fee has been added to your account:</p>
       <ul>
         <li>Fee Type: ${feeType}</li>
         <li>Amount: ₹${amount}</li>
         <li>Due Date: ${new Date(dueDate).toLocaleDateString()}</li>
       </ul>
       <p>Please make the payment before the due date.</p>`
    );

    res.status(201).json({ message: 'Fee record created successfully', fee });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all fees for a student
router.get('/student/:studentId', auth, async (req, res) => {
  try {
    const fees = await Fee.find({ student: req.params.studentId }).sort({ dueDate: -1 });

    const totalDue = fees.reduce((sum, fee) => sum + (fee.amount - fee.paidAmount), 0);
    const totalPaid = fees.reduce((sum, fee) => sum + fee.paidAmount, 0);

    res.json({ fees, totalDue, totalPaid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all fees (admin)
router.get('/', auth, isAdmin, async (req, res) => {
  try {
    const fees = await Fee.find().populate('student').sort({ dueDate: -1 });
    res.json({ fees });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create Razorpay order for fee payment
router.post('/:feeId/create-order', auth, async (req, res) => {
  try {
    const fee = await Fee.findById(req.params.feeId);

    if (!fee) {
      return res.status(404).json({ error: 'Fee record not found' });
    }

    const pendingAmount = fee.amount - fee.paidAmount;

    const options = {
      amount: pendingAmount * 100,
      currency: 'INR',
      receipt: `FEE_${fee._id}`,
    };

    const order = await razorpayInstance.orders.create(options);
    fee.razorpayOrderId = order.id;
    await fee.save();

    res.json({ order, amount: pendingAmount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify fee payment
router.post('/:feeId/verify-payment', auth, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const fee = await Fee.findById(req.params.feeId).populate('student');

    if (!fee) {
      return res.status(404).json({ error: 'Fee record not found' });
    }

    // Verify signature
    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest('hex');

    if (razorpay_signature === expectedSign) {
      const pendingAmount = fee.amount - fee.paidAmount;
      fee.paidAmount += pendingAmount;
      fee.paymentStatus = 'paid';
      fee.paymentDate = new Date();
      fee.paymentMethod = 'online';
      fee.razorpayPaymentId = razorpay_payment_id;
      fee.receiptNumber = 'REC' + Date.now();
      await fee.save();

      // Send payment confirmation email
      const student = await Student.findById(fee.student);
      await sendEmail(
        student.personalInfo.email,
        'Fee Payment Successful',
        `<h2>Payment Confirmation</h2>
         <p>Dear ${student.personalInfo.name},</p>
         <p>Your fee payment has been received successfully.</p>
         <ul>
           <li>Fee Type: ${fee.feeType}</li>
           <li>Amount Paid: ₹${pendingAmount}</li>
           <li>Payment ID: ${razorpay_payment_id}</li>
           <li>Receipt Number: ${fee.receiptNumber}</li>
         </ul>
         <p>Thank you for your payment.</p>`
      );

      res.json({ message: 'Payment verified successfully', receiptNumber: fee.receiptNumber });
    } else {
      res.status(400).json({ error: 'Invalid signature' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get fee receipt
router.get('/:feeId/receipt', auth, async (req, res) => {
  try {
    const fee = await Fee.findById(req.params.feeId).populate('student');

    if (!fee) {
      return res.status(404).json({ error: 'Fee record not found' });
    }

    res.json({
      receipt: {
        receiptNumber: fee.receiptNumber,
        studentName: fee.student.personalInfo.name,
        studentId: fee.student.studentId,
        feeType: fee.feeType,
        amount: fee.paidAmount,
        paymentDate: fee.paymentDate,
        paymentMethod: fee.paymentMethod,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;