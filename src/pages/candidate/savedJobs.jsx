import { Bookmark, BookmarkX, CircleOff, MoveUpRight, Plus, Trash } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { GetsavedJob , DeletesavedJob } from '../../api/jobs'
import toast from 'react-hot-toast';

const ShowMore = ({ savedJob, handleDelete}) => {
  const navigation = useNavigate();

  const handelRoute = (id) => {
    console.log("this is ur id : " + id);
    navigation(`/candidate/job-details/${id}`);
  };



  if (!savedJob?.jobs || savedJob?.jobs.length === 0) {
    return (
      <div className="text-gray-500 text-center py-8 flex flex-col justify-center items-center gap-3">
        Oops No jobs.
        <BookmarkX size={40} color="#FF5500" />
      </div>
    );
  }

  return (
    <div className="text-gray-500 py-8 w-full">
      {savedJob?.jobs?.map((jobOffer, idx) => (
        <div
          key={idx}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center 
                     border border-gray-300 rounded-lg p-4 
                     bg-gradient-to-b from-white via-gray-50 to-gray-100 
                     shadow hover:shadow-lg transition-shadow duration-200 mb-4 w-full"
        >
          {/* Job info */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 flex-1 w-full">
            <div className="flex flex-col">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                {jobOffer?.title}
              </h3>
              <p className="text-sm text-gray-600 mb-1">{jobOffer?.roles?.name}</p>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {jobOffer?.skills?.slice(0, 4).map((skill, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-[#1F325A] text-white text-xs rounded-full"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-row items-center gap-4 mt-4 sm:mt-0">
            {/* Delete saved job */}
            <button
              onClick={() => handleDelete(jobOffer?.id)}
              className="p-2 rounded-md bg-red-100 transition-colors"
            >
              {/* <BookmarkX color="#FF0000" size={22} /> */}
              <Trash color="#FF0000" size={22} />
            </button>

            {/* Still show saved icon */}
            {/* <Bookmark color="#FF5500" /> */}

            {/* Apply button */}
            <button
              onClick={() => handelRoute(jobOffer?.id)}
              className="bg-primary-500 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-primary-600"
            >
              Apply
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export const SavedJobs = () => {
  const [savedJob, setIssavedJob] = useState();

  const getSaved = async () => {
    const res = await GetsavedJob();
    setIssavedJob(res);
  };
  useEffect(() => {
    getSaved();
  }, []);

  const handleDelete = async (id) => {
    console.log("Delete job with id:", id);
    // 👉 Call API here to remove saved job
    const res = await DeletesavedJob(id)
    toast.success(res.message)
    setIssavedJob((prev) => ({
      ...prev,
      jobs: prev.jobs.filter((job) => job.id !== id),
    }));
    getSaved();
  };

  return (
    <div className="bg-gray-200 flex flex-col w-full min-h-screen">
      <div className="p-5 flex flex-col gap-3">
        <div className="flex items-center justify-end">
          {/* <button
            className="bg-[#FF5500] text-white px-4 py-2 rounded-sm text-sm font-medium transition-colors cursor-pointer flex flex-row items-center justify-center gap-3"
          >
            Create Request
            <Plus size={20} />
          </button> */}
        </div>

        <div className="bg-white p-4 flex flex-col gap-4 rounded-md">
          <h1 className="text-xl text-left text-primary-500 font-bold">Your Saved jobs</h1>

          {/* Responsive job list */}
          <div className="gap-3 flex flex-col items-center justify-center w-full">
            <ShowMore savedJob={savedJob} handleDelete={handleDelete} />
          </div>
        </div>
      </div>
    </div>
  );
};
