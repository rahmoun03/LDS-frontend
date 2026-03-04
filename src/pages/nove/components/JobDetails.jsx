import React, { useState } from 'react';
import Img00 from '../assets/img00.png';
import ApplyModal from './ApplyModal';

const InfoRow = ({ icon, label, value }) => (
    <div className="flex items-start gap-4 mb-6">
        <div className="p-2 bg-white/5 rounded-full mt-1">
            {icon}
        </div>
        <div>
            <h4 className="text-sm font-bold text-white block mb-0.5">{label}</h4>
            <span className="text-sm text-gray-400">{value}</span>
        </div>
    </div>
);

const JobDetails = ({ job, onBack }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="min-h-screen text-white font-sans animate-fadeIn">
            {/* Modal */}
            <ApplyModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                jobTitle={job.role}
            />

            {/* Hero Section */}
            <div className="relative h-[40vh] min-h-[300px] w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                <img
                    src={Img00}
                    alt="Hero"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-20 lg:px-32">
                    <div className="max-w-4xl">
                        <span className="text-sm font-medium tracking-wider mb-2 block text-white/90">We are Hiring</span>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                            Be part of our Mission
                        </h1>
                        <p className="text-base text-white/80 max-w-xl">
                            We are looking for passionate people to join us on our mission
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 md:px-8 py-12">
                <button
                    onClick={onBack}
                    className="mb-8 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Back to all jobs
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-8">{job.role}</h2>

                            <div className="space-y-6">
                                <h3 className="text-xl font-bold border-b border-white/10 pb-2">Who are we looking for</h3>
                                <div className="space-y-4 text-gray-400 leading-relaxed text-sm md:text-base">
                                    {job.whoWeLookingFor.map((para, idx) => (
                                        <p key={idx}>{para}</p>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-xl font-bold border-b border-white/10 pb-2">What you will be doing</h3>
                            <ul className="list-disc pl-5 space-y-2 text-gray-400 text-sm md:text-base">
                                {job.whatYouWillDoing.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        {job.itsAPlus && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold border-b border-white/10 pb-2">Its a plus if you</h3>
                                <ul className="list-disc pl-5 space-y-2 text-gray-400 text-sm md:text-base">
                                    {job.itsAPlus.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {job.educationalRequirement && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold border-b border-white/10 pb-2">Educational requirement</h3>
                                <ul className="list-disc pl-5 space-y-2 text-gray-400 text-sm md:text-base">
                                    {job.educationalRequirement.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {job.salary && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold border-b border-white/10 pb-2">Salary</h3>
                                <p className="text-gray-400 text-sm md:text-base">{job.salary}</p>
                            </div>
                        )}

                        {job.workingHours && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold border-b border-white/10 pb-2">Working Hours</h3>
                                <p className="text-gray-400 text-sm md:text-base">{job.workingHours}</p>
                            </div>
                        )}

                        {job.workingDays && (
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold border-b border-white/10 pb-2">Working Days</h3>
                                <p className="text-gray-400 text-sm md:text-base">{job.workingDays}</p>
                            </div>
                        )}

                        <div className="pt-8">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="w-full md:w-auto bg-white text-black font-bold py-3 px-8 rounded-lg hover:bg-gray-200 transition-colors uppercase tracking-wide"
                            >
                                Apply Now
                            </button>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-8">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="w-full bg-white text-black font-bold py-3.5 rounded-lg hover:bg-gray-200 transition-colors uppercase tracking-wide shadow-lg"
                            >
                                Apply Now
                            </button>

                            <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                                <h3 className="text-lg font-bold mb-6">Job Summary</h3>

                                <InfoRow
                                    icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>}
                                    label="Location"
                                    value={job.location}
                                />
                                <InfoRow
                                    icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>}
                                    label="Job Type"
                                    value={job.type}
                                />
                                <InfoRow
                                    icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>}
                                    label="Date posted"
                                    value={job.datePosted}
                                />
                                <InfoRow
                                    icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>}
                                    label="Experience"
                                    value={job.experience}
                                />
                                <InfoRow
                                    icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>}
                                    label="Working Hours"
                                    value={job.workingHours}
                                />
                                <InfoRow
                                    icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>}
                                    label="Working Days"
                                    value={job.workingDays}
                                />

                                <button className="text-gray-400 hover:text-white text-sm font-medium pt-4 underline underline-offset-4 transition-colors">
                                    View all job
                                </button>
                            </div>

                            <div className="pt-4">
                                <span className="text-gray-500 text-sm block mb-3">Share this job</span>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4].map((i) => (
                                        <button key={i} className="w-8 h-8 rounded border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-all">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetails;
