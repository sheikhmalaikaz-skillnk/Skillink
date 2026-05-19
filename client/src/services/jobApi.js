// src/services/jobApi.js

const ARBEITNOW_API = 'https://www.arbeitnow.com/api/job-board-api';
const REMOTIVE_API = 'https://remotive.com/api/remote-jobs';

// Fetch jobs from multiple free APIs
export const fetchJobs = async ({ 
  page = 1, 
  search = '', 
  category = '',
  type = '',
  location = '' 
} = {}) => {
  try {
    const allJobs = [];
    
    // Fetch from Arbeitnow (Worldwide jobs)
    const arbeitnowRes = await fetch(`${ARBEITNOW_API}?page=${page}&search=${search}`);
    const arbeitnowData = await arbeitnowRes.json();
    
    if (arbeitnowData.data) {
      const arbeitnowJobs = arbeitnowData.data.map(job => ({
        id: `ar-${job.slug}`,
        title: job.title,
        company: job.company_name,
        location: job.location || 'Remote',
        remote: job.remote || false,
        type: job.tags?.includes('full-time') ? 'Full-time' 
            : job.tags?.includes('part-time') ? 'Part-time'
            : job.tags?.includes('contract') ? 'Contract'
            : 'Full-time',
        category: job.tags?.[0] || 'General',
        description: job.description,
        url: job.url,
        salary: job.salary || 'Not specified',
        createdAt: job.created_at,
        source: 'Arbeitnow',
        logo: job.company_logo,
        tags: job.tags || [],
      }));
      allJobs.push(...arbeitnowJobs);
    }

    // Fetch from Remotive (Remote jobs worldwide)
    const remotiveParams = new URLSearchParams();
    if (search) remotiveParams.append('search', search);
    if (category) remotiveParams.append('category', category);
    if (type) remotiveParams.append('job_type', type);
    
    const remotiveRes = await fetch(`${REMOTIVE_API}?${remotiveParams.toString()}&limit=50`);
    const remotiveData = await remotiveRes.json();
    
    if (remotiveData.jobs) {
      const remotiveJobs = remotiveData.jobs.map(job => ({
        id: `rm-${job.id}`,
        title: job.title,
        company: job.company_name,
        location: job.candidate_required_location || 'Remote',
        remote: true,
        type: job.job_type === 'full_time' ? 'Full-time'
            : job.job_type === 'part_time' ? 'Part-time'
            : job.job_type === 'contract' ? 'Contract'
            : job.job_type || 'Full-time',
        category: job.category || 'General',
        description: job.description,
        url: job.url,
        salary: job.salary || 'Not specified',
        createdAt: job.publication_date,
        source: 'Remotive',
        logo: job.company_logo,
        tags: job.tags || [],
      }));
      allJobs.push(...remotiveJobs);
    }

    // Filter by location if specified
    let filteredJobs = allJobs;
    if (location && location !== 'all') {
      if (location === 'remote') {
        filteredJobs = filteredJobs.filter(j => j.remote || j.location.toLowerCase().includes('remote'));
      } else {
        filteredJobs = filteredJobs.filter(j => 
          j.location.toLowerCase().includes(location.toLowerCase())
        );
      }
    }

    // Filter by type if specified
    if (type && type !== 'all') {
      filteredJobs = filteredJobs.filter(j => j.type.toLowerCase().includes(type.toLowerCase()));
    }

    // Remove duplicates by title + company
    const seen = new Set();
    filteredJobs = filteredJobs.filter(job => {
      const key = `${job.title.toLowerCase()}-${job.company.toLowerCase()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    // Sort by date (newest first)
    filteredJobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Pagination
    const perPage = 20;
    const totalPages = Math.ceil(filteredJobs.length / perPage);
    const start = (page - 1) * perPage;
    const paginatedJobs = filteredJobs.slice(start, start + perPage);

    return {
      jobs: paginatedJobs,
      total: filteredJobs.length,
      page,
      totalPages,
      hasMore: page < totalPages,
    };

  } catch (error) {
    console.error('Error fetching jobs:', error);
    return { jobs: [], total: 0, page: 1, totalPages: 0, hasMore: false };
  }
};

// Fetch single job details (we use the list data since APIs don't have single endpoint)
export const fetchJobById = async (jobId) => {
  const { jobs } = await fetchJobs({});
  return jobs.find(j => j.id === jobId) || null;
};

// Get available categories from Remotive
export const fetchCategories = async () => {
  try {
    const res = await fetch('https://remotive.com/api/remote-jobs/categories');
    const data = await res.json();
    return data.jobs.map(cat => ({
      id: cat.slug,
      name: cat.name,
    }));
  } catch {
    return [
      { id: 'software-development', name: 'Software Development' },
      { id: 'customer-support', name: 'Customer Support' },
      { id: 'design', name: 'Design' },
      { id: 'marketing', name: 'Marketing' },
      { id: 'sales', name: 'Sales' },
      { id: 'finance', name: 'Finance' },
      { id: 'hr', name: 'Human Resources' },
      { id: 'writing', name: 'Writing' },
    ];
  }
};

// Apply to job (opens external link)
export const applyToJob = (jobUrl) => {
  window.open(jobUrl, '_blank', 'noopener,noreferrer');
};