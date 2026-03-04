import React from 'react';

const JobCard = ({ job, onClick }) => (
    <div
        onClick={() => onClick(job)}
        className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-white/30 transition-all cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
    >
        <div>
            <span className="text-xs font-medium text-gray-400 mb-1 block uppercase tracking-wider">{job.category}</span>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{job.role}</h3>
            <p className="text-sm text-gray-500 line-clamp-2">{job.description}</p>
        </div>
        <div className="flex items-center gap-2 text-white group-hover:text-blue-400 transition-colors whitespace-nowrap">
            <span className="text-sm font-medium">Apply</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                <path d="M1 11L11 1M11 1H1M11 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
    </div>
);

export default JobCard;
