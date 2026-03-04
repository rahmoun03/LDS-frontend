import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiAlertCircle, FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import { userProfileData } from '../../api/auth';
import { ClientSidev } from '../../api/client'
import { putAvatar } from '../../api/auth'

const ClientInfos = () => {
    const navigate = useNavigate();
    const [phone, setPhone] = useState('');
    const [formData, setFormData] = useState({
        recruiter_profile: '',
        website: '',
        company: '',
        position: ''
        // phone_number
    });
    const [errors, setErrors] = useState({});
    const [avatar, setLogo] = useState(null);
    const [logoPreview, setLogoPreview] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    // Progress calculation
    const completedFields = Object.values(formData).filter(val => val.trim() !== '').length + (phone.trim() !== '' ? 1 : 0);
    const totalFields = 5; // recruiter_profile, company, position, phone, website (optional)
    const progressPercentage = (completedFields / totalFields) * 100;

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file.size > 2 * 1024 * 1024) {
            alert('Max file size is 2MB.');
            return;
        }
        if (file) {
            setLogo(file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    const handleRemoveLogo = () => {
        setLogo(null);
        setLogoPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleEditLogo = () => {
        fileInputRef.current.click();
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            setLogo(file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.recruiter_profile.trim()) newErrors.recruiter_profile = 'Client profile is required';
        if (!formData.company.trim()) newErrors.company = 'Company name is required';
        if (!formData.position.trim()) newErrors.position = 'Position is required';
        if (!phone.trim()) newErrors.phone = 'Phone number is required';
        if (formData.website && !/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/.test(formData.website)) {
            newErrors.website = 'Invalid website URL';
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validateForm();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            const formDataToSend = new FormData();
            for (const key in formData) {
                formDataToSend.append(key, formData[key]);
            }

            console.log("this is data befor put it :", { company: formData.company, position: formData.position, website: formData.website })
            const res = await ClientSidev.postData({ company: formData.company, position: formData.position, website: formData.website });
            console.log('this is bug : -------------------------- we are here : >',)
            const res1 = await userProfileData('PUT', { phone_number: phone, profile_completed: true });
            const res2 = await putAvatar(avatar)

            navigate('/client/explore');
        } catch (error) {
            console.error('Error submitting form:', error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-200 py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
            <div className="max-w-10xl mx-auto">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-slide-up">
                    {/* Header Section */}
                    <div className="bg-primary-500 px-6 py-4">
                        <h1 className="text-2xl font-bold text-white">
                            Complete Your Client Profile
                        </h1>
                        <p className="text-white/90 text-sm mt-1">
                            Fill in your details to start connecting with top talent
                        </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="px-6 pt-4 pb-2 border-b border-gray-100">
                        <div className="mb-1 flex justify-between text-sm text-gray-600">
                            <span>Profile Completion</span>
                            <span>{Math.round(progressPercentage)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                                className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${progressPercentage}%` }}
                            ></div>
                        </div>
                    </div>

                    {/* Form Content */}
                    <div className="p-6 sm:p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Image Upload Section */}
                            <div className="flex flex-col items-center">
                                <div
                                    className={`relative group w-32 h-32 rounded-full border-2 border-dashed ${isDragging ? 'border-primary-500 bg-gray-50' : 'border-gray-300'} flex items-center justify-center cursor-pointer transition-colors duration-200 mb-4`}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    onClick={() => fileInputRef.current.click()}
                                >
                                    <input
                                        type="file"
                                        id="logo"
                                        accept="image/*"
                                        onChange={handleLogoChange}
                                        className="hidden"
                                        ref={fileInputRef}
                                    />

                                    {logoPreview ? (
                                        <>
                                            <img
                                                src={logoPreview}
                                                alt="Logo Preview"
                                                className="w-full h-full rounded-full object-cover"
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center space-x-2">
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleEditLogo();
                                                    }}
                                                    className="text-white p-1.5 bg-primary-500 rounded-full hover:bg-primary-500/90 transition-colors"
                                                >
                                                    <FiEdit2 size={14} />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleRemoveLogo();
                                                    }}
                                                    className="text-white p-1.5 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
                                                >
                                                    <FiTrash2 size={14} />
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="text-center p-4">
                                            <FiPlus className="mx-auto text-gray-400 text-2xl mb-1" />
                                            <p className="text-xs text-gray-500">
                                                {isDragging ? 'Drop image here' : 'Upload photo'}
                                            </p>
                                        </div>
                                    )}
                                </div>
                                <p className="text-xs text-gray-500 text-center">
                                    Recommended: Square image, 500x500px
                                </p>
                            </div>

                            {/* Form Fields */}
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                {/* Recruiter Profile */}
                                <div className="sm:col-span-2 relative">
                                    <textarea
                                        id="recruiter_profile"
                                        name="recruiter_profile"
                                        value={formData.recruiter_profile}
                                        onChange={handleInputChange}
                                        rows={3}
                                        className={`peer w-full px-4 py-3 pt-5 rounded-lg bg-white border ${errors.recruiter_profile ? 'border-red-500' : 'border-gray-300'} focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-gray-900 placeholder-transparent transition-all duration-200`}
                                        placeholder=" "
                                    />
                                    <label
                                        htmlFor="recruiter_profile"
                                        className="absolute left-4 top-1 text-xs text-gray-500 transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-500"
                                    >
                                        Profile Summary *
                                    </label>
                                    {errors.recruiter_profile && (
                                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                            <FiAlertCircle /> {errors.recruiter_profile}
                                        </p>
                                    )}
                                </div>

                                {/* Phone Input */}
                                <div className="sm:col-span-2">
                                    <PhoneInput
                                        defaultCountry="ma"
                                        value={phone}
                                        onChange={setPhone}
                                        inputClassName={`w-full px-4 py-3 rounded-lg bg-white border ${errors.phone ? 'border-red-500' : 'border-gray-300'} focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20`}
                                        countrySelectorStyleProps={{
                                            buttonClassName: "px-4 border-r border-gray-300"
                                        }}
                                    />
                                    {errors.phone && (
                                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                            <FiAlertCircle /> {errors.phone}
                                        </p>
                                    )}
                                </div>

                                {/* Company */}
                                <div className="relative">
                                    <input
                                        type="text"
                                        id="company"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleInputChange}
                                        className={`peer w-full px-4 py-3 pt-5 rounded-lg bg-white border ${errors.company ? 'border-red-500' : 'border-gray-300'} focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-gray-900 placeholder-transparent transition-all duration-200`}
                                        placeholder=" "
                                    />
                                    <label
                                        htmlFor="company"
                                        className="absolute left-4 top-1 text-xs text-gray-500 transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-500"
                                    >
                                        Company Name *
                                    </label>
                                    {errors.company && (
                                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                            <FiAlertCircle /> {errors.company}
                                        </p>
                                    )}
                                </div>

                                {/* Position */}
                                <div className="relative">
                                    <input
                                        type="text"
                                        id="position"
                                        name="position"
                                        value={formData.position}
                                        onChange={handleInputChange}
                                        className={`peer w-full px-4 py-3 pt-5 rounded-lg bg-white border ${errors.position ? 'border-red-500' : 'border-gray-300'} focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-gray-900 placeholder-transparent transition-all duration-200`}
                                        placeholder=" "
                                    />
                                    <label
                                        htmlFor="position"
                                        className="absolute left-4 top-1 text-xs text-gray-500 transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-500"
                                    >
                                        Your Position *
                                    </label>
                                    {errors.position && (
                                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                            <FiAlertCircle /> {errors.position}
                                        </p>
                                    )}
                                </div>

                                {/* Website */}
                                <div className="sm:col-span-2 relative">
                                    <input
                                        type="text"
                                        id="website"
                                        name="website"
                                        value={formData.website}
                                        onChange={handleInputChange}
                                        className={`peer w-full px-4 py-3 pt-5 rounded-lg bg-white border ${errors.website ? 'border-red-500' : 'border-gray-300'} focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-gray-900 placeholder-transparent transition-all duration-200`}
                                        placeholder=" "
                                    />
                                    <label
                                        htmlFor="website"
                                        className="absolute left-4 top-1 text-xs text-gray-500 transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary-500"
                                    >
                                        Website (optional)
                                    </label>
                                    {errors.website && (
                                        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                            <FiAlertCircle /> {errors.website}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="w-full sm:w-auto bg-primary-500 hover:bg-primary-500/90 text-white font-medium px-8 py-3 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                                >
                                    Complete Profile
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientInfos;