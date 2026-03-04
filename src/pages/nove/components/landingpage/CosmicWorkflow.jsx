import React, { useRef, useEffect, useMemo, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import NoveHero from './NoveHero';
import Astro from '@/pages/nove/assets/astro.svg';
import WorkflowGrid from './WorkflowGrid';
import { cardsAnimation } from './GsapWorkFlowCards';
import CosmicImpact from './CosmicImpact';
import { impactCardsData } from './impactCardsData';
import { initWorkFlowCards } from './GsapWorkFlowCards';
import { workflowToImpact, heroToWorkflow, impactToExplorers, explorersToBuild, qaTransition } from './transitions';
import ExplorersSection, { ExplorersSectionAnimation } from './ExplorersSection';
import QASection from './QASection';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });


const CosmicWorkflow = () => {


	const mainContainerRef = useRef(null);
	const containerRef = useRef(null);
	const heroWrapperRef = useRef(null);
	const layerOneBgRef = useRef(null);

	// astro ref
	const astroRef = useRef(null);
	const HelmetRef = useRef(null);
	const glassRef = useRef(null);

	// Hero section internal refs
	const heroContentRef = useRef(null);
	const heroBgRef = useRef(null);

	// Video background ref
	const videoBgRef = useRef(null);
	const colorOverlayRef = useRef(null);


	// cards section internal refs
	const WorkflowTitleRef = useRef(null);
	const card1Ref = useRef(null);
	const card2Ref = useRef(null);
	const card3Ref = useRef(null);
	const card4Ref = useRef(null);

	// Cosmic impact refs
	const ImpactCardsRef = useRef(null);
	const CosmicImpactRef = useRef(null);
	const ImpactTitleRef = useRef(null);
	const impactCtaRef = useRef(null);
	const impactBgRef = useRef(null);
	const impactCard1Ref = useRef(null);
	const impactCard2Ref = useRef(null);
	const impactCard3Ref = useRef(null);
	const impactCard4Ref = useRef(null);

	// Create impact cards with refs - memoized to prevent recreation
	const impactCards = useMemo(() => {
		const refs = [impactCard1Ref, impactCard2Ref, impactCard3Ref, impactCard4Ref];
		return impactCardsData.map((cardData, index) => ({
			...cardData,
			ref: refs[index]
		}));
	}, []); // refs are stable — never change identity

	// Explorers section ref
	const ExplorersSectionRef = useRef(null);
	const explorersLeftRef = useRef(null);
	const explorersRightRef = useRef(null);

	// Build section ref
	const buildSectionRef = useRef(null);
	const buildTitleRef = useRef(null);
	const buildExRef = useRef(null);
	const viableRef = useRef(null);
	const scalableRef = useRef(null);
	const usableRef = useRef(null);
	const viableTitleRef = useRef(null);
	const scalableTitleRef = useRef(null);
	const usableTitleRef = useRef(null);
	const viableCircleRef = useRef(null);
	const scalableCircleRef = useRef(null);
	const usableCircleRef = useRef(null);
	const viableDesRef = useRef(null);
	const scalableDesRef = useRef(null);
	const usableDesRef = useRef(null);
	const buildCTARef = useRef(null);

	// QA section ref
	const QASectionRef = useRef(null);
	const QAContainerRef = useRef(null);
	const QABackgroundLeft = useRef(null);
	const QABackgroundRight = useRef(null);


	// Memoized mobile detection to prevent unnecessary recalculations
	const isMobile = useMemo(() => window.innerWidth <= 768, []);

	// Optimized animation setup with cleanup
	const setupAnimations = useCallback(() => {
		const ctx = gsap.context(() => {
			initWorkFlowCards(card1Ref, card2Ref, card3Ref, card4Ref, isMobile);

			const tl = gsap.timeline({
				scrollTrigger: {
					autoRefreshEvents: 'resize',
					trigger: mainContainerRef.current,
					start: 'top top',
					end: '+=1000%',
					scrub: 0.5,
					pin: true,
					anticipatePin: 1,
					invalidateOnRefresh: false,
					fastScrollEnd: true,
					pinSpacing: true,
				},
			});

			heroToWorkflow(isMobile, tl, heroContentRef, astroRef, HelmetRef, heroWrapperRef, heroBgRef, glassRef, WorkflowTitleRef);
			cardsAnimation(isMobile, tl, card1Ref, card2Ref, card3Ref, card4Ref);
			workflowToImpact(isMobile, tl, videoBgRef, CosmicImpactRef, heroWrapperRef, layerOneBgRef, WorkflowTitleRef);
			impactToExplorers(isMobile, tl, ImpactTitleRef, impactCards, layerOneBgRef, ImpactCardsRef, impactCtaRef, videoBgRef, CosmicImpactRef, colorOverlayRef);
			ExplorersSectionAnimation(isMobile, tl, ExplorersSectionRef, explorersLeftRef, explorersRightRef);
			explorersToBuild(
				isMobile,
				tl,
				impactBgRef,
				CosmicImpactRef,
				buildSectionRef,
				buildTitleRef,
				buildExRef,
				viableRef,
				scalableRef,
				usableRef,
				viableTitleRef,
				scalableTitleRef,
				usableTitleRef,
				viableCircleRef,
				scalableCircleRef,
				usableCircleRef,
				viableDesRef,
				scalableDesRef,
				usableDesRef,
				buildCTARef,
				containerRef
			);
			qaTransition(isMobile, tl, QASectionRef, QABackgroundLeft, QABackgroundRight, QAContainerRef);

		}, mainContainerRef);

		return () => ctx.revert();
	}, [isMobile]); // refs are stable — no need in deps

	useEffect(() => {
		const cleanup = setupAnimations();
		return cleanup;
	}, [setupAnimations]);

	// Setup intersection observer for main background video
	useEffect(() => {
		const videoElement = videoBgRef.current?.querySelector('video');
		if (!videoElement) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					videoElement.play().catch(() => { });
				} else {
					videoElement.pause();
				}
			},
			{ threshold: 0.05 }
		);
		observer.observe(videoBgRef.current);
		return () => observer.disconnect();
	}, []);

	return (
		<section
			ref={mainContainerRef}
			className="h-screen w-full relative"
		>
			<QASection QASectionRef={QASectionRef} QAContainerRef={QAContainerRef} QABackgroundLeft={QABackgroundLeft} QABackgroundRight={QABackgroundRight} isMobile={isMobile} />
			<div
				ref={containerRef}
				className="absolute inset-0 h-full w-full overflow-hidden will-change-transform"
			>

				{/* background image layer 1*/}
				<div
					ref={layerOneBgRef}
					className="origin-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-12 h-[200vh] w-[150vw] bg-[url('/images/galaxyBackground.webp')] bg-cover bg-no-repeat z-0 scale-150 opacity-90"
					style={{
						filter: 'brightness(0.85) contrast(1.4) saturate(1.3) hue-rotate(18deg)',
						willChange: 'transform',
					}}
				></div>

				{/* background video layer 2*/}
				<div
					ref={videoBgRef}
					className='absolute left-0 top-0 w-full h-full overflow-hidden'
					style={{
						boxShadow: '0 0 50px 10px rgba(109,149,252,1)',
						willChange: 'opacity',
					}}
				>
					<video
						autoPlay
						loop
						muted
						playsInline
						className="absolute inset-0 w-full h-full object-cover"
						style={{
							filter: 'brightness(0.9) contrast(1.25) saturate(1.2) hue-rotate(12deg)',
						}}

					>
						<source src="/video/BlueBackground.webm" type="video/webm" />
						<source src="/video/BlueBackground.mp4" type="video/mp4" />
					</video>

					<div
						ref={colorOverlayRef}
						className="
							absolute inset-0
							h-full w-full
							pointer-events-none
							mix-blend-color
						"
						style={{
							opacity: 0,
							background: "#ff4500", // orange-red
						}}
					/>
				</div>

				<WorkflowGrid
					card1Ref={card1Ref}
					card2Ref={card2Ref}
					card3Ref={card3Ref}
					card4Ref={card4Ref}
					titleRef={WorkflowTitleRef}
				/>

				{/* hero section layer 3*/}
				<div
					ref={heroWrapperRef}
					className="absolute inset-0 flex items-center justify-center"
				>
					{/* Astronaut Body (NOT masked) */}
					<img
						src={Astro}
						alt="Astronaut body"
						className=" pointer-events-none absolute z-20 w-[620vh] max-w-none -top-[150vh] left-1/2 -translate-x-4/9"
						ref={astroRef}
					// loading="lazy"
					/>

					{/* Helmet / Masked universe */}
					<div
						ref={HelmetRef}
						className="astro-mask-wrapper relative z-10 w-full h-full"
					>
						<div className="relative w-full h-full overflow-hidden">
							<NoveHero
								contentRef={heroContentRef}
								bgRef={heroBgRef}
							/>
						</div>
						{/* Helmet glass */}
						<div ref={glassRef} className="pointer-events-none absolute inset-0 z-20 astro-glass opacity-0" />
					</div>
				</div>

				{/* cosmic impact layer 4*/}

				<CosmicImpact
					isMobile={isMobile}
					CosmicImpactRef={CosmicImpactRef}
					ImpactCardsRef={ImpactCardsRef}
					impactCtaRef={impactCtaRef}
					impactCards={impactCards}
					titleRef={ImpactTitleRef}
					impactBgRef={impactBgRef}
					buildSectionRef={buildSectionRef}
					buildTitleRef={buildTitleRef}
					buildExRef={buildExRef}
					viableRef={viableRef}
					scalableRef={scalableRef}
					usableRef={usableRef}
					viableTitleRef={viableTitleRef}
					scalableTitleRef={scalableTitleRef}
					usableTitleRef={usableTitleRef}
					viableCircleRef={viableCircleRef}
					scalableCircleRef={scalableCircleRef}
					usableCircleRef={usableCircleRef}
					viableDesRef={viableDesRef}
					scalableDesRef={scalableDesRef}
					usableDesRef={usableDesRef}
					buildCTARef={buildCTARef}
				/>

				<ExplorersSection
					ExplorersSectionRef={ExplorersSectionRef}
					explorersLeftRef={explorersLeftRef}
					explorersRightRef={explorersRightRef}
				/>
			</div>
		</section>
	);
};

export default CosmicWorkflow;
