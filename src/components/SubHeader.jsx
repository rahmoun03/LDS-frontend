import React from 'react';
import { useNavigate } from 'react-router-dom';

const SubHeader = ({ setViewMode, viewMode }) => {
  const navigate = useNavigate();
  return (
    <div
      className="fixed top-12 left-0 right-0 bg-white py-4 z-40 min-h-[60px] border border-gray-300"
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex space-x-6">
          <button
            className={`relative text-lg font-semibold transition-colors duration-300 cursor-pointer ${
              viewMode === 'candidate' ? 'text-[#F65A4E]' : 'text-gray-900 hover:text-[#F65A4E]'
            }`}
            onClick={() => {
              console.log("Find Job button clicked, setting viewMode to candidate");
              setViewMode('candidate');
            }}
          >
            Find Job
            {viewMode === 'candidate' && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-[#F65A4E] rounded-full"></span>
            )}
          </button>
          <button
            className={`relative text-lg font-semibold transition-colors duration-300 cursor-pointer ${
              viewMode === 'recruiter' ? 'text-[#F65A4E]' : 'text-gray-900 hover:text-[#F65A4E]'
            }`}
            onClick={() => {
              console.log("Hire Talent button clicked, setting viewMode to recruiter");
              setViewMode('recruiter');
            }}
          >
            Hire Talent
            {viewMode === 'recruiter' && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-[#F65A4E] rounded-full"></span>
            )}
          </button>
        </div>
        <div className="flex space-x-6">
          <button
            className="text-lg font-semibold text-gray-900 hover:text-[#F65A4E] transition-colors duration-300 cursor-pointer"
            onClick={() => {
              console.log("Login button clicked, navigating to /auth/login");
              navigate('/auth/login', {state: { role: viewMode }})
            }}
          >
            Login
          </button>
          <button
            className="text-lg font-semibold text-gray-900 hover:text-[#F65A4E] transition-colors duration-300 cursor-pointer"
            onClick={() => {
              if (viewMode === 'recruiter'){
                navigate('/RecruiterRegistration');
              }
              else if (viewMode === 'candidate'){
                navigate('/CandidateRegistration')
              }
              else{
                console.error('Bad Navigator, Fik Dghol a wld l9a7ba');
              }
              // console.log('Register button clicked, navigating to /auth/Register');
            }}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubHeader;