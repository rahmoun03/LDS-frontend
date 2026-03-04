import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DNACard from './DNACard';
import dnaBg from '../../assets/hive/DNA-BG.png';

gsap.registerPlugin(ScrollTrigger);

function DNACardSection() {
    const sectionRef = useRef(null);
    const cardRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        const card = cardRef.current;
        if (!section || !card) return;

        // Card slides up from bottom as you scroll down
        gsap.fromTo(card,
            {
                y: 300,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    end: "top 30%",
                    scrub: 1,
                }
            }
        );
    }, []);

    return (
        <div
            ref={sectionRef}
            className='w-full min-h-screen relative flex items-center justify-center'
            style={{
                backgroundImage: `url(${dnaBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <div ref={cardRef}>
                <DNACard
                    number="01"
                    title="Structure Over Chaos"
                    description="Without structure, talent creates noise. The Hive organizes work before execution starts."
                />
            </div>
        </div>
    );
}

export default DNACardSection;
