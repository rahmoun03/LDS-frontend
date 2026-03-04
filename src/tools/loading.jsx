import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useCandidateUserStore } from '../store/UserStore';
import { useGetAccessToken } from "../store/useAccessToken";
import { Briefcase } from "lucide-react";

import { brand } from "@/constants/brand";


export const LoadingPage = () =>  {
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
