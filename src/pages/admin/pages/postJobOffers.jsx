import React, { useState, useEffect } from 'react';
import { Briefcase, FileText, MapPin, DollarSign, Clock, ChevronRight, UserCircle, Sparkles, Layers } from 'lucide-react';
import toast from 'react-hot-toast';
import Select from 'react-select';
import { usePostJobOffers } from '../../../hook/useJobs';
import { getSkillsAndRoles } from '../../../api/resume';

import { brand } from "@/constants/brand";
export function JobOffers() {
    const PostJobOffers = usePostJobOffers();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        salary: '',
        role: null,
        skills: [],
        platform: null
    });

    const [roleOptions, setRoleOptions] = useState([]);
    const [skillsOptions, setSkillsOptions] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const platformOptions = [
        { value: 'HIVE', label: 'HIVE' },
        { value: 'NOVE', label: 'NOVE' }
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title || !formData.description || !formData.platform) {
            toast.error('Please fill out all required fields');
            return;
        }
        if (!formData.salary) {
            formData.salary = 0;
        }

        try {
            setLoading(true);
            // Prepare data for submission
            const submitData = {
                ...formData,
                role: formData.role?.value,
                skills: formData.skills.map(skill => skill.value),
                platform: formData.platform?.value
            };
            console.log('Submitting Job Offer: ', submitData);
            await PostJobOffers.mutateAsync(submitData);
            toast.success('Job offer posted successfully!');
            setFormData({ title: '', description: '', salary: '', role: null, skills: [] });
        } catch (e) {
            toast.error('Failed to post job offer');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        async function fetchData() {
            const data = await getSkillsAndRoles();
            console.log('Skills and Roles : ', data);

            // Transform data to react-select format
            if (data.roles) {
                setRoleOptions(data.roles.map(role => ({ value: role, label: role })));
            }
            if (data.skills) {
                setSkillsOptions(data.skills.map(skill => ({ value: skill, label: skill })));
            }
        }
        fetchData();
    }, []);

    // Custom styles for react-select
    const customStyles = {
        control: (base, state) => ({
            ...base,
            borderColor: state.isFocused ? brand.primary.base : brand.gray[300],
            boxShadow: state.isFocused ? `0 0 0 3px ${brand.primary.light}` : 'none',
            '&:hover': { borderColor: brand.gray[300] },
            padding: '6px 4px',
            borderRadius: '8px',
        }),
        option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected
                ? brand.primary.base
                : state.isFocused
                    ? brand.primary.light
                    : 'white',
            color: state.isSelected ? 'white' : brand.gray[900],
            '&:active': { backgroundColor: brand.primary.hover },
        }),
        multiValue: (base) => ({
            ...base,
            backgroundColor: brand.primary.light,
            borderRadius: '6px',
        }),
        multiValueLabel: (base) => ({
            ...base,
            color: brand.primary.base,
            fontWeight: '500',
        }),
        multiValueRemove: (base) => ({
            ...base,
            color: brand.primary.base,
            '&:hover': {
                backgroundColor: brand.primary.base,
                color: 'white',
            },
        }),
    };

    return (
        <div className="w-full min-h-screen bg-gray-50 px-4 py-10 font-[Montserrat] pb-22">
            {/* Header */}
            <div className="max-w-4xl mx-auto mb-10 text-center">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Post a New Job Offer</h1>
                <p className="text-gray-600">
                    Fill in the details below to publish your new job opportunity.
                </p>
            </div>

            {/* Form */}
            <div
                className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow border"
                style={{ borderColor: brand.gray[200] }}
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Job Title */}
                    <div>
                        <label className="block font-semibold text-gray-700 mb-2 flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-gray-500" /> Job Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            value={formData.title}
                            onChange={(e) => handleChange('title', e.target.value)}
                            type="text"
                            placeholder="e.g. Frontend Developer"
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-100"
                        />
                    </div>

                    {/* Platform Selection */}
                    <div>
                        <label className="block font-semibold text-gray-700 mb-2 flex items-center gap-2">
                            <Layers className="w-4 h-4 text-gray-500" /> Platform <span className="text-red-500">*</span>
                        </label>
                        <Select
                            value={formData.platform}
                            onChange={(selectedOption) => handleChange('platform', selectedOption)}
                            options={platformOptions}
                            styles={customStyles}
                            placeholder="Select platform (HIVE or NOVE)..."
                            isClearable
                        />
                    </div>



                    {/* Description */}
                    <div>
                        <label className="block font-semibold text-gray-700 mb-2 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-gray-500" /> Description <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => handleChange('description', e.target.value)}
                            rows="5"
                            placeholder="Write a brief description of the job..."
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-100"
                        />
                    </div>

                    {/* Role - Single Select */}
                    <div>
                        <label className="block font-semibold text-gray-700 mb-2 flex items-center gap-2">
                            <UserCircle className="w-4 h-4 text-gray-500" /> Role
                        </label>
                        <Select
                            value={formData.role}
                            onChange={(selectedOption) => handleChange('role', selectedOption)}
                            options={roleOptions}
                            styles={customStyles}
                            placeholder="Select a role..."
                            isClearable
                        />
                    </div>

                    {/* Skills - Multi Select */}
                    <div>
                        <label className="block font-semibold text-gray-700 mb-2 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-gray-500" /> Skills
                        </label>
                        <Select
                            value={formData.skills}
                            onChange={(selectedOptions) => handleChange('skills', selectedOptions || [])}
                            options={skillsOptions}
                            styles={customStyles}
                            isMulti
                            placeholder="Select skills..."
                            closeMenuOnSelect={false}
                        />
                    </div>

                    {/* Salary */}
                    <div>
                        <label className="block font-semibold text-gray-700 mb-2 flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-gray-500" /> Salary (Optional)
                        </label>
                        <input
                            value={formData.salary}
                            onChange={(e) => handleChange('salary', e.target.value)}
                            type="text"
                            placeholder="e.g. $1200 - $2000 / month"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-100"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center gap-2 px-6 py-3 text-white rounded-lg font-semibold transition-all shadow-sm"
                            style={{ backgroundColor: brand.primary.base }}
                            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = brand.primary.hover)}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = brand.primary.base)}
                        >
                            {loading ? "Posting..." : "Publish Offer"} <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export const PostJobOffers = () => {
    return (
        <div className="w-full min-h-screen relative">
            <JobOffers />
        </div>
    );
};
