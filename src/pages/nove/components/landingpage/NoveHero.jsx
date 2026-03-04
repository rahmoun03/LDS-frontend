import React, { useEffect, useRef, useCallback, useMemo, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';

import { useBeginingStore } from "@/pages/nove/store/BeginingStore";


const BgVideo = memo(({ bgRef, loopVideoRef, bgVideoRef, introFinished, handleBgVideoEnd }) => (
    <div className="absolute inset-0 z-0" ref={bgRef}>
        <div className='relative w-full h-full'>
            <video
                ref={loopVideoRef}
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                // style={{ filter: videoFilter }}
            >
                <source src='/video/LoopNove.webm' type="video/webm" />
            </video>
            {!introFinished && (
                <video
                    ref={bgVideoRef}
                    autoPlay
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                    // style={{ filter: videoFilter }}
                    onEnded={handleBgVideoEnd}
                >
                    <source src='/video/begining.webm' type="video/webm" />
                </video>
            )}
        </div>
    </div>
));

const MainTypography = memo(({ introFinished, onLaunch, onApply }) => (
    <div className={` ${introFinished ? 'flex' : 'hidden'} hero-content relative z-10 flex-col items-center gap-6 max-w-6xl mx-auto pointer-events-auto`}>
        <h1 className="hero-text-element text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] md:leading-[1.1]  drop-shadow-2xl tracking-tight">
            IN THE CHAOS OF SUPERNOVAS,<br />
            WE SEE PATTERNS.
        </h1>
        <p className="hero-text-element text-white/90 text-sm md:text-lg font-medium max-w-2xl mx-auto drop-shadow-md">
            Design, dev, AI, marketing: our galaxies aligned to generate usage and revenue.
        </p>
        <p className="hero-text-element text-white text-xs md:text-sm font-light">
            NoveXperience by LDS. The gravity of innovation.
        </p>
        <div className="hero-text-element flex flex-col md:flex-row gap-4 mt-2 items-center justify-center pointer-events-auto">
            <button
                onClick={onLaunch}
                className="bg-white text-black px-8 py-3 rounded-full font-bold text-sm md:text-base hover:bg-gray-100 transition-transform active:scale-95 shadow-lg cursor-pointer pointer-events-auto"
            >
                Launch Your Project
            </button>
            <button
                onClick={onApply}
                className="bg-white/10 border border-white/20 text-white px-8 py-3 rounded-full font-bold text-sm md:text-base hover:bg-white/20 transition-transform active:scale-95 shadow-lg cursor-pointer pointer-events-auto"
            >
                Apply Now
            </button>
        </div>
    </div>
));

const FooterText = memo(({ introFinished }) => (
    <div className={`w-full ${introFinished ? 'flex' : 'hidden'} z-20 flex-col items-center text-center justify-center gap-4 mt-24`}>
        <p className="hero-text-element text-white text-xs md:text-sm font-light animate-bounce">
            scroll to explore
        </p>
        <div className="hero-text-element w-1 h-24 flex justify-center items-center rounded-full bg-gradient-to-b from-white to-transparent" />
    </div>
));


const NoveHero = ({ contentRef, bgRef }) => {
    const navigate = useNavigate();
    const setIntroFinished = useBeginingStore((s) => s.setIntroFinished);
    const introFinished = useBeginingStore((s) => s.introFinished);

    const bgVideoRef = useRef(null);
    const loopVideoRef = useRef(null);
    const animationRef = useRef(null);

    const handleBgVideoEnd = useCallback(() => {
        const tl = gsap.timeline();
        tl.to(bgVideoRef.current, {
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            onComplete: () => {
                bgVideoRef.current?.pause();
                bgVideoRef.current?.removeAttribute("src");
                setIntroFinished();
            },
        });
    }, [setIntroFinished]);

    const setupHeroAnimation = useCallback(() => {
        if (!introFinished) return;

        if (animationRef.current) {
            animationRef.current.kill();
        }

        setTimeout(() => {
            loopVideoRef.current?.play();
        }, 100);

        animationRef.current = gsap.timeline();
        animationRef.current.from(".hero-text-element", {
            scale: 1.5,
            opacity: 0,
            duration: 1.0,
            stagger: 0.2,
            ease: "power3.out",
            delay: 0.2
        });
    }, [introFinished]);

    // Intersection Observer to pause the background loop video when scrolled out of view
    useEffect(() => {
        if (!loopVideoRef.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    if (introFinished) loopVideoRef.current.play().catch(e => console.error(e));
                } else {
                    loopVideoRef.current.pause();
                }
            },
            { threshold: 0.05 }
        );
        observer.observe(loopVideoRef.current);
        return () => observer.disconnect();
    }, [introFinished]);

    const videoFilter = useMemo(() => `
        brightness(0.9)
        contrast(1.25)
        saturate(1.2)
        hue-rotate(12deg)
    `, []);

    const onLaunch = useCallback(() => navigate('/nove/submit-project'), [navigate]);
    const onApply = useCallback(() => navigate('/nove/offers'), [navigate]);

    useEffect(() => {
        setupHeroAnimation();

        return () => {
            if (animationRef.current) {
                animationRef.current.kill();
            }
        };
    }, [setupHeroAnimation]);


    return (
        <section className="w-full h-screen flex flex-col items-center  justify-end  text-center px-4 overflow-hidden">
            <BgVideo
                bgRef={bgRef}
                loopVideoRef={loopVideoRef}
                bgVideoRef={bgVideoRef}
                introFinished={introFinished}
                videoFilter={videoFilter}
                handleBgVideoEnd={handleBgVideoEnd}
            />
            <div ref={contentRef} className='z-999'>
                <MainTypography introFinished={introFinished} onLaunch={onLaunch} onApply={onApply} />
                <FooterText introFinished={introFinished} />
            </div>
        </section>
    );
};

export default memo(NoveHero);
