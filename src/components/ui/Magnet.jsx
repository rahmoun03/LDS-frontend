import { useState, useEffect, useRef, useCallback } from "react";

const Magnet = ({
	children,
	padding = 100,
	disabled = false,
	magnetStrength = 2,
	activeTransition = "transform 0.3s ease-out",
	inactiveTransition = "transform 0.5s ease-in-out",
	wrapperClassName = "",
	innerClassName = "",
	throttleMs = 16, // ~60fps
	easingFactor = 0.1, // For smooth interpolation
	useSmoothing = true,
	...props
}) => {


	
	const [isActive, setIsActive] = useState(false);
	const [position, setPosition] = useState({ x: 0, y: 0 });
	const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 });

	const magnetRef = useRef(null);
	const animationRef = useRef(null);
	const lastCallRef = useRef(0);
	const targetPositionRef = useRef({ x: 0, y: 0 });
	const currentPositionRef = useRef({ x: 0, y: 0 });
	const isActiveRef = useRef(false);
	const cachedBoundsRef = useRef(null);
	const resizeObserverRef = useRef(null);

	// Throttled mouse move handler
	const handleMouseMove = useCallback((e) => {
		if (disabled || !magnetRef.current) return;

		const now = Date.now();
		if (now - lastCallRef.current < throttleMs) return;
		lastCallRef.current = now;

		// Use cached bounds if available
		let bounds = cachedBoundsRef.current;
		if (!bounds) {
			bounds = magnetRef.current.getBoundingClientRect();
			cachedBoundsRef.current = bounds;
		}

		const { left, top, width, height } = bounds;
		const centerX = left + width / 2;
		const centerY = top + height / 2;

		const distX = Math.abs(centerX - e.clientX);
		const distY = Math.abs(centerY - e.clientY);

		const isWithinRange = distX < width / 2 + padding && distY < height / 2 + padding;

		if (isWithinRange) {
			if (!isActiveRef.current) {
			setIsActive(true);
			isActiveRef.current = true;
			}

			const offsetX = (e.clientX - centerX) / magnetStrength;
			const offsetY = (e.clientY - centerY) / magnetStrength;
			
			targetPositionRef.current = { x: offsetX, y: offsetY };
			
			if (!useSmoothing) {
			setPosition({ x: offsetX, y: offsetY });
			}
		} else {
			if (isActiveRef.current) {
			setIsActive(false);
			isActiveRef.current = false;
			}
			
			targetPositionRef.current = { x: 0, y: 0 };
			
			if (!useSmoothing) {
			setPosition({ x: 0, y: 0 });
			}
		}
	}, [padding, disabled, magnetStrength, throttleMs, useSmoothing]);

	// Smooth animation loop
	const animate = useCallback(() => {
		if (!useSmoothing) return;

		const current = currentPositionRef.current;
		const target = targetPositionRef.current;

		const deltaX = target.x - current.x;
		const deltaY = target.y - current.y;

		// Check if we're close enough to the target
		if (Math.abs(deltaX) < 0.01 && Math.abs(deltaY) < 0.01) {
			current.x = target.x;
			current.y = target.y;
			setSmoothPosition({ x: current.x, y: current.y });
			
			// Continue animation if not at rest
			if (target.x !== 0 || target.y !== 0 || isActiveRef.current) {
				animationRef.current = requestAnimationFrame(animate);
			}
			return;
		}

		// Smooth interpolation
		current.x += deltaX * easingFactor;
		current.y += deltaY * easingFactor;

		setSmoothPosition({ x: current.x, y: current.y });
		animationRef.current = requestAnimationFrame(animate);
	}, [easingFactor, useSmoothing]);

	// Update bounds cache when element resizes
	useEffect(() => {
		if (!magnetRef.current) return;

		const updateBounds = () => {
			cachedBoundsRef.current = null; // Clear cache to force recalculation
		};

		// Use ResizeObserver for better performance than window resize
		if (window.ResizeObserver) {
			resizeObserverRef.current = new ResizeObserver(updateBounds);
			resizeObserverRef.current.observe(magnetRef.current);
		} else {
			// Fallback for older browsers
			window.addEventListener('resize', updateBounds);
			window.addEventListener('scroll', updateBounds);
		}

		return () => {
			if (resizeObserverRef.current) {
				resizeObserverRef.current.disconnect();
			} else {
				window.removeEventListener('resize', updateBounds);
				window.removeEventListener('scroll', updateBounds);
			}
		};
	}, []);

	// Mouse move listener with passive option for better performance
	useEffect(() => {
		if (disabled) {
			setPosition({ x: 0, y: 0 });
			setSmoothPosition({ x: 0, y: 0 });
			targetPositionRef.current = { x: 0, y: 0 };
			currentPositionRef.current = { x: 0, y: 0 };
			isActiveRef.current = false;
			return;
		}

		const options = { passive: true };
		document.addEventListener("mousemove", handleMouseMove, options);

		return () => {
			document.removeEventListener("mousemove", handleMouseMove, options);
		};
	}, [handleMouseMove, disabled]);

	// Start/stop smooth animation
	useEffect(() => {
		if (useSmoothing && !disabled) {
			animationRef.current = requestAnimationFrame(animate);
		}

		return () => {
			if (animationRef.current) {
				cancelAnimationFrame(animationRef.current);
			}
		};
	}, [animate, useSmoothing, disabled]);

	// Reset on disabled change
	useEffect(() => {
		if (disabled) {
			setIsActive(false);
			isActiveRef.current = false;
			if (animationRef.current) {
				cancelAnimationFrame(animationRef.current);
			}
		}
	}, [disabled]);

	const finalPosition = useSmoothing ? smoothPosition : position;
	const transitionStyle = isActive ? activeTransition : inactiveTransition;

	return (
	<div
		ref={magnetRef}
		className={wrapperClassName}
		style={{ 
		position: "relative", 
		display: "inline-block",
		// Optimize for animations
		transform: "translateZ(0)", // Force hardware acceleration
		}}
		{...props}
	>
		<div
		className={innerClassName}
		style={{
			transform: `translate3d(${finalPosition.x}px, ${finalPosition.y}px, 0)`,
			transition: useSmoothing ? 'none' : transitionStyle,
			willChange: "transform",
			// Additional performance optimizations
			backfaceVisibility: "hidden",
			perspective: 1000,
		}}
		>
		{children}
		</div>
	</div>
	);
};

export default Magnet;
