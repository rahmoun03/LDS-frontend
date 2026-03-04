import React, { memo } from 'react';
import BuildTraingle from './BuildTraingle';



const CosmicImpact = ({
	isMobile,
	impactCards,
	CosmicImpactRef,
	ImpactCardsRef,
	impactCtaRef,
	titleRef,
	impactBgRef,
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
	buildCTARef
}) => {

	const classnames = {
		top: "top-0 left-1/2 -translate-x-1/2",
		bottom: "-bottom-100 right-1/2",
		left: "left-0 bottom-0  -translate-y-1/2",
		right: "right-0 bottom-0  -translate-y-1/2",
	}

	return (
		<section className="absolute top-0 left-0 w-[100vw] h-[100vh] z-10" >
			<span
				ref={titleRef}
				className="
					opacity-0 w-full flex items-center justify-center
					absolute top-20 left-1/2 transfrom -translate-x-1/2
					text-xl md:text-2xl text-white font-bold font-[Montserrat]
				"
			>
				OUR COSMIC IMPACT
			</span>
			<div
				ref={CosmicImpactRef}
				className="
					absolute top-[100%] left-1/2 transform -translate-x-1/2
					h-[100vh] w-[100vw] md:h-[80vh] md:w-[80vw] 
					flex items-start justify-center p-6 bg-black
					will-change-transform
					border-t-4 border-white/10
					"
				style={{
					borderRadius: isMobile ? '20px 20px 0 0' : '100vw 100vw 0 0',
					overflow: 'hidden',
				}}
			>

				{/* background image */}
				<img
					ref={impactBgRef}
					src="/images/BuildBackground.webp"
					className="
						absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
						bg-no-repeat opacity-0
						scale-[1.3] not-md:scale-[3.0]
					"
					style={{
						transformOrigin: 'center',
						willChange: 'opacity, transform',
					}}
					alt="Build Background"
				// loading="lazy"
				/>

				{/* cards */}
				<div
					ref={ImpactCardsRef}
					className="
						md:relative md:absolute md:top-32
						not-md:flex not-md:flex-col not-md:items-start not-md:justify-start gap-4
						w-full max-w-4xl md:h-[55%] h-full
					"
				>
					{impactCards.map((card, index) => {
						return (
							<div
								key={index}
								ref={card.ref}
								className={`
								md:absolute ${isMobile ? '' : classnames[card.position]}
								not-md:w-full
								w-full md:w-58 md:h-32
								flex flex-col items-center justify-center text-center p-6
								border border-white/10
								bg-white/5 backdrop-blur-md
								rounded-[1.5rem]
								will-change-transform
							`}
								style={{
									transform: isMobile ? 'none' : `rotate(${card.initRotation})`,

								}}
							>
								<h3 className="text-2xl font-bold text-white mb-2">
									{card.value}
								</h3>
								<p className="text-gray-300 text-xs">
									{card.label}
								</p>
							</div>
						);
					})}
					{/* CTA in center */}
					<button
						ref={impactCtaRef}
						className="
							md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2
							not-md:w-full not-md:mt-4
							px-6 py-2
							md:opacity-0 md:scale-10
							rounded-full bg-white text-black font-bold
							cursor-pointer
						"
					>
						Launch Your Project
					</button>
				</div>


				{/* build section */}
				<div
					ref={buildSectionRef}
					className='
						absolute top-3/2 left-0 
						w-full h-full 
						flex flex-col items-center md:justify-start justify-center 
						md:py-64 px-4
					'
				>
					<div
						ref={buildTitleRef}
						className="flex flex-col items-center justify-center gap-4 not-md:p-5"
					>
						<h1 className='text-2xl md:text-6xl lg:text-7xl font-[Montserrat] font-bold text-white text-center max-w-3xl w-full'>The digital agency that brings your projects to life. Whether you are beginner or an expert.</h1>
						<p className='text-white text-center'>Ready to build your next big idea? Let's make it happen.</p>
					</div>



					<div
						ref={buildExRef}
						className="absolute top-1/1 left-1/2 -translate-x-1/2 w-full h-full  max-w-8xl"
					>
						<span
							className="
								w-full flex items-center justify-center text-center
								absolute top-20 left-1/2 transfrom -translate-x-1/2
								text-xl md:text-2xl text-white font-bold font-[Montserrat]
							"
						>
							Let's build something amazing together
						</span>
						<div className="w-full h-full relative">
							<BuildTraingle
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
							/>

							<div
								ref={buildCTARef}
								className="
									opacity-1
									absolute top-full left-0 -translate-y-1/2 
									flex flex-col items-center md:items-start justify-center gap-8
									font-[Montserrat]
									w-full h-full max-w-xl
									p-2 md:p-6 lg:p-8
									text-xl leading-relaxed
								"
							>
								<span className="text-white text-center md:text-start">
									From concept to launch, we focus on what actually works.
								</span>
								<button className="mt-4 px-6 py-2 bg-white text-black font-bold rounded-full cursor-pointer">
									Launch Your Project
								</button>
							</div>
						</div>

					</div>

				</div>

			</div>
		</section>
	);
};


export default memo(CosmicImpact);
