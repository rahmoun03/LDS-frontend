import React from 'react';
import { Briefcase, Calendar, Building2, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const WorkExperienceReview = ({ experiences = [] }) => {
  if (!experiences || experiences.length === 0) {
    return (
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.primary.light }}
          >
            <Briefcase className="w-4 h-4" style={{ color: brand.primary.base }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Work Experience</h3>
        </div>
        <div
          className="flex items-center gap-2 p-4 rounded-lg"
          style={{ backgroundColor: brand.gray[50], borderLeft: `4px solid ${brand.gray[300]}` }}
        >
          <AlertCircle className="w-5 h-5" style={{ color: brand.gray[400] }} />
          <p className="text-gray-500 italic">No work experience available.</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: brand.primary.light }}
        >
          <Briefcase className="w-4 h-4" style={{ color: brand.primary.base }} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Work Experience</h3>
      </div>

      {/* Experience Cards */}
      <div className="space-y-4">
        {experiences.map((exp, index) => (
          <div
            key={exp.id || index}
            className="border rounded-lg p-5 transition-all hover:shadow-sm"
            style={{ 
              backgroundColor: 'white', 
              borderColor: brand.gray[200],
              borderLeft: `4px solid ${brand.primary.base}`
            }}
          >
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
              <div className="flex-1">
                <h4 className="font-bold text-lg text-gray-900 mb-1">
                  {exp.position || (
                    <span className="text-gray-400 italic">Position not specified</span>
                  )}
                </h4>
                <div className="flex items-center gap-2 text-gray-600">
                  <Building2 className="w-4 h-4" />
                  <span className="font-medium">
                    {exp.company || (
                      <span className="text-gray-400 italic">Company not specified</span>
                    )}
                  </span>
                </div>
              </div>
              <span
                className="inline-flex items-center gap-1 text-sm font-medium px-3 py-1 rounded-full whitespace-nowrap"
                style={{ backgroundColor: brand.primary.light, color: brand.primary.base }}
              >
                <Calendar className="w-3 h-3" />
                {exp.currently_working ? 'Current' : 'Past'}
              </span>
            </div>

            {/* Date Range */}
            <div className="flex items-center gap-2 text-sm mb-3" style={{ color: brand.gray[600] }}>
              <Calendar className="w-4 h-4" />
              <span>
                {exp.start_date && exp.end_date
                  ? `${formatDate(exp.start_date)} - ${formatDate(exp.end_date)}`
                  : exp.start_date
                  ? `${formatDate(exp.start_date)} - Present`
                  : (
                    <span className="text-gray-400 italic">Dates not specified</span>
                  )}
              </span>
            </div>

            {/* Description */}
            {exp.description && (
              <div
                className="p-3 rounded-lg"
                style={{ backgroundColor: brand.gray[50] }}
              >
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {exp.description}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkExperienceReview;
