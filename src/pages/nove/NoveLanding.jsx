import React, { useEffect, useRef } from 'react';
import LayoutNove from './layout';
import CosmicWorkflow from './components/landingpage/CosmicWorkflow';
import gsap from 'gsap';

const NoveLanding = () => {
    const waitingRef = useRef(null);

    useEffect(() => {
        const fadeOutLoader = () => {
            gsap.to(waitingRef.current, {
                duration: 1.5,
                opacity: 0,
                ease: 'power2.inOut',
                onComplete: () => {
                    if (waitingRef.current) {
                        waitingRef.current.style.display = 'none';
                    }
                },
            });
        };

        if (document.readyState === 'complete') {
            fadeOutLoader();
        } else {
            window.addEventListener('load', fadeOutLoader);
            return () => window.removeEventListener('load', fadeOutLoader);
        }
    }, []);
    
    return (
        <>
            <div ref={waitingRef} className="fixed top-0 left-0 w-full h-screen bg-white z-9999" />
            <LayoutNove>
                <div className="w-full bg-black">
                    <CosmicWorkflow />
                </div>
            </LayoutNove>
        </>
    );
};


export default NoveLanding;
