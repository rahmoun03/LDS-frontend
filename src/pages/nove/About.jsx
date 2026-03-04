import React, { useEffect } from 'react';
import LayoutNove from './layout';
import AboutHero from './components/AboutComponents/AboutHero';
import TeamMembers from './components/AboutComponents/TeamMembers';
import BehindScenes from './components/AboutComponents/BehindScenes';

const About = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <LayoutNove>
            <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
                <AboutHero />
                <TeamMembers />
                <BehindScenes />

                {/* Footer Quote Section from Image */}
                <section className="py-20 px-4 text-center relative pointer-events-none">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold mb-8">
                            We are the gravity <br />
                            of innovation
                        </h2>
                    </div>
                </section>
            </div>
        </LayoutNove>
    );
};

export default About;
