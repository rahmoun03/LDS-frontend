import { useState } from 'react';
import { Star, MapPin, Briefcase, Clock, ChevronRight } from 'lucide-react';

const Candidates = () => {
  const [filters, setFilters] = useState({
    role: 'All Roles',
    experience: 'All Levels',
    location: 'All Locations',
    techStack: []
  });

  const techStackOptions = [
    { id: 'react', name: 'React' },
    { id: 'node', name: 'Node.js' },
    { id: 'python', name: 'Python' },
    { id: 'docker', name: 'Docker' },
    { id: 'typescript', name: 'TypeScript' },
    { id: 'postgres', name: 'Postgres' }
  ];

  const candidates = [
    {
      id: 1,
      name: 'John Doe',
      title: 'Senior Frontend Developer',
      experience: '5+ years experience',
      location: 'San Francisco, CA',
      match: 95,
      skills: ['React', 'TypeScript', 'Redux', 'Node.js', 'GraphQL'],
      availability: 'Full-time',
      salary: '$120k - $150k',
      noticePeriod: '2 weeks',
      lastActive: '2 days ago'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      title: 'UX/UI Designer',
      experience: '4+ years experience',
      location: 'Remote',
      match: 88,
      skills: ['Figma', 'Sketch', 'Adobe XD', 'User Research', 'Prototyping'],
      availability: 'Part-time',
      salary: '$90k - $120k',
      noticePeriod: '1 month',
      lastActive: '1 week ago'
    },
    {
      id: 3,
      name: 'Michael Chen',
      title: 'Backend Engineer',
      experience: '6+ years experience',
      location: 'New York, NY',
      match: 92,
      skills: ['Python', 'Django', 'PostgreSQL', 'AWS', 'Docker'],
      availability: 'Full-time',
      salary: '$130k - $160k',
      noticePeriod: '1 month',
      lastActive: '3 days ago'
    }
  ];

  // Circular progress component for match percentage
  const CircularProgress = ({ percentage, size = 60, strokeWidth = 4 }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;
    const color = percentage >= 90 ? 'text-green-500' : percentage >= 80 ? 'text-blue-500' : 'text-yellow-500';
    const strokeColor = percentage >= 90 ? 'stroke-green-500' : percentage >= 80 ? 'stroke-blue-500' : 'stroke-yellow-500';

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full" viewBox={`0 0 ${size} ${size}`}>
          <circle
            className="text-gray-200"
            strokeWidth={strokeWidth}
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          <circle
            className={`${strokeColor} transform -rotate-90 origin-center`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-sm font-bold ${color}`}>{percentage}%</span>
        </div>
      </div>
    );
  };

  const toggleTechStack = (tech) => {
    setFilters(prev => ({
      ...prev,
      techStack: prev.techStack.includes(tech)
        ? prev.techStack.filter(t => t !== tech)
        : [...prev.techStack, tech]
    }));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Candidates</h1>
      
      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select
              name="role"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
              value={filters.role}
              onChange={handleFilterChange}
            >
              <option>All Roles</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
              <option>DevOps Engineer</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 ">Experience</label>
            <select
              name="experience"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
              value={filters.experience}
              onChange={handleFilterChange}
            >
              <option>All Levels </option>
              <option>Entry Level</option>
              <option>Mid Level</option>
              <option>Senior</option>
              <option>Lead</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <select
              name="location"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
              value={filters.location}
              onChange={handleFilterChange}
            >
              <option>All Locations</option>
              <option>North America</option>
              <option>Europe</option>
              <option>Asia</option>
              <option>Remote</option>
            </select>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tech Stack</label>
          <div className="flex flex-wrap gap-2">
            {techStackOptions.map(tech => (
              <button
                key={tech.id}
                onClick={() => toggleTechStack(tech.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium flex items-center ${filters.techStack.includes(tech.id) ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                {tech.name}
                {filters.techStack.includes(tech.id) && (
                  <svg className="ml-1.5 h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Candidates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {candidates.map((candidate) => (
          <div key={candidate.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            {/* Profile Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-medium text-lg">
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{candidate.name}</h3>
                  <p className="text-sm text-gray-500">{candidate.title}</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-24 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-700">{candidate.match}%match</span>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center text-sm text-gray-600 mb-4">
              <MapPin className="h-4 w-4 mr-2 text-gray-400" />
              <span>{candidate.location}</span>
            </div>

            {/* Skills */}
            <div className="mb-6">
              <span className="text-xs font-medium text-orange-500">Skills</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {candidate.skills.slice(0, 4).map((skill, index) => (
                  <span key={index} className="px-3 py-1 text-xs bg-[#f9c7c3] text-gray-700 rounded-full">
                    {skill}
                  </span>
                ))}
                {candidate.skills.length > 4 && (
                  <span className="px-3 py-1 text-xs bg-gray-100 text-gray-500 rounded-full">
                    +{candidate.skills.length - 4}
                  </span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer">
                View CV
              </button>
              <button className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg cursor-pointer">
                Contact
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Candidates;
