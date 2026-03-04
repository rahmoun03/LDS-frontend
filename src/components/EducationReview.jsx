import React from 'react';
import { GraduationCap, Calendar, School, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const EducationReview = ({ educations = [] }) => {
  if (!educations || educations.length === 0) {
    return (
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.blue.pill }}
          >
            <GraduationCap className="w-4 h-4" style={{ color: brand.blue.text }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Education</h3>
        </div>
        <div
          className="flex items-center gap-2 p-4 rounded-lg"
          style={{ backgroundColor: brand.gray[50], borderLeft: `4px solid ${brand.gray[300]}` }}
        >
          <AlertCircle className="w-5 h-5" style={{ color: brand.gray[400] }} />
          <p className="text-gray-500 italic">No education information available.</p>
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
          style={{ backgroundColor: brand.blue.pill }}
        >
          <GraduationCap className="w-4 h-4" style={{ color: brand.blue.text }} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Education</h3>
      </div>

      {/* Education Cards */}
      <div className="space-y-4">
        {educations.map((edu, index) => (
          <div
            key={edu.id || index}
            className="border rounded-lg p-5 transition-all hover:shadow-sm"
            style={{ 
              backgroundColor: 'white', 
              borderColor: brand.gray[200],
              borderLeft: `4px solid ${brand.blue.text}`
            }}
          >
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
              <div className="flex-1">
                <h4 className="font-bold text-lg text-gray-900 mb-1">
                  {edu.degree || (
                    <span className="text-gray-400 italic">Degree not specified</span>
                  )}
                </h4>
                <div className="flex items-center gap-2 text-gray-600">
                  <School className="w-4 h-4" />
                  <span className="font-medium">
                    {edu.school || (
                      <span className="text-gray-400 italic">Institution not specified</span>
                    )}
                  </span>
                </div>
              </div>
              <span
                className="inline-flex items-center gap-1 text-sm font-medium px-3 py-1 rounded-full whitespace-nowrap"
                style={{ backgroundColor: brand.blue.pill, color: brand.blue.text }}
              >
                <Calendar className="w-3 h-3" />
                {edu.currently_studying ? 'Current' : 'Completed'}
              </span>
            </div>

            {/* Date Range */}
            <div className="flex items-center gap-2 text-sm mb-3" style={{ color: brand.gray[600] }}>
              <Calendar className="w-4 h-4" />
              <span>
                {edu.start_date && edu.end_date
                  ? `${formatDate(edu.start_date)} - ${formatDate(edu.end_date)}`
                  : edu.start_date
                  ? `${formatDate(edu.start_date)} - Present`
                  : (
                    <span className="text-gray-400 italic">Dates not specified</span>
                  )}
              </span>
            </div>

            {/* Description */}
            {edu.description && (
              <div
                className="p-3 rounded-lg"
                style={{ backgroundColor: brand.gray[50] }}
              >
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {edu.description}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationReview;
