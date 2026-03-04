import React, { useState } from 'react';
import { Plus, Trash2, FolderOpen, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const Projects = ({ 
  projects = [], 
  onChange,
  errors = {},
  maxProjects = 10
}) => {
  const addProject = () => {
    if (projects.length >= maxProjects) return;
    const newProject = {
      id: Date.now(),
      name: '',
      description: '',
    };
    onChange([...projects, newProject]);
  };

  const removeProject = (index) => {
    const newProjects = projects.filter((_, i) => i !== index);
    onChange(newProjects);
  };

  const updateProject = (index, field, value) => {
    const newProjects = [...projects];
    newProjects[index] = { ...newProjects[index], [field]: value };
    onChange(newProjects);
  };

  const getInputClassName = (fieldName, index) => {
    const baseClasses = "w-full px-4 py-3 border rounded-lg transition-all focus:outline-none focus:ring-2";
    const errorKey = `projects.${index}.${fieldName}`;
    const errorClasses = errors[errorKey] ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-2";
    return `${baseClasses} ${errorClasses}`;
  };

  const renderError = (fieldName, index) => {
    const errorKey = `projects.${index}.${fieldName}`;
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

  return (
    <div className="mb-8 flex flex-col lg:flex-row gap-6">
      {/* Left Sidebar */}
      <div className="w-full lg:w-1/3">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.blue.pill }}
          >
            <FolderOpen className="w-5 h-5" style={{ color: brand.blue.text }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Projects</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Showcase your key projects to demonstrate your skills and experience
        </p>
        <div
          className="p-3 rounded-lg"
          style={{ backgroundColor: brand.primary.light }}
        >
          <p className="text-sm" style={{ color: brand.primary.base }}>
            <strong>Tip:</strong> Focus on impactful projects that highlight your strengths
          </p>
        </div>
      </div>

      {/* Right Content */}
      <div className="w-full lg:w-2/3">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">
            {projects.length} of {maxProjects} projects added
          </span>
          <button
            onClick={addProject}
            disabled={projects.length >= maxProjects}
            className="text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed shadow-sm"
            style={{ backgroundColor: projects.length >= maxProjects ? undefined : brand.primary.base }}
            onMouseEnter={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = brand.primary.hover)}
            onMouseLeave={(e) => !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = brand.primary.base)}
          >
            <Plus className="h-4 w-4" />
            Add Project
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium mb-2">No projects added yet</p>
            <p className="text-gray-400 text-sm mb-4">
              Click "Add Project" to showcase your work
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {projects.map((project, index) => (
              <div
                key={project.id || index}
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
                    {project.name && (
                      <span className="text-sm text-gray-600">
                        {project.name}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => removeProject(index)}
                    className="text-red-600 hover:text-red-800 hover:bg-red-50 p-1 rounded-md transition-colors"
                    title="Remove this project"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {/* Project Name */}
                <div className="mb-4">
                  <label htmlFor={`name-${index}`} className="block font-semibold mb-2 text-gray-700">
                    Project Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id={`name-${index}`}
                    type="text"
                    required
                    value={project.name || ''}
                    onChange={(e) => updateProject(index, 'name', e.target.value)}
                    className={getInputClassName('name', index)}
                    placeholder="e.g., Personal Portfolio Website"
                  />
                  {renderError('name', index)}
                </div>

                {/* Description */}
                <div>
                  <label htmlFor={`description-${index}`} className="block font-semibold mb-2 text-gray-700">
                    Description
                  </label>
                  <textarea
                    id={`description-${index}`}
                    value={project.description || ''}
                    onChange={(e) => updateProject(index, 'description', e.target.value)}
                    className={`${getInputClassName('description', index)} min-h-[100px] resize-y`}
                    placeholder="Describe the project, technologies used, your role, and outcomes..."
                    rows="4"
                  />
                  {renderError('description', index)}
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-500">
                      Tip: Use bullet points for better readability
                    </span>
                    <span className="text-xs text-gray-400">
                      {project.description?.length || 0} characters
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

export default Projects;
