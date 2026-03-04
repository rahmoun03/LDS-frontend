import React from 'react';
import { Globe, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const LanguagesReview = ({ languages = [] }) => {
  if (!languages || languages.length === 0) {
    return (
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.blue.pill }}
          >
            <Globe className="w-4 h-4" style={{ color: brand.blue.text }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Languages</h3>
        </div>
        <div
          className="flex items-center gap-2 p-4 rounded-lg"
          style={{ backgroundColor: brand.gray[50], borderLeft: `4px solid ${brand.gray[300]}` }}
        >
          <AlertCircle className="w-5 h-5" style={{ color: brand.gray[400] }} />
          <p className="text-gray-500 italic">No languages available.</p>
        </div>
      </div>
    );
  }

  const getProficiencyColor = (proficiency) => {
    const colors = {
      native: { bg: '#D1FAE5', text: '#065F46' },
      fluent: { bg: brand.blue.pill, text: brand.blue.text },
      advanced: { bg: '#E9D5FF', text: '#6B21A8' },
      intermediate: { bg: '#FEF3C7', text: '#92400E' },
      beginner: { bg: brand.gray[200], text: brand.gray[700] }
    };
    return colors[proficiency] || colors.intermediate;
  };

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: brand.blue.pill }}
        >
          <Globe className="w-4 h-4" style={{ color: brand.blue.text }} />
        </div>
        <div className="flex-1 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">Languages</h3>
          <span className="text-sm font-medium" style={{ color: brand.gray[500] }}>
            {languages.length} language{languages.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Languages Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {languages.map((language, index) => {
          const proficiencyStyle = getProficiencyColor(language.proficiency);
          return (
            <div
              key={index}
              className="border rounded-lg p-4 transition-all hover:shadow-sm"
              style={{ 
                backgroundColor: 'white', 
                borderColor: brand.gray[200]
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="font-bold text-gray-900">{language.name}</h4>
                <Globe className="w-4 h-4" style={{ color: brand.gray[400] }} />
              </div>
              <span
                className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium capitalize"
                style={{ 
                  backgroundColor: proficiencyStyle.bg, 
                  color: proficiencyStyle.text 
                }}
              >
                {language.proficiency || 'Intermediate'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LanguagesReview;
