import React, { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import earth from '../../assets/hive/earth.png';

gsap.registerPlugin(ScrollTrigger);

// Glass Card Component - fully responsive for all screens
function GlassCard({ value, label, wide = false }) {
    return (
        <div className={`
            backdrop-blur-[10px] bg-white/30 
            rounded-md sm:rounded-lg md:rounded-xl lg:rounded-xl 
            p-1.5 sm:p-2 md:p-2.5 lg:p-3 
            border border-gray-300 shadow-lg 
            min-h-[38px] sm:min-h-[45px] md:min-h-[50px] lg:min-h-[55px]
            flex flex-col justify-center
            ${wide ? 'col-span-2' : ''}
        `}>
            <div className="text-xs sm:text-sm md:text-base lg:text-xl font-bold text-black leading-tight">{value}</div>
            <div className="text-[7px] sm:text-[8px] md:text-[10px] lg:text-xs text-gray-600 mt-0.5 leading-snug line-clamp-2">{label}</div>
        </div>
    );
}

function HiveImpact({ horizontalTween }) {
    const containerRef = useRef(null);

    // Element refs
    const earthRef = useRef(null);
    const titleRef = useRef(null);
    const descRef = useRef(null);
    const cardsRef = useRef(null);

    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container || !horizontalTween) return;

        const ctx = gsap.context(() => {
            const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
            const yStart = isMobile ? 500 : 1050;
            const xStartEarth = isMobile ? 800 : 1500;

            // --- Phase 1: Impact Entry (After Pin) ---
            // Attached to 'impact-pin' label

            // Title & Description Entry (Visible rising)
            horizontalTween.fromTo(titleRef.current,
                { y: 800, opacity: 1 },
                { y: 0, opacity: 1, force3D: true, duration: 0.8, ease: "power3.out" },
                "impact-pin"
            );

            horizontalTween.fromTo(descRef.current,
                { y: 800, opacity: 1 },
                { y: 0, opacity: 1, force3D: true, duration: 0.8, ease: "power3.out" },
                "impact-pin+=0.1"
            );

            // Card children rise 2-by-2 from further down
            if (cardsRef.current) {
                Array.from(cardsRef.current.children).forEach((card, i) => {
                    horizontalTween.fromTo(card,
                        { y: 800, opacity: 1 }, // Increased Y for more movement
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.9,
                            delay: Math.floor(i / 2) * 0.3,
                            ease: "power4.out", // Smoother, more premium deceleration
                            force3D: true
                        },
                        "impact-pin+=0.3"
                    );
                });
                gsap.set(cardsRef.current, { opacity: 1 });
            }

            // Earth entry - sniper-fast entrance from the right
            horizontalTween.fromTo(earthRef.current,
                { x: 1800, rotate: -90, opacity: 1 },
                {
                    x: 0,
                    rotate: 0,
                    opacity: 1,
                    force3D: true,
                    ease: "sine.out", // Linear-ish for strict scroll feeling
                    duration: 0.6 // Even snappier for "nichan" effect
                },
                "impact-pin+=0.7"
            );

            // --- Phase 2: Parallax & Continuous Dynamic Spin ---
            // This part handles the continuous rotation during the rest of the pin
            horizontalTween.to(earthRef.current, {
                xPercent: -5,
                rotate: 220,
                force3D: true,
                duration: 2.5,
                ease: "none"
            }, "impact-pin");

            horizontalTween.to(titleRef.current, { xPercent: 3, force3D: true, duration: 2.5, ease: "none" }, "impact-pin");
            horizontalTween.to(cardsRef.current, { xPercent: -3, force3D: true, duration: 2.5, ease: "none" }, "impact-pin");

            // --- Phase 3: Exit ---
            // Fade out the earth when moving toward the next section
            horizontalTween.to(earthRef.current, {
                opacity: 0,
                duration: 0.5,
                ease: "power2.in",
                force3D: true
            }, "move-how");

        }, container);

        return () => ctx.revert();
    }, [horizontalTween]);

    return (
        <div
            ref={containerRef}
            className="w-screen h-screen flex-shrink-0 relative overflow-hidden z-[10]"
        >
            {/* Content - Left Side - Adjusted for small screens */}
            <div className="absolute left-[4%] sm:left-[5%] lg:left-[8%] top-[10%] sm:top-[8%] lg:top-[22%] z-10 max-w-[92%] sm:max-w-[90%] lg:max-w-[40%]">
                {/* Title */}
                <h2
                    ref={titleRef}
                    className="text-3xl sm:text-4xl lg:text-6xl font-bold text-black mb-2 lg:mb-4"
                >
                    <span className="text-black">Hive</span> Impact
                </h2>

                {/* Description */}
                <p
                    ref={descRef}
                    className="text-gray-700 text-xs sm:text-sm lg:text-base mb-3 lg:mb-6 max-w-[280px] lg:max-w-sm leading-relaxed"
                >
                    Inside the Hive, nothing is random.
                    Profiles are curated, matches are calculated, and every mission
                    leaves a trace of real impact.
                </p>

                {/* Glass Cards — Responsive Grid Layout */}
                <div
                    ref={cardsRef}
                    className="grid grid-cols-2 gap-1 sm:gap-1.5 md:gap-3 lg:gap-4 w-full max-w-[220px] sm:max-w-[280px] md:max-w-[360px] lg:max-w-sm"
                >
                    {/* Row 1 */}
                    <GlassCard value="98%" label="98% SLA delivery" />
                    <GlassCard value="90%+" label="AI matching guaranteed" />

                    {/* Row 2 */}
                    <GlassCard value="6500+" label="Profiles in The Vault" />
                    <GlassCard value="50" label="permanent contracts (CDI) created in 2025" />

                    {/* Row 3 — Wide Card */}
                    <GlassCard
                        value="HR Partnerships Signed"
                        label="permanent contracts (CDI) created in 2025"
                        wide={true}
                    />
                </div>
            </div>

            {/* Earth - Right Side - Positioned for mobile to be visible but not overwhelming */}
            <div
                ref={earthRef}
                className="absolute right-[-35%] sm:right-[-20%] lg:right-[-10%] bottom-[-10%] sm:bottom-[-25%] lg:bottom-[-15%] w-[110%] sm:w-[80%] lg:w-[50%]"
            >
                <img
                    src={earth}
                    alt="Earth"
                    className="w-full h-auto"
                />
            </div>
        </div>
    );
}

export default HiveImpact;

