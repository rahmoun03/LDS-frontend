import React, { useState } from 'react'
import { X, Bookmark, ArrowDownToLine } from 'lucide-react';
import ResumePage from '../../pages/resume/resume'
import { savedProfile } from '../../api/client';
import toast from 'react-hot-toast';

export const ResumeProfile = ({ setIsResume, resumeData }) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-screen-xl bg-transparent rounded-md shadow-lg">
        <div className="bg-white rounded-md overflow-hidden">
          <ResumePage setIsResume={setIsResume} resumeData={resumeData} />
        </div>
      </div>
    </div>
  );
};
