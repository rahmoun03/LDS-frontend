import { Navigate, useNavigate } from "react-router";
import { useProgressStore } from "@/hooks/useProgressStore";
import { use, useEffect, useRef } from "react";
import gsap from "gsap";


export default function body() {
    const navigate = useNavigate();
    const { setProgressRight, setProgressLeft, progressRightRef, progressLeftRef } = useProgressStore()
    const quoteRef = useRef();
    const NoveRef = useRef();
    const HiveRef = useRef();
    const progress = useRef({});


    function wait(ms) {
		return new Promise((resolve) => setTimeout(resolve, ms));
	}

    const handelClickToNove = async () => {
        while (progressLeftRef.current < 100) {
            progressLeftRef.current = Math.min(100, progressLeftRef.current + 1);
            setProgressLeft(progressLeftRef.current);
            setProgressRight(0);
            await wait(1);
        }

        navigate("/nove");
    }
    const handelClickToHive = async () => {

        while (progressRightRef.current < 100) {
            progressRightRef.current = Math.min(100, progressRightRef.current + 1);
            setProgressRight(progressRightRef.current);
            setProgressLeft(0);
            await wait(1);
        }
        navigate("/hive");
    }

    useEffect(() => {
        const tl = gsap.timeline();

        tl.fromTo(quoteRef.current,
            {scale: 0.7, opacity: 0},
            {
                scale: 1.0, opacity: 1,
                duration: 1.0,
                ease: "power3.inOut",
            },
        );
        tl.fromTo(NoveRef.current,
            {x: -50, opacity: 0},
            {x: 0, opacity: 1,
                duration: 1.0,
                ease: "power3.inOut",
            },
            "<"
        );
        tl.fromTo(HiveRef.current,
            {x: 50, opacity: 0},
            {x: 0, opacity: 1,
                duration: 1.0,
                ease: "power3.inOut",
            },
            "<"
        );
        
    }, []);

    return (
        <div className="w-full h-full flex flex-col justify-end items-center gap-10 mb-10">
            <span ref={quoteRef} className="text-2xl">LDS One core,Two universes.</span>
            <div className="w-full flex justify-between ">
                <div ref={NoveRef} className="flex bg-gradient-to-r from-[#A100FF] via-[#000000] to-[#000000] rounded-full p-0.5">
                    <button
                        className="flex bg-black p-4 px-6 rounded-full pointer-events-auto cursor-pointer"
                        onClick={() => handelClickToNove()}
                    >
                        To NoveXperience
                    </button>
                </div>
                <div ref={HiveRef} className="flex bg-gradient-to-l from-[#FF6A00] via-[#000000] to-[#000000] rounded-full p-0.5">
                    <button 
                        className="flex bg-black p-4 px-6 rounded-full pointer-events-auto cursor-pointer"
                        onClick={() => handelClickToHive()}    
                    >
                        To HiveXperience
                    </button>
                </div>
            </div>
        </div>
    );
}