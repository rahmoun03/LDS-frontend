import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  CircleOff,
  Clock,
  MapPin,
  Building2,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Eye
} from "lucide-react";
import { GetApplayedOffers } from '../../api/offers';
import toast from 'react-hot-toast';
import { useGetApplications } from "../../hook/useApplication";
import Logo from '../../../public/assets/logo/lds.jpeg';

// Brand tokens
import { brand as baseBrand } from '@/constants/brand';

const brand = {
  ...baseBrand,
  status: {
    underReview: { bg: "#FEF3C7", text: "#92400E", icon: Clock },
    interview: { bg: "#D1FAE5", text: "#065F46", icon: CheckCircle },
    offer: { bg: "#EEF5FF", text: "#1E3A8A", icon: TrendingUp },
    rejected: { bg: "#FEE2E2", text: "#991B1B", icon: AlertCircle }
  }
};

const getStatusConfig = (status) => {
  const normalized = status?.toLowerCase().replace(/\s+/g, '');
  switch (normalized) {
    case 'underreview':
    case 'pending':
      return brand.status.underReview;
    case 'interview':
    case 'scheduled':
      return brand.status.interview;
    case 'offer':
    case 'accepted':
      return brand.status.offer;
    case 'rejected':
    case 'declined':
      return brand.status.rejected;
    default:
      return { bg: brand.gray[100], text: brand.gray[700], icon: Clock };
  }
};

const ShowMore = ({ getApplied, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div
          className="animate-spin rounded-full h-10 w-10 border-b-2"
          style={{ borderColor: brand.primary.base }}
        />
      </div>
    );
  }

  if (!getApplied || getApplied?.length === 0) {
    return (
      <div className="text-center py-16 flex flex-col items-center gap-4">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ backgroundColor: brand.gray[100] }}
        >
          <CircleOff size={40} style={{ color: brand.gray[400] }} />
        </div>
        <div>
          <p className="text-gray-700 font-semibold text-lg mb-1">No Applications Yet</p>
          <p className="text-gray-500 text-sm">Start applying to jobs to see them here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 py-4">
      {getApplied?.slice().reverse().map((application, idx) => {
        const job = application.joboffer;
        const statusConfig = getStatusConfig(application.status);
        const StatusIcon = statusConfig.icon;

        return (
          <motion.div
            key={application.id || idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="border rounded-xl p-5 bg-white hover:shadow-md transition-all"
            style={{ borderColor: brand.gray[200] }}
          >
            {/* Company Logo */}
            <div className="mb-4">
              <img
                src={Logo}
                alt="Leadex Digital Studio"
                className="w-16 h-16 rounded-lg object-cover border"
                style={{ borderColor: brand.gray[200] }}
              />
            </div>

            {/* Company Name */}
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-4 h-4" style={{ color: brand.gray[500] }} />
              <span className="text-sm font-medium text-gray-600">
                Leadex Digital Studio
              </span>
            </div>

            {/* Job Title */}
            <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
              {job?.title || 'Job Position'}
            </h3>

            {/* Description */}
            {job?.description && (
              <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                {job.description}
              </p>
            )}

            {/* Location */}
            <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
              <MapPin className="w-4 h-4 text-gray-500" />
              <span>Marrakech, Morocco</span>
            </div>

            {/* Status Badge */}
            <div className="mb-4">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{
                  backgroundColor: statusConfig.bg,
                  color: statusConfig.text
                }}
              >
                <StatusIcon className="w-4 h-4" />
                <span className="text-sm font-semibold capitalize">
                  {application.status?.replace(/([A-Z])/g, ' $1').trim() || 'Pending'}
                </span>
              </div>
            </div>

            {/* Applied Date */}
            {application.applied_date && (
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  Applied {new Date(application.applied_date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
            )}

            {/* View Details Button */}
            <div className="flex justify-end">
              {/* <button
                onClick={() => {
                  console.log('View application:', application.id);
                }}
                className="flex items-center gap-2 px-4 py-2 border rounded-lg font-medium transition-all hover:shadow-sm text-sm"
                style={{
                  borderColor: brand.gray[300],
                  color: brand.gray[700]
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = brand.primary.base;
                  e.currentTarget.style.color = brand.primary.base;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = brand.gray[300];
                  e.currentTarget.style.color = brand.gray[700];
                }}
              >
                <Eye className="w-4 h-4" />
                View
              </button> */}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

const Page = () => {
  const [getApplied, setIsApplied] = useState([]);
  const { applications, isLoading, error } = useGetApplications();

  const applicationCount = applications?.length || 0;

  return (
    <div className="w-full">
      <div className="mx-auto px-4 sm:px-6 py-8 pb-24">
        {/* Applications List */}
        <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: brand.gray[200] }}>
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: brand.primary.light }}
            >
              <Briefcase className="w-6 h-6" style={{ color: brand.primary.base }} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
              <p className="text-sm text-gray-500">
                {applicationCount} {applicationCount === 1 ? 'application' : 'applications'} in progress
              </p>
            </div>
          </div>
          <ShowMore getApplied={applications} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default Page;
