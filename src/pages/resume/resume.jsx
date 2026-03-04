import React from 'react';

// --- IMAGE IMPORTS ---
// IMPORTANT: Replace these with the actual paths to your images in your project.
import avatar from '../../../public/resume/default.jpg'; // Example path
import logo from '../../../public/resume/logo.png'; // Example path
import bg from '../../../public/resume/bg00.png';
import ping from '../../../public/resume/ping.png' // Example path for the background
import { Mail, X } from 'lucide-react';
// import { c } from 'framer-motion/dist/types.d-Cjd591yU';
// =================================================================================
// --- DATA FOR THE ENTIRE CV ---
// You can edit all your information in this section
// =================================================================================

const personalInfo = {
    name: "Ayoub",
    title: "Senior Software Engineer",
    avatar: avatar,
    hiveLogo: logo,
};

const bioText = "Abderrazak est rigoureux, patient et passionné par les systèmes critiques. Il respecte profondément le code existant et prend le temps de bien comprendre avant d'agir.";

const educationData = [
    { school: 'FSTG Marrakech', degree: 'Licence en Science Informatique répartie', years: '2022 – 2023' },
    { school: 'EMSI Marrakech', degree: "Diplôme d'ingénieur", years: '2023 – 2025' }
];

const attestationsData = [
    { title: 'Développement Agile et à Scrum', years: '2022 – 2023' },
    { title: 'Java et Programmation Orientée Objet', years: '2023 – 2025' }
];

const skills = ['React.js', 'Deployments', 'JavaScript', 'Python', 'Docker', 'HTML', 'Leadership', 'Tailwindcss'];

const languages = [
    { lang: 'Anglais', level: 'Intermédiaire avancé' },
    { lang: 'Français', level: 'Avancé' },
    { lang: 'Arabe', level: 'Avancé' },
];

const experienceData = [
    {
        title: 'Développeuse Full Stack Java / Angular', company: 'Orange Business Services', date: '2021 – 2023',
        points: ["Développement de services backend en Java Spring Boot (exposition API REST sécurisées).", "Intégration de Keycloak pour la gestion des identités.", "Frontend Angular pour le portail client.", "CI/CD via Gitlab & Jenkins, conformité CMMI."],
        managerNote: "Fiable, claire dans sa communication, et toujours soucieuse de livrer un code propre et documenté."
    },
    {
        title: 'Développeuse Full Stack Java / Angular', company: 'Orange Business Services', date: '2021 – 2023',
        points: ["Développement de services backend en Java Spring Boot (exposition API REST sécurisées).", "Intégration de Keycloak pour la gestion des identités.", "Frontend Angular pour le portail client.", "CI/CD via Gitlab & Jenkins, conformité CMMI."],
        managerNote: "Fiable, claire dans sa communication, et toujours soucieuse de livrer un code propre et documenté."
    },
    // You can add another experience block here if needed
];

const complementaryData = [
    {
        title: 'Développeuse Java / Intégration', company: 'Orange Business Services', date: '2019 – 2020',
        points: ["Participation à un projet de gestion de maintenance industrielle.", "Mise en place de flux d'échange inter-applicatifs.", "Mapping de données métier & documentation technique."],
        managerNote: "Fiable, claire dans sa communication, et toujours soucieuse de livrer un code propre et documenté."
    },
    {
        title: 'Développeuse Java / Intégration', company: 'Orange Business Services', date: '2019 – 2020',
        points: ["Participation à un projet de gestion de maintenance industrielle.", "Mise en place de flux d'échange inter-applicatifs.", "Mapping de données métier & documentation technique."],
        managerNote: "Fiable, claire dans sa communication, et toujours soucieuse de livrer un code propre et documenté."
    }
];



const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);




