import React, { useState, useEffect } from "react";

const UserTypeSelection = ({ onSelect, onClose }) => {
    const [RecruiterHover, setRecruiterHover] = useState(false);
    const [CandidateHover, setCandidateHover] = useState(false);

    // Handle escape key press
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && onClose) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    return (
        <div className="bg-gradient-to-br from-primary-500/10 to-primary-500/5 rounded-2xl p-8 flex flex-col justify-center items-center text-center gap-8 z-10 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* Logo */}
            <h1 className="text-3xl font-medium mb-2 font-[Audiowide] tracking-wide">
                <span className="text-secondary-900">Hive</span>
                <span className="text-primary-500">X</span>
                <span className="text-secondary-900">perience</span>
            </h1>

            {/* Title */}
            <div className="mb-6">
                <h2 className="text-2xl font-semibold text-[#1F2A44] font-[Montserrat] mb-3">
                    Tell us who you are
                </h2>
                <p className="text-gray-600 font-[Montserrat] text-sm max-w-md mx-auto">
                    Choose your role to get started on your journey
                </p>
                <div className="w-12 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-900 mx-auto mt-3 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-2xl">
                {/* Recruiter Card - EXACT original animations preserved */}
                <div
                    onClick={() => onSelect("client")}
                    onMouseEnter={() => setRecruiterHover(true)}
                    onMouseLeave={() => setRecruiterHover(false)}
                    className="relative min-h-[200px] bg-white hover:bg-primary-500 rounded-xl p-6 shadow-lg cursor-pointer hover:shadow-xl transition-all duration-600 overflow-hidden group"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            onSelect("client");
                        }
                    }}
                    aria-label="Select Recruiter role"
                >
                    <img
                        src='/herosection/hon2.webp'
                        alt="Decorative background"
                        className={`absolute z-0 ${RecruiterHover ? '-top-1 -left-1' : '-top-50 -left-50'} object-cover opacity-70
                            transition-all duration-600 rounded-lg`}
                    />
                    <div className='absolute left-0 right-0 mx-auto z-1 flex flex-col items-center justify-center h-full'>
                        <img
                            src="/herosection/Recruiter.png"
                            alt="Recruiter"
                            className={`mx-auto w-24 h-24 transform ${RecruiterHover ? 'scale-125' : 'scale-100'} object-contain z-10 transition-all duration-600 filter drop-shadow-lg`}
                            loading="lazy"
                        />
                        <p className={`mt-4 font-semibold font-[Montserrat] ${RecruiterHover ? 'text-md text-white' : 'text-xs text-gray-800'} transition-all duration-400`}>
                            Client
                        </p>
                    </div>
                </div>

                {/* Candidate Card - EXACT original animations preserved */}
                <div
                    onClick={() => onSelect("candidate")}
                    onMouseEnter={() => setCandidateHover(true)}
                    onMouseLeave={() => setCandidateHover(false)}
                    className="relative min-h-[200px] bg-white hover:bg-primary-500 rounded-xl p-6 shadow-lg cursor-pointer hover:shadow-xl transition-all duration-600 overflow-hidden group"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            onSelect("candidate");
                        }
                    }}
                    aria-label="Select Job Seeker role"
                >
                    <img
                        src='/herosection/hon.webp'
                        alt="Decorative background"
                        className={`absolute z-0 ${CandidateHover ? '-top-1 left-1' : '-top-50 left-50'} object-cover opacity-70
                            transition-all duration-600 rounded-lg`}
                    />
                    <div className='absolute left-0 right-0 mx-auto z-1 flex flex-col items-center justify-center h-full'>
                        <img
                            src="/herosection/Seeker.png"
                            alt="Job Seeker"
                            className={`mx-auto w-24 h-24 transform ${CandidateHover ? 'scale-125' : 'scale-100'} object-contain z-10 transition-all duration-600 filter drop-shadow-lg`}
                        />
                        <p className={`mt-4 font-semibold font-[Montserrat] ${CandidateHover ? 'text-md text-white' : 'text-xs text-gray-800'} transition-all duration-400`}>
                            Candidate
                        </p>
                    </div>
                </div>
            </div>

            {/* Enhanced Footer */}
            <div className="mt-6 space-y-2">
                <p className="text-xs text-gray-500 font-[Montserrat]">
                    You can change this later in your profile settings
                </p>
            </div>
        </div>
    );
};

export default UserTypeSelection;