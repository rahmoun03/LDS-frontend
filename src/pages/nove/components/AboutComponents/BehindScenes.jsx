import React from 'react';
import { motion } from 'framer-motion';
import DomeGallery from './DomeGallery';

const BehindScenes = () => {
    return (
        <section className="w-full h-full z-10">
            {/* Dynamic background effect */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/20 blur-[100px] rounded-full mix-blend-screen" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/20 blur-[120px] rounded-full mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto text-center mb-16 relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Funny Behind Scenes</h2>
                <button className="px-8 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-all duration-300">
                    JOIN OUR JOURNEY
                </button>
            </div>

            <div style={{ width: '100vw', height: '100vh' }}>
                <DomeGallery />
            </div>
        </section>
    );
};

export default BehindScenes;
