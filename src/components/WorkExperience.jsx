import React, { useState } from 'react';
import { Plus, Trash2, Briefcase, Calendar, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const WorkExperience = ({ 
  experiences = [], 
  onChange, 
  errors = {},
  maxExperiences = 10 
}) => {
  const [currentlyWorking, setCurrentlyWorking] = useState({});

  const addExperience = () => {
    if (experiences.length >= maxExperiences) return;
    
    const newExperience = {
      id: Date.now(),
      company: '',
      position: '',
      start_date: '',
      end_date: '',
      description: '',
      currently_working: false
    };
    
    onChange([...experiences, newExperience]);
  };

  const removeExperience = (index) => {
    const experienceToRemove = experiences[index];
    const newExperiences = experiences.filter((_, i) => i !== index);
    
    if (currentlyWorking[experienceToRemove.id]) {
      const newCurrentlyWorking = { ...currentlyWorking };
      delete newCurrentlyWorking[experienceToRemove.id];
      setCurrentlyWorking(newCurrentlyWorking);
    }
    
    onChange(newExperiences);
  };

  const updateExperience = (index, field, value) => {
    const newExperiences = [...experiences];
    newExperiences[index] = { ...newExperiences[index], [field]: value };
    onChange(newExperiences);
  };

  const handleCurrentlyWorkingChange = (index, isWorking) => {
    const experience = experiences[index];
    const newCurrentlyWorking = { 
      ...currentlyWorking, 
      [experience.id]: isWorking 
    };
    setCurrentlyWorking(newCurrentlyWorking);
    
    if (isWorking) {
      updateExperience(index, 'end_date', '');
    }
    updateExperience(index, 'currently_working', isWorking);
  };

  const getInputClassName = (fieldName, index) => {
    const baseClasses = "w-full px-4 py-3 border rounded-lg transition-all focus:outline-none focus:ring-2";
    const errorKey = `experiences.${index}.${fieldName}`;
    const errorClasses = errors[errorKey] 
      ? "border-red-500 focus:ring-red-200 focus:border-red-500" 
      : "border-gray-300 focus:ring-orange-100 focus:border-orange-500";
    return `${baseClasses} ${errorClasses}`;
  };

  const renderError = (fieldName, index) => {
    const errorKey = `experiences.${index}.${fieldName}`;
    if (errors[errorKey]) {
      return (
        <span className="text-red-500 text-sm mt-1 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {errors[errorKey]}
        </span>
      );
    }
    return null;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
  };

  // Check if any experience has errors
  const hasErrors = Object.keys(errors).some(key => key.startsWith('experiences.'));

  return (
    <div className="mb-8 flex flex-col lg:flex-row gap-6">
      {/* Left Side - Header */}
      <div className="w-full lg:w-1/3">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.primary.light }}
          >
            <Briefcase className="w-5 h-5" style={{ color: brand.primary.base }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Work Experience</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Add your professional experience to showcase your career journey
        </p>
        
        {/* Error Alert */}
        {hasErrors && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-900">Required fields missing</p>
                <p className="text-xs text-red-700 mt-1">
                  Please fill in all required fields marked with *
                </p>
              </div>
            </div>
          </div>
        )}
        
        <div
          className="p-3 rounded-lg"
          style={{ backgroundColor: brand.primary.light }}
        >
          <p className="text-sm" style={{ color: brand.primary.base }}>
            <strong>Tip:</strong> Start with your most recent position and work backwards
          </p>
        </div>
      </div>
      
      {/* Right Side - Content */}
      <div className="w-full lg:w-2/3">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">
            {experiences.length} of {maxExperiences} experiences added
          </span>
          <button
            onClick={addExperience}
            disabled={experiences.length >= maxExperiences}
            className="text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed shadow-sm"
            style={{ backgroundColor: experiences.length >= maxExperiences ? undefined : brand.primary.base }}
            onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = brand.primary.hover)}
            onMouseLeave={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = brand.primary.base)}
          >
            <Plus className="h-4 w-4" />
            Add Experience
          </button>
        </div>

        {experiences.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium mb-2">No work experience added yet</p>
            <p className="text-gray-400 text-sm mb-4">
              Click "Add Experience" to start building your professional history
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {experiences.map((exp, index) => {
              // Check if this specific experience has errors
              const hasExpError = Object.keys(errors).some(key => 
                key.startsWith(`experiences.${index}.`)
              );

              return (
                <div
                  key={exp.id || index}
                  className={`bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-all ${
                    hasExpError ? 'border-red-300 ring-2 ring-red-100' : 'border-gray-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm font-medium px-2.5 py-0.5 rounded-full"
                        style={{ 
                          backgroundColor: hasExpError ? '#FEE2E2' : brand.primary.light, 
                          color: hasExpError ? '#DC2626' : brand.primary.base 
                        }}
                      >
                        #{index + 1}
                      </span>
                      {exp.company && exp.position && (
                        <span className="text-sm text-gray-600">
                          {exp.position} at {exp.company}
                        </span>
                      )}
                      {hasExpError && (
                        <span className="flex items-center gap-1 text-xs text-red-600 font-medium">
                          <AlertCircle className="w-3 h-3" />
                          Incomplete
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => removeExperience(index)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50 p-1 rounded-md transition-colors"
                      title="Remove this experience"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Company */}
                    <div>
                      <label htmlFor={`company-${index}`} className="block font-semibold mb-2 text-gray-700">
                        Company <span className="text-red-500">*</span>
                      </label>
                      <input
                        id={`experiences.${index}.company`}
                        name={`experiences.${index}.company`}
                        type="text"
                        value={exp.company || ''}
                        onChange={(e) => updateExperience(index, 'company', e.target.value)}
                        className={getInputClassName('company', index)}
                        placeholder="e.g., Google, Microsoft, Startup Inc."
                      />
                      {renderError('company', index)}
                    </div>

                    {/* Position */}
                    <div>
                      <label htmlFor={`position-${index}`} className="block font-semibold mb-2 text-gray-700">
                        Position <span className="text-red-500">*</span>
                      </label>
                      <input
                        id={`experiences.${index}.position`}
                        name={`experiences.${index}.position`}
                        type="text"
                        value={exp.position || ''}
                        onChange={(e) => updateExperience(index, 'position', e.target.value)}
                        className={getInputClassName('position', index)}
                        placeholder="e.g., Senior Software Engineer"
                      />
                      {renderError('position', index)}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Start Date */}
                    <div>
                      <label htmlFor={`start-date-${index}`} className="flex items-center gap-1 font-semibold mb-2 text-gray-700">
                        <Calendar className="h-4 w-4" />
                        Start Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        id={`experiences.${index}.start_date`}
                        name={`experiences.${index}.start_date`}
                        type="date"
                        value={exp.start_date || ''}
                        onChange={(e) => updateExperience(index, 'start_date', e.target.value)}
                        className={getInputClassName('start_date', index)}
                        max={new Date().toISOString().split('T')[0]}
                      />
                      {renderError('start_date', index)}
                    </div>

                    {/* End Date */}
                    <div>
                      <label htmlFor={`end-date-${index}`} className="flex items-center gap-1 font-semibold mb-2 text-gray-700">
                        <Calendar className="h-4 w-4" />
                        End Date
                      </label>
                      <input
                        id={`end-date-${index}`}
                        type="date"
                        value={exp.end_date || ''}
                        onChange={(e) => updateExperience(index, 'end_date', e.target.value)}
                        className={getInputClassName('end_date', index)}
                        disabled={currentlyWorking[exp.id]}
                        min={exp.start_date || undefined}
                        max={new Date().toISOString().split('T')[0]}
                      />
                      {renderError('end_date', index)}
                      
                      <label className="flex items-center gap-2 mt-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={currentlyWorking[exp.id] || false}
                          onChange={(e) => handleCurrentlyWorkingChange(index, e.target.checked)}
                          className="rounded border-gray-300 cursor-pointer"
                          style={{ accentColor: brand.primary.base }}
                        />
                        <span className="text-sm text-gray-600">I currently work here</span>
                      </label>
                    </div>
                  </div>

                  {/* Date Range Display */}
                  {(exp.start_date || exp.end_date) && (
                    <div className="mb-4 p-3 rounded-lg" style={{ backgroundColor: brand.blue.pill }}>
                      <span className="text-sm" style={{ color: brand.blue.text }}>
                        <strong>Duration:</strong> {formatDate(exp.start_date)} -{' '}
                        {currentlyWorking[exp.id] ? (
                          <span className="font-medium" style={{ color: brand.primary.base }}>Present</span>
                        ) : (
                          exp.end_date ? formatDate(exp.end_date) : 'Not specified'
                        )}
                      </span>
                    </div>
                  )}

                  {/* Description */}
                  <div>
                    <label htmlFor={`description-${index}`} className="block font-semibold mb-2 text-gray-700">
                      Description
                    </label>
                    <textarea
                      id={`description-${index}`}
                      value={exp.description || ''}
                      onChange={(e) => updateExperience(index, 'description', e.target.value)}
                      className={`${getInputClassName('description', index)} min-h-[100px] resize-y`}
                      placeholder="Describe your key responsibilities, achievements, and impact..."
                      rows="4"
                    />
                    {renderError('description', index)}
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-gray-500">
                        Tip: Use bullet points for better readability
                      </span>
                      <span className="text-xs text-gray-400">
                        {exp.description?.length || 0} characters
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkExperience;
