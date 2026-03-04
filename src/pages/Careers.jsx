import Layout from './layout';
import React, { useEffect, useState } from "react";
import {
    Briefcase,
    MapPin,
    Clock,
    ChevronRight,
    Search,
    AlertCircle,
    Loader,
    X,
    ArrowLeft,
    Building2,
    ArrowUpRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useGetJobs } from "../hook/useJobs";
import { useGetProfileData } from "../hook/useProfile";
import { data, useNavigate } from "react-router-dom";
import { JobsMatch } from '../api/jobs';
import { ApplyToApplication } from '../api/applications';
import { useGetAccessToken } from '../store/useAccessToken';
import JobDetailsPage from '../components/JobMore';
import Logo from '../../public/assets/logo/lds.jpeg';
import { brand } from "@/constants/brand";

// Assets
import heroBg from '../assets/hive/Header.png';
import honey from '../assets/hive/honey.png';

export function CareersPage() {
    const [query, setQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize] = useState(6);
    const [totalPages, setTotalPages] = useState(1);
    const { jobs, isLoading, error } = useGetJobs('hive');
    console.log("jobs debug:", { jobs, isLoading, error });
    const { profile } = useGetProfileData();
    const navigate = useNavigate();
    const { access } = useGetAccessToken();

    const [viewMode, setViewMode] = useState("list"); // "list" or "details"
    const [selectedJob, setSelectedJob] = useState(null);

    const [showMatchScore, setShowMatchScore] = useState(false);
    const [userMessage, setUserMessage] = useState("");
    const [animationProgress, setAnimationProgress] = useState(0);
    const [matchResult, setMatchResult] = useState(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isLoadingMatch, setIsLoadingMatch] = useState(false);

    const handleViewMoreClick = (job) => {
        setSelectedJob(job);
        setViewMode("details");
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleBackToList = () => {
        setViewMode("list");
        setSelectedJob(null);
        setMatchResult(null);
        setAnimationProgress(0);
    };

    const handleApplyClick = async () => {
        if (!access) {
            toast("Please log in to apply. Redirecting...", { icon: "🚪" });
            setTimeout(() => navigate("/login"), 1000);
            return;
        }

        if (!selectedJob) return;

        try {
            setIsLoadingMatch(true);
            const data = await JobsMatch(selectedJob.id);
            console.log("✅ API Response:", data);

            setMatchResult(data);
            setShowMatchScore(true);
            setIsAnimating(true);
        } catch (error) {
            console.error("❌ Match error:", error);
            setShowLottieAnimation(false);
            toast.error("Failed to calculate match score");
        } finally {
            setIsLoadingMatch(false);
        }
    };

    // Animate progress when modal opens
    useEffect(() => {
        if (isAnimating && matchResult?.technical_score?.totalScore !== undefined) {
            const targetScore = matchResult.technical_score.totalScore;
            console.log("🎯 Target score:", targetScore);

            setAnimationProgress(0);
            let progress = 0;

            const interval = setInterval(() => {
                progress += 2;

                if (progress >= targetScore) {
                    setAnimationProgress(targetScore);
                    clearInterval(interval);
                    setIsAnimating(false);
                } else {
                    setAnimationProgress(progress);
                }
            }, 30);

            return () => clearInterval(interval);
        }
    }, [isAnimating, matchResult]);

    const filteredJobs = React.useMemo(() => {
        if (!jobs || !Array.isArray(jobs)) {
            console.warn("Jobs is not an array:", jobs);
            return [];
        }

        return jobs.filter(
            (job) =>
                job?.title?.toLowerCase().includes(query.toLowerCase()) ||
                job?.description?.toLowerCase().includes(query.toLowerCase())
        );
    }, [jobs, query]);

    const paginatedJobs = React.useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        return filteredJobs.slice(startIndex, endIndex);
    }, [filteredJobs, currentPage, pageSize]);

    useEffect(() => {
        setTotalPages(Math.ceil(filteredJobs.length / pageSize));
    }, [filteredJobs, pageSize]);

    const handleSubmitApplication = async () => {
        if (!selectedJob) return;

        try {
            await ApplyToApplication(selectedJob.id, userMessage);
            setShowMatchScore(false);
            setUserMessage("");
            setMatchResult(null);
            setAnimationProgress(0);
            toast.success("Application sent successfully!");
            handleBackToList();
        } catch (error) {
            console.error("❌ Apply error:", error);
            toast.error("Failed to submit application");
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-[60vh] flex justify-center items-center">
                <Loader className="w-6 h-6 text-orange-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white font-[Montserrat]">
            {/* ========= Hero Section ========= */}
            <section
                className="relative flex items-start min-h-[50vh] sm:min-h-[60vh] bg-cover bg-center bg-no-repeat text-white px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-32"
                style={{ backgroundImage: `url(${heroBg})` }}
            >
                <div className="max-w-2xl">
                    <p className="text-sm sm:text-base text-gray-300 mb-2">We are Hiring</p>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                        Be part of our Mission
                    </h1>
                    <p className="text-sm sm:text-base text-gray-200 max-w-md">
                        We are looking for passionate people to join us on our mission.
                    </p>
                </div>
            </section>

            {/* ========= Honey Drip Image ========= */}
            <div className="w-full">
                <img
                    src={honey}
                    alt="Honey Drip"
                    className="w-full h-auto object-cover"
                />
            </div>

            {/* ========= Job Offers Section ========= */}
            <section className="py-12 sm:py-16 lg:py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Section Title */}
                    <h2 className="text-2xl sm:text-3xl font-bold text-center text-black mb-8 sm:mb-10">
                        Job offers from Hivexperience
                    </h2>

                    {/* Search Bar */}
                    <div className="flex items-center mb-6 relative max-w-md mx-auto">
                        <Search className="absolute left-3 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full pl-10 pr-4 py-2 sm:py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-200"
                            value={query}
                            onChange={(e) => {
                                setCurrentPage(1);
                                setQuery(e.target.value);
                            }}
                        />
                    </div>

                    {/* Filter Tabs */}
                    {/* <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
                        <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm">
                            <button className="text-orange-500 font-medium border-b-2 border-orange-500 pb-1">View all</button>
                            <button className="text-gray-500 hover:text-orange-500 transition">Design</button>
                            <button className="text-gray-500 hover:text-orange-500 transition">Product</button>
                            <button className="text-gray-500 hover:text-orange-500 transition">Software Engineering</button>
                        </div>
                        <select className="text-xs sm:text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none">
                            <option>Most recent</option>
                            <option>Oldest</option>
                        </select>
                    </div> */}
                    {viewMode === "list" && (
                        <>
                            {paginatedJobs.length === 0 ? (
                                <div className="text-center py-16 bg-gray-50 rounded-xl">
                                    <Briefcase className="w-12 h-12 mb-4 text-gray-300 mx-auto" />
                                    <p className="text-gray-500 font-medium mb-1">No job offers found</p>
                                    <p className="text-gray-400 text-sm">Try adjusting your search</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {paginatedJobs.map((job, idx) => (
                                        <motion.div
                                            key={job.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                                        >
                                            <div className="flex-1">
                                                <span className="text-xs text-orange-500 font-medium">Design</span>
                                                <h3 className="font-bold text-black text-base sm:text-lg">
                                                    {job.title}
                                                </h3>
                                                <p className="text-xs sm:text-sm text-gray-500 line-clamp-1">
                                                    {job.description}
                                                </p>
                                            </div>
                                            <button
                                                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition whitespace-nowrap"
                                                onClick={() => handleViewMoreClick(job)}
                                            >
                                                Apply
                                                <ArrowUpRight className="w-4 h-4" />
                                            </button>
                                        </motion.div>
                                    ))}
                                </div>
                            )}

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex items-center justify-between mt-8 sm:mt-10 text-sm">
                                    <button
                                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                        disabled={currentPage === 1}
                                        className="flex items-center gap-1 text-gray-500 hover:text-black disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <ArrowLeft className="w-4 h-4" />
                                        Previous
                                    </button>
                                    <div className="flex gap-1 sm:gap-2">
                                        {[...Array(totalPages)].map((_, i) => (
                                            <button
                                                key={i}
                                                onClick={() => setCurrentPage(i + 1)}
                                                className={`w-8 h-8 rounded-full text-sm transition ${currentPage === i + 1
                                                    ? "bg-orange-500 text-white"
                                                    : "text-gray-500 hover:bg-gray-100"
                                                    }`}
                                            >
                                                {i + 1}
                                            </button>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                        disabled={currentPage === totalPages}
                                        className="flex items-center gap-1 text-gray-500 hover:text-black disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Next
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>

            {/* Job Details View */}
            {viewMode === "details" && selectedJob && (
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-7xl mx-auto px-4 py-10"
                >
                    {/* Back Button */}
                    <button
                        onClick={handleBackToList}
                        className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900 transition"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span className="font-medium">Back to Jobs</span>
                    </button>

                    {/* Company Header */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6 flex items-center gap-4">
                        <img
                            src={Logo}
                            alt="Leadex Digital Studio"
                            className="w-20 h-20 rounded-lg object-cover border"
                            style={{ borderColor: brand.gray[200] }}
                        />
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Leadex Digital Studio</h3>
                            <p className="text-sm text-gray-600">Technology & Digital Solutions</p>
                        </div>
                    </div>

                    {/* Job Details */}
                    <JobDetailsPage
                        jobData={{
                            title: selectedJob.title,
                            location: selectedJob.location || "Marrakech, Morocco",
                            jobType: selectedJob.job_type || "Full Time",
                            datePosted: selectedJob.created_at || "Recently posted",
                            experience: selectedJob.experience || "Not specified",
                            workingHours: selectedJob.working_hours || "Not specified",
                            workingDays: selectedJob.working_days || "Not specified",
                            whoWeAreLookingFor: selectedJob.description,
                            whatYouWillBeDoing: selectedJob.responsibilities,
                            itsPlusIfYou: selectedJob.nice_to_have,
                            educationalRequirement: selectedJob.education,
                            salary: selectedJob.salary,
                        }}
                        onApplyClick={handleApplyClick}
                        isLoadingMatch={isLoadingMatch}
                    />
                </motion.div>
            )}

            {/* Matching Score Modal (Popup Only) */}
            <AnimatePresence>
                {showMatchScore && matchResult && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 px-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            transition={{ type: "spring", stiffness: 120 }}
                            className="bg-white p-8 rounded-xl shadow-xl max-w-md w-full text-center relative"
                        >
                            <button
                                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                                onClick={() => {
                                    setShowMatchScore(false);
                                    setAnimationProgress(0);
                                    setIsAnimating(false);
                                }}
                                aria-label="Close modal"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <h3 className="text-lg font-bold text-gray-900 mb-4">Matching Result</h3>

                            <div className="relative w-40 h-40 mx-auto mb-4">
                                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                                    <circle
                                        cx="60"
                                        cy="60"
                                        r="54"
                                        stroke="#E5E7EB"
                                        strokeWidth="10"
                                        fill="transparent"
                                    />
                                    <circle
                                        cx="60"
                                        cy="60"
                                        r="54"
                                        stroke={brand.primary.base}
                                        strokeWidth="10"
                                        strokeDasharray="339"
                                        strokeDashoffset={339 - (339 * animationProgress) / 100}
                                        strokeLinecap="round"
                                        fill="transparent"
                                        style={{ transition: 'stroke-dashoffset 0.3s ease' }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-3xl font-bold text-orange-500">
                                        {Math.round(animationProgress)}%
                                    </span>
                                </div>
                            </div>

                            <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                                {matchResult.ai_reasoning.reasoning || "No reasoning provided"}
                            </p>

                            <textarea
                                className="w-full p-3 border border-gray-300 rounded-md mb-4 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-orange-200"
                                rows={4}
                                placeholder="Write your application message..."
                                value={userMessage}
                                onChange={(e) => setUserMessage(e.target.value)}
                            />

                            <button
                                onClick={handleSubmitApplication}
                                className="w-full px-6 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition"
                            >
                                Apply
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function Careers() {
    return (
        <Layout>
            <CareersPage />
        </Layout>
    );
}
