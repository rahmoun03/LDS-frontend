import React from 'react';
import { FolderOpen, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const ProjectsReview = ({ projects = [] }) => {
  if (!projects || projects.length === 0) {
    return (
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.blue.pill }}
          >
            <FolderOpen className="w-4 h-4" style={{ color: brand.blue.text }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Projects</h3>
        </div>
        <div
          className="flex items-center gap-2 p-4 rounded-lg"
          style={{ backgroundColor: brand.gray[50], borderLeft: `4px solid ${brand.gray[300]}` }}
        >
          <AlertCircle className="w-5 h-5" style={{ color: brand.gray[400] }} />
          <p className="text-gray-500 italic">No projects available.</p>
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
          style={{ backgroundColor: brand.blue.pill }}
        >
          <FolderOpen className="w-4 h-4" style={{ color: brand.blue.text }} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Projects</h3>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, index) => (
          <div
            key={project.id || index}
            className="border rounded-lg p-5 transition-all hover:shadow-sm"
            style={{ 
              backgroundColor: 'white', 
              borderColor: brand.gray[200],
              borderLeft: `4px solid ${brand.blue.text}`
            }}
          >
            <h4 className="font-bold text-lg text-gray-900 mb-3">
              {project.name || (
                <span className="text-gray-400 italic">Project name not specified</span>
              )}
            </h4>
            
            {project.description ? (
              <div
                className="p-3 rounded-lg"
                style={{ backgroundColor: brand.gray[50] }}
              >
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {project.description}
                </p>
              </div>
            ) : (
              <p className="text-gray-400 text-sm italic">No description provided</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsReview;
