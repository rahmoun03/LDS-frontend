import { mainTimeline } from "@/hooks/animationTimeline";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

import { useProgressStore } from "@/hooks/useProgressStore";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Body from "../components/Body";
import SwipeHint from "./SwipeHint";

export default function LaedxDigitalStudioUI() {
	const [showUI, setShowUI] = useState(false);
	const [toHive, setToHive] = useState(false);
	const { progressRightRef, progressLeftRef } = useProgressStore()
	
	const sectionRef = useRef();
	const blackRef = useRef();


	useEffect(() => {
		mainTimeline.eventCallback("onComplete", () => {
			console.log("✅ FULL timeline finished");
			console.log('LaedxDigitalStudioUI useEffect : ', mainTimeline);
			console.log("🔥 mainTimeline finished");
			setShowUI(true);
		});
	}, []);

	useEffect(() => {
		if (!showUI) return;

		gsap.to(sectionRef.current, {
			opacity: 1,
			duration: 0.7,
			ease: "power3.inOut",
		})
	}, [showUI]);

	useEffect(() => {
		if (progressRightRef.current >= 60 || progressLeftRef.current >= 60) {
			setShowUI(false);
			if(progressRightRef.current >= 60) {
				setToHive(true);
			}
		}
	}, [progressRightRef.current, progressLeftRef.current]);

	useEffect(() => {
		if (toHive) {
			gsap.to(blackRef.current, {
				opacity: 1.0,
				duration: 8.0,
				ease: "power4.inOut",
			})
		}
	}, [toHive]);

	return (
		<>
			{showUI &&
				<section ref={sectionRef} className="fixed opacity-10 top-0 left-0 w-screen h-dvh max-h-md flex flex-col p-4 justify-between overflow-hidden pointer-events-none">
					<Header />
					<Body />
					<Footer />
					<SwipeHint />
				</section>
			}
			{toHive && 
				<section 
					ref={blackRef}
					className="fixed opacity-0 top-0 left-0 w-screen h-dvh max-h-md bg-[#000000] overflow-hidden pointer-events-none"
				/>
			}

		</>
	);
}
