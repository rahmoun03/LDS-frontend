import { useRef, useLayoutEffect, useCallback, memo } from 'react'
import gsap from 'gsap'

const BuildTraingle = ({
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
	usableDesRef
}) => {
	const containerRef = useRef(null);
	const svgRef = useRef(null);
	const line1Ref = useRef(null);
	const line2Ref = useRef(null);
	const line3Ref = useRef(null);

	const isInvalid = (p) => isNaN(p.x) || isNaN(p.y);

	const setLine = (line, p1, p2) => {
		if (!line) return;
		line.setAttribute("x1", p1.x);
		line.setAttribute("y1", p1.y);
		line.setAttribute("x2", p2.x);
		line.setAttribute("y2", p2.y);
	};

	const getCenter = useCallback((el, parentRect) => {
		if (!el || !parentRect) return { x: 0, y: 0 };

		const rect = el.getBoundingClientRect();

		return {
			x: rect.left - parentRect.left + rect.width / 2,
			y: rect.top - parentRect.top + rect.height / 2,
		};
	}, []);

	const updateLines = useCallback(() => {
		if (!viableCircleRef.current || !scalableCircleRef.current || !usableCircleRef.current) {
			return;
		}
		const parentRect = containerRef.current.getBoundingClientRect();

		const A = getCenter(viableCircleRef.current, parentRect);
		const B = getCenter(scalableCircleRef.current, parentRect);
		const C = getCenter(usableCircleRef.current, parentRect);

		if (isInvalid(A) || isInvalid(B) || isInvalid(C)) {
			return;
		}

		setLine(line1Ref.current, A, B);
		setLine(line2Ref.current, B, C);
		setLine(line3Ref.current, C, A);
	}, [getCenter]);

	useLayoutEffect(() => {
		// Use a throttled scroll listener instead of per-frame GSAP ticker
		// let ticking = false;
		// const onScroll = () => {
		// 	if (!ticking) {
		// 		ticking = true;
		// 		requestAnimationFrame(() => {
		// 			updateLines();
		// 			ticking = false;
		// 		});
		// 	}
		// };

		// Initial update
		updateLines();

		// window.addEventListener("scroll", onScroll, { passive: true });
		gsap.ticker.add(updateLines);
		window.addEventListener("resize", updateLines);

		const observer = new ResizeObserver(updateLines);
		if (containerRef.current) observer.observe(containerRef.current);
		if (viableCircleRef.current) observer.observe(viableCircleRef.current);
		if (scalableCircleRef.current) observer.observe(scalableCircleRef.current);
		if (usableCircleRef.current) observer.observe(usableCircleRef.current);

		return () => {
			// window.removeEventListener("scroll", onScroll);
			gsap.ticker.remove(updateLines);
			window.removeEventListener("resize", updateLines);
			observer.disconnect();
		};
	}, [updateLines]);


	return (
		<div
			ref={containerRef}
			className="w-full h-full relative"
		>
			<svg
				ref={svgRef}
				className="absolute top-0 left-0 w-full h-full pointer-events-none"
			>
				<line ref={line1Ref} stroke="white" strokeWidth="2" vectorEffect="non-scaling-stroke" />
				<line ref={line2Ref} stroke="white" strokeWidth="2" vectorEffect="non-scaling-stroke" />
				<line ref={line3Ref} stroke="white" strokeWidth="2" vectorEffect="non-scaling-stroke" />
			</svg>

			{/* cards */}

			{/* viable */}
			<div
				ref={viableRef}
				className="
					absolute top-2/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2
					flex flex-col items-center gap-2
					w-64
				"
			>
				<span
					ref={viableTitleRef}
					className="opacity-0 text-white text-4xl font-bold"
				>
					Viable
				</span>
				<div ref={viableCircleRef} className="bg-white rounded-full w-8 md:w-16 h-8 md:h-16"></div>
				<div ref={viableDesRef}
					className="
						bg-black/40
						absolute top-full left-full transform -translate-x-1/2
						opacity-0 text-white text-4xl text-center w-48 border border-purple-500 p-2
					"
				>
					Built to solve real problems
				</div>
			</div>


			{/* scalable */}
			<div
				ref={scalableRef}
				className="
					absolute top-full left-2/3 transform -translate-x-1/2 -translate-y-1/2
					flex flex-col items-center gap-2 
					w-64
				"
			>
				<span ref={scalableTitleRef} className="opacity-0 text-white text-4xl font-bold">Scalable</span>
				<div ref={scalableCircleRef} className="bg-white rounded-full w-8 md:w-16 h-8 md:h-16"></div>
				<div ref={scalableDesRef}
					className="
						bg-black/40
						absolute top-full left-1/2 transform -translate-x-1/2
						opacity-0 text-white text-4xl text-center w-48 border border-purple-500 p-2
					"
				>
					Ready to grow with your business
				</div>
			</div>


			{/* usable */}
			<div
				ref={usableRef}
				className="
					absolute top-full left-1/3 transform -translate-x-1/2 -translate-y-1/2
					flex flex-col items-center gap-2
					w-64
				"
			>
				<span ref={usableTitleRef} className="opacity-0 text-white text-4xl font-bold">Usable</span>
				<div ref={usableCircleRef} className="bg-white rounded-full w-8 md:w-16 h-8 md:h-16"></div>
				<div ref={usableDesRef}
					className="
						bg-black/40
						absolute top-full left-0 transform -translate-x-1/2
						opacity-0 text-white text-4xl text-center w-48 border border-purple-500 p-2
					"
				>
					Designed for real users
				</div>
			</div>
		</div>
	);
};

export default memo(BuildTraingle);