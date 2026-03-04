import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FiSearch, FiChevronDown, FiPlus } from 'react-icons/fi';
import CreateJobModal from '../../components/client/CreateJobModal';
import { Bookmark, CircleOff, MoveUpRight, Plus } from 'lucide-react';
import { GetRecJobsOffers, PutRecJobsOffers, GetJobsById } from '../../api/jobs'
import { ChevronDown, Check, X } from 'lucide-react';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { number } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ResumeProfile } from './ResumeProfile';
import { getApplicationByid } from '../../api/applications'
import JobMatch from '../candidate/component/OffersMatch';
import { searchForCandidates } from '../../api/client'
import { getResumById } from '../../api/resume'




const ShowProfile = ({ setIsOpen, setIsResume, jopsMtach, setResume }) => {
  const [isStatus, setIsStatus] = useState(false);
  const [statuses, setStatuses] = useState({});
  const [isId, setIsId] = useState();
  const getStatusColor = (status) => {
    switch (status) {
      case "UnderReview":
        return "bg-yellow-500";
      case "Interview":
        return "bg-blue-500";
      case "Hired":
        return "bg-green-600";
      default:
        return "bg-gray-400";
    }
  };

  const handleStatusChange = (state, id) => {
    setIsStatus(false);
    setIsId(id);
    setStatuses((prev) => ({
      ...prev,
      [id]: state,
    }));
    // GetJobsById
  };

  const handleResumeProfile = async (id) => {
    // console.log('to resume profile!!' , id)
    setIsStatus(false)
    const res = await getResumById(id)
    setResume(res);
    // setResumeId(id)
    setIsOpen(false)
    setIsResume(true)
    // return <ResumeProfile/>
  }

  console.log('the jobsmatch arrived : ', jopsMtach)

  return (
    <div className="font-sans p-2 sm:p-4">
      <div className="">
        <div className="text-gray-500 text-center py-6 px-3 sm:px-6">
          <h1 className="text-left font-bold text-lg sm:text-xl md:text-2xl text-[#1F325A] mb-5">
            Profiles Applied to the Job Offer
          </h1>

          {!jopsMtach || jopsMtach?.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 mt-10">
              <h1 className="text-gray-500 text-xl">Oops! No one applied to this job</h1>
              <CircleOff size={40} color="#FF5500" />
            </div>
          ) : (
            jopsMtach?.map((job, idx) => {
              const currentState = statuses[idx] || "Status";
              return (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row justify-between md:items-center border border-gray-200 rounded-lg p-4 sm:p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 mb-4"
                >
                  {/* LEFT SIDE */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 w-full md:w-1/2">
                    <div className="flex-grow">
                      {job?.resume?.roles?.slice(0, 1).map((role, roleIdx) => (
                        <h3
                          key={roleIdx}
                          className="text-md md:text-lg font-semibold text-gray-800 text-left"
                        >
                          {role.name}
                        </h3>
                      ))}
                    </div>

                    {/* Skills (wrap on mobile) */}
                    <div className="flex flex-wrap gap-2 justify-start w-full sm:w-auto mt-2 sm:mt-0">
                      {job?.resume?.skills?.slice(0, 3).map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-[#1F325A] text-white text-xs rounded-full font-medium"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT SIDE */}
                  <div className="flex flex-col lg:flex-row items-start lg:items-center justify-end gap-4 lg:gap-6 mt-4 md:mt-0 w-full md:w-1/2">
                    {/* Experience & Progress */}
                    <div className="flex flex-row flex-wrap justify-center sm:justify-end gap-4 items-center w-full sm:w-auto">
                      <h1 className="text-lg md:text-xl font-bold text-gray-500 whitespace-nowrap">
                        {job?.resume?.role_experience}+ yrs
                      </h1>
                      <div className="w-12 h-12 sm:w-14 sm:h-14">
                        <CircularProgressbar value={67} text={`${67}%`} />
                      </div>
                      <Bookmark
                        size={28}
                        className="text-gray-400 hover:text-[#1F325A] cursor-pointer transition-colors"
                      />
                    </div>

                    {/* Status & Resume */}
                    <div className="relative flex flex-col sm:flex-row gap-2 sm:gap-4 w-full sm:w-auto">
                      {/* Status button */}
                      <button
                        onClick={() => setIsStatus(isStatus === idx ? null : idx)}
                        className={`${getStatusColor(job.status)} text-white px-5 h-10 rounded-md text-xs sm:text-sm font-medium transition-colors w-full sm:w-auto`}
                      >
                        {job.status}
                      </button>

                      {/* Dropdown */}
                      {isStatus === idx && (
                        <div className="origin-top-right absolute left-0 sm:left-auto sm:right-0 top-12 mt-2 w-full sm:w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                          <div className="py-1">
                            {["Undereview", "Interview", "Hired"].map((status, sIdx) => (
                              <button
                                key={sIdx}
                                onClick={() => handleStatusChange(status, idx)}
                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                              >
                                {status}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Resume button */}
                      <button
                        onClick={() => handleResumeProfile(job?.resume?.id)}
                        className="bg-[#FF5500] hover:bg-orange-600 text-white px-3 rounded-md text-xs sm:text-sm font-medium transition-colors flex flex-row items-center justify-center gap-1 sm:gap-2 w-full sm:w-auto"
                      >
                        Resume
                        <MoveUpRight size={16} className="sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>

  );
};

const StatusDropdown = ({ status, jobID }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(status);
  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    setIsOpen(false);
    if (status === 'ACTIVE') {
      PutRecJobsOffers(true, jobID);
    } else {
      PutRecJobsOffers(false, jobID);
    }
  };



  return (
    <div className="relative inline-block text-left">
      <button
        onClick={toggleDropdown}

        className={`inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm  text-sm font-medium text-white ${selectedStatus === 'ACTIVE' ? "bg-[#22C55E]" : "bg-[#E00707]"}  focus:outline-none`}
      >
        {selectedStatus}
        <ChevronDown className="ml-2 h-4 w-4" />
      </button>

      {isOpen && (
        <div
          className="origin-top-right absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-[#FF5500] ring-opacity-5 z-1">
          <div className="py-1">
            <button
              onClick={() => handleStatusChange('ACTIVE')}
              className="flex items-center px-4 py-2 text-sm text-gray-700 bg-gray-100 w-full text-left"
            >
              <Check className="mr-2 h-4 w-4 text-green-500" />
              ACTIVE
            </button>
            <button
              onClick={() => handleStatusChange('CLOSE')}
              className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
            >
              <X className="mr-2 h-4 w-4 text-red-500" />
              CLOSE
            </button>
          </div>
        </div>
      )}
    </div>
  );
};



const ShowMore = ({ jobs }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isId, setIsId] = useState('');
  const [currentJob, setCurrentJob] = useState([]);
  const [isResume, setIsResume] = useState();
  const [jopsMtach, setJobsMatch] = useState([])
  const [resumeData, setResume] = useState();



  const handlemore = async (id) => {
    // console.log('this is the id for peer jobs : ', id)
    setIsOpen(true)
    setIsId(id);
    const fetchData = async () => {
      // console.log('this is my id :' , isId)
      const res = await GetJobsById(id);
      // console.log('this is my peer job data : ' , res?.jobs)
      setCurrentJob([res?.jobs])
      const jobsforyouroffer = await getApplicationByid(id)
      setJobsMatch(jobsforyouroffer);
      // console.log('this is the get job by id :' , currentJob)
    }
    fetchData();
  }

  // if (currentJob?.length === 0 || !currentJob) {
  //   return (
  //     <div className="flex flex-col items-center justify-center gap-3 p-6">
  //       <h1 className="text-xl text-gray-500">Oops No Offers Yet</h1>
  //       <CircleOff size={40} color='#FF5500' />
  //     </div>
  //   )
  // }


  const ShowApplay = () => {
    return (
      <>
        {/* <div className="fixed top-0 left-0 bg-black/40 z-40" onClick={() => setIsOpen(false)}></div> */}
        <div className="absolute top-0 left-0 bg-black/40 p-22 min-h-screen ">
          <div className="bg-white  rounded-md shadow-lg ">
            <div className='flex flex-row justify-between p-4'>
              {
                currentJob?.map((job, idx) => (
                  <div key={idx} className='text-left flex flex-col gap-4 p-5'>
                    {/* < div key={idx}> */}
                    <h1 className='text-primary-500 text-xl font-bold'>{job.title} </h1>
                    <p className="text-gray-600 mb-6 w-1/2">
                      {job.description}
                    </p>
                  </div>
                ))
              }
              {/* </div> */}
              <div className=''>
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-2 py-2 bg-gray-500 text-white rounded-full "
                >
                  <X />
                </button>
              </div>
            </div>
            <ShowProfile setIsOpen={setIsOpen} setIsResume={setIsResume} jopsMtach={jopsMtach} setResume={setResume} />
          </div>
        </div>
      </>
    )
  }
  return (
    <div className="text-gray-500 text-center p-5">
      {jobs?.map((job, idx) => (
        <div
          key={idx}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center border border-gray-300 rounded-lg p-4 bg-gradient-to-b from-white via-gray-50 to-gray-100 shadow hover:shadow-lg transition-shadow duration-200 mb-4 gap-4"
        >
          {/* Job Details */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 flex-1 text-left">
            <div>
              <h3 className="text-md font-semibold text-gray-800">
                {job?.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                {job?.description.slice(0, 50) + "..."}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <StatusDropdown
              status={job?.status ? "ACTIVE" : "CLOSE"}
              jobID={job?.id}
            />
            <button
              onClick={() => handlemore(job?.id)}
              className="bg-[#FF5500] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors w-full sm:w-auto"
            >
              Check out the profiles that applied
            </button>
          </div>
        </div>
      ))}

      {/* Show Modal */}
      {isOpen && <ShowApplay />}
      {isResume && <ResumeProfile setIsResume={setIsResume} resumeData={resumeData} />}
    </div>
  )
}



const FilterComp = ({ setIsSearch, jobs, setIsStatus, setIsAll }) => {
  const [search, setsearch] = useState('');
  const [isFilter, setIsFilter] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleFilterChange = (e) => {
    const searchitems = e.target.value;
    setsearch(searchitems)
    const filteredItems = jobs?.filter((job) =>
      job.title.toLowerCase().includes(search.toLowerCase())
    );
    if (e.target.value.trim() !== "") {
      setIsSearch({ search: true, searchQuary: filteredItems });
    } else {
      setIsSearch({ search: true, searchQuary: jobs });

    }
  };

  const handelFilter = () => {
    setIsOpen(true)
  }
  const handleStatusChange = (e) => {
    setIsOpen(false)
    if (e === 'ALL') {
      setIsSearch({ search: true, searchQuary: jobs });
      setIsStatus({ filter: false, status: false })
      setIsAll(true)
    }
    else if (e === 'ACTIVE') {
      setIsStatus({ filter: true, status: true })
      setIsSearch({ search: false, searchQuary: jobs });
      setIsAll(false)
    }
    else if (e === 'CLOSE') {
      setIsSearch({ search: false, searchQuary: jobs });
      setIsStatus({ filter: true, status: false })
      setIsAll(false)

    }

  }
  return (
    <div className="p-3 sm:p-5 flex flex-col sm:flex-row flex-wrap items-center gap-3 justify-end w-full">
      {/* Search */}
      <div className="w-full sm:w-auto border border-gray-300 rounded-md text-gray-500 flex flex-row items-center hover:border-[#FF5500] p-2 gap-2">
        <FiSearch className="text-gray-400" />
        <input
          type="text"
          name="search"
          placeholder="Search Anything here ..."
          className="flex-1 min-w-0 focus:outline-none text-gray-500"
          value={search}
          onChange={handleFilterChange}
        />
      </div>

      {/* Status Filter */}
      <div className="relative flex flex-row items-center border-2 border-[#FF5500] px-4 py-2 rounded-md gap-2 justify-center w-full sm:w-auto">
        <button
          onClick={handelFilter}
          className="text-[#FF5500] whitespace-nowrap"
        >
          Statut Filter
        </button>
        <svg
          width="20"
          height="19"
          viewBox="0 0 20 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.33238 15.6667C8.33231 15.8215 8.37539 15.9733 8.45679 16.1051C8.53819 16.2368 8.65469 16.3433 8.79322 16.4125L10.4599 17.2458C10.587 17.3093 10.7282 17.3393 10.8701 17.3329C11.012 17.3264 11.1499 17.2838 11.2707 17.2091C11.3916 17.1344 11.4913 17.03 11.5604 16.9059C11.6295 16.7818 11.6658 16.6421 11.6657 16.5V10.6667C11.6659 10.2537 11.8194 9.85542 12.0965 9.54917L18.1157 2.89167C18.2236 2.77213 18.2945 2.6239 18.32 2.4649C18.3454 2.3059 18.3242 2.14294 18.259 1.99573C18.1937 1.84851 18.0872 1.72335 17.9524 1.63538C17.8175 1.5474 17.6601 1.50038 17.499 1.5H2.49905C2.33789 1.50006 2.1802 1.54685 2.04509 1.6347C1.90998 1.72255 1.80324 1.84769 1.7378 1.99497C1.67237 2.14225 1.65104 2.30534 1.6764 2.46449C1.70177 2.62364 1.77274 2.77203 1.88072 2.89167L7.90155 9.54917C8.17866 9.85542 8.33219 10.2537 8.33238 10.6667V15.6667Z"
            stroke="#FF5500"
            strokeWidth="1.66667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {isOpen && (
          <div className="origin-top-right absolute right-0 top-10 mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-[#FF5500] ring-opacity-5 z-10">
            <div className="py-1">
              <button
                onClick={() => handleStatusChange("ALL")}
                className="flex items-center px-4 py-2 text-sm text-gray-700 bg-gray-100 w-full text-left border-b border-[#FF5500]"
              >
                All
              </button>
              <button
                onClick={() => handleStatusChange("ACTIVE")}
                className="flex items-center px-4 py-2 text-sm text-gray-700 bg-gray-100 w-full text-left border-b border-[#FF5500]"
              >
                Active
              </button>
              <button
                onClick={() => handleStatusChange("CLOSE")}
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left border-b border-[#FF5500]"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Sort */}
      <div className="flex flex-row items-center border-2 border-[#FF5500] px-4 py-2 rounded-md gap-2 justify-center w-full sm:w-auto">
        <button className="text-[#FF5500]">Sort</button>
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.5 13.334L5.83333 16.6673L9.16667 13.334"
            stroke="#FF5500"
            strokeWidth="1.66667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.83398 16.6673V3.33398"
            stroke="#FF5500"
            strokeWidth="1.66667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.5007 6.66732L14.1673 3.33398L10.834 6.66732"
            stroke="#FF5500"
            strokeWidth="1.66667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.166 3.33398V16.6673"
            stroke="#FF5500"
            strokeWidth="1.66667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>

  )
}



const JobPosts = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSearch, setIsSearch] = useState({ search: false, searchQuary: null });
  const [isstatus, setIsStatus] = useState({ filter: false, status: false });
  const [isAll, setIsAll] = useState(false)
  // const [searchFun, setSearchFun] = useState(false);

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await GetRecJobsOffers();
        setJobs(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchJobs();
  }, [])

  const SearchFilterSortFunctionnality = () => {
    if (!isAll) {
      if (isSearch.search) {
        return <ShowMore jobs={isSearch.searchQuary} />
      }
      if (isstatus.filter) {
        const statuse = jobs?.jobs?.filter((state) =>
          state.status == isstatus.status
        );
        return <ShowMore jobs={statuse} />
      }
    }
    return (
      <ShowMore jobs={jobs?.jobs} />
    )
  }

  return (
    <div className=" min-h-screen w-full relative">
      {/* Header */}

      <div className="pb-22 p-6 ">
        <div className="flex justify-end items-center mb-3">
          {/* <h1 className="text-2xl font-bold text-gray-800">Your Job Posts</h1> */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#FF5500] text-white px-4 py-2 rounded-sm text-sm font-medium transition-colors cursor-pointer flex flex-row items-center justify-center gap-3"
          >
            Create Request
            <Plus size={20} />
          </button>
        </div>


        {/* Job Posts List */}
        <div className="space-y-4 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col ">
          <div className='flex items-center p-5'>
            <h1 className='text-[#FF5500] font-bold text-xl'>You Job Offers</h1>
          </div>
          <FilterComp setIsSearch={setIsSearch} jobs={jobs} setIsStatus={setIsStatus} setIsAll={setIsAll} />
          <SearchFilterSortFunctionnality />
        </div>
      </div>

      {/* Create Job Modal */}
      <CreateJobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default JobPosts;
