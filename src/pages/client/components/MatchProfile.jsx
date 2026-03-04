import React, { useState } from 'react';
import { ArrowRight, Sparkles, AlertCircle, CheckCircle, Loader2, Brain, Users, Zap, ThumbsUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResumeProfile } from '../ResumeProfile';
import { getResumById } from '../../../api/resume';
import { useSaveProfile } from '../../../hook/useSavedProfile';
import toast from 'react-hot-toast';

// Circular progress ring (unchanged styles/colors)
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

// Skeleton (unchanged styles/colors)
const CandidateCardSkeleton = () => (
  <div className="bg-white rounded-md shadow-lg p-6 border-1 border-gray-200 animate-pulse">
    <div className="flex justify-between items-start mb-6">
      <div className="space-y-2">
        <div className="h-6 bg-gray-300 rounded w-32"></div>
        <div className="h-4 bg-gray-200 rounded w-24"></div>
      </div>
      <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
    </div>

    <div className="flex items-center justify-between mb-6">
      <div className="h-8 bg-gray-300 rounded w-16"></div>
      <div className="w-24 h-24 bg-gray-200 rounded-full"></div>
    </div>

    <div className="flex flex-wrap gap-2 mb-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-6 bg-gray-200 rounded-full w-16"></div>
      ))}
    </div>

    <div className="h-12 bg-gray-300 rounded-xl"></div>
  </div>
);

// Loading state (unchanged styles/colors)
const LoadingState = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col gap-6 bg-white border-1 border-gray-200 rounded-xl shadow-lg p-8"
  >
    <div className="text-center mb-8">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="w-16 h-16 bg-gradient-to-r from-primary-500 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4"
      >
        <Brain className="w-8 h-8 text-white" />
      </motion.div>
      <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-yellow-500 bg-clip-text text-transparent mb-2">
        AI is Finding Perfect Matches
      </h3>
      <p className="text-gray-500 font-medium">
        Analyzing thousands of profiles to find your ideal candidates...
      </p>

      <div className="mt-6 space-y-3">
        {[
          { icon: <Zap className="w-4 h-4" />, text: 'Processing your requirements', delay: 0 },
          { icon: <Users className="w-4 h-4" />, text: 'Scanning candidate database', delay: 1 },
          { icon: <Brain className="w-4 h-4" />, text: 'AI matching algorithm running', delay: 2 }
        ].map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: step.delay * 0.5 }}
            className="flex items-center justify-center gap-3 text-gray-600"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: step.delay * 0.5 }}
              className="text-primary-500"
            >
              {step.icon}
            </motion.div>
            <span className="text-sm font-medium">{step.text}</span>
          </motion.div>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
          <CandidateCardSkeleton />
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export const MatchResault = ({ matchedData, isLoading, error, req_id }) => {
  const [isResume, setIsResume] = useState(false);
  const [ResumData, setResumeData] = useState();
  const [isLike, setIsLike] = useState({});
  const { mutate: likeProfile } = useSaveProfile();

  const handelResume = async (idResume) => {
    setIsResume(true);
    const res = await getResumById(idResume);
    setResumeData(res);
  };

  // Use one stable id for toggling, rendering, and keys
  const handleLike = async (id, score) => {
    setIsLike((prev) => ({ ...prev, [id]: !prev[id] })); // functional update for object map
    likeProfile({ id: id, score: score, req_id: req_id }); // keep existing API usage shape
    toast.success('🎉 Profile liked successfully!');
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <LoadingState key="loading" />
      ) : error ? (
        <motion.div
          key="error"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="flex flex-col items-center justify-center py-16 bg-white rounded-xl border border-gray-200 shadow-lg"
        >
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Something went wrong</h3>
          <p className="text-gray-500 mb-6 text-center max-w-md">{error}</p>
          {/* Replace setError(null) since it's not in scope here */}
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition-colors"
          >
            Try Again
          </button>
        </motion.div>
      ) : matchedData?.data ? (
        <motion.div
          key="results"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="flex flex-col gap-6 bg-white border-1 border-gray-200 rounded-xl shadow-lg p-8"
        >
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-yellow-500 bg-clip-text text-transparent mb-2">
              Found {matchedData.data.slice(0, 3).length} Perfect Matches
            </h2>
            <p className="text-gray-500">AI-powered matching results based on your requirements</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedData.data.slice(0, 3).map((candidate, index) => {
              const likeKey = candidate.candidate_id ?? candidate.id; // unified stable key/id

              return (
                <motion.div
                  key={likeKey}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white rounded-md shadow-lg hover:shadow-xl transition-all duration-300 p-6 border-1 border-gray-200 group"
                >
                  {/* Header with like toggle */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{candidate.candidate_first_name}</h3>
                      {candidate.roles.slice(0, 1).map((role, idx) => (
                        <p key={idx} className="text-gray-600">
                          {role.name}
                        </p>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleLike(likeKey, candidate.totalScore)}
                      className="p-1 rounded-lg hover:bg-gray-50 transition-colors"
                      aria-label="Like profile"
                    >
                      {isLike[likeKey] ? (
                        <ThumbsUp fill="currentColor" className="text-orange-500" />
                      ) : (
                        <ThumbsUp />
                      )}
                    </button>
                  </div>

                  {/* Experience and Match Score */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-2xl font-bold text-gray-700">{candidate.role_experience}yr</div>
                    <CircularProgress percentage={Math.round(candidate.combinedScore)} />
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {candidate.skills.slice(0, 6).map((skill, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 + i * 0.05 }}
                        className="px-3 py-1 bg-gray-800 text-white text-xs rounded-full font-medium"
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>

                  {/* Check Profile Button */}
                  <motion.button
                    onClick={() => handelResume(candidate?.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg cursor-pointer"
                  >
                    Check profile
                    <ArrowRight className="w-4 h-4 -rotate-45" />
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      ) : null}

      {isResume && <ResumeProfile setIsResume={setIsResume} resumeData={ResumData} />}
    </AnimatePresence>
  );
};
