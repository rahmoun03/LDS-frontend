import React, { useState, useRef, useEffect } from 'react';
import { Plus, X, Zap, Hash, Search, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const Skills = ({ 
  skills = [], 
  onChange, 
  errors = {},
  maxSkills = 40,
  suggestedSkills = []
}) => {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const inputRef = useRef(null);

  const defaultSuggestedSkills = [
    'JavaScript', 'Python', 'React', 'Node.js', 'TypeScript', 'Java', 'C++', 'SQL',
    'MongoDB', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS', 'Git', 'Linux',
    'Leadership', 'Communication', 'Problem Solving', 'Teamwork', 'Time Management',
    'Critical Thinking', 'Adaptability', 'Creativity', 'Project Management',
    'English', 'Spanish', 'French', 'German', 'Chinese', 'Japanese', 'Arabic', 'Portuguese',
    'VS Code', 'Figma', 'Photoshop', 'Slack', 'Jira', 'Trello', 'Adobe Creative Suite',
    'Microsoft Office', 'Google Workspace', 'Notion'
  ];

  const allSuggestedSkills = suggestedSkills.length > 0 ? suggestedSkills : defaultSuggestedSkills;

  useEffect(() => {
    if (inputValue.trim() && showSuggestions) {
      const filtered = allSuggestedSkills.filter(skill => 
        skill.toLowerCase().includes(inputValue.toLowerCase()) &&
        !skills.some(existingSkill => 
          existingSkill.name.toLowerCase() === skill.toLowerCase()
        )
      ).slice(0, 8);
      setFilteredSuggestions(filtered);
    } else {
      setFilteredSuggestions([]);
    }
  }, [inputValue, showSuggestions, skills]);

  const addSkill = (value) => {
    if (!value.trim() || skills.length >= maxSkills) return;
    const skillExists = skills.some(skill => 
      skill.name && skill.name.toLowerCase() === value.trim().toLowerCase()
    );
    if (!skillExists) {
      const newSkill = {
        id: Date.now(),
        name: value.trim()
      };
      onChange([...skills, newSkill]);
    }
    setInputValue('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const removeSkill = (skillToRemove) => {
    onChange(skills.filter(skill => skill.id !== skillToRemove.id));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill(inputValue);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setInputValue('');
    }
  };

  const handleSuggestionClick = (suggestion) => {
    addSkill(suggestion);
  };

  const getInputClassName = () => {
    const baseClasses = "w-full px-4 py-3 pl-10 border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2";
    const errorClasses = errors.skills ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-2";
    return `${baseClasses} ${errorClasses}`;
  };

  return (
    <div className="mb-8 flex flex-col lg:flex-row gap-6">
      {/* Left Sidebar */}
      <div className="w-full lg:w-1/3">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.primary.light }}
          >
            <Zap className="w-5 h-5" style={{ color: brand.primary.base }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Skills & Expertise</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Add your technical and soft skills to highlight your capabilities
        </p>
        <div
          className="p-3 rounded-lg"
          style={{ backgroundColor: brand.primary.light }}
        >
          <p className="text-sm" style={{ color: brand.primary.base }}>
            <strong>Tip:</strong> Use specific skill names and include both technical and soft skills
          </p>
        </div>
      </div>

      {/* Right Content */}
      <div className="w-full lg:w-2/3">
        {/* Input Section */}
        <div className="mb-6">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Enter a skill (press Enter or comma to add)"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              className={getInputClassName()}
              disabled={skills.length >= maxSkills}
            />
            
            {/* Suggestions Dropdown */}
            {showSuggestions && filteredSuggestions.length > 0 && (
              <div
                className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto"
                style={{ borderColor: brand.gray[200] }}
              >
                {filteredSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 focus:outline-none first:rounded-t-lg last:rounded-b-lg transition-colors"
                    onMouseDown={() => handleSuggestionClick(suggestion)}
                    style={{ color: brand.gray[900] }}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {errors.skills && (
            <span className="text-red-500 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.skills}
            </span>
          )}
          
          <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
            <span>{skills.length} of {maxSkills} skills added</span>
            {inputValue && (
              <span style={{ color: brand.primary.base }} className="font-medium">
                Press Enter or comma to add
              </span>
            )}
          </div>
        </div>

        {/* Quick Add Suggestions */}
        {skills.length < maxSkills && (
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <Hash className="h-4 w-4" />
              Suggested Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {defaultSuggestedSkills.slice(0, 10).map(skill => (
                !skills.some(s => s.name.toLowerCase() === skill.toLowerCase()) && (
                  <button
                    key={skill}
                    onClick={() => addSkill(skill)}
                    className="px-3 py-1 text-sm rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1"
                    style={{
                      backgroundColor: brand.gray[100],
                      color: brand.gray[700],
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = brand.primary.light;
                      e.currentTarget.style.color = brand.primary.base;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = brand.gray[100];
                      e.currentTarget.style.color = brand.gray[700];
                    }}
                  >
                    + {skill}
                  </button>
                )
              ))}
            </div>
          </div>
        )}

        {/* Skills Display */}
        {skills.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <Hash className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium mb-2">No skills added yet</p>
            <p className="text-gray-400 text-sm">
              Start typing to add your first skill or select from suggestions
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="flex items-center gap-2 rounded-lg p-3 hover:shadow-sm group transition-all"
                style={{ backgroundColor: brand.blue.pill, borderColor: brand.blue.border }}
              >
                <span className="font-medium" style={{ color: brand.blue.text }}>
                  {skill.name}
                </span>
                <button
                  onClick={() => removeSkill(skill)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded-md transition-colors focus:outline-none"
                  title="Remove skill"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Bulk Actions */}
        {skills.length > 0 && (
          <div className="mt-6 flex justify-between items-center">
            <div className="text-sm text-gray-600">
              {skills.length} skill{skills.length !== 1 ? 's' : ''}
            </div>
            <button
              onClick={() => onChange([])}
              className="text-red-600 hover:text-red-800 text-sm font-medium focus:outline-none hover:underline"
            >
              Clear All Skills
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Skills;
