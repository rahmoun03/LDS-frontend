import React from 'react';
import { Zap, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const SkillsReview = ({ skills = [] }) => {
  if (!skills || skills.length === 0) {
    return (
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.primary.light }}
          >
            <Zap className="w-4 h-4" style={{ color: brand.primary.base }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Skills & Expertise</h3>
        </div>
        <div
          className="flex items-center gap-2 p-4 rounded-lg"
          style={{ backgroundColor: brand.gray[50], borderLeft: `4px solid ${brand.gray[300]}` }}
        >
          <AlertCircle className="w-5 h-5" style={{ color: brand.gray[400] }} />
          <p className="text-gray-500 italic">No skills available.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: brand.primary.light }}
        >
          <Zap className="w-4 h-4" style={{ color: brand.primary.base }} />
        </div>
        <div className="flex-1 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">Skills & Expertise</h3>
          <span className="text-sm font-medium" style={{ color: brand.gray[500] }}>
            {skills.length} skill{skills.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Skills Pills */}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="inline-flex items-center px-4 py-2 rounded-lg font-medium text-sm transition-all hover:shadow-sm"
            style={{ 
              backgroundColor: brand.blue.pill, 
              color: brand.blue.text 
            }}
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillsReview;
