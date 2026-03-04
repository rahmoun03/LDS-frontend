import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';

export const StaggeredMenu = ({
	position = 'right',
	colors = ['#000000ff', '#0909093c'],
	items = [],
	socialItems = [],
	displaySocials = true,
	displayItemNumbering = true,
	className,
	logoUrl = '',
	menuButtonColor = '#fff',
	openMenuButtonColor = '#fff',
	changeMenuColorOnOpen = true,
	isFixed = false,
	accentColor = '#5227FF',
	closeOnClickAway = true,
	onMenuOpen,
	onMenuClose
}) => {
	const [open, setOpen] = useState(false);
	const openRef = useRef(false);
	const navigate = useNavigate();

	const panelRef = useRef(null);
	const preLayersRef = useRef(null);
	const preLayerElsRef = useRef([]);

	const plusHRef = useRef(null);
	const plusVRef = useRef(null);
	const iconRef = useRef(null);

	const textInnerRef = useRef(null);
	const textWrapRef = useRef(null);
	const [textLines, setTextLines] = useState(['Menu', 'Close']);

	const openTlRef = useRef(null);
	const closeTweenRef = useRef(null);
	const spinTweenRef = useRef(null);
	const textCycleAnimRef = useRef(null);
	const colorTweenRef = useRef(null);

	const toggleBtnRef = useRef(null);
	const busyRef = useRef(false);

	const itemEntranceTweenRef = useRef(null);

	useLayoutEffect(() => {
		const ctx = gsap.context(() => {
			const panel = panelRef.current;
			const preContainer = preLayersRef.current;

			const plusH = plusHRef.current;
			const plusV = plusVRef.current;
			const icon = iconRef.current;
			const textInner = textInnerRef.current;

			if (!panel || !plusH || !plusV || !icon || !textInner) return;

			let preLayers = [];
			if (preContainer) {
				preLayers = Array.from(preContainer.querySelectorAll('.sm-prelayer'));
			}
			preLayerElsRef.current = preLayers;

			const offscreen = position === 'left' ? -100 : 100;
			gsap.set([panel, ...preLayers], { xPercent: offscreen });

			gsap.set(plusH, { transformOrigin: '50% 50%', rotate: 0 });
			gsap.set(plusV, { transformOrigin: '50% 50%', rotate: 90 });
			gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });

			gsap.set(textInner, { yPercent: 0 });

			if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { color: menuButtonColor });
		});
		return () => ctx.revert();
	}, [menuButtonColor, position]);

	const buildOpenTimeline = useCallback(() => {
		const panel = panelRef.current;
		const layers = preLayerElsRef.current;
		if (!panel) return null;

		openTlRef.current?.kill();
		if (closeTweenRef.current) {
			closeTweenRef.current.kill();
			closeTweenRef.current = null;
		}
		itemEntranceTweenRef.current?.kill();

		const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
		const numberEls = Array.from(panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item'));
		const socialTitle = panel.querySelector('.sm-socials-title');
		const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));

		const layerStates = layers.map(el => ({ el, start: Number(gsap.getProperty(el, 'xPercent')) }));
		const panelStart = Number(gsap.getProperty(panel, 'xPercent'));

		if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
		if (numberEls.length) gsap.set(numberEls, { ['--sm-num-opacity']: 0 });
		if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
		if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

		const tl = gsap.timeline({ paused: true });

		layerStates.forEach((ls, i) => {
			tl.fromTo(ls.el, { xPercent: ls.start }, { xPercent: 0, duration: 0.35, ease: 'power4.out' }, i * 0.05);
		});

		const lastTime = layerStates.length ? (layerStates.length - 1) * 0.05 : 0;
		const panelInsertTime = lastTime + (layerStates.length ? 0.05 : 0);
		const panelDuration = 0.45;

		tl.fromTo(
			panel,
			{ xPercent: panelStart },
			{ xPercent: 0, duration: panelDuration, ease: 'power4.out' },
			panelInsertTime
		);

		if (itemEls.length) {
			const itemsStartRatio = 0.15;
			const itemsStart = panelInsertTime + panelDuration * itemsStartRatio;

			tl.to(
				itemEls,
				{ yPercent: 0, rotate: 0, duration: 0.6, ease: 'power4.out', stagger: { each: 0.06, from: 'start' } },
				itemsStart
			);

			if (numberEls.length) {
				tl.to(
					numberEls,
					{ duration: 0.4, ease: 'power2.out', ['--sm-num-opacity']: 1, stagger: { each: 0.05, from: 'start' } },
					itemsStart + 0.1
				);
			}
		}

		if (socialTitle || socialLinks.length) {
			const socialsStart = panelInsertTime + panelDuration * 0.4;

			if (socialTitle) tl.to(socialTitle, { opacity: 1, duration: 0.35, ease: 'power2.out' }, socialsStart);
			if (socialLinks.length) {
				tl.to(
					socialLinks,
					{
						y: 0,
						opacity: 1,
						duration: 0.4,
						ease: 'power3.out',
						stagger: { each: 0.08, from: 'start' },
						onComplete: () => gsap.set(socialLinks, { clearProps: 'opacity' })
					},
					socialsStart + 0.04
				);
			}
		}

		openTlRef.current = tl;
		return tl;
	}, []);

	const playOpen = useCallback(() => {
		if (busyRef.current) return;
		busyRef.current = true;
		const tl = buildOpenTimeline();
		if (tl) {
			tl.eventCallback('onComplete', () => {
				busyRef.current = false;
			});
			tl.play(0);
		} else {
			busyRef.current = false;
		}
	}, [buildOpenTimeline]);

	const playClose = useCallback(() => {
		openTlRef.current?.kill();
		openTlRef.current = null;
		itemEntranceTweenRef.current?.kill();

		const panel = panelRef.current;
		const layers = preLayerElsRef.current;
		if (!panel) return;

		const all = [...layers, panel];
		closeTweenRef.current?.kill();

		const offscreen = position === 'left' ? -100 : 100;

		closeTweenRef.current = gsap.to(all, {
			xPercent: offscreen,
			duration: 0.25,
			ease: 'power3.in',
			overwrite: 'auto',
			onComplete: () => {
				const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
				if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });

				const numberEls = Array.from(panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item'));
				if (numberEls.length) gsap.set(numberEls, { ['--sm-num-opacity']: 0 });

				const socialTitle = panel.querySelector('.sm-socials-title');
				const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));
				if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
				if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

				busyRef.current = false;
			}
		});
	}, [position]);

	const animateIcon = useCallback(opening => {
		const icon = iconRef.current;
		const h = plusHRef.current;
		const v = plusVRef.current;
		if (!icon || !h || !v) return;

		spinTweenRef.current?.kill();

		if (opening) {
			gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
			spinTweenRef.current = gsap
				.timeline({ defaults: { ease: 'power4.out' } })
				.to(h, { rotate: 45, duration: 0.5 }, 0)
				.to(v, { rotate: -45, duration: 0.5 }, 0);
		} else {
			spinTweenRef.current = gsap
				.timeline({ defaults: { ease: 'power3.inOut' } })
				.to(h, { rotate: 0, duration: 0.35 }, 0)
				.to(v, { rotate: 90, duration: 0.35 }, 0)
				.to(icon, { rotate: 0, duration: 0.001 }, 0);
		}
	}, []);

	const animateColor = useCallback(
		opening => {
			const btn = toggleBtnRef.current;
			if (!btn) return;
			colorTweenRef.current?.kill();
			if (changeMenuColorOnOpen) {
				const targetColor = opening ? openMenuButtonColor : menuButtonColor;
				colorTweenRef.current = gsap.to(btn, { color: targetColor, delay: 0.18, duration: 0.3, ease: 'power2.out' });
			} else {
				gsap.set(btn, { color: menuButtonColor });
			}
		},
		[openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]
	);

	React.useEffect(() => {
		if (toggleBtnRef.current) {
			if (changeMenuColorOnOpen) {
				const targetColor = openRef.current ? openMenuButtonColor : menuButtonColor;
				gsap.set(toggleBtnRef.current, { color: targetColor });
			} else {
				gsap.set(toggleBtnRef.current, { color: menuButtonColor });
			}
		}
	}, [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor]);

	const animateText = useCallback(opening => {
		const inner = textInnerRef.current;
		if (!inner) return;

		textCycleAnimRef.current?.kill();

		const currentLabel = opening ? 'Menu' : 'Close';
		const targetLabel = opening ? 'Close' : 'Menu';
		const cycles = 3;

		const seq = [currentLabel];
		let last = currentLabel;
		for (let i = 0; i < cycles; i++) {
			last = last === 'Menu' ? 'Close' : 'Menu';
			seq.push(last);
		}
		if (last !== targetLabel) seq.push(targetLabel);
		seq.push(targetLabel);

		setTextLines(seq);
		gsap.set(inner, { yPercent: 0 });

		const lineCount = seq.length;
		const finalShift = ((lineCount - 1) / lineCount) * 100;

		textCycleAnimRef.current = gsap.to(inner, {
			yPercent: -finalShift,
			duration: 0.35 + lineCount * 0.05,
			ease: 'power4.out'
		});
	}, []);

	const toggleMenu = useCallback(() => {
		const target = !openRef.current;
		openRef.current = target;
		setOpen(target);

		if (target) {
			onMenuOpen?.();
			playOpen();
		} else {
			onMenuClose?.();
			playClose();
		}

		animateIcon(target);
		animateColor(target);
		animateText(target);
	}, [playOpen, playClose, animateIcon, animateColor, animateText, onMenuOpen, onMenuClose]);

	const closeMenu = useCallback(() => {
		if (openRef.current) {
			openRef.current = false;
			setOpen(false);
			onMenuClose?.();
			playClose();
			animateIcon(false);
			animateColor(false);
			animateText(false);
		}
	}, [playClose, animateIcon, animateColor, animateText, onMenuClose]);

	React.useEffect(() => {
		if (!closeOnClickAway || !open) return;

		const handleClickOutside = event => {
			if (panelRef.current && !panelRef.current.contains(event.target)) {
				closeMenu();
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [closeOnClickAway, open, closeMenu]);

	return (
		<div
			className={`z-[60] pointer-events-none ${isFixed ? 'fixed top-0 left-0 w-screen h-screen overflow-hidden' : 'w-full h-full'}`}
		>
			<div
				className={`${className || ''} relative w-full h-full z-40`}
				style={accentColor ? { '--sm-accent': accentColor } : undefined}
				data-position={position}
				data-open={open || undefined}
			>
				<div
					ref={preLayersRef}
					className={`absolute top-0 ${position === 'left' ? 'left-0' : 'right-0'} bottom-0 w-[clamp(260px,38vw,420px)] pointer-events-none z-[5]`}
					aria-hidden="true"
				>
					{(() => {
						const raw = colors && colors.length ? colors.slice(0, 4) : ['#1e1e22', '#35353c'];
						let arr = [...raw];
						if (arr.length >= 3) {
							const mid = Math.floor(arr.length / 2);
							arr.splice(mid, 1);
						}
						return arr.map((c, i) => (
							<div
								key={i}
								className="sm-prelayer absolute top-0 right-0 h-full w-full"
								style={{ background: c }}
							/>
						));
					})()}
				</div>

				<div
					className="absolute top-0 left-0 w-full flex items-center justify-between p-8 bg-transparent pointer-events-none z-20"
					aria-label="Main navigation header"
				>
					<div className="flex md:hidden items-center select-none pointer-events-auto" aria-label="Logo">
						{/* <img
                            src={logoUrl}
                            alt=""
                            className="block h-8 w-auto object-contain"
                            draggable={false}
                            width={110}
                            height={24}
                        /> */}
					</div>

					<button
						ref={toggleBtnRef}
						className="relative inline-flex items-center gap-1.5 bg-transparent border border-white rounded-full  px-4 py-2 cursor-pointer text-[#e9e9ef] font-medium leading-none overflow-visible pointer-events-auto focus-visible:outline-2 focus-visible:outline-white/70 focus-visible:outline-offset-4 focus-visible:rounded ml-auto"
						aria-label={open ? 'Close menu' : 'Open menu'}
						aria-expanded={open}
						aria-controls="staggered-menu-panel"
						onClick={toggleMenu}
						type="button"
					>
						<span
							ref={textWrapRef}
							className="relative inline-block h-[1em] overflow-hidden whitespace-nowrap mr-2"
							aria-hidden="true"
						>
							<span ref={textInnerRef} className="flex flex-col leading-none">
								{textLines.map((l, i) => (
									<span className="block h-[1em] leading-none" key={i}>
										{l}
									</span>
								))}
							</span>
						</span>

						<span
							ref={iconRef}
							className="relative w-[14px] h-[14px] shrink-0 inline-flex items-center justify-center [will-change:transform]"
							aria-hidden="true"
						>
							<span
								ref={plusHRef}
								className="absolute left-1/2 top-1/2 w-full h-0.5 bg-current rounded-sm -translate-x-1/2 -translate-y-1/2 [will-change:transform]"
							/>
							<span
								ref={plusVRef}
								className="absolute left-1/2 top-1/2 w-full h-0.5 bg-current rounded-sm -translate-x-1/2 -translate-y-1/2 [will-change:transform]"
							/>
						</span>
					</button>
				</div>

				<aside
					id="staggered-menu-panel"
					ref={panelRef}
					className={`absolute top-0 ${position === 'left' ? 'left-0' : 'right-0'} h-full bg-black flex flex-col p-[6em_2em_2em_2em] overflow-y-auto z-10 backdrop-blur-xl [-webkit-backdrop-filter:blur(12px)] pointer-events-auto w-[clamp(260px,38vw,420px)] max-lg:w-full max-lg:left-0 max-lg:right-0`}
					aria-hidden={!open}
				>
					<div className="flex-1 flex flex-col gap-5">
						<ul
							className="list-none m-0 p-0 flex flex-col gap-2"
							role="list"
							data-numbering={displayItemNumbering || undefined}
						>
							{items && items.length ? (
								items.map((it, idx) => (
									<li className="relative overflow-hidden leading-none" key={it.label + idx}>
										<a
											className="sm-panel-item group relative text-white font-semibold text-[2rem] cursor-pointer leading-none tracking-[-2px] uppercase transition-all duration-150 ease-linear inline-block no-underline pr-[1.4em] hover:text-[var(--sm-accent,#ff0000)]"
											href={it.link}
											onClick={e => {
												e.preventDefault();
												navigate(it.link);
												closeMenu();
											}}
											aria-label={it.ariaLabel}
											data-index={idx + 1}
										>
											<span className="sm-panel-itemLabel inline-block [transform-origin:50%_100%] will-change-transform transition-all duration-200 group-hover:opacity-0 group-hover:-translate-y-2">
												{it.label}
											</span>
											{it.hoverLabel && (
												<span className="absolute left-0 top-0 inline-block text-[var(--sm-accent,#ff0000)] opacity-0 translate-y-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
													{it.hoverLabel}
												</span>
											)}
										</a>
									</li>
								))
							) : (
								<li className="relative overflow-hidden leading-none" aria-hidden="true">
									<span className="relative text-black font-semibold text-[4rem] cursor-pointer leading-none tracking-[-2px] uppercase transition-[background,color] duration-150 ease-linear inline-block no-underline pr-[1.4em]">
										<span className="inline-block [transform-origin:50%_100%] will-change-transform">
											No items
										</span>
									</span>
								</li>
							)}
						</ul>

						{displaySocials && socialItems && socialItems.length > 0 && (
							<div className="sm-socials mt-auto pt-8 flex flex-col gap-3" aria-label="Social links">
								<h3 className="sm-socials-title m-0 text-base font-medium text-[var(--sm-accent,#ff0000)]">
									Socials
								</h3>
								<ul className="list-none m-0 p-0 flex flex-row items-center gap-4 flex-wrap group/socials" role="list">
									{socialItems.map((s, i) => (
										<li key={s.label + i}>
											<a
												href={s.link}
												target="_blank"
												rel="noopener noreferrer"
												className="sm-socials-link text-[1.2rem] font-medium text-[#111] no-underline relative inline-block py-0.5 transition-[color,opacity] duration-300 ease-linear hover:text-[var(--sm-accent,#e4e4e4ff)] hover:opacity-100 group-hover/socials:opacity-35 group-hover/socials:hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-[var(--sm-accent,#ffffffff)] focus-visible:outline-offset-[3px]"
											>
												{s.label}
											</a>
										</li>
									))}
								</ul>
							</div>
						)}
					</div>
				</aside>
			</div>
		</div>
	);
};

export default StaggeredMenu;
