import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, default: 'Full-time' },
  salary: { type: String, default: '' },
  description: { type: String, required: true },
  requirements: [{ type: String }],
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['active', 'closed'], default: 'active' },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model('Job', jobSchema);