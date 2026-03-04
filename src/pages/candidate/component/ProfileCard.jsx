import React, { useState, useEffect } from 'react';
import {
  Camera,
  Mail,
  Phone,
  Pencil,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Clock10,
  XOctagon,
  Calendar,
  UserCheck,
  RefreshCcw
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSocketStore } from '../../../store/socketStore';
import { useVerifyCandidate } from '../../../hook/useCandidate';
import { putAvatar } from '../../../api/auth';
import { useGetProfileData } from '../../../hook/useProfile';
import { useQueryClient } from "@tanstack/react-query";
import { getMediaPath } from '../../../tools/AvatarParser';
const STATUS_CONFIG = {
  not_requested: {
    icon: AlertTriangle,
    bg: 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200',
    label: 'Verification Needed',
    color: 'text-amber-700',
    description: 'Your profile is not yet verified. Please verify to become visible to recruiters and unlock application features.',
    cta: 'Verify Now',
    ctaType: 'primary',
    showCTA: true
  },
  pending: {
    icon: Clock10,
    bg: 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200',
    label: 'Verification Pending',
    color: 'text-yellow-800',
    description: 'Your verification request is being reviewed. You will be notified once your profile is approved.',
    showCTA: false
  },
  approved_for_interview: {
    icon: UserCheck,
    bg: 'bg-gradient-to-r from-blue-50 to-indigo-50 border-indigo-200',
    label: 'Approved for Interview',
    color: 'text-blue-800',
    description: 'You are approved for interview. Watch for scheduling details.',
    showCTA: false
  },
  scheduled: {
    icon: Calendar,
    bg: 'bg-gradient-to-r from-violet-50 to-purple-50 border-violet-200',
    label: 'Interview Scheduled',
    color: 'text-violet-800',
    description: 'Your interview has been scheduled. Check your email for instructions.',
    showCTA: false
  },
  rejected: {
    icon: XOctagon,
    bg: 'bg-gradient-to-r from-red-50 to-rose-50 border-red-200',
    label: 'Verification Rejected',
    color: 'text-red-800',
    description: 'Unfortunately, your verification was rejected. Please retry.',
    cta: 'Resubmit Verification',
    ctaType: 'danger',
    showCTA: true
  },
  verified: {
    icon: CheckCircle,
    bg: 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200',
    label: 'Profile Verified',
    color: 'text-green-800',
    description: 'Your profile is verified and visible to recruiters.',
    showCTA: false
  }
};

