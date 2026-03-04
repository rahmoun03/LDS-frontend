import React, { useEffect, useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, CircleOff } from 'lucide-react';
import { GetApplayedOffers } from '../../api/offers'


const getStatusColor = (status) => {
  switch (status) {
    case 'UnderReview':
      return 'bg-[#E0A607]';
    case 'Interview':
      return 'bg-[#22C55E]';
    case 'Offer':
      return 'bg-[#1F325A]';
    default:
      return 'bg-gray-200';
  }

}
const applications = [
  {
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    date: 'Applied 2 days ago',
    status: 'Under Review',
    description: "Build modern web apps with React, Tailwind, and TypeScript.",

  },
  {
    title: 'Full Stack Engineer',
    company: 'Innovate Solutions',
    date: 'Interview scheduled for tomorrow',
    status: 'Interview',
    description: "Build modern web apps with React, Tailwind, and TypeScript.",

  },
  {
    title: 'Software Architect',
    company: 'Global Tech',
    date: 'Offer received 1 week ago',
    status: 'Offer',
    description: "Build modern web apps with React, Tailwind, and TypeScript.",

  }
];


const ShowMore = ({ getApplied }) => {

  console.log('------------------> : ' , getApplied)
  if (!getApplied || getApplied?.length === 0) {
    console.log('-------------NO DATA----------------')
    return <div className="text-gray-500 text-center py-8 flex flex-col items-center gap-3">
      Oops No Application Yet.
      <CircleOff size={40} color='#FF5500' />
      {/* <BriefcaseBusiness size={35} color='#FF5500' /> */}
    </div>;
  }
  
  return (
    <div className="text-gray-500 text-center py-8"
    // onMouseEnter={onMouseEnter}
    // onMouseLeave={onMouseLeave}
    >
      {getApplied?.map((job, idx) => (
        <div key={idx} className="flex flex-row justify-between items-start border border-gray-300 rounded-lg p-4 bg-gradient-to-b from-white via-gray-50 to-gray-100 shadow hover:shadow-lg transition-shadow duration-200 mb-4">
          <div className="flex flex-col items-center justify-center gap-5 ">
            <div className='flex flex-col items-start'>
              <p className="text-sm text-gray-500 font-bold">{job.joboffer.company}</p>
              <h3 className="text-md font-semibold text-gray-800">{job.joboffer.title}</h3>
              <p className="text-sm text-gray-500 ">
                {job.joboffer.description?.slice(0, 30) + "..."}
              </p>
            </div>
          </div>
          <div className='flex flex-row items-center gap-4  justify-center '>
            {/* <Bookmark color='#FF5500' /> */}
            <button className={` ${getStatusColor(job.status)} text-white px-4 py-2 rounded-md text-sm font-medium transition-colors`}>
              {job.status}
            </button>
          </div>
        </div>
      ))}
      <div className='flex justify-end '>
        {/* <button className="text-white hover:text-white border-1 bg-gray-400 px-3   py-2 rounded-sm font-medium">
          View all
        </button> */}
      </div>
    </div>
  )
}


const RecentApplications = () => {
  const [isopen, setIsOpen] = useState(false);
  const [getApplied, setIsApplayed] = useState([]);

  const handleShowMore = () => {
    // console.log('HERE WE MAKE THE MORE SHOW');
    setIsOpen(true)
  }
  const handelShowLess = () => {
    setIsOpen(false)
  }

  useEffect(() => {
    const getApplayed = async () => {
      const res = await GetApplayedOffers();
      setIsApplayed(res);
    }
    getApplayed();
  }, [])


  return (
    <div className="bg-white rounded-md shadow p-6">
      <div className="flex justify-between items-center mb-4"

      >
        <div className='flex flex-row gap-4'>
          <h2 className="text-lg text-primary-500 font-bold">Recent Applications</h2>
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
          getApplied={getApplied}
        // onMouseEnter={handleShowMore}
        // onMouseLeave={handelShowLess}
        />
      }
    </div>
  );
};

export default RecentApplications; 