const InfoSection = ({ resumeData }) => {
    const partDate = (start, end) => {
        const startYear = start.split("-")[0];
        const endYear = end.split("-")[0];

        const result = `${startYear} to ${endYear}`;
        return result;
    }
    //   const partDate = (start, end) => {
    //     const startYear = start?.split?.("-")?. ?? "";
    //     const endYear = end?.split?.("-")?. ?? "";
    //     return startYear && endYear ? `${startYear} to ${endYear}` : "";
    //   };

    const defaultBio =
        "No bio provided yet. This candidate is currently updating their profile. Detailed background and highlights will be available soon."; // fallback text

    const educations = resumeData?.data?.educations ?? [];
    const languages = resumeData?.data?.languages ?? [];

    return (
        <div className="space-y-3">
            {/* Bio */}
            <div>
                <h2
                    style={{
                        textShadow:
                            "-3px -3px 0 white, 3px -3px 0 white, -3px 3px 0 white, 3px 3px 0 white",
                    }}
                    className="text-xl text-left font-bold text-primary-500 relative top-3 right-0 px-4"
                >
                    Bio
                </h2>
                <div className="bg-white border-2 border-gray-500 rounded-md p-2">
                    <p className="text-gray-700 leading-relaxed text-[10px] text-left">
                        {resumeData?.bio?.trim()
                            ? resumeData.bio
                            : defaultBio}
                    </p>
                </div>
            </div>

            {/* Two equal-height columns */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Education */}
                <div className="flex flex-col">
                    <h2
                        style={{
                            textShadow:
                                "-3px -3px 0 white, 3px -3px 0 white, -3px 3px 0 white, 3px 3px 0 white",
                        }}
                        className="text-xl text-left font-bold text-primary-500 relative top-3 right-0 px-4"
                    >
                        Education
                    </h2>
                    <div className="bg-white border-2 border-gray-500 rounded-md p-3 flex-1 h-full">
                        <div className="space-y-2">
                            {(educations.length ? educations.slice(0, 2) : []).map((edu, index) => (
                                <div key={index} className="flex flex-col text-left">
                                    <div className="flex justify-between gap-1">
                                        <h1 className="text-[10px] text-black font-bold">
                                            {edu.school}
                                        </h1>
                                        <p className="text-[10px] text-gray-500">
                                            {partDate(edu.start_date, edu.end_date)}
                                        </p>
                                    </div>
                                    <p className="text-[10px] text-gray-500">{edu.degree}</p>
                                </div>
                            ))}

                            {/* Optional placeholder if no education */}
                            {!educations.length && (
                                <p className="text-[10px] text-gray-500">
                                    No education records available.
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Languages */}
                <div className="flex flex-col">
                    <h2
                        style={{
                            textShadow:
                                "-3px -3px 0 white, 3px -3px 0 white, -3px 3px 0 white, 3px 3px 0 white",
                        }}
                        className="text-xl font-bold text-primary-500 relative top-3 right-0 text-left px-4"
                    >
                        Langues
                    </h2>
                    <div className="bg-white border-2 border-gray-500 rounded-md p-3 flex-1 h-full">
                        {languages.length ? (
                            <ul className="space-y-2 list-inside w-full">
                                {languages.slice(0, 3).map((lang, index) => (
                                    <li
                                        key={index}
                                        className="grid grid-cols-[1fr_auto_1fr] items-center text-[10px] font-bold text-black"
                                    >
                                        <span>{lang.name ?? lang.lang}</span>
                                        <span className="mx-2">:</span>
                                        <span className="font-medium text-gray-500">
                                            {lang.level ?? lang.id}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-[10px] text-gray-500">
                                No language data available.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};


const JobEntry = ({ job }) => {
    if (!job) return null;

    const position = job?.position || 'Position not specified';
    const company = job?.company || 'Company not specified';
    const start = job?.start_date || 'N/A';
    const end = job?.end_date || 'N/A';
    const note = job?.notes || 'N/A';
    const description = job?.description || 'No description provided yet.';

    return (
        <div className="border-2 border-gray-500 rounded-sm">
            <div className="flex flex-col sm:flex-row justify-between sm:items-start p-2">
                <div className="mb-2 sm:mb-0">
                    <h3 className="text-[10px] font-bold text-black">{position}</h3>
                    <p className="text-[10px] text-black">{company}</p>
                </div>
                <p className="text-[10px] text-gray-500 font-medium flex-shrink-0 sm:mt-0">
                    {start} / {end}
                </p>
            </div>

            <ul className="list-disc list-inside text-black space-y-1 text-[10px] px-4">
                <li>{description}</li>
            </ul>

            <div className="p-2 border-1 border-gray-500">
                <div className="flex items-center gap-3">
                    <img src={ping} alt="" className="w-5 h-5" />
                    <p className="font-bold text-[10px] text-[#FF7B00]">Ancien manager</p>
                </div>
                <p className="text-[10px] text-black italic pl-8 mt-1">
                    {note}
                </p>
            </div>
        </div>
    );
};

const ProfessionalJourney = ({ resumeData }) => {
    const experiences = Array.isArray(resumeData?.data?.experiences)
        ? resumeData.data.experiences
        : [];

    const primary = experiences.slice(0, 2);   // first up to 2
    const secondary = experiences.slice(2);    // remaining

    const hasAny = experiences.length > 0;

    return (
        <div className="py-3 flex flex-col lg:flex-row gap-3">
            {/* Primary column */}
            <div className="lg:w-1/2 border-4 border-[#1F325A] rounded-lg p-3 bg-white space-y-2">
                <h2 className="text-sm font-bold text-[#1F325A]">
                    Experiences tailored to your needs.
                </h2>

                {primary.length > 0 ? (
                    primary?.slice(0, 2).map((job, i) => <JobEntry key={`exp-${i}`} job={job} />)
                ) : (
                    <p className="text-[10px] text-gray-500">
                        No experience data available yet.
                    </p>
                )}
            </div>

            {/* Secondary column */}
            <div className="lg:w-1/2 border-2 border-gray-400 rounded-lg p-3 bg-white space-y-2">
                <h2 className="text-sm font-bold text-[#1F325A]">
                    Experiences tailored to your needs.
                </h2>

                {secondary.length > 0 ? (
                    secondary?.slice(0, 2).map((job, i) => <JobEntry key={`comp-${i}`} job={job} />)
                ) : (
                    // Show a subtle note only if there are some experiences but less than 3,
                    // otherwise if there are none, mirror the empty message for consistency.
                    hasAny ? (
                        <p className="text-[10px] text-gray-500">
                            No additional experiences to show.
                        </p>
                    ) : (
                        <p className="text-[10px] text-gray-500">
                            No experience data available yet.
                        </p>
                    )
                )}
            </div>
        </div>
    );
};


const SkillsSection = ({ resumeData }) => {
    const skills = resumeData?.data?.skills ?? [];
    const visibleCount = 8; // initial number to show
    const [showAll, setShowAll] = React.useState(false);

    const items = showAll ? skills : skills.slice(0, visibleCount);

    return (
        <div className="space-y-2">
            <h2
                style={{
                    textShadow:
                        "-3px -3px 0 white, 3px -3px 0 white, -3px 3px 0 white, 3px 3px 0 white",
                }}
                className="text-xl font-bold text-primary-500 relative top-3 right-0 text-left px-4"
            >
                Skills
            </h2>

            <div className="bg-white border-2 border-gray-500 rounded-md py-3">
                {/* Chips container */}
                <div className="flex flex-wrap gap-2 items-center justify-start px-2">
                    {items.length > 0 ? (
                        items.map((skill, index) => (
                            <span
                                key={index}
                                className="bg-[#1F325A] text-white text-[10px] rounded-2xl px-2 py-1 leading-none w-fit"
                                aria-label={`Skill ${skill?.name ?? ''}`}
                            >
                                {skill?.name ?? 'Unknown'}
                            </span>
                        ))
                    ) : (
                        <p className="text-[10px] text-gray-500">
                            No skills have been added yet.
                        </p>
                    )}
                </div>

                {/* Show more / less (optional) */}
                {skills.length > visibleCount && (
                    <div className="px-2 pt-3">
                        <button
                            type="button"
                            onClick={() => setShowAll((v) => !v)}
                            className="text-[10px] font-semibold text-primary-500 hover:underline transition-colors"
                        >
                            {showAll ? 'Show less' : `Show ${skills.length - visibleCount} more`}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};


const EmailFooter = () => {
    return (
        <div className='bg-primary-500 flex items-center justify-center p-2 h-20 gap-3 rounded-sm mt-5'>
            <div className='bg-white rounded-full w-10 h-10 flex items-center justify-center'>
                <Mail color='#FF5500' size={20} />
            </div>
            <h2 className="text-xl font-bold text-white border-b-1 border-e-red-50">Contact@laedxdigitalstuido.com</h2>
        </div>
    )
}

const ResumePage = ({ setIsResume, resumeData }) => {
    return (
        <div
            className="font-sans w-full h-[80vh] md:h-[85vh] lg:h-[90vh] overflow-auto"
            style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
            {/* Header bar */}
            <div className="p-4 flex justify-end">
                <button
                    onClick={() => setIsResume(false)}
                    className="px-2 py-2 bg-gray-500 text-white rounded-full"
                >
                    <X />
                </button>
            </div>

            {/* Top identity row */}
            <div className="mx-auto px-4 sm:px-6 lg:px-8">
                {/* Centered header row with constrained width */}
                <div className="mx-auto max-w-7xl flex items-center justify-between gap-6">
                    {/* Avatar + name/role */}
                    <div className="flex items-center gap-4">
                        <img
                            src={personalInfo.avatar}
                            alt="avatar"
                            className="border-2 border-primary-500 w-20 h-20 object-cover rounded-full"
                        />
                        <div className="text-center sm:text-left">
                            {resumeData?.data?.roles?.slice(0, 1).map((role, idx) => (
                                <div key={idx}>
                                    <h1 className="text-xl font-bold text-black">
                                        {resumeData.first_name}
                                    </h1>
                                    <h2 className="text-xl font-semibold text-primary-500 mb-1">
                                        {role?.name}
                                    </h2>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Logo sized better, responsive, contained */}
                    <div className="shrink-0">
                        <div className="w-24 h-24 sm:w-28 sm:h-28">
                            <img
                                src={personalInfo.hiveLogo}
                                alt="logo"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>


            {/* Main grid: info left, experience right */}
            <div className="mx-auto px-4 sm:px-6 lg:px-8 mt-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    {/* Left column (sticky on lg+) */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-4 self-start space-y-4">
                        <InfoSection resumeData={resumeData} />
                        <SkillsSection resumeData={resumeData} />
                        <EmailFooter />
                    </aside>

                    {/* Right column */}
                    <main className="lg:col-span-8 space-y-3">
                        <h2
                            style={{
                                textShadow:
                                    '-3px -3px 0 white, 3px -3px 0 white, -3px 3px 0 white, 3px 3px 0 white',
                            }}
                            className="text-xl font-bold text-primary-500 px-2"
                        >
                            Professional Experience
                        </h2>
                        <div className="border-2 border-gray-500 rounded-md p-2 bg-white">
                            <ProfessionalJourney resumeData={resumeData} />
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ResumePage;