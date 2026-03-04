import React from 'react';
// import NoveXperince from '@/assets/NoveXperince.png'
import HiveExperience from '@/assets/Logo/HiveExperience.png';

import lds from '@/assets/lds.png'
import Background from './Background'
import {parseProfileData} from '../tools/parseProfileData';
import { useEffect, useState } from 'react';


const Resume = () => {
	
	const URL = `${window.location.origin}/api/`;
	console.log('profile called');
	const [ProfileData, setProfileData] = useState();
  
	useEffect(() => {
	  fetch(URL+'candidate/me/', {
		method: 'GET',
		credentials: 'include',
	  }).then((response) => {
		response.json() 
		.then((json) => {
		  console.log(json);
		  const parsedData = parseProfileData(json.data)
		  console.log(parsedData);
		  setProfileData(parsedData)
		});
	  }).catch((err) => {
		console.error('Upload error:', err);
		alert(err.message || 'An error occurred while getting profile data. Please try again.');
	  })
	},[]);


  // Sample data - replace with actual employee information
  const profile = {
	name: "John Doe",
	role: "Senior Full Stack Developer",
	email: "john.doe@novexperience.com",
	phone: "+1 (555) 123-4567",
	location: "New York, NY"
  };

  const languages = [
	{ name: "English", level: "Native" },
	{ name: "Spanish", level: "Professional" },
	{ name: "French", level: "Conversational" }
  ];

  const skills = [
	"React", "Vue.js", "TypeScript", "Tailwind CSS", "Node.js", "Python", "PostgreSQL", "MongoDB","Git", "Docker", "AWS", "Figma"
  ];

  const projects = [
	{
	  title: "E-Commerce Platform",
	  description: "Built a full-stack e-commerce solution with React and Node.js",
	},
	{
	  title: "Data Analytics Dashboard",
	  description: "Created interactive dashboards for business intelligence",
	}
  ];

  const experiences = [
	{
	  position: "Senior Full Stack Developer",
	  company: "NovExperience",
	  duration: "2022 - Present",
	  achievements: [
		"Led development of 5+ major client projects",
		"Mentored junior developers and improved team productivity by 30%",
		"Implemented CI/CD pipelines reducing deployment time by 50%"
	  ]
	},
	{
	  position: "Full Stack Developer",
	  company: "Tech Solutions Inc.",
	  duration: "2020 - 2022",
	  achievements: [
		"Developed responsive web applications using modern frameworks",
		"Collaborated with design team to implement pixel-perfect UIs",
		"Optimized application performance resulting in 40% faster load times"
	  ]
	}
  ];

  const educations = [
	{
	  degree: "Master of Computer Science",
	  institution: "Stanford University",
	  year: "2020",
	  gpa: "3.8/4.0"
	},
	{
	  degree: "Bachelor of Computer Engineering",
	  institution: "MIT",
	  year: "2018",
	  gpa: "3.7/4.0"
	}
  ];

  return (
	<div className="relative max-w-4xl mx-auto bg-white shadow-2xl  overflow-hidden">
	  <Background />
	  {/* Header Section */}
	  <div className="relative text-zinc-900 p-8">
		<div className="flex items-center justify-between">
		  <div className="flex items-center space-x-6">
			<div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
			  <img src={lds} alt="" loading="lazy" />
			</div>
			<div>
				{ ProfileData &&
			  		<h1 className="text-3xl font-bold mb-2">{ProfileData.userData.title}</h1>
				}
			</div>
		  </div>
		  {/* Company Logo Placeholder */}
		  <div className="text-right">
			<img src={HiveExperience} alt="" className='w-40 h-40' loading="lazy" />
		  </div>
		</div>
	  </div>

	  <div className="p-8">
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
		  {/* Left Column */}
		  <div className="lg:col-span-1 space-y-6">
				{/* Languages */}
				<div>
				<h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
					Languages
				</h2>
					{ ProfileData &&
					<div className="space-y-3">
						{ProfileData.languagesData.map((lang, index) => (
						<div key={index} className="flex justify-between items-center">
							<span className="font-medium text-gray-700">{lang.language}</span>
							<span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
							{lang.level}
							</span>
						</div>
						))}
					</div>
					}
				</div>

				{/* Skills */}
				<div>
					<h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-blue-500 pb-2">
						Skills
					</h2>
					<div className="space-y-4">
						{ ProfileData &&
							<div className="flex flex-wrap gap-2">
							{ProfileData.skillsData.map((skill, skillIndex) => (
								<span
								key={skillIndex}
								className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
								>
								{skill}
								</span>
							))}
							</div>
						}
					</div>
				</div>
		  </div>

		  {/* Right Column */}
		  <div className="lg:col-span-2 space-y-8">
			{/* Projects */}
			<div>
			  <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-500 pb-2">
				Projects
			  </h2>
			  { ProfileData &&
				<div className="space-y-6">
					{ProfileData.projectsData.map((project, index) => (
					<div key={index} className="bg-gray-50 p-6 rounded-lg">
						<div className="flex justify-between items-start mb-3">
						<h3 className="text-xl font-semibold text-gray-800">{project.name}</h3>
						</div>
						<p className="text-gray-600 mb-3">{project.description}</p>
					</div>
					))}
				</div>
				}
			</div>

			{/* Experience */}
			<div>
			  <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-500 pb-2">
				Experience
			  </h2>
			  { ProfileData &&
				<div className="space-y-6">
					{ProfileData.experienceData.map((exp, index) => (
					<div key={index} className="relative pl-6 border-l-2 border-blue-200">
						<div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-2 top-0"></div>
						<div className="mb-4">
						<div className="flex justify-between items-start mb-2">
							<h3 className="text-xl font-semibold text-gray-800">{exp.title}</h3>
							<span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
							{exp.period}
							</span>
						</div>
						<p className="text-blue-600 font-medium mb-3">{exp.company}</p>
      					<p className="mt-2 text-gray-600">{exp.description}</p>
						</div>
					</div>
					))}
				</div>
				}
			</div>

			{/* Education */}
			<div>
			  <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-500 pb-2">
				Education
			  </h2>
			  { ProfileData &&
				<div className="space-y-4">
					{ProfileData.educationData.map((edu, index) => (
					<div key={index} className="bg-gray-50 p-4 rounded-lg">
						<div className="flex justify-between items-start mb-2">
						<h3 className="text-lg font-semibold text-gray-800">{edu.degree}</h3>
						<span className="text-sm text-gray-500 bg-white px-2 py-1 rounded">
							{edu.period}
						</span>
						</div>
						<p className="text-blue-600 font-medium">{edu.institution}</p>
						<p className="text-gray-600 text-sm mt-1">{edu.description}</p>
					</div>
					))}
				</div>
				}
			</div>
		  </div>
		</div>
	  </div>

	  {/* Footer */}
	  <div className="bg-gray-100 p-4 text-center text-gray-500 text-sm">
		Generated by NoveXperience • Unleash Your Experience
	  </div>
	</div>
  );
};

export default Resume;