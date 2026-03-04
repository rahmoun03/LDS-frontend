import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ResumeUploader from '../../components/ResumeUploader';
import PersonalInfo from '../../components/PersonalInfo';
import WorkExperience from '../../components/WorkExperience';
import Education from '../../components/Education';
import Skills from '../../components/Skills';
import Languages from '../../components/Languages';
import Projects from '../../components/Projects';
import { getCookieValue } from '../../tools/getCookieValue';
import { userProfileData } from '@/api/auth';
import { uploadResumeFile } from '@/api/resume';
import { ChevronRight, Upload, FileText, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

// Brand tokens
import { brand } from "@/constants/brand";

const UploadResume = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [rolesList, setRolesList] = useState();
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    personal: {},
    experiences: [],
    educations: [],
    skills: [],
    projects: [],
    roles: [],
    role_experience: 0,
    languages: [],
    file: null,
  });

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('resumeForm'));
    if (savedData) {
      setFormData(savedData);
      setRolesList(savedData.roles);
    }

    async function fetchData() {
      try {
        const data = await userProfileData('GET');
        setFormData((prev) => ({ ...prev, personal: data }));
      } catch (error) {
        console.error('Fetch Error:', error);
      }
    }
    fetchData();
    setLoading(false);
  }, []);

  const handleFileUpload = async (file) => {
    try {
      if (file) {
        setLoading(true);
        const data = await uploadResumeFile(file);
        const resume = data['resume Details'];

        const newFormData = {
          experiences: resume.experiences || [],
          educations: resume.educations || [],
          skills: resume.skills || [],
          projects: resume.projects || [],
          roles: resume.roles || [],
          languages: resume.languages || [],
          file,
        };

        setRolesList(resume.roles);
        setFormData((prev) => ({ ...newFormData, personal: prev.personal }));

        const { file: _, ...dataToSave } = newFormData;
        localStorage.setItem('resumeForm', JSON.stringify(dataToSave));
      }
    } catch (err) {
      console.error('Upload error:', err);
      toast.error(err.message || 'An error occurred while uploading the resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    let firstErrorField = null;

    // Personal Info validation
    if (!formData.personal.phone_number?.trim()) {
      newErrors.phone_number = 'Phone number is required';
      if (!firstErrorField) firstErrorField = 'phone_number';
    }

    if (!formData.personal.location?.trim()) {
      newErrors.location = 'Location is required';
      if (!firstErrorField) firstErrorField = 'location';
    }

    if (!formData.roles || formData.roles.length === 0 || !formData.roles[0]?.name) {
      newErrors.jobTitle = 'Job title is required';
      if (!firstErrorField) firstErrorField = 'jobTitle';
    }

    // Work Experience validation
    formData.experiences.forEach((exp, index) => {
      if (!exp.company?.trim()) {
        newErrors[`experiences.${index}.company`] = 'Company name is required';
        if (!firstErrorField) firstErrorField = `experiences.${index}.company`;
      }

      if (!exp.position?.trim()) {
        newErrors[`experiences.${index}.position`] = 'Position is required';
        if (!firstErrorField) firstErrorField = `experiences.${index}.position`;
      }

      if (!exp.start_date) {
        newErrors[`experiences.${index}.start_date`] = 'Start date is required';
        if (!firstErrorField) firstErrorField = `experiences.${index}.start_date`;
      }
    });

    setErrors(newErrors);

    // Scroll to first error
    if (firstErrorField && Object.keys(newErrors).length > 0) {
      setTimeout(() => {
        const errorElement = document.querySelector(`[name="${firstErrorField}"], [id*="${firstErrorField}"]`);
        if (errorElement) {
          errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          errorElement.focus();
        } else {
          // If specific field not found, scroll to top of form
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);

      // Show error toast
      toast.error('Please fill in all required fields');
      return false;
    }

    return true;
  };

  const handleContinue = () => {
    if (!validateForm()) {
      return;
    }

    // Save and navigate
    localStorage.setItem('resumeForm', JSON.stringify(formData));
    localStorage.setItem('currentStipper', 2);
    // toast.success('Information saved successfully!');

    setTimeout(() => {
      navigate('/candidate/upload-resume/review-info');
    }, 500);
  };

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: brand.gray[50] }}>
      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="flex flex-col items-center gap-4">
            <Loader className="w-12 h-12 animate-spin" style={{ color: brand.primary.base }} />
            <p className="text-white font-medium">Processing your resume...</p>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Upload Section */}
        <div
          className="bg-white rounded-xl p-8 shadow-sm border"
          style={{ borderColor: brand.gray[200] }}
        >
          <ResumeUploader onFileUpload={handleFileUpload} />
        </div>

        {/* Preview Section */}
        <div
          className="bg-white rounded-xl shadow-sm border p-8 space-y-6"
          style={{ borderColor: brand.gray[200] }}
        >
          <PersonalInfo
            data={formData.personal}
            roles={formData.roles}
            rolesList={rolesList}
            exp={formData.role_experience}
            onChange={(data) => {
              setFormData((prev) => ({ ...prev, personal: data }));
              // Clear errors for changed fields
              setErrors(prev => ({ ...prev, phone_number: undefined, location: undefined }));
            }}
            onChangeRole={(roles) => {
              setFormData((prev) => ({ ...prev, roles }));
              // Clear job title error
              setErrors(prev => ({ ...prev, jobTitle: undefined }));
            }}
            errors={errors}
          />

          <hr className="border-gray-200" />

          <WorkExperience
            experiences={formData.experiences}
            onChange={(experiences) => {
              setFormData((prev) => ({ ...prev, experiences }));
              // Clear experience errors when data changes
              const newErrors = { ...errors };
              Object.keys(newErrors).forEach(key => {
                if (key.startsWith('experiences.')) {
                  delete newErrors[key];
                }
              });
              setErrors(newErrors);
            }}
            errors={errors}
          />

          <hr className="border-gray-200" />

          <Projects
            projects={formData.projects}
            onChange={(projects) => setFormData((prev) => ({ ...prev, projects }))}
          />

          <hr className="border-gray-200" />

          <Education
            education={formData.educations}
            onChange={(educations) => setFormData((prev) => ({ ...prev, educations }))}
          />

          <hr className="border-gray-200" />

          <Skills
            skills={formData.skills}
            onChange={(skills) => setFormData((prev) => ({ ...prev, skills }))}
          />

          <hr className="border-gray-200" />

          <Languages
            languages={formData.languages}
            onChange={(languages) => setFormData((prev) => ({ ...prev, languages }))}
          />

          {/* Continue Button */}
          <div className="flex justify-end pt-6">
            <button
              onClick={handleContinue}
              className="text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors shadow-sm"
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

export default UploadResume;
