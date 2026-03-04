import React, { useState } from 'react';

// Assets
import headerBg from '../../assets/hive/Header.png';
import honey from '../../assets/hive/honey.png';
import beecart from '../../assets/hive/beecart.svg';
import beecart1 from '../../assets/hive/beecart1.svg';
import beecart2 from '../../assets/hive/beecart2.svg';
import littlebee from '../../assets/hive/littelbee.png';

// Step Card Component
const StepCard = ({ number, title, description, icon }) => (
  <div className="bg-white rounded-xl p-4 sm:p-5 lg:p-6 border border-orange-200 shadow-sm hover:shadow-lg transition-all duration-300 min-w-[140px] sm:min-w-[160px] lg:min-w-[200px]">
    <div className="text-xs sm:text-sm font-bold text-black mb-1 sm:mb-2">
      <span className="text-orange-500">{number}</span> {title}
    </div>
    <p className="text-[10px] sm:text-xs lg:text-sm text-gray-600 mb-3 sm:mb-4 leading-relaxed">
      {description}
    </p>
    {icon && (
      <div className="flex justify-center">
        <img src={icon} alt={title} className="w-20 sm:w-24 lg:w-28 h-auto" />
      </div>
    )}
  </div>
);

const HowitWorks = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="flex flex-col">
      {/* ========= Hero Section ========= */}
      <section
        className="relative flex items-center justify-center min-h-[50vh] sm:min-h-[60vh] lg:min-h-[70vh] bg-cover bg-center bg-no-repeat text-white px-4 sm:px-6"
        style={{ backgroundImage: `url(${headerBg})` }}
      >
        <div className="max-w-3xl mx-auto py-12 sm:py-16 lg:py-20 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold italic leading-tight mb-3 sm:mb-4">
            For clients who don't want noise<br />
            only nectar
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 leading-relaxed max-w-xl mx-auto">
            Your request enters the Hive.<br />
            Only the right profiles come out.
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

      {/* ========= How It Works Section ========= */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-10 lg:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-2 sm:mb-3">
              How It Works
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              From your need to the perfect match in 4 precise moves
            </p>
          </div>

          {/* Step Cards Grid */}
          <div className="relative">
            {/* Little Bee - Left */}
            <img
              src={littlebee}
              alt="Little Bee"
              className="absolute left-32 sm:-left-8 lg:-left-16 top-1/2 transform -translate-y-1/2 w-12 sm:w-16 lg:w-20 h-auto hidden sm:block"
            />

            {/* Little Bee - Right */}
            <img
              src={littlebee}
              alt="Little Bee"
              className="absolute -right-0 sm:-right-8 lg:-right-16 top-0 w-10 sm:w-14 lg:w-16 h-auto hidden sm:block"
            />

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 max-w-5xl mx-auto">
              <StepCard
                number="1"
                title="Request Your Needs"
                description="Submit your profile requirements & project brief."
                icon={beecart1}
              />
              <StepCard
                number="2"
                title="Choose your profile"
                description="Review recommended Hive profiles & select."
                icon={beecart2}
              />
              <StepCard
                number="3"
                title="Hive schedules the meeting"
                description="Hive sets an introduction with your chosen profile."
                icon={beecart}
              />
              <StepCard
                number="4"
                title="Start work on-site in Marrakech"
                description="The candidate joins your Hive office."
                icon={beecart}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========= Try Our AI Section ========= */}
      <section className="py-10 sm:py-12 lg:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black mb-2 sm:mb-3">
            Try Our AI
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto">
            It filters, verifies, and delivers profiles aligned with your mission fast, clean, and confidential
          </p> */}

          {/* AI Search Box */}
          {/* <div className="max-w-2xl mx-auto bg-[#FFF3E0] rounded-2xl p-4 sm:p-6 lg:p-8">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-orange-500 mb-1 sm:mb-2">
              Experience the Future of Recruitment
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6">
              Try our powered AI
            </p>

            <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Describe your ideal candidate"
                className="flex-1 px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base text-black placeholder-gray-400 focus:outline-none"
              />
              <button
                onClick={handleSearch}
                className="p-3 sm:p-4 bg-orange-500 text-white rounded-full m-1 hover:bg-orange-600 transition-colors"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div> */}
        </div>
      </section>
    </div>
  );
}

export default HowitWorks;