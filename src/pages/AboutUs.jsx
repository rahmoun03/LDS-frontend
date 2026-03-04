import React, { useEffect } from 'react';

import Layout from './layout';
import bg from '../../public/aboutus/heroimage.png';
import bg1 from '../../public/aboutus/bg.png';
import bg2 from '../../public/aboutus/cta.png';
import hive from '../../public/aboutus/logo.png';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin } from 'lucide-react';
import { Partners } from '../components/shared/Partners';
import Img from '../assets/hive/aboutus.png'
import honey from '../assets/hive/honey.png'

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});


// const bg = 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=2070&auto=format&fit=crop';
// const bg1 = 'https://images.unsplash.com/photo-1614850523244-017c535b3183?q=80&w=2070&auto=format&fit=crop';
// const hive = 'https://placehold.co/200x100/ffffff/ff5500?text=HiveXperience';
const teamMember1 = 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1887&auto=format&fit=crop';
const teamMember2 = 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop';
const teamMember3 = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop';


// --- SVG Icon Component ---
// A reusable SVG for the profile silhouette.
const ProfileIcon = () => (
    <svg className="w-24 h-24 text-[#00BFFF]" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="4" fill="none" />
        <path d="M50 62C40.0588 62 32 69.8291 32 79.5V82H68V79.5C68 69.8291 59.9412 62 50 62Z" />
        <circle cx="50" cy="42" r="12" />
    </svg>
);


// --- Reusable Team Member Card Component ---
const TeamMemberCard = ({ name, role, description }) => (
    <div className="group flex flex-col rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 ease-in-out">
        {/* Top black part with the icon */}
        <div className="bg-black flex justify-center items-center py-8">
            <ProfileIcon />
        </div>
        {/* Bottom white part with the details */}
        <div className="bg-white p-6 flex-grow">
            <h4 className="text-xl font-bold text-gray-900">{name}</h4>
            <p className="text-sm font-semibold text-gray-600 mt-1">{role}</p>
            <p className="text-sm text-gray-500 mt-3">
                {description}
            </p>
        </div>
    </div>
);

