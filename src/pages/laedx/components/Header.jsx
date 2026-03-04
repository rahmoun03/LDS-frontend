import { useEffect, useRef } from "react";
import gsap from "gsap";
import SoundButton from "../ui/SoundButton";
import { useSound } from "../contexts/SoundContext";

export default function Header() {
    const HeaderRef = useRef();
    const { volume, toggleSound } = useSound();



    useEffect(() => {
        gsap.fromTo(HeaderRef.current,
            {y: -50},
            {
            y: 0,
            duration: 1.0,
            ease: "power3.inOut",
        })
    }, []);

    return (
        <header ref={HeaderRef} className="flex w-full pointer-events-auto bg-[url('/images/Zellij.webp')] rounded-full ">
            {/* Header content goes here */}
            <div className="flex justify-between items-center w-full rounded-full bg-white/8 backdrop-blur-[2px] p-2 px-8 border border-white/8">
                <img src="/images/Laedx.webp" alt="Laedx Digital Studio" className="h-12 object-contain" loading="lazy" />
                <SoundButton isOn={volume == 1} onToggle={toggleSound}/>
            </div>
        </header>
    );
}