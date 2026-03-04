import React from 'react';

const LanguageProgress = ({ name, level, percentage }) => {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-gray-600">{name}</span>
        <span className="text-gray-600">{level}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-primary-500 h-2 rounded-full" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default LanguageProgress; 