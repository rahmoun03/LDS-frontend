import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Footer() {
    const footerRef = useRef();
    
    useEffect(() => {
        gsap.fromTo(footerRef.current,
            {y: 50, opacity: 0},
            {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: "power3.inOut",
        })
    }, []);

    return (
        <footer ref={footerRef} className="w-full flex justify-center text-xs pointer-events-auto">
            <span>© POWERED BY <span className="underline">AL-MASSAR™</span> · LDS2025 · All Rights Reserved</span>
        </footer>
    );
}