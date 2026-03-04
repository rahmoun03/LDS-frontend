// tools/ProtectRouts.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useCandidateUserStore } from '../store/UserStore';
import { useGetAccessToken } from "../store/useAccessToken";
import { Briefcase } from "lucide-react";

import { brand } from "@/constants/brand";


export default function LoadingPage() {
  return (
    <div
      className="w-full h-screen flex flex-col justify-center items-center"
      style={{ background: `linear-gradient(115deg, ${brand.primary.light} 0%, #FFF 100%)` }}
    >
      <div className="flex flex-col items-center justify-center space-y-6">
        <div className="relative">
          <svg className="animate-spin-slow absolute left-0 top-0 w-16 h-16" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke={brand.primary.base}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="65, 210"
            />
          </svg>
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-md">
            <Briefcase className="text-orange-500 w-8 h-8" />
          </div>
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900">Loading...</h1>
        <p className="text-gray-500 font-medium">
          Please wait while we prepare your LDS experience
        </p>
      </div>
    </div>
  );
}


export const SecureRoute = ({ allowedRoles }) => {
  const isHydrated = useCandidateUserStore(s => s.isHydrated);
  const isLoading = useCandidateUserStore(s => s.isLoading);
  const user = useCandidateUserStore(s => s.user);
  const access = useGetAccessToken(s => s.access);


  const location = useLocation();
  console.log("SECURESTATE ->", { user, isHydrated, isLoading, access });

  if (!access) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If user fetch in progress
  if (isLoading) {
    return <LoadingPage />;
  }

  // If user fetch finished but hydration flag somehow false — show loader for a short moment
  if (!isHydrated) {
    return <LoadingPage />;
  }

  // Unauthorized role
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  // Authorized: render nested routes at this position
  return <Outlet />;
};


export const ProtectFillInfos = ({ children }) => {
  const isLoading = useCandidateUserStore(s => s.isLoading);
  const user = useCandidateUserStore(s => s.user);
  const access = useGetAccessToken(s => s.access);

  if (isLoading) return <LoadingPage />;

  if (!access) {
    return <Navigate to="/login" replace />;
  }

  // only block if the user already has completed profile
  if (user?.isProfileCompleted) {
    return <Navigate to="/client/dashboard" replace />;
  }

  return children;
};


export const ProtectCandidateRegistration = ({ children }) => {
  const isLoading = useCandidateUserStore(s => s.isLoading);
  const user = useCandidateUserStore(s => s.user);
  const access = useGetAccessToken(s => s.access);

  if (isLoading) return <LoadingPage />;

  // If not logged in → redirect to login
  if (!access) {
    return <Navigate to="/login" replace />;
  }

  // If profile is already completed → kick them back to dashboard
  if (user?.isProfileCompleted) {
    return <Navigate to="/candidate/dashboard" replace />;
  }

  // Otherwise → allow them to continue registration flow
  return children;
};


export const RedirectIfAuthenticated = ({ children }) => {
  const { user, isLoading, isHydrated } = useCandidateUserStore();
  const { access } = useGetAccessToken();

  // wait for Zustand hydration or loading
  if (isLoading || !isHydrated) {
    return <LoadingPage />;
  }

  if (access && user) {
    if (user.is_staff) {
      return <Navigate to="/admin/pages/dashboard" replace />;
    } else if (user.role === "candidate") {
      if (user?.profile_completed) {
        if (user?.verification_status === "verified") {
          return <Navigate to="/candidate/dashboard" replace />;
        } else {
          return <Navigate to="/candidate/profile" replace />;
        }
      } else {
        return <Navigate to="/candidate/upload-resume/preview-info" replace />;
      }
    } else if (user.role === "client") {
      if (user?.profile_completed) {
        return <Navigate to="/client/explore" replace />;
      } else {
        return <Navigate to="/client/complete_informations" replace />;
      }
    } else {
      return <Navigate to="/" replace />;
    }
  } else {
    // otherwise allow access to login/register
    return children;
  }
};