import React from "react";

export default function PopupModal({ title, isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed text-black font-[Montserrat] inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-[#1F325A]">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-xl">
            &times;
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
