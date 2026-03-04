import React, { useState } from 'react';

const ApplyModal = ({ isOpen, onClose, jobTitle }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            <div className="relative bg-[#0A0A0A] rounded-3xl w-full max-w-lg border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
                <div className="p-6">
                    <div className="text-center mb-5">
                        <h2 className="text-2xl font-bold text-white mb-1">Fill out the form</h2>
                        <p className="text-sm text-gray-400">Our friendly team would love to hear from you.</p>
                    </div>

                    <form className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="block text-white text-xs font-medium">First name *</label>
                                <input
                                    type="text"
                                    placeholder="First name"
                                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="block text-white text-xs font-medium">Last name *</label>
                                <input
                                    type="text"
                                    placeholder="Last name"
                                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="block text-white text-xs font-medium">Email *</label>
                            <input
                                type="email"
                                placeholder="you@gmail.com"
                                className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="block text-white text-xs font-medium">Phone number *</label>
                            <div className="flex bg-[#1A1A1A] border border-white/10 rounded-lg overflow-hidden">
                                <div className="flex items-center px-3 border-r border-white/10">
                                    <span className="text-gray-400 text-xs">MAR</span>
                                    <svg className="w-3 h-3 text-gray-400 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                </div>
                                <input
                                    type="tel"
                                    placeholder="+212 000-0000"
                                    className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="block text-white text-xs font-medium">Upload your CV *</label>
                            <div className="border border-white/10 bg-[#111] rounded-xl p-4 text-center cursor-pointer hover:border-white/30 transition-colors group">
                                <div className="w-8 h-8 border border-white/20 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:bg-white/5 transition-colors">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                </div>
                                <p className="text-white text-sm font-medium mb-0.5"><span className="underline decoration-1 underline-offset-4">Click to upload</span> or drag and drop</p>
                                <p className="text-[10px] text-gray-500">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="block text-white text-xs font-medium">Motivation Letter *</label>
                            <textarea
                                placeholder="Leave us a message..."
                                rows="3"
                                className="w-full bg-[#1A1A1A] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors resize-none"
                            ></textarea>
                        </div>

                        <div className="flex items-start gap-2">
                            <div className="relative flex items-center mt-0.5">
                                <input
                                    type="checkbox"
                                    id="privacy"
                                    className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-white/20 bg-[#1A1A1A] checked:border-white checked:bg-white transition-all"
                                />
                                <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none opacity-0 peer-checked:opacity-100 text-black" viewBox="0 0 14 14" fill="none">
                                    <path d="M3 8L6 11L11 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <label htmlFor="privacy" className="text-xs text-gray-400 cursor-pointer select-none leading-tight">
                                You agree to our friendly <a href="#" className="underline text-white">privacy policy</a>.
                            </label>
                        </div>

                        <button
                            type="button"
                            className="w-full bg-white text-black font-bold py-2.5 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                        >
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ApplyModal;
