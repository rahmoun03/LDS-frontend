import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, ChevronLeft, Loader, User } from 'lucide-react';
import { getCookieValue } from '../../tools/getCookieValue';
import { updateResume } from '@/api/resume';
import { putAvatar } from '@/api/auth';
import { candidateMe } from '@/api/candidate';

// Brand tokens
import { brand } from "@/constants/brand";

const DEFAULT_PHOTO = '../assets/icons/user.png';

const CompleteProfile = () => {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState({
    photo: null,
    showPhoto: DEFAULT_PHOTO,
    summary: ''
  });
  const [formData, setFormData] = useState({
    personal: {},
    experiences: [],
    educations: [],
    skills: [],
    projects: [],
    roles: [],
    role_experience: 0,
    languages: [],
    file: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('resumeForm'));
    if (savedData) setFormData(savedData);

    const savedSummary = localStorage.getItem('profileSummary');
    const savedPhoto = localStorage.getItem('profilePhoto');

    setProfileData(prev => ({
      ...prev,
      summary: savedSummary || '',
      showPhoto: savedPhoto || DEFAULT_PHOTO
    }));
  }, []);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 6 * 1024 * 1024) {
      alert('Max file size is 6MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      setProfileData(prev => ({
        ...prev,
        showPhoto: ev.target.result,
        photo: file
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setProfileData(prev => ({
      ...prev,
      showPhoto: DEFAULT_PHOTO,
      photo: null
    }));
  };

  const handleSummaryChange = (e) => {
    setProfileData(prev => ({ ...prev, summary: e.target.value }));
  };

  const handleBack = () => {
    localStorage.setItem('currentStipper', 2);
    navigate('/candidate/upload-resume/review-info');
  };

  const handleComplete = async () => {
    setIsSubmitting(true);
    try {
      const csrf = getCookieValue('csrftoken');
      if (!csrf) throw new Error('CSRF token missing. Refresh and try again.');

      const { personal, file, ...dataToSend } = formData;

      dataToSend.role_experience = personal.role_experience || '0';
      console.log("role experience set to:", dataToSend.role_experience);
      console.log('DATA TO SEND IN COMPLETE PROFILE:', dataToSend);
      console.log('PERSONAL DATA IN COMPLETE PROFILE:', formData);

      const update = await updateResume(dataToSend);

      if (profileData.photo) await putAvatar(profileData.photo);

      const candidate = { ...personal, bio: profileData.summary };
      delete candidate.avatar;

      const updateBio = await candidateMe('PUT', candidate);

      localStorage.removeItem('resumeForm');
      localStorage.removeItem('currentStipper');
      navigate('/candidate/profile');

    } catch (e) {
      console.error(e);
      alert(e.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: brand.gray[50] }}>
      <div className="max-w-4xl mx-auto p-6">
        <div
          className="bg-white rounded-xl p-8 shadow-sm border"
          style={{ borderColor: brand.gray[200] }}
        >
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Complete Your Profile</h2>
            <p className="text-gray-600">Add a final touch to make your profile stand out.</p>
          </div>

          <div className="flex flex-col gap-8">
            {/* Photo Upload Section */}
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <div className="relative">
                <div
                  className="w-32 h-32 rounded-full border-4 overflow-hidden shadow-lg"
                  style={{ borderColor: brand.gray[200] }}
                >
                  {profileData.showPhoto !== DEFAULT_PHOTO ? (
                    <img
                      src={profileData.showPhoto}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{ backgroundColor: brand.gray[100] }}
                    >
                      <User className="w-16 h-16" style={{ color: brand.gray[400] }} />
                    </div>
                  )}
                </div>
                <label
                  htmlFor="photoInput"
                  className="absolute bottom-0 right-0 rounded-full p-2.5 cursor-pointer border-4 border-white shadow-md transition-transform hover:scale-110"
                  style={{ backgroundColor: brand.primary.base }}
                >
                  <Camera className="w-5 h-5 text-white" />
                  <input
                    id="photoInput"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                  />
                </label>
              </div>

              <div className="flex-1">
                <div className="font-semibold text-gray-900 mb-1">Profile Photo</div>
                <p className="text-gray-600 text-sm mb-2">
                  Add a professional photo to personalize your profile.
                </p>
                {profileData.showPhoto !== DEFAULT_PHOTO && (
                  <button
                    onClick={handleRemovePhoto}
                    className="text-red-600 text-sm font-semibold hover:underline transition-colors"
                  >
                    Remove Photo
                  </button>
                )}
              </div>
            </div>

            {/* Summary Section */}
            <div className="w-full">
              <label className="block font-bold mb-2 text-gray-900" htmlFor="summary">
                Professional Summary
              </label>
              <textarea
                id="summary"
                value={profileData.summary}
                onChange={handleSummaryChange}
                maxLength="500"
                rows="6"
                className="w-full px-4 py-3 border rounded-lg resize-none placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
                style={{ borderColor: brand.gray[300], backgroundColor: brand.gray[50] }}
                placeholder="Write a compelling summary of your professional background and career goals..."
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-gray-500 text-sm">
                  {profileData.summary.length}/500 characters
                </span>
                {profileData.summary.length >= 450 && (
                  <span className="text-sm font-medium" style={{ color: brand.primary.base }}>
                    {500 - profileData.summary.length} remaining
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pt-6 border-t" style={{ borderColor: brand.gray[200] }}>
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-700 font-semibold hover:text-gray-900 transition-colors"
              disabled={isSubmitting}
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>

            <div className="flex gap-4 items-center">
              <button
                onClick={handleComplete}
                className="font-semibold hover:underline transition-colors"
                style={{ color: brand.gray[600] }}
                disabled={isSubmitting}
              >
                Skip
              </button>
              <button
                onClick={handleComplete}
                className={`text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-sm ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                style={{ backgroundColor: isSubmitting ? brand.gray[400] : brand.primary.base }}
                onMouseEnter={(e) => !isSubmitting && (e.currentTarget.style.backgroundColor = brand.primary.hover)}
                onMouseLeave={(e) => !isSubmitting && (e.currentTarget.style.backgroundColor = brand.primary.base)}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Complete Profile'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompleteProfile;
