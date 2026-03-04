import React, { useState } from "react";
import { usePostProject } from '../../hook/nove/useClient'
import toast, { Toaster } from 'react-hot-toast';

export const ClientForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        companyName: '',
        email: '',
        phone: '',
        brief: ''
    });

    const { mutate: postProject, isPending } = usePostProject();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const backendBody = {
            company_name: formData.companyName,
            description: formData.brief,
            first_name: formData.firstName,
            last_name: formData.lastName,
            email: formData.email,
            phone_number: formData.phone
        };

        postProject(backendBody, {
            onSuccess: () => {
                toast.success('Project submitted successfully!');
                setFormData({
                    firstName: '',
                    lastName: '',
                    companyName: '',
                    email: '',
                    phone: '',
                    brief: ''
                });
            },
            onError: (error) => {
                toast.error(error.message || 'Failed to submit project.');
                console.error("Submission error:", error);
            }
        });
    };

    return (
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4 md:px-16 pt-32 pb-20">
            {/* <Toaster position="top-right" /> */}
            <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Left Column - Typography */}
                <div className="flex flex-col justify-center select-none gap-10">
                    <h1 className="text-7xl md:text-8xl lg:text-11xl font-black text-white leading-[0.9] tracking-tighter">
                        HAVE <span className="text-transparent [-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]">A</span> SEAT
                    </h1>
                    <h1 className="text-7xl md:text-8xl lg:text-11xl font-black text-white leading-[0.9] tracking-tighter">
                        <span className="text-transparent [-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]">AND</span> TALK
                    </h1>
                    <h1 className="text-7xl md:text-8xl lg:text-11xl font-black text-white leading-[0.9] tracking-tighter">
                        <span className="text-transparent [-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white]">ABOUT</span> YOUR
                    </h1>
                    <h1 className="text-7xl md:text-8xl lg:text-11xl font-black text-white leading-[0.9] tracking-tighter">
                        PROJECT
                    </h1>
                </div>

                {/* Right Column - Form */}
                <div className="w-full">
                    <div className="bg-black/30 backdrop-blur-md border border-white/30 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">

                        <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* First Name & Last Name */}
                                <div className="space-y-1.5">
                                    <label className="block text-gray-400 text-xs font-medium ml-1">
                                        First Name
                                    </label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        placeholder="Ryan"
                                        required
                                        className="w-full bg-black/30 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors text-sm"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-gray-400 text-xs font-medium ml-1">
                                        Last Name
                                    </label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        placeholder="Gosling"
                                        required
                                        className="w-full bg-black/30 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors text-sm"
                                    />
                                </div>
                            </div>

                            {/* Company Name */}
                            <div className="space-y-1.5">
                                <label className="block text-gray-400 text-xs font-medium ml-1">
                                    Company Name
                                </label>
                                <input
                                    type="text"
                                    name="companyName"
                                    value={formData.companyName}
                                    onChange={handleInputChange}
                                    placeholder="Company Name"
                                    required
                                    className="w-full bg-black/30 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors text-sm"
                                />
                            </div>

                            {/* Email Address */}
                            <div className="space-y-1.5">
                                <label className="block text-gray-400 text-xs font-medium ml-1">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    placeholder="you@company.com"
                                    required
                                    className="w-full bg-black/30 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors text-sm"
                                />
                            </div>

                            {/* Phone Number */}
                            <div className="space-y-1.5">
                                <label className="block text-gray-400 text-xs font-medium ml-1">
                                    Phone Number
                                </label>
                                <div className="flex gap-2">
                                    <div className="relative">
                                        <select className="appearance-none h-full bg-black/30 backdrop-blur-md border border-white/10 rounded-lg pl-3 pr-8 text-white focus:outline-none focus:border-white/30 transition-colors text-sm cursor-pointer">
                                            <option value="MA">MA</option>
                                            <option value="US">US</option>
                                        </select>
                                        <div className="absolute right-2.5 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                            <svg width="8" height="5" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="+212 (555) 123-4567"
                                        required
                                        className="flex-1 w-full bg-black/30 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors text-sm"
                                    />
                                </div>
                            </div>

                            {/* Brief */}
                            <div className="space-y-1.5">
                                <label className="block text-gray-400 text-xs font-medium ml-1">
                                    Brief
                                </label>
                                <textarea
                                    name="brief"
                                    value={formData.brief}
                                    onChange={handleInputChange}
                                    placeholder="Your project brief"
                                    rows={4}
                                    required
                                    className="w-full bg-black/30 backdrop-blur-md border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white/30 transition-colors text-sm resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isPending}
                                className={`w-full bg-white text-black font-bold py-3.5 rounded-lg hover:bg-gray-200 transition-colors mt-2 text-sm uppercase tracking-wide ${isPending ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isPending ? 'Submitting...' : 'Get in touch'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}