// --- Main Team Section Component ---
function TeamSection() {
    // Mock data for the team members
    const heads = [
        { name: 'Amélie Laurent', role: 'Founder & CEO', description: 'Former co-founder at Opsidian. Early staff at Spotify and Cheetah.' },
        { name: 'Nikolas Gibbons', role: 'Engineering Manager', description: 'Lead engineering teams at Figma, Pitch, and Protocol Labs.' },
    ];

    const techTeam = [
        { name: 'Yussef', role: 'Project Manger', description: 'Lead backend dev at Creativ. Former Clearbit and Loom.' },
        { name: 'Zekzok', role: 'Ai Developer', description: 'Former PM for Linear, Landesk, and Fathom. Ex-Cisco.' },
        { name: 'Ayoub Rahmoun', role: 'Fullstack Developer', description: 'Former frontend dev for startups like Vercel and Superscript.' },
        { name: 'Cheb2ub', role: 'Frontend Developer', description: 'Former frontend dev for startups like Vercel and Superscript.' },
        { name: 'Salim', role: 'Backend Developer', description: 'Lead backend dev at Creativ. Former Clearbit and Loom.' },
        { name: 'Ayoub', role: 'Desing Engineer', description: 'Growing mobile team at Figma. Former PM at Stripe and IDEO.' },
    ];

    return (
        <section className=" bg-white p-10">
            <div className="container mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                        Meet our team
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                        Our philosophy is simple — hire a team of diverse, passionate people and foster a culture that empowers you to do your best work.
                    </p>
                </div>

                {/* Heads Section */}
                <div className="mb-20 max-w-6xl mx-auto px-4">
                    <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">Heads</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 md:gap-12 max-w-4xl mx-auto">
                        {heads.map((member) => (
                            <TeamMemberCard key={member.name} {...member} />
                        ))}
                    </div>
                </div>

                {/* Tech Team Section */}
                <div className="max-w-6xl mx-auto px-4">
                    <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">Tech Team</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
                        {techTeam.map((member) => (
                            <TeamMemberCard key={member.name} {...member} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}



export default function AboutUs() {
    // Coordinates for Marrakesh
    const position = [31.6420, -7.9997];
    return (
        <Layout>
            <div className="flex flex-col ">

                {/* ========= Hero Section ========= */}
                <section
                    className="relative flex items-center justify-center min-h-[60vh] sm:min-h-[70vh] lg:min-h-[80vh] bg-cover bg-center bg-no-repeat text-white px-4 sm:px-6"
                    style={{ backgroundImage: `url(${Img})` }}
                >
                    <div className="max-w-4xl mx-auto py-16 sm:py-20 lg:py-24 text-center">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold italic leading-tight mb-4 sm:mb-6">
                            Inside the Hive, trust is not a promise<br />
                            it's a system
                        </h1>
                        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed max-w-2xl mx-auto">
                            HiveXperience is built to protect talent, secure client needs, and organize every mission with discipline, discretion, and control.
                        </p>
                    </div>
                </section>

                {/* ========= Honey Drip Image ========= */}
                <div className="w-full">
                    <img
                        src={honey}
                        alt="Honey Drip"
                        className="w-full h-auto object-cover"
                    />
                </div>

                {/* ========= Location Section ========= */}
                <section
                    className="py-20 md:py-28 bg-white bg-cover bg-center"
                    style={{ backgroundImage: `url(${bg1})`, backgroundSize: 'cover' }}
                >
                    <div className="container mx-auto px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h3 className="text-lg font-semibold uppercase text-primary-500 tracking-wider">Our Home</h3>
                            <p className="mt-2 text-3xl md:text-4xl text-black font-extrabold tracking-tight">
                                Made with love, right here in Marrakech
                            </p>
                            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
                                Come visit our friendly team at our office. We'd love to show you around.
                            </p>
                        </div>

                        {/* Map Container */}
                        <div className="w-full max-w-5xl mx-auto rounded-lg shadow-2xl overflow-hidden border-4 border-white relative z-0">
                            <MapContainer
                                center={position}
                                zoom={15}
                                style={{ height: '50vh', width: '100%' }}
                                scrollWheelZoom={false} // Disable scroll zoom to prevent page scroll hijacking
                            >
                                <TileLayer
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                />
                                <Marker position={position}>
                                    <Popup>
                                        <b>HiveXperience HQ</b><br />Come say hi!
                                    </Popup>
                                </Marker>
                            </MapContainer>
                        </div>

                        {/* Address Info - This is the section that was previously hidden */}
                        <div className="text-center mt-15 flex flex-col items-center gap-3 ">
                            <MapPin color='#FF5500' />

                            <h4 className="text-2xl md:text-3xl text-black font-bold">
                                Marrakech
                            </h4>
                            <p className='text-lg md:text-xl text-gray-700'>Mon-Sat 9am to 6pm</p>
                            <p className="mt-2 text-lg md:text-xl text-primary-500 font-semibold">
                                Avenue Mohammed VI, Hivernage <br /> 40000, Marrakech, Morocco
                            </p>
                        </div>
                    </div>
                </section>

                {/* ========= Meet The Team Section ========= */}
                <section className="">
                    <Partners />
                </section>
                <TeamSection />
                {/* <section
                    className="relative flex items-center justify-center min-h-[80vh] bg-cover bg-center bg-no-repeat text-white"
                    style={{ backgroundImage: `url(${bg2})` }}
                >
                    <div className=""></div>
                    <div className=" container mx-auto px-6 lg:px-8 py-24 text-center flex flex-col gap-4 items-center">
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
                            Want to join our team ?
                        </h1>
                        <button className="w-1/3 px-5 py-3 bg-primary-500 text-white rounded-lg font-bold text-lg hover:bg-[#E04B00] transition-colors duration-200 shadow-md">
                            Join Our Team!
                        </button>
                    </div>
                </section> */}
            </div>
        </Layout>
    );
}