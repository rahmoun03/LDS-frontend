import { BriefcaseBusiness, ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { GetRecJobsOffers } from '../../../api/jobs'
import { useNavigate } from "react-router";


const ShowMore = ({ jobs }) => {
  // const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();


  return (
    <div className="text-gray-500 text-center py-8"
    // onMouseEnter={onMouseEnter}
    // onMouseLeave={onMouseLeave}
    >
      {!jobs || jobs.length === 0 ?  (

        <div className="flex flex-col items-center justify-center gap-4">
          <BriefcaseBusiness size={30} color="#FF5500" />
          <h1 className="text-gray-500 text-md">There is no Offers</h1>
        </div>
        ) : null
      }
      {jobs?.jobs?.map((job, idx) => (
        <div key={idx} className="flex flex-row justify-between items-center border border-gray-300 rounded-lg p-4 bg-gradient-to-b from-white via-gray-50 to-gray-100 shadow hover:shadow-lg transition-shadow duration-200 mb-4">
          <div className="flex flex-row items-center justify-center gap-5 ">
            <div className='flex flex-col items-start'>
              <p className="text-sm text-gray-600 mb-2">{job?.type}</p>
              <h3 className="text-md font-semibold text-gray-800">{job?.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{job?.description.slice(0, 50) + '...'}</p>
            </div>
            {/* <div className="flex  flex-wrap space-x-1  items-center justify-center ">
  
            </div> */}
          </div>
          <div className='flex flex-row items-center gap-4  justify-center '>

            <button className={` ${job?.status ? "bg-[#22C55E]" : 'bg-[#E00707]'} text-white px-4 py-2 rounded-md text-sm font-medium transition-colors`} >
              {job?.status ? 'Active' : 'Close'}
            </button>
            <button
              onClick={() => navigate('/client/jobs')}
              className="bg-gray-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
              More Details
            </button>
          </div>
        </div>
      ))}
      <div className='flex justify-end '>
        {/* <button className="hover:text-white border-b-1 border-b-gray-500 px-3  text-gray-500 py-2 font-medium"> */}
        <h3 className=' border-b-1 border-b-gray-400   text-gray-500 font-medium'>View all</h3>
        {/* </button> */}
      </div>
    </div>
  )
}

export const JobOffers = () => {
  // const navigation = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [isopen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await GetRecJobsOffers(); // wait for the `prom`ise
        setJobs(data);                        // put the real data in state
      } catch (err) {
        console.error(err);
      }
    };

    fetchJobs();
  }, [])

  const handleShowMore = () => {
    console.log('HERE WE MAKE THE MORE SHOW');
    setIsOpen(true)
  }
  const handelShowLess = () => {
    setIsOpen(false)
  }
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex justify-between items-center mb-4"

      >
        <div className='flex flex-row gap-4'>
          <h2 className="text-lg text-primary-500 font-bold">Your Job Offers</h2>
          {/* <span className='w-7 h-7  text-center bg-[#FF0000] rounded-4xl text-white font-bold'>3</span> */}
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
          jobs={jobs}
        // onMouseEnter={handleShowMore}
        // onMouseLeave={handelShowLess}
        />
      }
    </div>
  )
}