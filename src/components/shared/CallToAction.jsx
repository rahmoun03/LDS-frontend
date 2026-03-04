import React from 'react';
import bg from '../../../public/herosection/CTAsection.png'



export const CallToAction = () => {
  return (
    <div
      className="flex flex-col items-center justify-center text-white min-h-[50vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className=" p-8 rounded-xl text-center flex flex-col gap-8">
        <h2 className="text-3xl md:text-6xl font-bold mb-6 text-white dark:text-white">
          What are you waiting for?
        </h2>

        <div className="flex flex-col sm:flex-row justify-center gap-8">
          <button className="px-6 py-3 bg-primary-500 text-white rounded-lg font-bold text-lg hover:bg-[#E04B00] transition-colors duration-200 shadow-md">
            Start Hiring
          </button>
          <button className="px-6 py-3 bg-white text-primary-500 border-2 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors duration-200 shadow-md">
            Start Your Job Search
          </button>
        </div>
      </div>
    </div>
  );
}