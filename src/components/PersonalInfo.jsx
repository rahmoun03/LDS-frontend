import React from 'react';
import { User, Mail, Phone, MapPin, Briefcase, TrendingUp } from 'lucide-react';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';

import { brand } from "@/constants/brand";
const PersonalInfo = ({
  data = {},
  roles = [],
  rolesList = [],
  exp = 0,
  onChange,
  onChangeRole,
  errors = {}
}) => {
  const handleChange = (field, value) => {
    const newData = { ...data, [field]: value };
    onChange(newData);
  };

  const handleChangeRoles = (value) => {
    if (value && value !== 'Select a job title') {
      const role = [{ id: 0, name: value }];
      onChangeRole(role);
    }
  };

  const getInputClassName = (fieldName) => {
    const base = `w-full px-4 py-3 border rounded-lg transition-all focus:outline-none focus:ring-2`;
    const errorClass = errors[fieldName]
      ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
      : `border-gray-300 focus:ring-orange-100 focus:border-orange-500`;
    return `${base} ${errorClass}`;
  };

  const renderError = (fieldName) =>
    errors[fieldName] ? (
      <span className="text-red-500 text-sm mt-1 flex items-center gap-1">
        <span className="text-red-500">⚠</span> {errors[fieldName]}
      </span>
    ) : null;

  const currentRole = roles?.length > 0 ? roles[0].name : '';
  const seniority = data.role_experience || exp || 1;
  const seniorityLabels = ['1', '2', '3', '4', '5', '6', '7+'];

  return (
    <div className="mb-8 flex flex-col lg:flex-row gap-6 w-full">
      {/* Title */}
      <div className="w-full lg:w-1/3">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.primary.light }}
          >
            <User className="w-5 h-5" style={{ color: brand.primary.base }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
        </div>
        <p className="text-gray-600 text-sm mt-1">Please fill in your basic personal information</p>
      </div>

      {/* Form Fields */}
      <div className="w-full lg:w-2/3 space-y-5 font-[Montserrat] text-sm">
        {/* Full Name */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700 flex items-center gap-2">
            <User className="w-4 h-4 text-gray-500" /> Full Name <span className="text-red-500">*</span>
          </label>
          <input
            value={`${data.first_name || ''} ${data.last_name || ''}`.trim()}
            className={`${getInputClassName('fullName')} bg-gray-100 cursor-not-allowed`}
            readOnly
          />
          {renderError('fullName')}
        </div>

        {/* Email */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700 flex items-center gap-2">
            <Mail className="w-4 h-4 text-gray-500" /> Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={data.email || ''}
            className={`${getInputClassName('email')} bg-gray-100 cursor-not-allowed`}
            readOnly
          />
          {renderError('email')}
        </div>

        {/* Phone */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700 flex items-center gap-2">
            <Phone className="w-4 h-4 text-gray-500" /> Phone <span className="text-red-500">*</span>
          </label>

          <div
            className={`flex items-center border rounded-lg focus-within:ring-2 transition-all ${
              errors.phone_number 
                ? 'border-red-500 ring-2 ring-red-200' 
                : 'border-gray-300 focus-within:ring-orange-100 focus-within:border-orange-500'
            }`}
            style={{ height: '48px' }}
          >
            <div className="flex items-center justify-center">
              <PhoneInput
                disableDialCodePrefill
                defaultCountry="ma"
                value={data.phone_number || ''}
                onChange={(phone) => handleChange('phone_number', phone)}
                countrySelectorStyleProps={{
                  buttonClassName:
                    'h-[48px] flex items-center justify-center focus:outline-none rounded-l-lg bg-transparent w-[58px]',
                }}
                inputClassName="hidden"
                dropdownStyle={{
                  fontFamily: 'Montserrat',
                  fontSize: '0.875rem',
                }}
              />
            </div>

            <input
              type="tel"
              name="phone_number"
              id="phone_number"
              value={data.phone_number || ''}
              onChange={(e) => handleChange('phone_number', e.target.value)}
              className="flex-1 h-full px-3 text-sm text-gray-700 focus:outline-none rounded-r-lg"
              placeholder="Enter your phone number"
            />
          </div>
          {renderError('phone_number')}
        </div>

        {/* Location */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-500" /> Location <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="location"
            id="location"
            value={data.location || ''}
            onChange={(e) => handleChange('location', e.target.value)}
            className={getInputClassName('location')}
            placeholder="Enter your city and country"
          />
          {renderError('location')}
        </div>

        {/* Job Title */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-gray-500" /> Job Title <span className="text-red-500">*</span>
          </label>
          <select
            name="jobTitle"
            id="jobTitle"
            value={roles?.[0]?.name || ''}
            onChange={(e) => handleChangeRoles(e.target.value)}
            className={getInputClassName('jobTitle')}
          >
            <option value="">Select a job title</option>
            {(rolesList?.length > 0 ? rolesList : roles).map((role, i) => (
              <option key={role.id || i} value={role.name}>{role.name}</option>
            ))}
          </select>
          {renderError('jobTitle')}
        </div>

        {/* Experience */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-gray-500" /> Years of Experience
          </label>
          <div className="space-y-2">
            <input
              type="range"
              min="1"
              max="7"
              step="1"
              value={seniority}
              onChange={(e) => handleChange('role_experience', parseInt(e.target.value))}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-orange-500"
              style={{
                background: `linear-gradient(to right, ${brand.primary.base} 0%, ${brand.primary.base} ${
                  ((seniority - 1) / 6) * 100
                }%, ${brand.gray[300]} ${((seniority - 1) / 6) * 100}%, ${brand.gray[300]} 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-gray-500 px-1">
              {seniorityLabels.map((label, i) => (
                <span
                  key={i}
                  className={`font-medium ${i + 1 === seniority ? 'text-orange-600' : ''}`}
                >
                  {label}
                </span>
              ))}
            </div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium"
              style={{ backgroundColor: brand.primary.light, color: brand.primary.base }}
            >
              <TrendingUp className="w-4 h-4" />
              {seniority === 7 ? '7+ years' : `${seniority} ${seniority === 1 ? 'year' : 'years'}`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;
