import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bookmark,
  Briefcase,
  CircleOff,
  MapPin,
  DollarSign,
  Clock,
  TrendingUp,
  Building2,
  ChevronRight,
  ArrowLeft,
  Loader,
  CheckCircle,
  Star,
  Filter,
  ArrowUpDown,
  ExternalLink
} from 'lucide-react';
import { savedJob, MtachingOffers } from '../../api/jobs';
import toast from 'react-hot-toast';
import { useApplyToApplication } from '../../hook/useApplication';
import Logo from '../../../public/assets/logo/lds.jpeg';
import { useQueryClient } from '@tanstack/react-query';
import JobDetailsPage from '../JobMore';
// Brand tokens
import { brand } from "@/constants/brand";

const RecommendedJobs = () => {
  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState(new Set());
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [candidateSummary, setCandidateSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const applyMutation = useApplyToApplication();
  const queryClient = useQueryClient();

  const [viewMode, setViewMode] = useState("list"); // "list" or "details"
  const [selectedJob, setSelectedJob] = useState(null);
  const [isApplying, setIsApplying] = useState(false);

  const handleViewMore = (jobItem) => {
    setSelectedJob(jobItem);
    setViewMode("details");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchMatchingJobs = async () => {
      try {
        setIsLoading(true);
        const data = await MtachingOffers();
        console.log('Matching jobs data:', data);
        if (data.success) {
          setRecommendedJobs(data.recommended_jobs || []);
          setCandidateSummary(data.candidate_summary || null);
        }
      } catch (error) {
        console.error('Error fetching matching jobs:', error);
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMatchingJobs();
  }, []);

  const handleBackToList = () => {
    setViewMode("list");
    setSelectedJob(null);
  };

  const handleApplyClick = async () => {
    if (!selectedJob || selectedJob.job?.applied) return;

    try {
      setIsApplying(true);
      await applyMutation.mutateAsync(selectedJob.job.id);
      queryClient.invalidateQueries(['matchingJobs']);
      toast.success('Application submitted successfully!');
      setRecommendedJobs(prev =>
        prev.map(item =>
          item.job.id === selectedJob.job.id
            ? { ...item, job: { ...item.job, applied: true } }
            : item
        )
      );
      handleBackToList();
    } catch (error) {
      toast.error('Failed to submit application');
      console.error('Application error:', error);
    } finally {
      setIsApplying(false);
    }
  };

  const handleSaved = async (jobId, e) => {
    e.stopPropagation();
    try {
      const res = await savedJob(jobId);
      setSavedJobs((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(jobId)) {
          newSet.delete(jobId);
          toast.success('Job removed from saved');
        } else {
          newSet.add(jobId);
          toast.success(res.message || 'Job saved successfully');
        }
        return newSet;
      });
    } catch (error) {
      toast.error('Failed to save job');
    }
  };

  // Get score color based on percentage
  const getScoreColor = (score) => {
    if (score >= 90) return { border: '#3B82F6', bg: '#3B82F6', light: '#DBEAFE' }; // Blue 90-100
    if (score >= 80) return { border: '#22C55E', bg: '#22C55E', light: '#DCFCE7' }; // Green 80-90
    return { border: '#F97316', bg: '#F97316', light: '#FED7AA' }; // Orange 70-80
  };

  // Get match quality color
  const getMatchQualityColor = (quality) => {
    switch (quality) {
      case 'excellent': return { bg: '#dcfce7', text: '#16a34a' };
      case 'good': return { bg: '#dbeafe', text: '#2563eb' };
      case 'fair': return { bg: '#fef3c7', text: '#d97706' };
      default: return { bg: brand.gray[100], text: brand.gray[600] };
    }
  };

  const jobCount = recommendedJobs?.length || 0;

  // Circular Progress Component
  const CircularProgress = ({ percentage, color }) => {
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="relative w-14 h-14 flex items-center justify-center">
        <svg className="transform -rotate-90 w-14 h-14">
          <circle
            cx="28"
            cy="28"
            r={radius}
            stroke="#E5E7EB"
            strokeWidth="4"
            fill="none"
          />
          <circle
            cx="28"
            cy="28"
            r={radius}
            stroke={color}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500"
          />
        </svg>
        <span className="absolute text-xs font-bold text-gray-700">
          {Math.round(percentage)}%
        </span>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: brand.gray[200] }}>
      {/* Job List View */}
      {viewMode === "list" && (
        <>
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold italic" style={{ color: brand.primary.base }}>
              Jobs You Might Love, Curated by Our AI!
            </h2>
            {/* <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium" style={{ backgroundColor: brand.primary.base }}>
                <Filter className="w-4 h-4" />
                Status Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium" style={{ backgroundColor: brand.primary.base }}>
                <ArrowUpDown className="w-4 h-4" />
                Sort
              </button>
            </div> */}
          </div>

          {/* Matching Colors Legend */}
          <div className="flex items-center justify-end gap-4 mb-6 text-sm">
            <span className="text-gray-600 font-medium">Matching Colors :</span>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-gray-600">70-80</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-600">80-90</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-gray-600">90-100</span>
            </div>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div
                className="animate-spin rounded-full h-10 w-10 border-b-2"
                style={{ borderColor: brand.primary.base }}
              />
            </div>
          ) : !recommendedJobs || recommendedJobs?.length === 0 ? (
            <div className="text-center py-12 flex flex-col items-center gap-4">
              <CircleOff size={64} style={{ color: brand.gray[300] }} />
              <div>
                <p className="text-gray-700 font-semibold text-lg mb-1">No Jobs Available</p>
                <p className="text-gray-500 text-sm">Check back later for new opportunities</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {recommendedJobs?.map((jobItem, idx) => {
                const job = jobItem.job;
                const score = jobItem.technical_score;
                const totalScore = Math.round(score?.totalScore || 0);
                const scoreColors = getScoreColor(totalScore);
                const isSaved = savedJobs.has(job.id);

                // Mock skills - you can replace with actual skills from API
                const skills = ['React', 'TypeScript', 'AWS'];

                return (
                  <motion.div
                    key={job.id || idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-2 rounded-xl bg-white hover:shadow-md transition-all overflow-hidden"
                    style={{ borderColor: scoreColors.border }}
                  >
                    {/* Mobile Layout */}
                    <div className="block sm:hidden p-4">
                      {/* Header: Category + Score */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                          {job.platform === 'hive' ? 'Hive' : 'Nove'}
                        </span>
                        <CircularProgress
                          percentage={totalScore}
                          color={scoreColors.bg}
                        />
                      </div>

                      {/* Title */}
                      <h3 className="text-base font-bold text-gray-900 mb-2">
                        {job.title || 'Job Position'}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                        {job?.description || 'No description available'}
                      </p>

                      {/* Apply Button - Full Width on Mobile */}
                      <button
                        onClick={() => handleViewMore(jobItem)}
                        className="w-full flex items-center justify-center gap-2 px-5 py-3 text-white rounded-lg text-sm font-medium"
                        style={{ backgroundColor: brand.primary.base }}
                      >
                        Apply Now
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden sm:flex flex-row items-center p-5 gap-6">
                      {/* Job Info */}
                      <div className="flex-1 min-w-0">
                        {/* Category */}
                        <p className="text-xs font-medium text-gray-500 mb-1">
                          {job.platform === 'hive' ? 'Hive' : 'Nove'}
                        </p>
                        {/* Title */}
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                          {job.title || 'Job Position'}
                        </h3>
                        {/* Description */}
                        <p className="text-sm text-gray-600 line-clamp-1">
                          {job?.description || 'No description available'}
                        </p>
                      </div>

                      {/* Score Circle */}
                      <div className="flex items-center">
                        <CircularProgress
                          percentage={totalScore}
                          color={scoreColors.bg}
                        />
                      </div>

                      {/* Apply Button */}
                      <button
                        onClick={() => handleViewMore(jobItem)}
                        className="flex items-center gap-2 px-5 py-2.5 text-white rounded-lg text-sm font-medium whitespace-nowrap"
                        style={{ backgroundColor: brand.primary.base }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brand.primary.hover)}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brand.primary.base)}
                      >
                        Apply
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Job Details View */}
      {viewMode === "details" && selectedJob && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          {/* Back Button */}
          <button
            onClick={handleBackToList}
            className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-900 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Jobs</span>
          </button>

          {/* Match Score Header */}
          <div className="mb-4 p-4 rounded-lg" style={{ backgroundColor: getMatchQualityColor(selectedJob.match_quality).bg }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: getMatchQualityColor(selectedJob.match_quality).text }}>
                  Match Score
                </p>
                <p className="text-2xl font-bold" style={{ color: getMatchQualityColor(selectedJob.match_quality).text }}>
                  {Math.round(selectedJob.technical_score?.totalScore || 0)}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm capitalize font-semibold" style={{ color: getMatchQualityColor(selectedJob.match_quality).text }}>
                  {selectedJob.match_quality} Match
                </p>
                <p className="text-xs" style={{ color: getMatchQualityColor(selectedJob.match_quality).text }}>
                  {selectedJob.recommended_action}
                </p>
              </div>
            </div>
          </div>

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
              title: selectedJob.job.title,
              location: selectedJob.job.location || "Marrakech, Morocco",
              jobType: selectedJob.job.job_type || "Full Time",
              datePosted: selectedJob.job.created_at || "Recently posted",
              experience: selectedJob.technical_score?.experienceLevel || "Not specified",
              workingHours: selectedJob.job.working_hours || "Not specified",
              workingDays: selectedJob.job.working_days || "Not specified",
              whoWeAreLookingFor: selectedJob.job.description,
              whatYouWillBeDoing: selectedJob.job.responsibilities,
              itsPlusIfYou: selectedJob.job.nice_to_have,
              educationalRequirement: selectedJob.job.education,
              salary: selectedJob.job.salary,
            }}
            onApplyClick={selectedJob.job.applied ? null : handleApplyClick}
            isLoadingMatch={isApplying}
            isApplied={selectedJob.job.applied}
          />
        </motion.div>
      )}
    </div>
  );
};

export default RecommendedJobs;
