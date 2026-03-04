import React from 'react';
import LayoutNove from './layout';
import ContactForm from './components/ContactForm';
import ContactMap from './components/ContactMap';
import { Mail, MapPin, Phone, Instagram, Linkedin, Music2 } from 'lucide-react';

const Contact = () => {
    return (
        <LayoutNove>
            <div className="relative z-10 w-full min-h-screen pt-32 pb-20 px-4 md:px-8 lg:px-16">
                <div className="max-w-7xl mx-auto space-y-16">

                    {/* Top Section: Info & Form */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                        {/* Left: Contact Info */}
                        <div className="flex flex-col justify-center space-y-8 lg:space-y-12 select-none">
                            <div className="space-y-4">
                                <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tighter">
                                    Get in touch
                                </h1>
                                <p className="text-gray-400 text-lg max-w-md">
                                    Our friendly team would love to hear from you.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-4 hover:bg-white/10 transition-colors group cursor-pointer">
                                    <div className="p-3 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
                                        <Mail className="w-6 h-6 text-white" />
                                    </div>
                                    <span className="text-white font-medium">sales@untitledui.com</span>
                                </div>

                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-4 hover:bg-white/10 transition-colors group cursor-pointer">
                                    <div className="p-3 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
                                        <MapPin className="w-6 h-6 text-white" />
                                    </div>
                                    <span className="text-white font-medium">100 Smith St, Collingwood VIC 3066 AU</span>
                                </div>

                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-4 hover:bg-white/10 transition-colors group cursor-pointer">
                                    <div className="p-3 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
                                        <Phone className="w-6 h-6 text-white" />
                                    </div>
                                    <span className="text-white font-medium">+212 0000-0000</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-gray-400 font-medium">Social Medias</h3>
                                <div className="flex gap-4">
                                    <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-white hover:text-black transition-all text-white">
                                        <Instagram className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-white hover:text-black transition-all text-white">
                                        <Music2 className="w-5 h-5" />
                                    </a>
                                    <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-white hover:text-black transition-all text-white">
                                        <Linkedin className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Right: Form */}
                        <div className="w-full">
                            <ContactForm />
                        </div>
                    </div>

                    {/* Divider / Highlight */}
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-10" />

                    {/* Middle: Map Section */}
                    <div className="space-y-8 text-center">
                        <div className="space-y-4">
                            <h2 className="text-4xl md:text-5xl font-bold text-white">
                                Made with love, right here in <br />
                                MARRAKECH
                            </h2>
                            <p className="text-gray-400">Come visit our friendly team at our office.</p>
                        </div>

                        <ContactMap />

                        <div className="pt-4 text-center space-y-2">
                            <div className="flex items-center justify-center gap-2 text-white font-semibold">
                                <MapPin className="w-4 h-4" />
                                <span>Marrakech</span>
                            </div>
                            <p className="text-gray-500 text-sm">Mon-Sat 9am to 5pm.</p>
                            <p className="text-white font-medium text-sm">150 Brunswick Street<br />Fitzroy VIC 3065 AU</p>
                        </div>
                    </div>

                </div>
            </div>
        </LayoutNove>
    );
};

export default Contact;
