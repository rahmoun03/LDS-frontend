import React, { useRef, useState, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DNA from "./DNA";
import HiveImpact from "./HiveImpact";
import HowItWorks from "./HowItWorks";
import GlobalBg from '../../assets/hive/bg-global.png';
import threeImg from '../../assets/hive/three.png';
import textbg from '../../assets/hive/textbg.png';
import BeeScene from '../../pages/hive/3dBee';


gsap.registerPlugin(ScrollTrigger);

export default function HorizontalScroll() {
    const sectionRef = useRef(null);
    const triggerRef = useRef(null);
    const whiteBgRef = useRef(null);
    const textBgRef = useRef(null);
    const globalBgRef = useRef(null);
    const introRef = useRef(null); // Ref for the H1 intro section
    const threeRef = useRef(null);  // ref للصورة ديال three
    const beeRef = useRef(null);    // ref للنحلة Global

    const [horizontalTween, setHorizontalTween] = useState(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        const trigger = triggerRef.current;
        const whiteBg = whiteBgRef.current;
        const textBg = textBgRef.current;
        const globalBg = globalBgRef.current;
        const three = threeRef.current;
        const intro = introRef.current;
        if (!section || !trigger || !intro) return;

        const scrollWidth = section.scrollWidth;
        const viewportWidth = window.innerWidth;

        const ctx = gsap.context(() => {
            const introWidth = introRef.current?.offsetWidth || viewportWidth;
            const totalWidth = scrollWidth - viewportWidth;

            // Master Timeline for stepped horizontal scroll
            // We increase the 'end' to give more "scroll space" for the pinning phases
            const masterTl = gsap.timeline({
                scrollTrigger: {
                    trigger: trigger,
                    start: "top top",
                    end: () => {
                        const sW = section.scrollWidth;
                        const vW = window.innerWidth;
                        const isMobile = window.innerWidth < 768;
                        // On mobile, reduce the multiplier slightly to make scroll feel less "endless" while keeping smoothness
                        return `+=${(sW - vW) * (isMobile ? 2.5 : 3.5)}`;
                    },
                    scrub: 1,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        setScrollProgress(self.progress);
                    }
                },
            });

            // --- STEPPED SEQUENCE ---
            // Total duration will be around 7.5 units for easy math (1 move, 1.5 pin, 1 move, 1.5 pin...)

            // Phase 1: Intro Move (Starts with 'WITHOUT' visible on the right)
            masterTl.addLabel("intro-move");
            masterTl.fromTo(section,
                { x: '35vw' },
                {
                    x: () => -(introRef.current?.offsetWidth || window.innerWidth),
                    ease: "none",
                    duration: 2.0,
                    force3D: true
                }
            );

            // Phase 2: DNA Plateau
            masterTl.addLabel("dna-pin");
            const isMobile = window.innerWidth < 768;
            masterTl.to({}, { duration: isMobile ? 5.0 : 3.2 }); // Increased mobile duration for sequential cards

            // Phase 3: Move to Hive Impact
            masterTl.to(section, {
                x: () => {
                    const iW = introRef.current?.offsetWidth || window.innerWidth;
                    return -(iW + window.innerWidth);
                },
                ease: "power2.inOut",
                duration: 0.8, // Reduced from 1.2
                force3D: true
            }, "move-impact");

            // Phase 4: Impact Plateau
            masterTl.addLabel("impact-pin");
            masterTl.to({}, { duration: 2.5 }); // Increased to fit sequential reveal (Cards then Earth)

            // Phase 5: Move to How It Works
            masterTl.to(section, {
                x: () => {
                    const iW = introRef.current?.offsetWidth || window.innerWidth;
                    return -(iW + window.innerWidth * 2);
                },
                ease: "power2.inOut",
                duration: 0.8, // Reduced from 1.2
                force3D: true
            }, "move-how");

            // Phase 6: How It Works Plateau
            masterTl.addLabel("how-pin");
            masterTl.to({}, { duration: 2.5 }); // Increased to match HiveImpact sequential flow

            setHorizontalTween(masterTl);

            // 2. Global Elements Animation (Sequential background switches)
            if (whiteBg && textBg && globalBg) {
                // Initial State: Layering for smooth transition and asset visibility
                gsap.set(whiteBg, { opacity: 1, zIndex: 10 });
                gsap.set(textBg, { xPercent: 0, opacity: 0, zIndex: 11 }); // Fade only
                gsap.set(globalBg, { xPercent: 100, opacity: 1, zIndex: 12 }); // Slide from right

                // Fade in textbg immediately when scroll animation starts
                masterTl.to(textBg, { opacity: 1, duration: 0.5, ease: "none" }, "intro-move");
                masterTl.to(whiteBg, { opacity: 0, duration: 0.3 }, "intro-move+=0.5");

                // Slide in GlobalBg from right smoothly before DNA phase starts
                masterTl.to(globalBg, { xPercent: 0, duration: 1.2, ease: "power2.inOut" }, "dna-pin-=0.8");
            }

            // Global Bee (syncs with the new stepped masterTl)
            const bee = beeRef.current;
            if (bee) {
                masterTl.fromTo(bee,
                    { y: '-150px', x: '10vw', opacity: 0, rotate: 45 },
                    { y: '25vh', x: '15vw', opacity: 1, rotate: 10, duration: 0.5, ease: "none" },
                    0
                );
                masterTl.to(bee, {
                    x: '70vw', y: '20vh', rotate: -5, duration: 5, ease: "power1.inOut"
                }, 0.5);
                masterTl.to(bee, {
                    y: '120vh', x: '80vw', rotate: 60, opacity: 0, duration: 1.5, ease: "power2.in"
                }, "how-pin+=1");
            }

            // --- REFRESH LOGIC ---
            // Refresh when everything is loaded
            window.addEventListener('load', () => ScrollTrigger.refresh());

            // Also refresh after a small delay for sub-component mount
            const timeoutId = setTimeout(() => {
                ScrollTrigger.refresh();
            }, 500);

            return () => {
                clearTimeout(timeoutId);
                window.removeEventListener('load', () => ScrollTrigger.refresh());
            };
        }, trigger);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={triggerRef} className="overflow-hidden w-full h-[100svh] relative">
            {/* Layer 0: Solid White Background */}

            <div
                ref={whiteBgRef}
                className="fixed inset-0 z-0 bg-white pointer-events-none"
            />

            {/* Layer 1: Intro Text Background - FADE ONLY */}
            <div
                ref={textBgRef}
                className="fixed inset-0 z-0 pointer-events-none"
                style={{
                    backgroundImage: `url(${textbg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: 0
                }}
            />
            Prefixing the next block of code with local variable textBgRef to ensure context:

            {/* Layer 2: Global Background Section - Slides in from RIGHT */}
            <div
                ref={globalBgRef}
                className="fixed inset-0 z-0 pointer-events-none"
                style={{
                    backgroundImage: `url(${GlobalBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            />

            {/* Three Image - initially hidden, appears with DNA */}
            <div
                ref={threeRef}
                className="fixed inset-0 z-[13] flex items-center lg:items-start justify-center opacity-0 pointer-events-none lg:pt-[5%]"
            >
                <img src={threeImg} alt="Three" className="w-[90%] lg:w-[80%] h-auto object-contain" />
            </div>

            {/* النحلة Global - 3D Flying Bee */}
            <BeeScene scrollProgress={scrollProgress} />
            {/* <div
                ref={beeRef}
                className="fixed left-0 z-[50] pointer-events-none"
                style={{
                    transform: 'translateY(-150px) translateX(10vw)',
                    opacity: 0,
                    top: 0
                }}
            >
                <img
                    src={beeGlobal}
                    alt="Flying Bee"
                    className="w-[80px] md:w-[120px] lg:w-[150px] h-auto"
                    style={{
                        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
                    }}
                />
            </div> */}

            <div
                ref={sectionRef}
                className="flex items-center h-screen w-max relative z-20"
            >
                {/* النص - يسكرولي أولاً */}
                <h1
                    ref={introRef}
                    className="text-[15vw] font-bold whitespace-nowrap text-gray-800 px-[10vw]"
                >
                    <span className="text-black">Without noise.</span>{" "}
                    <span className="text-white">Without leaks.</span>{" "}
                    <span className="text-black">Only trust turned into output.</span>
                </h1>

                {/* DNA + HiveImpact + HowItWorks */}
                <DNA horizontalTween={horizontalTween} threeRef={threeRef} />
                <HiveImpact horizontalTween={horizontalTween} />
                <HowItWorks horizontalTween={horizontalTween} />
            </div>
        </section>
    );
}