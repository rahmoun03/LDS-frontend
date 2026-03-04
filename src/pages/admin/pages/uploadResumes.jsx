import React, { useState } from "react";
import { Upload, X, FileText, CheckCircle, AlertCircle, Trash2, Loader } from "lucide-react";
import toast from "react-hot-toast";
import { useUploadResumes } from '../../../hook/useAdmin';

// Brand tokens
import { brand } from "@/constants/brand";

const AddMorethanOneResumes = () => {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const uploadResumes = useUploadResumes();

  // Handle file selection
  const handleFileSelect = (selectedFiles) => {
    const fileArray = Array.from(selectedFiles);
    const validFiles = [];

    fileArray.forEach((file) => {
      // Validate file type
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(file.type)) {
        toast.error(`${file.name} is not a valid format. Please upload PDF or Word documents.`);
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error(`${file.name} is too large. Maximum size is 10MB.`);
        return;
      }

      // Check for duplicates
      const isDuplicate = files.some(
        (existingFile) => existingFile.name === file.name && existingFile.size === file.size
      );

      if (isDuplicate) {
        toast.error(`${file.name} is already added.`);
        return;
      }

      validFiles.push({
        id: Date.now() + Math.random(),
        file, // Store the actual File object
        name: file.name,
        size: file.size,
        status: "pending",
        progress: 0,
      });
    });

    setFiles((prev) => [...prev, ...validFiles]);
  };

  // Handle drag events
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      handleFileSelect(droppedFiles);
    }
  };

  // Remove file from list
  const removeFile = (fileId) => {
    setFiles((prev) => prev.filter((file) => file.id !== fileId));
  };

  // Upload a single file
  const uploadFile = async (fileData) => {
    try {
      setFiles((prev) =>
        prev.map((f) => (f.id === fileData.id ? { ...f, status: "uploading", progress: 0 } : f))
      );

      const formData = new FormData();
      formData.append("file", fileData.file);

      await uploadResumes.mutateAsync(formData, {
        onUploadProgress: (event) => {
          const progress = Math.round((event.loaded * 100) / event.total);
          setFiles((prev) =>
            prev.map((f) => (f.id === fileData.id ? { ...f, progress } : f))
          );
        },
      });

      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileData.id ? { ...f, status: "success", progress: 100 } : f
        )
      );

      toast.success(`${fileData.name} uploaded successfully.`);
    } catch (error) {
      setFiles((prev) => prev.map((f) => (f.id === fileData.id ? { ...f, status: "error" } : f)));
      const backendError =
        error?.response?.data?.error || error?.error || error?.message || `Error uploading ${fileData.name}`;
      toast.error(backendError);
    }
  };



  // Upload all files
  const uploadAllFiles = async () => {
    setIsUploading(true);
    const pendingFiles = files.filter((f) => f.status === "pending");

    for (const fileData of pendingFiles) {
      await uploadFile(fileData);
    }

    setIsUploading(false);
  };

  // Clear all files
  const clearAllFiles = () => {
    setFiles([]);
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const pendingCount = files.filter((f) => f.status === "pending").length;
  const successCount = files.filter((f) => f.status === "success").length;
  const errorCount = files.filter((f) => f.status === "error").length;

  return (
    <div className="w-full  min-h-screen p-6 space-y-6 pb-22 bg-gray-50" >
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Resumes</h1>
        <p className="text-gray-600">
          Upload multiple resumes at once. Supported formats: PDF, DOC, DOCX (Max 10MB each)
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 bg-white ${isDragging ? "border-primary-500 bg-primary-50" : "border-gray-300 hover:border-gray-400"
          }`}
        style={
          isDragging
            ? { borderColor: brand.primary.base, backgroundColor: brand.primary.light }
            : { borderColor: brand.gray[300] }
        }
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          multiple
          accept=".pdf,.doc,.docx"
          onChange={(e) => handleFileSelect(e.target.files)}
        />

        <div className="flex flex-col items-center gap-4">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: isDragging ? brand.primary.light : brand.gray[200],
            }}
          >
            <Upload
              className="w-8 h-8"
              style={{ color: isDragging ? brand.primary.base : brand.gray[500] }}
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {isDragging ? "Drop files here" : "Drag & drop files here"}
            </h3>
            <p className="text-gray-500 mb-4">or</p>
            <button
              onClick={() => document.getElementById("file-upload").click()}
              className="px-6 py-3 text-white rounded-lg transition-colors font-medium"
              style={{ backgroundColor: brand.primary.base }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brand.primary.hover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brand.primary.base)}
            >
              Browse Files
            </button>
          </div>
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Selected Files ({files.length})</h3>
              <div className="flex gap-3 mt-1 text-sm">
                {pendingCount > 0 && (
                  <span className="text-yellow-600 font-medium">Pending: {pendingCount}</span>
                )}
                {successCount > 0 && (
                  <span className="text-green-600 font-medium">Success: {successCount}</span>
                )}
                {errorCount > 0 && <span className="text-red-600 font-medium">Failed: {errorCount}</span>}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={uploadAllFiles}
                disabled={isUploading || pendingCount === 0}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium flex items-center gap-2"
              >
                {isUploading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  "Upload All"
                )}
              </button>
              <button
                onClick={clearAllFiles}
                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
              >
                Clear All
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {files.map((fileData) => (
              <div
                key={fileData.id}
                className="flex items-center gap-4 p-4 rounded-lg border"
                style={{
                  backgroundColor: brand.gray[50],
                  borderColor: brand.gray[200],
                }}
              >
                <div className="flex-shrink-0">
                  <FileText className="w-10 h-10 text-blue-500" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{fileData.name}</p>
                  <p className="text-sm text-gray-500">{formatFileSize(fileData.size)}</p>

                  {/* Progress bar */}
                  {fileData.status === "uploading" && (
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div
                        className="h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${fileData.progress}%`,
                          backgroundColor: brand.primary.base,
                        }}
                      ></div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {/* Status indicator */}
                  {fileData.status === "pending" && <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>}
                  {fileData.status === "uploading" && (
                    <Loader className="w-5 h-5 text-blue-500 animate-spin" />
                  )}
                  {fileData.status === "success" && <CheckCircle className="w-6 h-6 text-green-500" />}
                  {fileData.status === "error" && <AlertCircle className="w-6 h-6 text-red-500" />}

                  {/* Actions */}
                  <div className="flex gap-1">
                    {fileData.status === "pending" && (
                      <button
                        onClick={() => uploadFile(fileData)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-full transition-colors"
                        title="Upload"
                      >
                        <Upload className="w-4 h-4" />
                      </button>
                    )}

                    {fileData.status !== "uploading" && (
                      <button
                        onClick={() => removeFile(fileData.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const UploadResumes = () => {
  return (
    <div className="w-full min-h-screen relative " >
      <AddMorethanOneResumes />
    </div>
  );
};
