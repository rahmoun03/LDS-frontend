import React, { forwardRef, useRef } from 'react';
import CartBox from './CartBox';
import { useEffect } from "react";
import gsap from "gsap";


const BuildSection = forwardRef((props, ref) => {
    const svgRef = useRef(null);
    useEffect(() => {
        gsap.set(svgRef.current, {
            opacity: 0,
            y: "0",
            rotate: 180,
        });
        gsap.to(svgRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: svgRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1,
                pin: true,
                anticipatePin: 1
            }
        });
    }, []);

    return (
        <div
            ref={ref}
            className="build-section absolute inset-0 z-50 flex flex-col items-center opacity-0"
        >
            {/* Build Title - Top center */}
            <h2
                className="build-text text-3xl md:text-4xl lg:text-5xl text-white font-bold text-center mt-[15vh] opacity-0"
                style={{ transform: 'translateY(50px)' }}
            >
                Let's build something that works.
            </h2>

            <div className="build-content absolute top-0 left-0 right-0 flex justify-center">
                <svg ref={svgRef} width="484" height="312" viewBox="0 0 484 312" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="217.5" cy="272.5" r="38.5" transform="rotate(-180 217.5 272.5)" fill="white" stroke="white" stroke-width="2" />
                    <circle cx="39.5" cy="39.5" r="38.5" transform="rotate(-180 39.5 39.5)" fill="green" stroke="green" stroke-width="2" />
                    <line x1="212.297" y1="272.923" x2="25.923" y2="40.7029" stroke="white" stroke-linecap="round" />
                    <circle cx="444.5" cy="53.5" r="39.5" transform="rotate(-180 444.5 53.5)" fill="red" />
                    <line x1="443.486" y1="52.4854" x2="26.4854" y2="40.5141" stroke="white" stroke-linecap="round" />
                    <line x1="443.992" y1="47.7071" x2="213.707" y2="273.008" stroke="white" stroke-linecap="round" />
                </svg>

            </div>
        </div>
    );
});

BuildSection.displayName = 'BuildSection';

export default BuildSection;
