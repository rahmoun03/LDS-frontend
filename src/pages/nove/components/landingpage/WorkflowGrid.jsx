import React, { memo } from 'react';
import WorkflowCard from './WorkflowCard';

const WorkflowGrid = ({ card1Ref, card2Ref, card3Ref, card4Ref, titleRef }) => {
	return (
		<section className='relative  w-full h-full'>
			<span
				ref={titleRef}
				className="
					opacity-0 w-full flex items-center justify-center
					absolute top-20 left-1/2 transfrom -translate-x-1/2
					text-xl md:text-2xl text-white font-bold font-[Montserrat]
				"
			>
				THE COSMIC WORKFLOW
			</span>
			<div
				className="
						relative w-full h-full max-w-7xl mx-auto
						px-4 md:px-4 lg:px-0
						flex flex-row flex-wrap
						items-center md:items-start justify-center md:justify-between
						gap-4
						py-8 md:py-32
						pointer-events-none
					"
			>

				{/* Card 1 Discovery (Top Right on Desktop) */}
				<div
					className="
							not-md:absolute not-md:top-1/2 not-md:left-1/2
							not-md:-translate-x-1/2 not-md:-translate-y-1/2
							pointer-events-auto
							order-1 md:order-2 md:self-start
						"
				>
					<WorkflowCard
						ref={card1Ref}
						number="01"
						title="Discovery"
						description="We decode your problem, your users, and your goals."
						align="right"
					/>
				</div>

				{/* Card 2 Design (Top Left on Desktop) */}
				<div
					className="not-md:absolute not-md:top-1/2 not-md:left-1/2
							not-md:-translate-x-1/2 not-md:-translate-y-1/2
							pointer-events-auto
							order-2 md:order-1 md:self-start
						"
				>
					<WorkflowCard
						ref={card2Ref}
						number="02"
						title="Design"
						description="UX flows, wireframes and interfaces crafted for clarity and conversion."
						align="left"
					/>
				</div>

				{/* Card 3 Engineering (Bottom Right on Desktop) */}
				<div
					className="not-md:absolute not-md:top-1/2 not-md:left-1/2
							not-md:-translate-x-1/2 not-md:-translate-y-1/2
							pointer-events-auto
							order-3 md:order-4 md:self-end
						"
				>
					<WorkflowCard
						ref={card3Ref}
						number="03"
						title="Engineering"
						description="Robust development, scalable architecture, and rapid MVP delivery."
						align="right"
					/>
				</div>

				{/* Card 4 Growth (Bottom Left on Desktop) */}
				<div
					className="not-md:absolute not-md:top-1/2 not-md:left-1/2
							not-md:-translate-x-1/2 not-md:-translate-y-1/2
							pointer-events-auto
							order-4 md:order-3 md:self-end
						"
				>
					<WorkflowCard
						ref={card4Ref}
						number="04"
						title="Growth"
						description="We measure, improve, and scale what works."
						align="left"
					/>
				</div>

			</div>
		</section>
	);
};

export default memo(WorkflowGrid);
