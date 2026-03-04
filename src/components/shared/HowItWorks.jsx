import React, { useRef, useLayoutEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Canvas } from '@react-three/fiber';
import { Bee } from '../../pages/hive/3dBee';

// Assets
import fram1 from '../../assets/hive/fram1.png';
import fram2 from '../../assets/hive/fram2.png';
import beecart from '../../assets/hive/beecart.svg';
import beecart1 from '../../assets/hive/beecart1.svg';
import beecart2 from '../../assets/hive/beecart2.svg';
import lard from '../../assets/hive/lard.png';

gsap.registerPlugin(ScrollTrigger);

// Step Card Component — Glass Style - Mobile Responsive
function StepCard({ number, title, description, icon }) {
    return (
        <div className="step-card-anim backdrop-blur-[10px] bg-white rounded-lg lg:rounded-xl p-1.5 sm:p-2 lg:p-5 border border-gray-300">
            <div className="text-[8px] sm:text-[10px] lg:text-xs font-bold text-orange-500 mb-0.5 lg:mb-1">{number} {title}</div>
            <p className="text-[6px] sm:text-[8px] lg:text-xs text-gray-600 mb-1 lg:mb-2 leading-tight">{description}</p>
            {icon && <img src={icon} alt={title} className="w-8 sm:w-12 lg:w-16 h-auto mx-auto" />}
        </div>
    );
}

