import express from 'express';
import jwt from 'jsonwebtoken';
import Job from '../models/Job.js';
import Application from '../models/Application.js';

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

// GET MY JOBS ONLY (Not all jobs - only posted by this recruiter)
router.get('/jobs', protect, async (req, res) => {
  try {
    // Sirf iss recruiter ki jobs
    const jobs = await Job.find({ postedBy: req.user.id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch jobs' });
  }
});

// GET APPLICATIONS ON MY JOBS
router.get('/applications', protect, async (req, res) => {
  try {
    // Pehle apni job IDs nikalo
    const myJobs = await Job.find({ postedBy: req.user.id }).select('_id').lean();
    const jobIds = myJobs.map(j => j._id);

    // Phir un jobs pe aaye applications
    const applications = await Application.find({ job: { $in: jobIds } })
      .populate('user', 'name email')
      .populate('job', 'title company')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch applications' });
  }
});

// DELETE JOB (Sirf apni job delete kar sake)
router.delete('/jobs/:id', protect, async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, postedBy: req.user.id });
    if (!job) {
      return res.status(404).json({ message: 'Job not found or you do not have permission' });
    }
    await Job.findByIdAndDelete(req.params.id);
    await Application.deleteMany({ job: req.params.id });
    res.json({ message: 'Job deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete job' });
  }
});

export default router;