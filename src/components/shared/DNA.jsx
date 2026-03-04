import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import cloudleft from '../../assets/hive/cloud04.png';
import cloudright from '../../assets/hive/cloud05.png';
import DNACard from './DNACard';

gsap.registerPlugin(ScrollTrigger);

// Glass Card Component
function GlassCard({ value, label }) {
    return (
        <div className="backdrop-blur-[10px] bg-white/20 rounded-2xl p-6 border border-black shadow-xl min-w-[150px] min-h-[100px]">
            <div className="text-3xl font-bold text-black">{value}</div>
            <div className="text-sm text-gray-600 mt-1 w-[150px]">{label}</div>
        </div>
    );
}

function DNA({ horizontalTween, threeRef }) {
    const containerRef = useRef(null);

    // DNA element refs
    const cloudLeftRef = useRef(null);
    const cloudRightRef = useRef(null);
    const buttonRef = useRef(null);
    const cardRef01 = useRef(null);
    const cardRef02 = useRef(null);
    const cardRef03 = useRef(null);
    const cardRef04 = useRef(null);

    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container || !horizontalTween) return;

        const ctx = gsap.context(() => {
            const wW = window.innerWidth;
            const wH = window.innerHeight;
            const isMobile = wW < 768;

            // Scalable Offsets - Percentage of screen width
            // This ensures cards never overflow or sit too close on small desktops
            // On mobile, force gap to 0 so cards are perfectly centered (since width is w-screen)
            const horizontalGap = isMobile ? 0 : wW * 0.26;
            const cardOffsetsG1 = [-horizontalGap, horizontalGap];
            const cardOffsetsG2 = [-horizontalGap, horizontalGap];

            // Proportional Vertical Positions
            const startY = wH * 1.5; // Way below screen
            const targetY = -(wH * 0.42); // Centered relative to view height
            const exitY = -(wH * 1.5); // Way above screen

            // Timings & Rotations
            const rotations = isMobile ? [-6, 6, 6, -6] : [-10, 10, 10, -10];
            const enterDur = 0.5;
            // Mobile: larger stagger and stay duration for cleaner separation (sequential feel)
            const stagger = isMobile ? 1.0 : 0.6;
            const stayDur = isMobile ? 0.9 : 0.6;
            const transitionDur = 0.4;
            // const exitDur = 0.5; // Unused variable?
            const g2Start = 1.6;

            // Clouds & Assets
            const cloudOffset = isMobile ? 150 : 300;
            const threeYStart = wH; // Start from bottom of screen
            const threeYEnd = 0; // End at center (CSS handles centering)

            // --- Phase 1: Intro Move ---
            horizontalTween.fromTo(cloudLeftRef.current,
                { x: -cloudOffset, opacity: 0 },
                { x: 0, xPercent: -20, opacity: 1, force3D: true, duration: 1 },
                "intro-move"
            );

            horizontalTween.fromTo(cloudRightRef.current,
                { x: cloudOffset, opacity: 0 },
                { x: 0, xPercent: 15, opacity: 1, force3D: true, duration: 1 },
                "intro-move"
            );

            if (threeRef?.current) {
                const wH = window.innerHeight;
                horizontalTween.fromTo(threeRef.current,
                    { y: wH * 0.5, opacity: 0 },
                    { y: 0, opacity: 1, force3D: true, duration: 1.2, ease: "power2.out" },
                    "dna-pin"
                );
            }

            horizontalTween.fromTo(buttonRef.current,
                { scale: 0.5, opacity: 0 },
                { scale: 1, opacity: 1, force3D: true, duration: 0.5 },
                "intro-move+=0.5"
            );

            // --- Phase 2: DNA Pin (Individually Sequenced Cards) ---
            const cards = [cardRef01.current, cardRef02.current, cardRef03.current, cardRef04.current];

            // Refined timings to ensure constant feedback (True Parallax)
            // Each card enters, stays briefly, and exits
            cards.forEach((card, i) => {
                const xOffset = i % 2 === 0 ? cardOffsetsG1[0] : cardOffsetsG1[1];
                const startTime = i * stagger;
                // ... rest of the loop logic will use these new variables

                horizontalTween.fromTo(card,
                    { y: startY, x: xOffset, opacity: 1, scale: 0.95 },
                    { y: targetY, x: xOffset, opacity: 1, scale: 1, duration: transitionDur, ease: "power2.out" },
                    `dna-pin+=${startTime}`
                );

                horizontalTween.to(card,
                    { y: exitY, opacity: 0, scale: 0.85, rotate: rotations[i], duration: transitionDur, ease: "power2.in" },
                    `dna-pin+=${startTime + transitionDur + stayDur}`
                );
            });

            // Effects & Continuous Background Parallax
            horizontalTween.to(cloudLeftRef.current, { xPercent: 15, y: -40, force3D: true, duration: 3.0 }, "dna-pin");
            horizontalTween.to(cloudRightRef.current, { xPercent: -15, y: 40, force3D: true, duration: 3.0 }, "dna-pin");

            // Subtle Three image parallax during DNA phase (AFTER entrance completes)
            if (threeRef?.current) {
                horizontalTween.to(threeRef.current, {
                    y: "-=30",
                    x: "+=15",
                    rotation: 2,
                    duration: 2.0,
                    ease: "sine.inOut"
                }, "dna-pin+=1.3");
            }

            horizontalTween.fromTo(buttonRef.current,
                { y: 0, opacity: 1 },
                { y: -100, opacity: 0, force3D: true, duration: 0.4 },
                `dna-pin+=3.0`
            );


        }, container);

        return () => ctx.revert();
    }, [horizontalTween]);

    return (
        // Fixed width for mobile to align with HorizontalScroll logic (w-screen)
        <div ref={containerRef} className='w-screen h-screen flex-shrink-0 relative overflow-hidden z-[10]'>

            {/* ============ DNA Elements ============ */}

            {/* Clouds - Adjusted sizing/position for mobile */}
            <div ref={cloudLeftRef} className="absolute top-[10%] lg:top-[15%] right-[50%] lg:right-[60%] w-[120px] lg:w-[400px] opacity-0">
                <img src={cloudleft} alt="Cloud" className="w-full" />
            </div>
            <div ref={cloudRightRef} className="absolute bottom-[20%] lg:bottom-[10%] left-[5%] lg:left-[0%] w-[180px] lg:w-[700px] opacity-0">
                <img src={cloudright} alt="Cloud" className="w-full" />
            </div>


            {/* Button */}
            <div
                ref={buttonRef}
                className="absolute top-[10%] lg:top-[12%] left-1/2 transform -translate-x-1/2 opacity-0 z-20"
            >
                <button className="px-5 py-2 sm:px-6 sm:py-3 rounded-full text-black font-bold text-sm sm:text-base lg:text-lg border border-white/15 backdrop-blur-[10px] shadow-xl bg-white/15">
                    Our DNA
                </button>
            </div>

            {/* DNA Cards - centered and absolute bottom-0 */}
            <div
                ref={cardRef01}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full opacity-0 z-20"
            >
                <DNACard
                    number="01"
                    title="Structure Over Chaos"
                    description="Without structure, talent creates noise. The Hive organizes work before execution starts."
                />
            </div>

            <div
                ref={cardRef02}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full opacity-0 z-20"
            >
                <DNACard
                    number="02"
                    title="Supervision over Exposure"
                    description="Profiles are supervised, not publicly exposed. This guarantees consistency, quality, and control."
                />
            </div>
            <div
                ref={cardRef03}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full opacity-0 z-20"
            >
                <DNACard
                    number="03"
                    title="Coordination over Individuals"
                    description="Individual talent is not enough. The Hive coordinates people, timing, and missions."
                />
            </div>
            <div
                ref={cardRef04}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full opacity-0 z-20"
            >
                <DNACard
                    number="04"
                    title="Trust as Infrastructure"
                    description="Trust is built through controlled access and clear rules. The Hive enforces trust at every step."
                />
            </div>
        </div>
    );
}

export default DNA;



