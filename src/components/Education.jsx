import React, { useState } from 'react';
import { Plus, Trash2, GraduationCap, Calendar, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const Education = ({ 
  education = [], 
  onChange,
  errors = {},
  maxEducation = 10
}) => {
  const [currentlyStudying, setCurrentlyStudying] = useState({});

  const addEducation = () => {
    if (education.length >= maxEducation) return;
    const newEdu = {
      id: Date.now(),
      school: '',
      degree: '',
      start_date: '',
      end_date: '',
      description: '',
      currently_studying: false
    };
    onChange([...education, newEdu]);
  };

  const removeEducation = (index) => {
    const eduToRemove = education[index];
    const newEdu = education.filter((_, i) => i !== index);
    if (currentlyStudying[eduToRemove.id]) {
      const newState = { ...currentlyStudying };
      delete newState[eduToRemove.id];
      setCurrentlyStudying(newState);
    }
    onChange(newEdu);
  };

  const updateEducation = (index, field, value) => {
    const newEdu = [...education];
    newEdu[index] = { ...newEdu[index], [field]: value };
    onChange(newEdu);
  };

  const handleCurrentlyStudyingChange = (index, isStudying) => {
    const edu = education[index];
    const newCurrentlyStudying = {
      ...currentlyStudying,
      [edu.id]: isStudying
    };
    setCurrentlyStudying(newCurrentlyStudying);

    if (isStudying) {
      updateEducation(index, 'end_date', '');
    }
    updateEducation(index, 'currently_studying', isStudying);
  };

  const getInputClassName = (fieldName, index) => {
    const baseClasses = "w-full px-4 py-3 border rounded-lg transition-all focus:outline-none focus:ring-2";
    const errorKey = `education.${index}.${fieldName}`;
    const errorClasses = errors[errorKey] ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-2";
    return `${baseClasses} ${errorClasses}`;
  };

  const renderError = (fieldName, index) => {
    const errorKey = `education.${index}.${fieldName}`;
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

  return (
    <div className="mb-8 flex flex-col lg:flex-row gap-6">
      {/* Left Sidebar */}
      <div className="w-full lg:w-1/3">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.blue.pill }}
          >
            <GraduationCap className="w-5 h-5" style={{ color: brand.blue.text }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Education</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Add your educational background to highlight your academic achievements
        </p>
        <div
          className="p-3 rounded-lg"
          style={{ backgroundColor: brand.primary.light }}
        >
          <p className="text-sm" style={{ color: brand.primary.base }}>
            <strong>Tip:</strong> Start with your most recent degree and work backwards
          </p>
        </div>
      </div>

      {/* Right Content */}
      <div className="w-full lg:w-2/3">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">
            {education.length} of {maxEducation} educations added
          </span>
          <button
            onClick={addEducation}
            disabled={education.length >= maxEducation}
            className="text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed shadow-sm"
            style={{ backgroundColor: education.length >= maxEducation ? undefined : brand.primary.base }}
            onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = brand.primary.hover)}
            onMouseLeave={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = brand.primary.base)}
          >
            <Plus className="h-4 w-4" />
            Add Education
          </button>
        </div>

        {education.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <GraduationCap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium mb-2">No education added yet</p>
            <p className="text-gray-400 text-sm mb-4">
              Click "Add Education" to start building your academic history
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={edu.id || index}
                className="bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                style={{ borderColor: brand.gray[200] }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-sm font-medium px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: brand.blue.pill, color: brand.blue.text }}
                    >
                      #{index + 1}
                    </span>
                    {edu.school && edu.degree && (
                      <span className="text-sm text-gray-600">
                        {edu.degree} at {edu.school}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => removeEducation(index)}
                    className="text-red-600 hover:text-red-800 hover:bg-red-50 p-1 rounded-md transition-colors"
                    title="Remove this education"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {/* School */}
                  <div>
                    <label htmlFor={`school-${index}`} className="block font-semibold mb-2 text-gray-700">
                      Institution <span className="text-red-500">*</span>
                    </label>
                    <input
                      id={`school-${index}`}
                      type="text"
                      required
                      value={edu.school || ''}
                      onChange={(e) => updateEducation(index, 'school', e.target.value)}
                      className={getInputClassName('school', index)}
                      placeholder="e.g., Harvard University"
                    />
                    {renderError('school', index)}
                  </div>

                  {/* Degree */}
                  <div>
                    <label htmlFor={`degree-${index}`} className="block font-semibold mb-2 text-gray-700">
                      Degree <span className="text-red-500">*</span>
                    </label>
                    <input
                      id={`degree-${index}`}
                      type="text"
                      required
                      value={edu.degree || ''}
                      onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                      className={getInputClassName('degree', index)}
                      placeholder="e.g., Bachelor of Science"
                    />
                    {renderError('degree', index)}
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
                      id={`start-date-${index}`}
                      type="date"
                      required
                      value={edu.start_date || ''}
                      onChange={(e) => updateEducation(index, 'start_date', e.target.value)}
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
                      value={edu.end_date || ''}
                      onChange={(e) => updateEducation(index, 'end_date', e.target.value)}
                      className={getInputClassName('end_date', index)}
                      disabled={currentlyStudying[edu.id]}
                      min={edu.start_date || undefined}
                      max={new Date().toISOString().split('T')[0]}
                    />
                    {renderError('end_date', index)}
                    <label className="flex items-center gap-2 mt-2">
                      <input
                        type="checkbox"
                        checked={currentlyStudying[edu.id] || false}
                        onChange={(e) => handleCurrentlyStudyingChange(index, e.target.checked)}
                        className="rounded border-gray-300"
                        style={{ accentColor: brand.primary.base }}
                      />
                      <span className="text-sm text-gray-600">I'm currently studying here</span>
                    </label>
                  </div>
                </div>

                {/* Duration Display */}
                {(edu.start_date || edu.end_date) && (
                  <div className="mb-4 p-3 rounded-lg" style={{ backgroundColor: brand.blue.pill }}>
                    <span className="text-sm" style={{ color: brand.blue.text }}>
                      <strong>Duration:</strong> {formatDate(edu.start_date)} -{' '}
                      {currentlyStudying[edu.id] ? (
                        <span className="font-medium" style={{ color: brand.primary.base }}>Present</span>
                      ) : edu.end_date ? (
                        formatDate(edu.end_date)
                      ) : (
                        'Not specified'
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
                    value={edu.description || ''}
                    onChange={(e) => updateEducation(index, 'description', e.target.value)}
                    className={`${getInputClassName('description', index)} min-h-[100px] resize-y`}
                    placeholder="Describe your key achievements, projects, or responsibilities..."
                    rows="4"
                  />
                  {renderError('description', index)}
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-500">
                      Tip: Use bullet points for better readability
                    </span>
                    <span className="text-xs text-gray-400">
                      {edu.description?.length || 0} characters
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Education;
