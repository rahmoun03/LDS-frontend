import React from 'react';
import { motion } from 'framer-motion';

import HeroVideo from '../../assets/video/hero.mp4';

const AboutHero = () => {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden ">
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-40"
                >
                    <source src={HeroVideo} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-5xl lg:text-7xl font-bold max-w-5xl mx-auto leading-tight text-white mb-6"
                >
                    Novexperience is a digital experience studio born from{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
                        chaos.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-gray-400 text-sm md:text-base italic"
                >
                    "Where ideas collide to create new realities"
                </motion.p>
            </div>

            {/* Gradient Line at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
        </section>
    );
};

export default AboutHero;
