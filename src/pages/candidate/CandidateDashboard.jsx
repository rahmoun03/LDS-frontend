import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    Briefcase,
    TrendingUp,
    Clock,
    CheckCircle,
    Target,
    Sparkles,
    ArrowRight,
    ChevronRight,
    FileText,
    Heart,
    AlertCircle,
    Users,
    Calendar,
    MapPin,
    Building2,
    Languages as LanguagesIcon
} from 'lucide-react';
import WelcomeBanner from '../../components/dashboard/WelcomeBanner';
import RecommendedJobs from '../../components/dashboard/RecommendedJobs';
import { useGetApplications } from '../../hook/useApplication';
import { useGetJobs } from '../../hook/useJobs';
import Logo from '../../../public/assets/logo/lds.jpeg';
import toast from 'react-hot-toast';
import { candidateMe } from '../../api/candidate';

// Brand tokens
import { brand } from "@/constants/brand";

const CandidateDashboard = () => {
    const navigate = useNavigate();
    const { applications, isLoading: appsLoading } = useGetApplications();
    const { jobs, isLoading: jobsLoading } = useGetJobs();

    // State for candidateMe data
    const [candidateData, setCandidateData] = useState(null);
    const [isLoadingCandidate, setIsLoadingCandidate] = useState(true);

    // Fetch candidateMe data
    useEffect(() => {
        const fetchCandidateData = async () => {
            try {
                setIsLoadingCandidate(true);
                const response = await candidateMe();
                console.log('Candidate Data:', response);
                if (response?.success && response?.data) {
                    setCandidateData(response.data);
                }
            } catch (error) {
                console.error('Error fetching candidate data:', error);
                toast.error('Failed to load profile data');
            } finally {
                setIsLoadingCandidate(false);
            }
        };

        fetchCandidateData();
    }, []);

    // Extract data from candidateMe structure
    const userData = candidateData?.user || {};
    const resumeData = candidateData?.resume || {};
    const candidateInfo = candidateData || {};

    // Profile checks
    const isVerified = userData?.verification_status === 'verified';
    const hasAvatar = !!userData?.avatar;
    const hasBio = !!candidateInfo?.bio;
    const hasPhone = !!(candidateInfo?.phone_number || userData?.phone_number);
    const hasLocation = !!candidateInfo?.location;

    // Resume checks
    const hasSkills = resumeData?.skills?.length > 0;
    const hasExperience = resumeData?.experiences?.length > 0;
    const hasEducation = resumeData?.educations?.length > 0;
    const hasLanguages = resumeData?.languages?.length > 0;
    const hasRoles = resumeData?.roles?.length > 0;

    // Calculate profile completion
    const calculateProfileCompletion = () => {
        if (!candidateData) return 0;

        let completed = 0;
        let total = 10;

        const checks = [
            userData?.first_name,
            userData?.last_name,
            userData?.email,
            hasAvatar,
            hasBio,
            hasPhone,
            hasLocation,
            hasSkills,
            hasExperience,
            hasEducation,
        ];

        checks.forEach(check => {
            if (check) completed++;
        });

        return Math.round((completed / total) * 100);
    };

    const profileCompletion = calculateProfileCompletion();

    // Calculate application stats
    const applicationStats = {
        total: applications?.length || 0,
        pending: applications?.filter(app => app.status?.toLowerCase() === 'pending')?.length || 0,
        underReview: applications?.filter(app => app.status?.toLowerCase() === 'under_review' || app.status?.toLowerCase() === 'underreview')?.length || 0,
        interview: applications?.filter(app => app.status?.toLowerCase() === 'interview' || app.status?.toLowerCase() === 'scheduled')?.length || 0,
        accepted: applications?.filter(app => app.status?.toLowerCase() === 'accepted' || app.status?.toLowerCase() === 'offered')?.length || 0,
        rejected: applications?.filter(app => app.status?.toLowerCase() === 'rejected')?.length || 0,
    };

    const statsCards = [
        {
            id: 1,
            label: 'Total Applications',
            value: applicationStats.total,
            icon: Briefcase,
            color: brand.primary.base,
            bgColor: brand.primary.light,
            trend: `${jobs?.length || 0} matching jobs`,
            onClick: () => navigate('/candidate/applications')
        },
        {
            id: 2,
            label: 'Under Review',
            value: applicationStats.underReview,
            icon: Clock,
            color: '#F59E0B',
            bgColor: '#FEF3C7',
            trend: applicationStats.pending > 0 ? `${applicationStats.pending} pending` : 'No pending',
            onClick: () => navigate('/candidate/applications')
        },
        {
            id: 3,
            label: 'Interviews',
            value: applicationStats.interview,
            icon: Target,
            color: '#3B82F6',
            bgColor: brand.blue.pill,
            trend: applicationStats.interview > 0 ? 'Action needed' : 'None scheduled',
            onClick: () => navigate('/candidate/applications')
        },
        {
            id: 4,
            label: 'Accepted',
            value: applicationStats.accepted,
            icon: CheckCircle,
            color: '#10B981',
            bgColor: '#D1FAE5',
            trend: applicationStats.rejected > 0 ? `${applicationStats.rejected} rejected` : 'Good progress!',
            onClick: () => navigate('/candidate/applications')
        },
    ];

    return (
        <div className="relative w-full mx-auto px-6 py-6 font-[Montserrat]">
            <div className='w-full mx-auto space-y-6 pb-22'>
                {/* Welcome Banner */}
                <WelcomeBanner />

                {/* Verification Alert */}
                {!isVerified && !isLoadingCandidate && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3"
                    >
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                            <h4 className="font-semibold text-yellow-900 mb-1">Account Not Verified</h4>
                            <p className="text-sm text-yellow-800 mb-3">
                                Complete your profile verification to unlock all features and increase your visibility to employers.
                            </p>
                            <button
                                onClick={() => navigate('/candidate/profile')}
                                className="px-4 py-2 bg-yellow-600 text-white rounded-lg text-sm font-medium hover:bg-yellow-700 transition-colors"
                            >
                                Complete Verification
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {statsCards.map((stat, idx) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            onClick={stat.onClick}
                            className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-all cursor-pointer"
                            style={{ borderColor: brand.gray[200] }}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div
                                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                                    style={{ backgroundColor: stat.bgColor }}
                                >
                                    <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                                </div>
                                {stat.value > 0 && (
                                    <div className="flex items-center gap-1">
                                        <TrendingUp className="w-4 h-4 text-green-500" />
                                    </div>
                                )}
                            </div>

                            <h3 className="text-3xl font-bold text-gray-900 mb-1">
                                {appsLoading ? '...' : stat.value}
                            </h3>

                            <p className="text-sm text-gray-600 mb-2">{stat.label}</p>

                            <div className="flex items-center gap-2">
                                <span className="text-xs font-medium text-gray-500">
                                    {stat.trend}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Applications - Takes 2 columns */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-6"
                        style={{ borderColor: brand.gray[200] }}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                                    style={{ backgroundColor: brand.blue.pill }}
                                >
                                    <Clock className="w-5 h-5" style={{ color: brand.blue.text }} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">Recent Applications</h3>
                                    <p className="text-sm text-gray-500">Track your latest submissions</p>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate('/candidate/applications')}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                                style={{
                                    color: brand.primary.base,
                                    backgroundColor: brand.primary.light
                                }}
                            >
                                View All
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>

                        {appsLoading ? (
                            <div className="flex items-center justify-center py-8">
                                <div
                                    className="animate-spin rounded-full h-8 w-8 border-b-2"
                                    style={{ borderColor: brand.primary.base }}
                                />
                            </div>
                        ) : applications?.length > 0 ? (
                            <div className="space-y-3">
                                {applications?.slice(0, 4).reverse().map((app, idx) => (
                                    <motion.div
                                        key={app.id || idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.6 + idx * 0.1 }}
                                        onClick={() => navigate('/candidate/applications')}
                                        className="flex items-center justify-between p-4 rounded-lg border hover:shadow-sm transition-all cursor-pointer group"
                                        style={{ borderColor: brand.gray[200] }}
                                    >
                                        <div className="flex items-center gap-4 flex-1">
                                            <img
                                                src={Logo}
                                                alt="Company"
                                                className="w-12 h-12 rounded-lg object-cover border"
                                                style={{ borderColor: brand.gray[200] }}
                                            />
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-semibold text-gray-900 truncate group-hover:text-primary-500 transition-colors">
                                                    {app.job_title || app.title || 'Position'}
                                                </h4>
                                                <div className="flex items-center gap-3 mt-1">
                                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                                        <Building2 className="w-3 h-3" />
                                                        <span>Leadex Digital Studio</span>
                                                    </div>
                                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                                        <Calendar className="w-3 h-3" />
                                                        <span>{app.applied_at ? new Date(app.applied_at).toLocaleDateString() : 'Recent'}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <span
                                                className="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
                                                style={{
                                                    backgroundColor:
                                                        app.status?.toLowerCase() === 'pending' || app.status?.toLowerCase() === 'under_review' ? '#FEF3C7' :
                                                            app.status?.toLowerCase() === 'interview' || app.status?.toLowerCase() === 'scheduled' ? brand.blue.pill :
                                                                app.status?.toLowerCase() === 'accepted' || app.status?.toLowerCase() === 'offered' ? '#D1FAE5' :
                                                                    app.status?.toLowerCase() === 'rejected' ? '#FEE2E2' :
                                                                        '#F3F4F6',
                                                    color:
                                                        app.status?.toLowerCase() === 'pending' || app.status?.toLowerCase() === 'under_review' ? '#F59E0B' :
                                                            app.status?.toLowerCase() === 'interview' || app.status?.toLowerCase() === 'scheduled' ? brand.blue.text :
                                                                app.status?.toLowerCase() === 'accepted' || app.status?.toLowerCase() === 'offered' ? '#10B981' :
                                                                    app.status?.toLowerCase() === 'rejected' ? '#EF4444' :
                                                                        '#6B7280'
                                                }}
                                            >
                                                {app.status?.replace('_', ' ') || 'Pending'}
                                            </span>
                                            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                                <p className="text-gray-600 font-medium mb-1">No applications yet</p>
                                <p className="text-sm text-gray-400 mb-4">Start applying to jobs to see them here!</p>
                                <button
                                    onClick={() => navigate('/candidate/dashboard')}
                                    className="px-6 py-2 rounded-lg text-white font-semibold text-sm transition-all hover:shadow-md"
                                    style={{ backgroundColor: brand.primary.base }}
                                >
                                    Browse Jobs
                                </button>
                            </div>
                        )}
                    </motion.div>

                    {/* Profile Status Card - Takes 1 column */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="bg-white rounded-xl shadow-sm border p-6"
                        style={{ borderColor: brand.gray[200] }}
                    >
                        <div className="flex items-start gap-3 mb-4">
                            <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: brand.primary.light }}
                            >
                                <Users className="w-5 h-5" style={{ color: brand.primary.base }} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">Profile Status</h3>
                                <p className="text-sm text-gray-500">Complete to get hired faster</p>
                            </div>
                        </div>

                        {/* Profile Completion Progress */}
                        <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-2">
                                <span className="font-medium text-gray-700">Profile Strength</span>
                                <span className="font-bold" style={{ color: brand.primary.base }}>
                                    {isLoadingCandidate ? '...' : `${profileCompletion}%`}
                                </span>
                            </div>
                            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${profileCompletion}%` }}
                                    transition={{ duration: 1, delay: 0.8 }}
                                    className="h-full rounded-full"
                                    style={{
                                        backgroundColor: profileCompletion >= 80 ? '#10B981' :
                                            profileCompletion >= 50 ? brand.primary.base : '#F59E0B'
                                    }}
                                />
                            </div>
                        </div>

                        {/* Profile Checklist */}
                        <div className="space-y-3 mb-4">
                            {/* Basic Info */}
                            <div className="flex items-center gap-3">
                                {hasAvatar ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                ) : (
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                )}
                                <span className={`text-sm ${hasAvatar ? 'text-gray-600 line-through' : 'text-gray-900 font-medium'}`}>
                                    Add profile photo
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                {hasBio ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                ) : (
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                )}
                                <span className={`text-sm ${hasBio ? 'text-gray-600 line-through' : 'text-gray-900 font-medium'}`}>
                                    Write professional bio
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                {hasPhone ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                ) : (
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                )}
                                <span className={`text-sm ${hasPhone ? 'text-gray-600 line-through' : 'text-gray-900 font-medium'}`}>
                                    Add phone number
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                {hasLocation ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                ) : (
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                )}
                                <span className={`text-sm ${hasLocation ? 'text-gray-600 line-through' : 'text-gray-900 font-medium'}`}>
                                    Set location
                                </span>
                            </div>

                            {/* Divider */}
                            <div className="border-t border-gray-200 my-2" />

                            {/* Resume Info */}
                            <div className="flex items-center gap-3">
                                {hasSkills ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                ) : (
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                )}
                                <span className={`text-sm ${hasSkills ? 'text-gray-600' : 'text-gray-900 font-medium'}`}>
                                    Skills {hasSkills && `(${resumeData?.skills?.length})`}
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                {hasExperience ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                ) : (
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                )}
                                <span className={`text-sm ${hasExperience ? 'text-gray-600' : 'text-gray-900 font-medium'}`}>
                                    Work experience {hasExperience && `(${resumeData?.experiences?.length})`}
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                {hasEducation ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                ) : (
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                )}
                                <span className={`text-sm ${hasEducation ? 'text-gray-600' : 'text-gray-900 font-medium'}`}>
                                    Education {hasEducation && `(${resumeData?.educations?.length})`}
                                </span>
                            </div>

                            <div className="flex items-center gap-3">
                                {hasLanguages ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                ) : (
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                )}
                                <span className={`text-sm ${hasLanguages ? 'text-gray-600' : 'text-gray-900 font-medium'}`}>
                                    Languages {hasLanguages && `(${resumeData?.languages?.length})`}
                                </span>
                            </div>

                            {/* Divider */}
                            <div className="border-t border-gray-200 my-2" />

                            {/* Verification */}
                            <div className="flex items-center gap-3">
                                {isVerified ? (
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                ) : (
                                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                )}
                                <span className={`text-sm ${isVerified ? 'text-gray-600' : 'text-gray-900 font-medium'}`}>
                                    Account verified
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate('/candidate/profile')}
                            className="w-full px-6 py-2.5 rounded-lg text-white font-semibold text-sm transition-all hover:shadow-md"
                            style={{ backgroundColor: brand.primary.base }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = brand.primary.hover}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = brand.primary.base}
                        >
                            {profileCompletion < 100 ? 'Complete Profile' : 'View Profile'}
                        </button>
                    </motion.div>
                </div>

                {/* Recommended/Matching Jobs */}
                <RecommendedJobs />
            </div>
        </div>
    );
};

export default CandidateDashboard;
