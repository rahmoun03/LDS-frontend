import { ArrowRight, Bookmark, Clock10, MoveUpRight, Plus, Trash, Users } from 'lucide-react'
import React, { use, useState } from 'react'
import toast from 'react-hot-toast';
import { useGetSavedProfile, useDeleteSavedProfile } from '../../hook/useSavedProfile'
import { GetsavedProfile } from '../../api/savedProfile'
import { ResumeProfile } from './ResumeProfile'
import { getResumById } from '../../api/resume'



const CircularProgress = ({ percentage }) => {
    const circumference = 2 * Math.PI * 40;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative w-26 h-26 flex justify-center items-center">
            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="#e5e7eb" strokeWidth="8" fill="transparent" />
                <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#2563eb"
                    strokeWidth="8"
                    fill="transparent"
                    strokeLinecap="round"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-1000 ease-out"
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-[8px] text-gray-500">MATCHING</div>
                    <div className="text-md font-semibold text-gray-900">{percentage}%</div>
                </div>
            </div>
        </div>
    );
};

// Row layout with delete icon + empty state when no data
export const CartProfile = () => {
    const { likedProfile } = useGetSavedProfile();
    const { mutate: DeleteProfile } = useDeleteSavedProfile();
    const [isResume, setIsResume] = useState(false)
    const [ResumeData, setResumeData] = useState();

    const handelShowResume = async (id) => {
        const res = await getResumById(id);
        setResumeData(res);
        setIsResume(true)
    }
    const handleDelete = (id) => {
        DeleteProfile(id);
        toast.success("🎉 Profile Delete successfully!");
    };

    const items = likedProfile?.data ?? [];

    // Empty state
    if (!items.length) {
        return (
            <div className="w-full">
                <div className="bg-white rounded-md shadow-lg border-1 border-gray-200">
                    <div className="p-10 flex flex-col items-center justify-center text-center">
                        <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                            <Clock10 className="w-7 h-7 text-primary-500" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-1">No Likes profiles yet</h3>
                        <p className="text-sm text-gray-500">
                            Likes profiles will appear here once profiles are added to favorites.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // List view
    return (
        <div className="w-full">
            <div className="bg-white rounded-md shadow-lg border-1 border-gray-200">
                <div className="divide-y divide-gray-200">
                    {items?.map((candidate) => (
                        <div
                            key={candidate.id}
                            className="p-6 transition-all duration-300 hover:shadow-xl"
                        >
                            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                {/* Left: Name, role, skills */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between md:justify-start md:gap-3">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900 mb-1">
                                                {candidate?.candidate_resume?.candidate_first_name}
                                            </h3>
                                            {candidate.candidate_resume.roles?.slice(0, 1).map((role, idx) => (
                                                <p key={idx} className="text-gray-600">{role.name}</p>
                                            ))}
                                        </div>
                                        {/* Delete icon on small screens */}
                                        <button
                                            onClick={() => handleDelete(candidate.candidate_resume.candidate_id)}
                                            className="md:hidden p-2 rounded-lg hover:bg-gray-50 transition-colors"
                                            aria-label="Delete saved profile"
                                        >
                                            <Trash />
                                        </button>
                                    </div>

                                    {/* Skills */}
                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {candidate.candidate_resume.skills?.slice(0, 6)?.map((skill, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 bg-gray-800 text-white text-xs rounded-full font-medium"
                                            >
                                                {skill.name}
                                            </span>
                                        ))}
                                        {candidate.candidate_resume.skills &&
                                            candidate.candidate_resume.skills.length > 6 && (
                                                <p>+{candidate.candidate_resume.skills.length - 6}</p>
                                            )}
                                    </div>
                                </div>

                                {/* Middle: Experience */}
                                <div className="text-2xl font-bold text-gray-700 shrink-0 md:px-6">
                                    {candidate.candidate_resume.role_experience}years
                                </div>

                                {/* Right: Match score + actions */}
                                <div className="flex items-center gap-4 shrink-0">
                                    <CircularProgress percentage={(candidate.total_score * 100).toFixed()} />
                                    <button
                                        onClick={() => handelShowResume(candidate.candidate_resume.id)}
                                        className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 px-5 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer">
                                        Check profile
                                        <ArrowRight className="w-4 h-4 -rotate-45" />
                                    </button>
                                    {/* Delete icon on md+ screens */}
                                    <button
                                        onClick={() => handleDelete(candidate.candidate_resume.candidate_id)}
                                        className="hidden md:block p-2 rounded-lg hover:bg-gray-50 transition-colors"
                                        aria-label="Delete saved profile"
                                    >
                                        <Trash />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {isResume && <ResumeProfile setIsResume={setIsResume} resumeData={ResumeData} />}
        </div>
    )
}

export const SavedProfile = () => {
    return (
        <div className='bg-gray-200 flex flex-col w-full'>
            <div className='p-5 flex flex-col gap-3 pb-22'>
                <div className='bg-white p-4 flex flex-col gap-4 rounded-md'>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                            <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">Profile Matches</h2>
                            <p className="text-sm text-gray-500">Find the perfect match for your request</p>
                        </div>
                    </div>
                    <CartProfile />
                </div>
            </div>
        </div>
    )
}
