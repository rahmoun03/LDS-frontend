import { Link } from 'react-router-dom';
import {
  Briefcase,
  Users,
  FileText,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  Search,
  Plus,
  MapPin,
  TextSelect,
  Hourglass,
  MessagesSquare,
  CircleOff,
  FileCheck,
  MoveUpRight
} from 'lucide-react';
import { Bookmark, ChevronDown, ChevronUp } from 'lucide-react';
import { getCookieValue } from "@/tools/getCookieValue";
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import WelcomeBanner from '../../components/dashboard/WelcomeBanner';
import { useCandidateUserStore } from '../../store/UserStore'
import { color, m } from 'framer-motion';
import { useState } from 'react';
import { JobOffers } from './components/JobOffers';
import { CartDash } from './components/CarteDash';
import { useEffect } from 'react';
// import { SuggProfile } from '../../api/applications'
import { savedProfile } from '../../api/client'
import toast from 'react-hot-toast';
import { ResumeProfile } from '../../pages/client/ResumeProfile'
import { getResumById } from '../../api/resume'
import { FiX } from 'react-icons/fi';
import { ClientSidev } from '../../api/client'
import { usePostRequestData, useGetRequestById, useUpdateRequest } from '../../hook/useClient'
import { useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Edit3, AlertCircle } from "lucide-react";


