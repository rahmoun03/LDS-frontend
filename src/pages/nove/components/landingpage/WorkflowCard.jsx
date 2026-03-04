import React, { forwardRef, memo } from 'react';

const WorkflowCard = forwardRef(
	({ number, title, description, align = 'left', className = '' }, ref) => {
		const isRight = align === 'right';

		return (
			<div
				ref={ref}
				className={`
				relative overflow-hidden
				flex items-center
				min-h-[220px]
				w-full
				rounded-[26px]
				px-4 py-10 sm:px-8 
				bg-black/10 backdrop-blur-sm
				border border-white/20
				${className}
			`}
			>
				{/* Subtle star/noise overlay (optional hook) */}
				{/* <div className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[url('/noise.png')] mix-blend-screen" /> */}

				{/*  Huge Background Number */}
				<span
					className={`
					pointer-events-none absolute
					md:bottom-[-50px] sm:bottom-[-30px] bottom-[-30px]
					${isRight ? 'left-0' : 'right-0'}
					text-[9rem] sm:text-[11rem] md:text-[13rem]
					font-[Syne] font-black font-regular leading-none
					bg-clip-text text-transparent
					bg-gradient-to-t from-[#FFFFFF] to-[#A12ECD]
					opacity-80
				`}
				>
					{number}
				</span>

				{/*  Content */}
				<div
					className={`
					relative z-10
					flex flex-col gap-6
					w-[90vw] md:w-[480px]
					${isRight ? 'text-left' : 'text-right'}
				`}
				>
					<h3 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-white/90 mb-4">
						{title}
					</h3>
					<div className={`flex text-left ${isRight ? 'justify-end' : 'justify-start'}`}>
						<p
							className={`
							text-sm sm:text-base text-white leading-relaxed 
							max-w-[280px]
							
						`}
						>
							{description}
						</p>
					</div>
				</div>
			</div>
		);
	}
);

export default memo(WorkflowCard);
