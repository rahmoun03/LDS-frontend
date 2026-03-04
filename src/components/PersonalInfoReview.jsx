import React from 'react';
import { User, Mail, Phone, MapPin, Briefcase, AlertCircle } from 'lucide-react';

// Brand tokens
import { brand } from "@/constants/brand";

const PersonalInfoReview = ({ data = {}, role }) => {
  if (!data || !role) {
    return (
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: brand.primary.light }}
          >
            <User className="w-4 h-4" style={{ color: brand.primary.base }} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
        </div>
        <div
          className="flex items-center gap-2 p-4 rounded-lg"
          style={{ backgroundColor: brand.gray[50], borderLeft: `4px solid ${brand.gray[300]}` }}
        >
          <AlertCircle className="w-5 h-5" style={{ color: brand.gray[400] }} />
          <p className="text-gray-500 italic">No personal information available.</p>
        </div>
      </div>
    );
  }

  const fields = [
    { icon: User, label: 'First Name', value: data.first_name },
    { icon: User, label: 'Last Name', value: data.last_name },
    { icon: Mail, label: 'Email', value: data.email },
    { icon: Phone, label: 'Phone', value: data.phone_number },
    { icon: MapPin, label: 'Location', value: data.location },
    { icon: Briefcase, label: 'Job Title', value: role.name },
  ];

  return (
    <div className="mb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: brand.primary.light }}
        >
          <User className="w-4 h-4" style={{ color: brand.primary.base }} />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {fields.map((field, index) => {
          const Icon = field.icon;
          return (
            <div
              key={index}
              className="p-4 rounded-lg border transition-all hover:shadow-sm"
              style={{ 
                backgroundColor: brand.gray[50], 
                borderColor: brand.gray[200] 
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4" style={{ color: brand.gray[500] }} />
                <label className="block font-semibold text-xs uppercase tracking-wide" style={{ color: brand.gray[500] }}>
                  {field.label}
                </label>
              </div>
              <p className="text-gray-900 font-medium">
                {field.value || (
                  <span className="text-gray-400 italic">Not provided</span>
                )}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PersonalInfoReview;
