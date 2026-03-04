import React, { useState } from 'react';
import { Plus, Trash2, Globe, BookOpen, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const Languages = ({ languages = [], onChange, errors = {}, maxLanguages = 5 }) => {
  const [localErrors, setLocalErrors] = useState({});

  const proficiencyLevels = [
    { value: 'native', label: 'Native', bg: '#D1FAE5', text: '#065F46' },
    { value: 'fluent', label: 'Fluent', bg: brand.blue.pill, text: brand.blue.text },
    { value: 'advanced', label: 'Advanced', bg: '#E9D5FF', text: '#6B21A8' },
    { value: 'intermediate', label: 'Intermediate', bg: '#FEF3C7', text: '#92400E' },
    { value: 'beginner', label: 'Beginner', bg: brand.gray[200], text: brand.gray[700] }
  ];

  const addLanguage = () => {
    if (languages.length >= maxLanguages) return;
    const newLanguage = {
      id: Date.now(),
      name: '',
      proficiency: 'intermediate'
    };
    onChange([...languages, newLanguage]);
  };

  const removeLanguage = (id) => {
    onChange(languages.filter(lang => lang.id !== id));
    const newErrors = { ...localErrors };
    delete newErrors[`languages.${id}.name`];
    setLocalErrors(newErrors);
  };

  const updateLanguage = (id, field, value) => {
    const newLanguages = languages.map(lang => 
      lang.id === id ? { ...lang, [field]: value } : lang
    );
    onChange(newLanguages);
  };

  const getProficiencyLabel = (value) => {
    const level = proficiencyLevels.find(l => l.value === value);
    return level ? level.label : 'Unknown';
  };

  const getProficiencyStyle = (value) => {
    const level = proficiencyLevels.find(l => l.value === value);
    return level ? { backgroundColor: level.bg, color: level.text } : { backgroundColor: brand.gray[200], color: brand.gray[700] };
  };

  const validateLanguage = (language) => {
    const langErrors = {};
    if (!language.name.trim()) {
      langErrors.name = 'Language name is required';
    } else if (language.name.trim().length < 2) {
      langErrors.name = 'Language name must be at least 2 characters';
    }
    return langErrors;
  };

  const handleBlur = (id) => {
    const language = languages.find(lang => lang.id === id);
    if (language) {
      const langErrors = validateLanguage(language);
      if (Object.keys(langErrors).length > 0) {
        setLocalErrors(prev => ({
          ...prev,
          [`languages.${id}.name`]: langErrors.name
        }));
      } else {
        const newErrors = { ...localErrors };
        delete newErrors[`languages.${id}.name`];
        setLocalErrors(newErrors);
      }
    }
  };

  const getDuplicateLanguages = () => {
    const seen = new Set();
    const duplicates = new Set();
    languages.forEach(lang => {
      const normalizedName = lang.name.toLowerCase().trim();
      if (normalizedName && seen.has(normalizedName)) {
        duplicates.add(normalizedName);
      }
      if (normalizedName) seen.add(normalizedName);
    });
    return duplicates;
  };

  const duplicates = getDuplicateLanguages();

  const getInputClassName = (id) => {
    const baseClasses = "w-full px-4 py-3 border rounded-lg transition-all focus:outline-none focus:ring-2";
    const hasError = localErrors[`languages.${id}.name`] || errors[`languages.${id}.name`] || duplicates.has((languages.find(l => l.id === id)?.name || '').toLowerCase().trim());
    const errorClasses = hasError ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-2";
    return `${baseClasses} ${errorClasses}`;
  };

  const renderError = (id) => {
    const normalizedName = (languages.find(l => l.id === id)?.name || '').toLowerCase().trim();
    const errorMsg = localErrors[`languages.${id}.name`] || errors[`languages.${id}.name`];
    
    if (errorMsg) {
      return (
        <span className="text-red-500 text-sm mt-1 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          {errorMsg}
        </span>
      );
    }
    if (duplicates.has(normalizedName)) {
      return (
        <span className="text-red-500 text-sm mt-1 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          This language is already added
        </span>
      );
    }
    return null;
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
            <Globe className="w-5 h-5" style={{ color: brand.blue.text }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Languages</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Add languages you speak along with your proficiency level
        </p>
        <div
          className="p-3 rounded-lg"
          style={{ backgroundColor: brand.primary.light }}
        >
          <p className="text-sm" style={{ color: brand.primary.base }}>
            <strong>Tip:</strong> Include both spoken and written languages
          </p>
        </div>
      </div>

      {/* Right Content */}
      <div className="w-full lg:w-2/3">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">
            {languages.length} of {maxLanguages} languages added
          </span>
          <button
            onClick={addLanguage}
            disabled={languages.length >= maxLanguages}
            className="text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed shadow-sm"
            style={{ backgroundColor: languages.length >= maxLanguages ? undefined : brand.primary.base }}
            onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = brand.primary.hover)}
            onMouseLeave={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = brand.primary.base)}
          >
            <Plus className="h-4 w-4" />
            Add Language
          </button>
        </div>

        {languages.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium mb-2">No languages added yet</p>
            <p className="text-gray-400 text-sm mb-4">
              Click "Add Language" to showcase your linguistic skills
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {languages.map((lang, index) => (
              <div
                key={lang.id}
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
                    {lang.name && (
                      <span className="text-sm text-gray-600">
                        {lang.name}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => removeLanguage(lang.id)}
                    className="text-red-600 hover:text-red-800 hover:bg-red-50 p-1 rounded-md transition-colors"
                    title="Remove this language"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mb-4">
                  <label htmlFor={`language-name-${lang.id}`} className="block font-semibold mb-2 text-gray-700">
                    Language Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id={`language-name-${lang.id}`}
                    type="text"
                    value={lang.name || ''}
                    onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)}
                    onBlur={() => handleBlur(lang.id)}
                    className={getInputClassName(lang.id)}
                    placeholder="e.g., English, French, Japanese"
                  />
                  {renderError(lang.id)}
                </div>

                <div>
                  <label htmlFor={`language-proficiency-${lang.id}`} className="block font-semibold mb-2 text-gray-700">
                    Proficiency Level
                  </label>
                  <select
                    id={`language-proficiency-${lang.id}`}
                    value={lang.proficiency || 'intermediate'}
                    onChange={(e) => updateLanguage(lang.id, 'proficiency', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg transition-all focus:outline-none focus:ring-2"
                  >
                    {proficiencyLevels.map(level => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </select>
                  <div className="mt-2">
                    <span
                      className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium"
                      style={getProficiencyStyle(lang.proficiency)}
                    >
                      {getProficiencyLabel(lang.proficiency)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bulk Actions */}
        {languages.length > 0 && (
          <div className="mt-6 flex justify-between items-center">
            <div className="text-sm text-gray-600">
              {languages.length} language{languages.length !== 1 ? 's' : ''} added
            </div>
            <button
              onClick={() => onChange([])}
              className="text-red-600 hover:text-red-800 text-sm font-medium focus:outline-none hover:underline"
            >
              Clear All Languages
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Languages;
