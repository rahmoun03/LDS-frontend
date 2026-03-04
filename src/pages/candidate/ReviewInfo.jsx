import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, FileCheck, Loader } from 'lucide-react';
import PersonalInfoReview from '../../components/PersonalInfoReview';
import WorkExperienceReview from '../../components/WorkExperienceReview';
import EducationReview from '../../components/EducationReview';
import SkillsReview from '../../components/SkillsReview';
import LanguagesReview from '../../components/LanguagesReview';
import ProjectsReview from '../../components/ProjectsReview';

// Brand tokens
import { brand } from "@/constants/brand";

const ReviewInfo = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('resumeForm'));
    if (savedData) {
      setFormData(savedData);
    }
    setIsLoading(false);
  }, []);

  const handleBack = () => {
    localStorage.setItem('currentStipper', 1);
    navigate('/candidate/upload-resume/preview-info');
  };

  const handleContinue = () => {
    localStorage.setItem('currentStipper', 3);
    navigate('/candidate/upload-resume/complete-profile');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: brand.gray[50] }}>
        <Loader className="w-8 h-8 animate-spin" style={{ color: brand.primary.base }} />
      </div>
    );
  }

  if (!formData || Object.keys(formData).length === 0) {
    return (
      <div className="min-h-screen pb-24" style={{ backgroundColor: brand.gray[50] }}>
        <div className="max-w-5xl mx-auto p-6">
          <div
            className="bg-white rounded-xl shadow-sm border p-8 text-center"
            style={{ borderColor: brand.gray[200] }}
          >
            <FileCheck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Information to Review</h3>
            <p className="text-gray-500 mb-6">Please complete the previous steps first.</p>
            <button
              onClick={handleBack}
              className="text-white px-6 py-2 rounded-lg font-semibold transition-colors shadow-sm"
              style={{ backgroundColor: brand.primary.base }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brand.primary.hover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brand.primary.base)}
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: brand.gray[50] }}>
      <div className="max-w-5xl mx-auto p-6">
        <div
          className="bg-white rounded-xl shadow-sm border p-8 space-y-6"
          style={{ borderColor: brand.gray[200] }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: brand.blue.pill }}
            >
              <FileCheck className="w-5 h-5" style={{ color: brand.blue.text }} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Review Your Information</h2>
          </div>

          {/* Review Sections */}
          <PersonalInfoReview data={formData.personal} role={formData.roles?.[0]} />

          <hr className="border-gray-200" />

          <WorkExperienceReview experiences={formData.experiences} />

          <hr className="border-gray-200" />

          <EducationReview educations={formData.educations} />

          <hr className="border-gray-200" />

          <SkillsReview skills={formData.skills} />

          <hr className="border-gray-200" />

          <ProjectsReview projects={formData.projects} />

          <hr className="border-gray-200" />

          <LanguagesReview languages={formData.languages} />

          {/* Footer Buttons */}
          <div className="flex justify-between items-center pt-6 border-t" style={{ borderColor: brand.gray[200] }}>
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-700 font-semibold hover:text-gray-900 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
            <button
              onClick={handleContinue}
              className="text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-sm"
              style={{ backgroundColor: brand.primary.base }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brand.primary.hover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brand.primary.base)}
            >
              Continue
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewInfo;
