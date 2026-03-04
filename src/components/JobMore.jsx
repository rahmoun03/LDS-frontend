import React from "react";
import {
  MapPin,
  Briefcase,
  Calendar,
  BookOpen,
  Clock,
  CalendarDays,
  Loader,
} from "lucide-react";

// Brand tokens
import { brand } from "@/constants/brand";


const JobDetailsPage = ({ jobData, onApplyClick, isLoadingMatch = false }) => {
  // Default data structure - replace with your actual data
  const job = jobData || {
    title: "UX/UI Designer",
    location: "Shouth Breeze Center, Banani11",
    jobType: "Full Time",
    datePosted: "posted 1 month ago",
    experience: "1-3 years",
    workingHours: "9 AM - 6 PM",
    workingDays: "Monday - Friday",
    whoWeAreLookingFor: "",
    whatYouWillBeDoing: "",
    itsPlusIfYou: "",
    educationalRequirement: "",
    salary: "",
  };

  const SummaryItem = ({ icon: Icon, label, value, highlight = false }) => (
    <div className="flex items-start gap-3 p-3">
      <div className="flex-shrink-0">
        <Icon
          className="w-6 h-6"
          style={{ color: highlight ? brand.primary.base : brand.gray[700] }}
        />
      </div>
      <div className="flex-1">
        <p
          className="text-sm font-medium mb-1"
          style={{ color: highlight ? brand.primary.base : brand.gray[500] }}
        >
          {label}
        </p>
        <p className="font-semibold" style={{ color: brand.gray[900] }}>
          {value}
        </p>
      </div>
    </div>
  );

  const Section = ({ title, content }) => {
    if (!content) return null;
    return (
      <div className="mb-8">
        <h2
          className="text-2xl font-bold mb-4"
          style={{ color: brand.gray[900] }}
        >
          {title}
        </h2>
        <p className="whitespace-pre-line" style={{ color: brand.gray[700] }}>
          {content}
        </p>
      </div>
    );
  };

  return (
    <div className="w-full bg-gray-50">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Job Details */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            {/* Job Title */}
            <h1
              className="text-4xl font-bold mb-8"
              style={{ color: brand.gray[900] }}
            >
              {job.title}
            </h1>

            {/* Sections */}
            <Section
              title="Who are we looking for"
              content={job.whoWeAreLookingFor}
            />
            <Section
              title="What you will be doing"
              content={job.whatYouWillBeDoing}
            />
            <Section title="Its a plus if you" content={job.itsPlusIfYou} />
            <Section
              title="Educational requirement"
              content={job.educationalRequirement}
            />
            <Section title="Salary" content={job.salary} />
            <Section title="Working Hours" content={job.workingHours} />
            <Section title="Working Days" content={job.workingDays} />

            {/* Bottom Apply Button */}
            {onApplyClick && (
              <div className="mt-8">
                <button
                  onClick={onApplyClick}
                  disabled={isLoadingMatch}
                  className="w-full py-4 text-white font-bold text-lg rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{ backgroundColor: brand.primary.base }}
                  onMouseEnter={(e) =>
                    !isLoadingMatch && (e.currentTarget.style.backgroundColor = brand.primary.hover)
                  }
                  onMouseLeave={(e) =>
                    !isLoadingMatch && (e.currentTarget.style.backgroundColor = brand.primary.base)
                  }
                >
                  {isLoadingMatch ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Calculating Match...
                    </>
                  ) : (
                    "Apply Now"
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Job Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden sticky top-6">
            {/* Apply Button */}
            {onApplyClick && (
              <button
                onClick={onApplyClick}
                disabled={isLoadingMatch}
                className="w-full py-4 text-white font-bold text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ backgroundColor: brand.primary.base }}
                onMouseEnter={(e) =>
                  !isLoadingMatch && (e.currentTarget.style.backgroundColor = brand.primary.hover)
                }
                onMouseLeave={(e) =>
                  !isLoadingMatch && (e.currentTarget.style.backgroundColor = brand.primary.base)
                }
              >
                {isLoadingMatch ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Calculating...
                  </>
                ) : (
                  "Apply Now"
                )}
              </button>
            )}

            {/* Job Summary Section */}
            <div className="p-6">
              <h3
                className="text-xl font-bold mb-4"
                style={{ color: brand.gray[900] }}
              >
                Job Summary
              </h3>

              <div
                className="rounded-lg divide-y"
                style={{
                  backgroundColor: brand.primary.light,
                  borderColor: brand.gray[200],
                }}
              >
                <SummaryItem
                  icon={MapPin}
                  label="Location"
                  value={job.location}
                  highlight
                />
                <SummaryItem
                  icon={Briefcase}
                  label="Job Type"
                  value={job.jobType}
                  highlight
                />
                <SummaryItem
                  icon={Calendar}
                  label="Date posted"
                  value={job.datePosted}
                  highlight
                />
                <SummaryItem
                  icon={BookOpen}
                  label="Experience"
                  value={job.experience}
                  highlight
                />
                <SummaryItem
                  icon={Clock}
                  label="Working Hours"
                  value={job.workingHours}
                  highlight
                />
                <SummaryItem
                  icon={CalendarDays}
                  label="Working Days"
                  value={job.workingDays}
                  highlight
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;
