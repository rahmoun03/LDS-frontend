import React, { useState } from 'react';

const matchData = {
    matchPercentage: 78,
    missingSkills: [
        "Intermediate level in React.js",
        "Portfolio examples with design systems",
        "Basic knowledge of accessibility standards (WCAG)"
    ]
};

const MatchResult = ({ percentage, onFindOut }) => (
    <div className="text-center py-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">That's a great!</h2>
        <div className="relative w-40 h-40 mx-auto mb-6">
            <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#E5E7EB" strokeWidth="10" />
                <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#FF5500"
                    strokeWidth="10"
                    strokeDasharray={`${2 * Math.PI * 45 * (percentage / 100)} ${2 * Math.PI * 45}`}
                    strokeDashoffset={2 * Math.PI * 45 * 0.25}
                    transform="rotate(-90 50 50)"
                    strokeLinecap="round"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-gray-500 text-sm">Matching</span>
                <span className="text-3xl font-bold text-gray-800">{percentage}%</span>
            </div>
        </div>
        <p className="text-gray-600 mb-8">You match {percentage}% of the core skills and requirements for this role.</p>
        <button onClick={onFindOut} className="bg-primary-500 text-white font-semibold py-3 px-8 rounded-md transition-colors">
            Find out how to be the ideal match for it!
        </button>
    </div>
);

const MissingSkills = ({ skills, onSubmit }) => (
    <div className="py-4">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">What's still missing</h2>
        <ul className="space-y-3 mb-8">
            {skills.map((skill, index) => (
                <li key={index} className="flex items-center text-gray-700">
                    <span className="ml-3">{skill}</span>
                </li>
            ))}
        </ul>
        <form onSubmit={onSubmit}>
            <label htmlFor="plan" className="block text-lg font-semibold text-gray-800 mb-3">What could you do to learn or improve the missing skills above?</label>
            <textarea
                id="plan"
                rows="4"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Write your plan here..."
            ></textarea>
            <div className="text-right mt-6">
                <button type="submit" className="bg-primary-500 text-white font-semibold py-3 px-8 rounded-md  transition-colors">
                    Submit plan
                </button>
            </div>
        </form>
    </div>
);

const JobMatch = ({ setAiMatch }) => {
    const [step, setStep] = useState('result'); // Only 'result' and 'details'

    const handleFindOut = () => {
        setStep('details');
    };

    const handleSubmitPlan = (e) => {
        e.preventDefault();
        alert("Your plan has been submitted!");
    };

    return (
        <div className="fixed bottom-8 right-0 z-50 bg-white p-8 rounded-xl shadow-md border border-gray-100 mb-12">
            <button className='text-gray-400 text-3xl absolute top-4 right-6'
                onClick={() => setAiMatch(false)}
            >×</button>
            {step === 'result' && <MatchResult percentage={matchData.matchPercentage} onFindOut={handleFindOut} />}
            {step === 'details' && <MissingSkills skills={matchData.missingSkills} onSubmit={handleSubmitPlan} />}
        </div>
    );
};

export default JobMatch;