import React from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from '../utils/dateFormat';

// Generate consistent color from company name
const getAvatarColor = (name) => {
  const colors = [
    'bg-green-500', 'bg-blue-500', 'bg-purple-500', 'bg-orange-500',
    'bg-pink-500', 'bg-teal-500', 'bg-indigo-500', 'bg-red-500',
    'bg-cyan-500', 'bg-yellow-500', 'bg-lime-500', 'bg-fuchsia-500',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

const JobCard = ({ job }) => {
  const timeAgo = formatDistanceToNow(job.createdAt);
  const colorClass = getAvatarColor(job.company || 'J');
  const initial = (job.company || 'J').charAt(0).toUpperCase();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 p-6">
      <div className="flex items-start gap-4">

        {/* Company Avatar (No Image) */}
        <div className={`flex-shrink-0 w-12 h-12 ${colorClass} rounded-xl flex items-center justify-center`}>
          <span className="text-white font-bold text-lg">{initial}</span>
        </div>

        {/* Job Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Link
                to={`/jobs/${job.id}`}
                className="text-lg font-semibold text-gray-900 hover:text-indigo-600 transition truncate block"
              >
                {job.title}
              </Link>
              <p className="text-sm text-gray-600 mt-1 truncate">{job.company}</p>
            </div>
            <span className="text-xs text-gray-400 whitespace-nowrap flex-shrink-0">{timeAgo}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="inline-flex items-center gap-1 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {job.location}
            </span>

            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
              {job.type}
            </span>

            {job.remote && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
                Remote
              </span>
            )}

            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
              {job.source}
            </span>
          </div>

          {job.tags && job.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {job.tags.slice(0, 4).map((tag, idx) => (
                <span key={idx} className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
              {job.tags.length > 4 && (
                <span className="text-xs text-gray-400">+{job.tags.length - 4} more</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
        <span className="text-sm text-gray-500">{job.salary}</span>
        <div className="flex items-center gap-4">
          <Link
            to={`/jobs/${job.id}`}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            View Details
          </Link>
          <button
            onClick={(e) => {
              e.stopPropagation();
              window.open(job.url, '_blank', 'noopener,noreferrer');
            }}
            className="inline-flex items-center px-5 py-1.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 transition"
          >
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;