import React, { useState, useRef } from 'react';
import { Upload, FileText, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const ResumeUploader = ({ onFileUpload, error, uploadedFile: externalFile }) => {
  const [internalFile, setInternalFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const uploadedFile = externalFile !== undefined ? externalFile : internalFile;

  const handleFileUpload = (file) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (!allowedTypes.includes(file.type)) {
      alert('Invalid file type! Only PDF, DOC, and DOCX are allowed.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('File size exceeds 2MB limit!');
      return;
    }

    setInternalFile(file);
    onFileUpload(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleFileInputChange = (e) => {
    if (e.target.files.length) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setInternalFile(null);
    onFileUpload(null);
  };

  const getFileIcon = () => {
    return <FileText className="w-12 h-12 text-gray-400" />;
  };

  const getFileName = () => {
    if (uploadedFile) {
      return typeof uploadedFile === 'string' 
        ? uploadedFile.split('/').pop() 
        : uploadedFile.name;
    }
    return '';
  };

  const getFileSize = () => {
    if (typeof uploadedFile === 'string') return '';
    return uploadedFile?.size ? `${(uploadedFile.size / 1024).toFixed(0)} KB` : '';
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
            <Upload className="w-5 h-5" style={{ color: brand.primary.base }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Resume Upload</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">
          Upload your resume in PDF, DOC, or DOCX format
        </p>
        <div
          className="p-3 rounded-lg"
          style={{ backgroundColor: brand.primary.light }}
        >
          <p className="text-sm" style={{ color: brand.primary.base }}>
            <strong>Tip:</strong> Use a professional-looking resume that matches your experience
          </p>
        </div>
      </div>

      {/* Right Content */}
      <div className="w-full lg:w-2/3">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInputChange}
          accept=".pdf,.doc,.docx"
          className="hidden"
        />

        {!uploadedFile ? (
          <div
            className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer ${
              error ? 'border-red-400 bg-red-50' : isDragging ? 'bg-orange-50' : 'bg-white'
            }`}
            style={{
              borderColor: error ? '#FCA5A5' : isDragging ? brand.primary.base : brand.gray[300],
              backgroundColor: error ? '#FEF2F2' : isDragging ? brand.primary.light : 'white',
            }}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={handleBrowseClick}
            role="button"
            tabIndex="0"
            aria-label="Upload resume file"
          >
            <div className="mx-auto flex justify-center">
              <Upload 
                className="w-12 h-12" 
                style={{ color: isDragging ? brand.primary.base : brand.gray[400] }}
              />
            </div>
            <p className="font-semibold mt-4 mb-2 text-gray-800">
              {isDragging ? 'Drop your resume here' : 'Drag & drop your resume here, or'}
            </p>
            <button
              type="button"
              className="text-white px-6 py-2 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-sm"
              style={{ backgroundColor: brand.primary.base }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brand.primary.hover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brand.primary.base)}
            >
              Browse files
            </button>
            <p className="text-gray-500 text-sm mt-3">
              Supported formats: PDF, DOC, DOCX (Max size: 2MB)
            </p>
            {error && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1 justify-center">
                <AlertCircle className="w-4 h-4" />
                {error}
              </p>
            )}
          </div>
        ) : (
          <div
            className="bg-white border rounded-lg p-6 shadow-sm"
            style={{ borderColor: brand.gray[200] }}
          >
            <div className="flex items-center gap-4">
              {getFileIcon()}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">{getFileName()}</p>
                <p className="text-sm text-gray-500">{getFileSize()}</p>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <button
                  onClick={removeFile}
                  type="button"
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-md transition-colors focus:outline-none"
                  title="Remove file"
                  aria-label="Remove uploaded resume"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleBrowseClick}
                type="button"
                className="px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2"
                style={{ backgroundColor: brand.gray[200], color: brand.gray[700] }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brand.gray[300])}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brand.gray[200])}
              >
                Replace File
              </button>
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-3 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {error}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeUploader;
