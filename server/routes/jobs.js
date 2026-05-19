import express from 'express';
import jwt from 'jsonwebtoken';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import User from '../models/User.js';

const router = express.Router();

// GET ALL JOBS (Public)
router.get('/list', async (req, res) => {
  try {
    const { search, location, type } = req.query;
    const filter = { status: 'active' };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (type) filter.type = type;

    const jobs = await Job.find(filter).sort({ isFeatured: -1, createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    console.error('Fetch jobs error:', error);
    res.status(500).json({ message: 'Failed to fetch jobs' });
  }
});

// GET SINGLE JOB
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch job' });
  }
});

// POST A JOB (Recruiter only, Pro = Featured)
router.post('/', async (req, res) => {
  try {
    const { title, company, location, type, salary, description, requirements, isFeatured } = req.body;
    if (!title || !company || !location || !description) {
      return res.status(400).json({ message: 'Required fields missing' });
    }

    if (isFeatured) {
      const token = req.headers.authorization?.split(' ')[1];
      if (token) {
        try {
          const decoded = jwt.verify(token, process.env.JWT_SECRET);
          const user = await User.findById(decoded.id);
          if (!user || (user.plan !== 'pro' && user.plan !== 'enterprise')) {
            return res.status(403).json({ message: 'Upgrade to Pro plan to post featured jobs' });
          }
        } catch (e) {}
      } else {
        return res.status(403).json({ message: 'Login as recruiter to post featured jobs' });
      }
    }

    // Get recruiter ID from token
    let postedBy = null;
    const token = req.headers.authorization?.split(' ')[1];
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        postedBy = decoded.id;
      } catch (e) {}
    }

    const job = await Job.create({
      title, company, location, type: type || 'Full-time',
      salary: salary || '', description, requirements: requirements || [],
      isFeatured: isFeatured || false,
      postedBy: postedBy,
    });

    res.status(201).json(job);
  } catch (error) {
    console.error('Post job error:', error);
    res.status(500).json({ message: 'Failed to post job' });
  }
});

// APPLY TO JOB (Free = 5 limit, Pro = Unlimited)
router.post('/:id/apply', async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Please login to apply', needLogin: true });
    }

    let userId;
    let userPlan = 'free';
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      userId = decoded.id;
      const user = await User.findById(userId);
      if (user) userPlan = user.plan || 'free';
    } catch (e) {
      return res.status(401).json({ message: 'Token invalid', needLogin: true });
    }

    const alreadyApplied = await Application.findOne({ job: jobId, user: userId });
    if (alreadyApplied) {
      return res.status(400).json({ message: 'You have already applied to this job' });
    }

    if (userPlan === 'free') {
      const totalApplied = await Application.countDocuments({ user: userId });
      if (totalApplied >= 5) {
        return res.status(403).json({
          message: 'You have reached the free limit of 5 applications. Upgrade to Pro for unlimited applications.',
          limitReached: true,
          appliedCount: totalApplied,
          maxLimit: 5,
        });
      }
    }

    await Application.create({ job: jobId, user: userId });

    const remaining = userPlan === 'free' ? (5 - (await Application.countDocuments({ user: userId }))) : 'Unlimited';

    res.json({ message: 'Application submitted successfully!', remaining: remaining });
  } catch (error) {
    console.error('Apply error:', error);
    res.status(500).json({ message: 'Failed to apply' });
  }
});

// GET USER APPLICATION COUNT
router.get('/applications/count', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ count: 0, plan: 'free' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    const count = await Application.countDocuments({ user: decoded.id });

    res.json({ count, plan: user?.plan || 'free', limit: (user?.plan || 'free') === 'free' ? 5 : 'Unlimited' });
  } catch (error) {
    res.json({ count: 0, plan: 'free', limit: 5 });
  }
});

export default router;