function HowItWorks({ horizontalTween }) {
    const navigate = useNavigate();
    const containerRef = useRef(null);
    const [activeHover, setActiveHover] = useState(null);  // 'client' | 'candidate' | null

    // Element refs
    const leftTextRef = useRef(null);
    const rightTextRef = useRef(null);
    const buttonsRef = useRef(null);
    const popupRef = useRef(null);
    const lardRef = useRef(null);

    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container || !horizontalTween) return;

        const ctx = gsap.context(() => {
            // --- Phase 1: How It Works Entry (After Pin) ---
            // Attached to 'how-pin' label

            // Left Title Reveal
            horizontalTween.fromTo(leftTextRef.current,
                { y: 800, opacity: 1 }, // Started from way below
                { y: 0, opacity: 1, force3D: true, duration: 0.8, ease: "power2.out" },
                "how-pin"
            );

            // Right Title Reveal
            horizontalTween.fromTo(rightTextRef.current,
                { y: 800, opacity: 1 }, // Started from way below
                { y: 0, opacity: 1, force3D: true, duration: 0.8, ease: "power2.out" },
                "how-pin+=0.2"
            );

            // Main Buttons Reveal (Center)
            // On mobile, they start a bit higher to not be off-screen
            horizontalTween.fromTo(buttonsRef.current,
                { y: 800, opacity: 1, scale: 0.8 },
                { y: 0, opacity: 1, scale: 1, force3D: true, duration: 0.7, ease: "back.out(1.5)" },
                "how-pin+=0.4"
            );


            // --- Phase 2: How It Works Plateau (Parallax Expansion) ---
            horizontalTween.fromTo(lardRef.current,
                { yPercent: 100, xPercent: 0, scale: 1.1, opacity: 1 }, // Started centered
                {
                    yPercent: -10,
                    xPercent: 0, // Keep it centered horizontally
                    scale: 1,
                    opacity: 1,
                    force3D: true,
                    ease: "sine.inOut",
                    duration: 2.5 // Matches the pin duration
                },
                "how-pin"
            );

            // Subtle parallax for text/buttons
            horizontalTween.to(leftTextRef.current, { xPercent: -5, force3D: true, duration: 2.5, ease: "none" }, "how-pin");
            horizontalTween.to(rightTextRef.current, { xPercent: 5, force3D: true, duration: 2.5, ease: "none" }, "how-pin");
            horizontalTween.to(buttonsRef.current, { yPercent: -10, force3D: true, duration: 2.5, ease: "none" }, "how-pin");

        }, container);

        return () => ctx.revert();
    }, [horizontalTween]);

    // Animation للـ popup ملي كيظهر + Staggered cards
    useLayoutEffect(() => {
        if (popupRef.current && activeHover) {
            const tl = gsap.timeline();

            // 1. Popup container pops in
            tl.fromTo(popupRef.current,
                { opacity: 0, y: 30, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(1.2)" }
            );

            // 2. Step cards reveal one by one
            const cards = popupRef.current.querySelectorAll('.step-card-anim');
            if (cards.length > 0) {
                tl.fromTo(cards,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, stagger: 0.1, duration: 0.4, ease: "power2.out" },
                    "-=0.1" // Start slightly before popup finishes
                );
            }
        }
    }, [activeHover]);

    return (
        <div
            ref={containerRef}
            className="w-screen h-screen flex-shrink-0 relative overflow-hidden z-[10]"
        >
            {/* Titles - Column centered on mobile, absolute positioned on desktop */}
            <div className="lg:hidden absolute left-1/2 -translate-x-1/2 top-[10%] z-10 flex flex-col items-center gap-1">
                <h2 className="text-2xl sm:text-3xl font-bold text-black text-center z-[-1]">
                    Lets Discover
                </h2>
                <h2 className="text-2xl sm:text-3xl font-bold text-black text-center">
                    How It Works
                </h2>
            </div>

            {/* Left Text - Desktop only - Behind BG */}
            <div
                ref={leftTextRef}
                className="hidden lg:block absolute left-[8%] top-[20%] z-[-1]"
            >
                <h2 className="text-7xl font-bold text-black border-none">
                    Lets Discover
                </h2>
            </div>

            {/* Right Text - Desktop only - Behind BG */}
            <div
                ref={rightTextRef}
                className="hidden lg:block absolute right-[10%] top-[25%] z-[1]"
            >
                <h2 className="text-7xl font-bold text-black text-right">
                    How It<br />Works
                </h2>
            </div>

            {/* Bees Decoration 3D */}
            <div className="absolute inset-0 z-[3] pointer-events-none">
                {/* <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
                    <ambientLight intensity={1.8} />
                    <directionalLight position={[5, 5, 5]} intensity={2} color="#ffd54f" />
                    <React.Suspense fallback={null}>
                        
                        <Bee
                            position={[-5, -2, 0]}
                            rotation={[0, Math.PI / 2, 0]}
                            scale={0.03}
                        />
                       
                        <Bee
                            position={[5, 1.5, 0]}
                            rotation={[0, -Math.PI / 2, 0]}
                            scale={0.03}
                        />
                    </React.Suspense>
                </Canvas> */}
            </div>

            {/* Lard Image — تطلع من تحت - OVER Titles - Perfectly Centered */}
            <div ref={lardRef} className="absolute left-0 -translate-x-1/2 bottom-[-15%] lg:bottom-[-30%] z-[10] w-[140vw] lg:w-full overflow-hidden pointer-events-none flex justify-center">
                <img
                    src={lard}
                    alt="Lard"
                    className="w-full h-auto object-cover"
                />
            </div>

            {/* Buttons Container */}
            <div
                ref={buttonsRef}
                className="absolute left-1/2 transform -translate-x-1/2 top-[25%] sm:top-[28%] lg:top-[52%] z-20 flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-32 w-full justify-center px-6 sm:px-0"
            >
                {/* For Client Button */}
                <div className="relative flex justify-center w-full sm:w-auto">
                    <button
                        className={`w-full sm:w-auto px-6 lg:px-12 py-3 sm:py-2.5 lg:py-4 font-bold text-base sm:text-base lg:text-xl rounded-full shadow-lg transition-all duration-300 bg-orange-500 text-white hover:bg-orange-600 active:scale-95 whitespace-nowrap`}
                        onClick={() => setActiveHover(activeHover === 'client' ? null : 'client')}
                        onMouseEnter={() => setActiveHover('client')}
                        onMouseLeave={() => setActiveHover(null)}
                    >
                        For Client
                    </button>
                </div>

                {/* For Candidate Button */}
                <div className="relative flex justify-center w-full sm:w-auto">
                    <button
                        className={`w-full sm:w-auto px-6 lg:px-12 py-3 sm:py-2.5 lg:py-4 font-bold text-base sm:text-base lg:text-xl rounded-full shadow-lg transition-all duration-300 bg-orange-500 text-white hover:bg-orange-600 active:scale-95 whitespace-nowrap`}
                        onClick={() => setActiveHover(activeHover === 'candidate' ? null : 'candidate')}
                        onMouseEnter={() => setActiveHover('candidate')}
                        onMouseLeave={() => setActiveHover(null)}
                    >
                        For Candidate
                    </button>
                </div>
            </div>

            {/* Popup Content للـ Client */}
            {activeHover === 'client' && (
                <div
                    ref={popupRef}
                    className="absolute left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-[10%] top-[45%] lg:top-[25%] z-30 w-[92%] sm:w-[80%] lg:w-[60%]"
                    onMouseEnter={() => setActiveHover('client')}
                    onMouseLeave={() => setActiveHover(null)}
                >
                    <div className="backdrop-blur-[10px] bg-white/70 rounded-xl p-4 sm:p-5 lg:p-5 border border-gray-300 shadow-2xl">
                        <div className="flex justify-between items-center mb-4 lg:mb-4">
                            <h3 className="text-xl sm:text-xl lg:text-2xl font-bold">For Client</h3>
                            <button
                                onClick={() => setActiveHover(null)}
                                className="lg:hidden text-gray-500 hover:text-black text-2xl font-bold px-2 leading-none"
                            >
                                ×
                            </button>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                            <StepCard
                                number="1"
                                title="Create Profile"
                                description="Upload CV & complete profile"
                                icon={beecart1}
                            />
                            <StepCard
                                number="2"
                                title="Get Verified"
                                description="Join The Vault database"
                                icon={beecart2}
                            />
                            <StepCard
                                number="3"
                                title="Start Matching"
                                description="AI matches your resume"
                                icon={beecart}
                            />
                            <StepCard
                                number="4"
                                title="Schedule Meet"
                                description="Book your interview"
                                icon={beecart}
                            />
                        </div>

                        <div className="text-center mt-4">
                            <button
                                onClick={() => navigate('/register')}
                                className="w-full sm:w-auto px-8 py-3 bg-orange-500 text-white font-bold text-sm sm:text-base rounded-full hover:bg-orange-600 transition-all shadow-md">
                                Start as Client
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Popup Content للـ Candidate */}
            {activeHover === 'candidate' && (
                <div
                    ref={popupRef}
                    className="absolute left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-auto lg:right-[10%] top-[45%] lg:top-[25%] z-30 w-[92%] sm:w-[80%] lg:w-[60%]"
                    onMouseEnter={() => setActiveHover('candidate')}
                    onMouseLeave={() => setActiveHover(null)}
                >
                    <div className="backdrop-blur-[10px] bg-white/70 rounded-xl p-4 sm:p-5 lg:p-5 border border-gray-300 shadow-2xl">
                        <div className="flex justify-between items-center mb-4 lg:mb-4">
                            <h3 className="text-xl sm:text-xl lg:text-2xl font-bold">For Candidate</h3>
                            <button
                                onClick={() => setActiveHover(null)}
                                className="lg:hidden text-gray-500 hover:text-black text-2xl font-bold px-2 leading-none"
                            >
                                ×
                            </button>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                            <StepCard
                                number="1"
                                title="Create Profile"
                                description="Upload CV & complete profile"
                                icon={beecart1}
                            />
                            <StepCard
                                number="2"
                                title="Get Verified"
                                description="Join The Vault database"
                                icon={beecart2}
                            />
                            <StepCard
                                number="3"
                                title="Start Matching"
                                description="AI matches your resume"
                                icon={beecart}
                            />
                            <StepCard
                                number="4"
                                title="Schedule Meet"
                                description="Book your interview"
                                icon={beecart}
                            />
                        </div>

                        <div className="text-center mt-4">
                            <button
                                onClick={() => navigate('/register')}
                                className="w-full sm:w-auto px-8 py-3 bg-orange-500 text-white font-bold text-sm sm:text-base rounded-full hover:bg-orange-600 transition-all shadow-md">
                                Start as Candidate
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default HowItWorks;