export default function ProfileCard({ user, bio }) {
  const navigate = useNavigate();
  const { name, title, email, avatar } = user;

  const verifyCandidate = useVerifyCandidate();
  const send = useSocketStore((e) => e.send);
  const [profileImage, setProfileImage] = useState(avatar);
  const [tempBio, setTempBio] = useState(bio);
  const [isEditable, setIsEditable] = useState(false);
  const { profile } = useGetProfileData();
  const verifyStatus = profile?.verification_status;
  const queryClient = useQueryClient();
  async function changeAvatarReq(file) {
    try {
      await putAvatar(file);
    } catch (err) {
      console.log('Error uploading image', err);
    }
  }

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfileImage(imageURL);
      changeAvatarReq(file);
    }
  };

  const handleVerifyClick = async () => {
    await verifyCandidate.mutateAsync({ verification_status: 'pending' });
    queryClient.invalidateQueries({ queryKey: ["profile"] });

  };

  const status = STATUS_CONFIG[verifyStatus] || STATUS_CONFIG.not_requested;
  const StatusIcon = status.icon;

  useEffect(() => {
    return () => {
      if (profileImage.startsWith('blob:')) {
        URL.revokeObjectURL(profileImage);
      }
    };
  }, [profileImage]);

  return (
    <div className="bg-white border border-[#D8D8D8] rounded-xl shadow-sm p-6 mb-8 w-full font-[Montserrat] flex flex-col gap-6">
      {/* VERIFICATION BANNER */}
      <div className={`w-full ${status.bg} border rounded-lg p-4 flex flex-col sm:flex-row gap-4 sm:items-start`}>
        <div className="flex items-center gap-3 w-full sm:w-1/2">
          <StatusIcon className={`w-6 h-6 ${status.color}`} />
          <div>
            <h3 className={`text-sm font-semibold ${status.color}`}>{status.label}</h3>
            <p className="text-xs text-gray-700">{status.description}</p>
          </div>
        </div>
        {status.showCTA && (
          <button
            onClick={handleVerifyClick}
            className={`w-full sm:w-auto mt-2 sm:mt-0 inline-flex items-center gap-2 justify-center px-4 py-2 text-sm font-medium text-white rounded-lg shadow-sm transition-colors
            ${status.ctaType === 'primary'
                ? 'bg-orange-500 hover:bg-orange-600'
                : 'bg-red-600 hover:bg-red-700'}`}
          >
            {status.ctaType === 'primary' ? <CheckCircle className="w-4 h-4" /> : <RefreshCcw className="w-4 h-4" />}
            {status.cta} <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* PROFILE IMAGE + INFO */}
      <div className="flex flex-col sm:flex-row gap-6 w-full items-center sm:items-start sm:gap-10">
        {/* PROFILE IMAGE */}
        <div className="relative w-32 h-32 sm:w-36 sm:h-36">
          <img
            src={`${profileImage}`}
            alt={`${name}'s profile`}
            className="w-full h-full rounded-full object-cover border-4 border-primary-500"
            loading="lazy"
          />
          <label
            htmlFor="imageUpload"
            className="absolute bottom-1 right-1 bg-orange-500 p-2 rounded-full cursor-pointer shadow-md hover:bg-orange-600 transition"
          >
            <Camera size={16} color="white" />
          </label>
          <input
            type="file"
            id="imageUpload"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        {/* USER INFO */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left w-full sm:flex-1">
          {/* Name with Verified Badge */}
          <div className="flex flex-col items-center sm:items-start gap-2">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900">{name}</h1>
              {verifyStatus === 'verified' && (
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-50 border border-green-200">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-xs font-semibold text-green-700">Verified</span>
                </div>
              )}
            </div>
            <p className="text-gray-600 text-base">{title || 'Candidate Profile'}</p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap gap-3 justify-center sm:justify-start mt-5">
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors hover:bg-orange-50"
              style={{ borderColor: '#E5E7EB' }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#FFF4EC' }}
              >
                <Mail size={16} style={{ color: '#FF5500' }} />
              </div>
              <span className="text-sm text-gray-700 font-medium">{email || 'N/A'}</span>
            </div>

            <div
              className="flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors hover:bg-orange-50"
              style={{ borderColor: '#E5E7EB' }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#FFF4EC' }}
              >
                <Phone size={16} style={{ color: '#FF5500' }} />
              </div>
              <span className="text-sm text-gray-700 font-medium">{profile?.phone_number || 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* BIO SECTION */}
      <div className="w-full border-t pt-4">
        <div className="flex items-center justify-between">
          <h2 className="font-medium text-black text-lg">Professional Summary</h2>
          <button
            type="button"
            onClick={() => setIsEditable(!isEditable)}
            className="text-sm text-orange-500 flex items-center gap-1 hover:underline"
          >
            {!isEditable && <Pencil size={14} />}
            {isEditable ? 'Save' : 'Edit'}
          </button>
        </div>
        {isEditable ? (
          <textarea
            value={tempBio}
            onChange={(e) => setTempBio(e.target.value)}
            className="w-full border rounded p-3 mt-3 text-gray-700 focus:border-orange-500 focus:ring-1 focus:ring-orange-400"
          />
        ) : (
          <p className="mt-3 text-gray-700 leading-relaxed">{tempBio || 'No professional summary provided yet.'}</p>
        )}
      </div>
    </div>
  );
}
