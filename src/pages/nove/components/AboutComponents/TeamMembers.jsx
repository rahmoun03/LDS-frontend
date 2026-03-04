import React from 'react';
import { motion } from 'framer-motion';
import CircularGallery from './TeamCard';
// Mock data based on the image provided
const founders = [
    {
        name: "Toby MacGuire",
        role: "Marketing",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=500",
    },
    {
        name: "Ana Lopez",
        role: "Project Lead",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500",
    }
];

const teamMembers = [
    { name: "Sarah Smith", role: "Designer", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300&h=400" },
    { name: "Mike Johnson", role: "Developer", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300&h=400" },
    { name: "Emma Wilson", role: "Copywriter", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300&h=400" },
    { name: "James Brown", role: "Strategist", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300&h=400" },
    { name: "Lisa Davis", role: "Manager", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=300&h=400" },
    { name: "Tom Wilson", role: "Tech Lead", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300&h=400" },
];

const TeamMemberCard = ({ member, isFounder = false }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className={`relative group overflow-hidden ${isFounder ? 'h-[400px]' : 'h-[300px] w-full'}`}
    >
        <div className="absolute inset-0 bg-gray-900 transition-transform duration-500 group-hover:scale-105">
            <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-300 grayscale group-hover:grayscale-0"
                loading="lazy"
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-90" />

        <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className={`${isFounder ? 'text-2xl' : 'text-lg'} font-bold text-white mb-1`}>{member.name}</h3>
            <p className="text-gray-400 text-sm uppercase tracking-wider">{member.role}</p>
        </div>
    </motion.div>
);

const TeamMembers = () => {
    return (
        <section className="py-20 md:py-32 relative z-10 px-4 md:px-8">
            <div className="max-w-7xl mx-auto mb-20 text-center">
                <h2 className="text-5xl md:text-7xl font-bold text-white mb-16">We Are A Team</h2>

                {/* Founders Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-32">
                    {founders.map((founder, i) => (
                        <TeamMemberCard key={i} member={founder} isFounder={true} />
                    ))}
                </div>

                {/* Slogan */}
                <div className="text-center mb-32">
                    <p className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 text-4xl md:text-6xl font-bold leading-tight">
                        Drive by <span className="text-white">Excellence</span> <br />
                        And <span className="text-white">Innovation</span>
                    </p>
                </div>

                {/* Team Grid */}
                {/* <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {teamMembers.map((member, i) => (
                        <TeamMemberCard key={i} member={member} />
                    ))}
                </div> */}
                <div style={{ height: '600px', position: 'relative' }}>
                    <CircularGallery bend={1} textColor="#ffffff" borderRadius={0.05} scrollEase={0.02} />
                </div>
            </div>
        </section>
    );
};

export default TeamMembers;