const ShowMore = ({ sugOffers }) => {

  const [saved, setSaved] = useState(false);
  const [showResume, setShowresume] = useState(false)
  const [resumeData, setResumeData] = useState();
  // const usePostReq = usePostRequestData();


  if (sugOffers?.length === 0 || !sugOffers) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 p-6">
        <h1 className="text-xl text-gray-500">Oops No Offers Yet</h1>
        <CircleOff size={40} color='#FF5500' />
      </div>
    )
  }

  const handleResumeProfile = async (id) => {
    setShowresume(true)
    const res = await getResumById(id);
    console.log("this is the data inside resume", res);
    setResumeData(res);
  }
  const handelSaved = async (id) => {
    console.log('--< :', id)
    setSaved((prev) => !prev)
    const res = await savedProfile(id)
    toast.success(res.message);
  }
  return (
    <div className="text-gray-500 text-center py-8"
    >
      {sugOffers?.map((job, idx) => (
        job?.data?.map((job, idx) => (
          <div key={idx} className="flex flex-row justify-between items-center border border-gray-300 rounded-lg p-4 bg-gradient-to-b from-white via-gray-50 to-gray-100 shadow hover:shadow-lg transition-shadow duration-200 mb-4">
            <div className="flex flex-row items-center justify-center gap-5">
              <div className=''>
                {job.roles?.slice(0, 1).map((role, index) => (
                  <h3 key={index} className="text-md font-semibold text-gray-800">
                    {role.name}
                  </h3>
                ))}
              </div>
              <div className="flex  flex-wrap space-x-1  items-center justify-center ">
                {job.skills?.slice(0, 4).map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-[#1F325A] text-white text-xs rounded-full "
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
            <div className='flex flex-row items-center gap-4  justify-center '>
              {/* <Bookmark color='#FF5500' /> */}
              <div className="flex flex-row gap-4 items-center">
                <h1 className="text-lg md:text-xl font-bold text-gray-500">
                  {job?.role_experience}+ yrs
                </h1>
                <div className="w-12 h-12 sm:w-16 sm:h-16">
                  <CircularProgressbar value={67} text={`${67}%`} />
                </div>
                <div
                  onClick={() => handelSaved(job?.candidate_id)}
                >
                  {saved ?
                    <Bookmark size={32} className="sm:w-8 sm:h-8" /> :
                    <Bookmark size={32} fill='#FF5500' color='#FFF5500' className="sm:w-8 sm:h-8" />

                  }
                </div>
              </div>
              <button
                onClick={() => handleResumeProfile(job?.id)}
                className="bg-primary-500 text-white px-3 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors flex flex-row gap-1 sm:gap-2">
                Profile Resume
                <MoveUpRight size={16} className="sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        ))
      ))}
      <div className='flex justify-end '>

      </div>
      {showResume && <ResumeProfile resumeData={resumeData} setIsResume={setShowresume} />}
    </div>
  )
}

export const ProfileForYourOffers = () => {
  // const navigation = useNavigate();
  const [sugOffers, setsugOffers] = useState();
  const [isopen, setIsOpen] = useState(false);


  const handleShowMore = () => {
    // console.log('HERE WE MAKE THE MORE SHOW');
    setIsOpen(true)
  }
  const handelShowLess = () => {
    setIsOpen(false)
  }
  useEffect(() => {
    const fetchData = async () => {
      const data = await SuggProfile();
      setsugOffers([data]);
    }
    fetchData();
  }, [])

  // console.log('--> : the suggetion data is : ' , sugOffers);
  return (
    <div className=" bg-white rounded-md shadow p-6">
      <div className="flex justify-between items-center mb-4"

      >
        <div className='flex flex-row gap-4'>
          <h2 className="text-lg text-primary-500 font-bold">Suggested Profiles for Your Job Offers</h2>
        </div>
        {!isopen ? (
          <div className=''
            onClick={handleShowMore}
          >
            <ChevronDown
              // onClick={handleShowMore}
              color='black' />
          </div>
        ) : (
          <div className=''
            onClick={handelShowLess}

          >
            <ChevronUp
              // onClick={handelShowLess}
              color='black' />
          </div>
        )}
      </div>
      {isopen &&
        <ShowMore
          sugOffers={sugOffers}
        // onMouseEnter={handleShowMore}
        // onMouseLeave={handelShowLess}
        />
      }
    </div>
  )
}


export const CreateRequest = ({ setIsOpen, requestId }) => {
  const usePostReq = usePostRequestData();
  const useUpdateReq = useUpdateRequest();
  const queryClient = useQueryClient();
  const { requests } = useGetRequestById(requestId);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  console.log("this is the date req : ", requests);

  useEffect(() => {
    if (requests?.description) {
      setDescription(requests.description);
    }
  }, [requests]);

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      
      if (!description || description.trim() === '') {
        toast.error("⚠️ Please fill description before publishing!");
        return;
      }

      if (requestId) {
        console.log('this is description after update', description, requestId);
        await useUpdateReq.mutateAsync({ id: requestId, description: description });
        queryClient.invalidateQueries(["notification"]);
        toast.success("✅ Request updated successfully!");
      } else {
        await usePostReq.mutateAsync(description);
        queryClient.invalidateQueries(["requests"]);
        queryClient.invalidateQueries(["notification"]);
        toast.success("✅ Request created successfully!");
      }
      
      setIsOpen(false);
    } catch (error) {
      console.log('post req error : ', error);
      toast.error("❌ Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ background: "rgba(0, 0, 0, 0.5)" }}
        className="fixed inset-0 bg-black/40 flex flex-col items-center justify-center p-4 z-50"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Enhanced Header */}
          <div className="bg-gradient-to-r from-white to-gray-50 p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-500 rounded-2xl flex items-center justify-center">
                  {requestId ? <Edit3 className="w-6 h-6 text-white" /> : <FileText className="w-6 h-6 text-white" />}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-primary-500">
                    {requestId ? 'Edit Request' : 'Create Request'}
                  </h2>
                  <p className="text-gray-500 font-medium">
                    {requestId ? 'Update your request details' : 'Describe what you need help with'}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-3 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <FiX size={24} className="text-gray-500" />
              </button>
            </div>
          </div>

          {/* Enhanced Content */}
          <div className="p-8">
            {/* Description Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-primary-500" />
                </div>
                <div>
                  <label htmlFor="description" className="text-lg font-bold text-gray-800 block">
                    Request Description
                  </label>
                  <p className="text-sm text-gray-500">Provide detailed information about your request</p>
                </div>
              </div>

              {/* Enhanced Textarea */}
              <div className="relative">
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={8}
                  placeholder="Write your detailed request description here... Be specific about what you need, timeline, requirements, etc."
                  className="w-full p-4 border-2 border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-4 focus:ring-primary-100 focus:border-primary-500 transition-all duration-200 text-gray-700 placeholder-gray-400"
                />
                
                {/* Character Counter */}
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <span className={`text-xs font-medium ${
                    description?.length > 500 ? 'text-red-500' : 
                    description?.length > 400 ? 'text-yellow-500' : 'text-gray-400'
                  }`}>
                    {description?.length || 0} characters
                  </span>
                </div>
              </div>

              {/* Validation Message */}
              {description && description.length < 20 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
                >
                  <AlertCircle className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm text-yellow-700 font-medium">
                    Consider adding more details for better results
                  </span>
                </motion.div>
              )}

              {description && description.length >= 50 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg"
                >
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-700 font-medium">
                    Great! Your description looks comprehensive
                  </span>
                </motion.div>
              )}
            </div>
          </div>

          {/* Enhanced Footer */}
          <div className="bg-gray-50 p-6 border-t border-gray-200">
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setIsOpen(false)}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-100 hover:border-gray-400 transition-all duration-200"
              >
                Cancel
              </button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                disabled={isSubmitting || !description?.trim()}
                className="px-8 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-xl"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    {requestId ? 'Updating...' : 'Publishing...'}
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {requestId ? 'Update Request' : 'Publish Request'}
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Dashboard = () => {
  const [isOpen, setIsOpen] = useState(false);

  console.log("this is the state if the isopen : ", isOpen)
  return (
    <div className="w-full min-h-screen  p-5 relative">
      <div className='pb-22 flex flex-col gap-3 '>
        {/* <WelcomeBanner setIsOpen={setIsOpen} /> */}
        {/* Welcome Banner with action buttons */}
        {/* //cart dash borad */}
        {/* <CartDash /> */}
        {/* //rec && job offerss */}
        <JobOffers />
        {/* //profile for your jobs offers */}
        {/* <ProfileForYourOffers /> */}
        {isOpen && <CreateRequest setIsOpen={setIsOpen} />}
      </div>
    </div>
  );
};

export default Dashboard;
