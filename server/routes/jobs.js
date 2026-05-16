import express from 'express';
import Job from '../models/Job.js';

const router = express.Router();

// GET ALL JOBS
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

    // Featured jobs pehle aayengi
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

// POST A JOB
router.post('/', async (req, res) => {
  try {
    const { title, company, location, type, salary, description, requirements } = req.body;
    if (!title || !company || !location || !description) {
      return res.status(400).json({ message: 'Required fields missing' });
    }

    const job = await Job.create({
      title, company, location, type: type || 'Full-time',
      salary: salary || '', description, requirements: requirements || [],
    });

    res.status(201).json(job);
  } catch (error) {
    console.error('Post job error:', error);
    res.status(500).json({ message: 'Failed to post job' });
  }
});

// APPLY TO JOB
router.post('/:id/apply', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    // Abhi simple success return kar rahe hain
    res.json({ message: 'Application submitted successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to apply' });
  }
});

export default router;