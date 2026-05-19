import express from 'express';
import jwt from 'jsonwebtoken';
import Payment from '../models/Payment.js';
import User from '../models/User.js';

const router = express.Router();

const protect = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Not authorized' });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token invalid' });
  }
};

// SUBMIT PAYMENT
router.post('/submit', protect, async (req, res) => {
  try {
    const { plan, amount, transactionId, screenshot, method } = req.body;

    if (!plan || !amount || !transactionId) {
      return res.status(400).json({ message: 'Plan, amount and transaction ID are required' });
    }

    // Check duplicate transaction ID
    const existing = await Payment.findOne({ transactionId });
    if (existing) {
      return res.status(400).json({ message: 'This transaction ID is already submitted' });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const payment = await Payment.create({
      user: user._id,
      userName: user.name,
      userEmail: user.email,
      plan,
      amount,
      transactionId,
      screenshot: screenshot || '',
      method: method || 'JazzCash',
      status: 'pending',
    });

    res.status(201).json({ message: 'Payment submitted! We will verify within 24 hours.', payment });
  } catch (error) {
    console.error('Payment submit error:', error);
    res.status(500).json({ message: 'Failed to submit payment' });
  }
});

// GET ALL PAYMENTS (Admin)
router.get('/all', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Admin access only' });
    }
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch payments' });
  }
});

// APPROVE PAYMENT (Admin)
router.put('/approve/:id', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin only' });

    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ message: 'Payment not found' });

    payment.status = 'approved';
    await payment.save();

    // Activate user plan
    await User.findByIdAndUpdate(payment.user, { plan: payment.plan });

    res.json({ message: 'Payment approved! Plan activated.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to approve' });
  }
});

// REJECT PAYMENT (Admin)
router.put('/reject/:id', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin only' });

    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ message: 'Payment not found' });

    payment.status = 'rejected';
    await payment.save();

    res.json({ message: 'Payment rejected.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to reject' });
  }
});

// GET PENDING COUNT (Admin)
router.get('/pending-count', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin only' });
    const count = await Payment.countDocuments({ status: 'pending' });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: 'Failed' });
  }
});

export default router;