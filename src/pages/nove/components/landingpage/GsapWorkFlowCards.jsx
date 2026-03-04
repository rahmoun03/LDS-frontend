import { gsap } from 'gsap';

// Optimized card initialization with reduced DOM queries
export function initWorkFlowCards(card1Ref, card2Ref, card3Ref, card4Ref, mobile) {
    const cards = [card1Ref.current, card2Ref.current, card3Ref.current, card4Ref.current].filter(Boolean);
    
    // Batch set initial properties
    gsap.set(cards, {
        opacity: 1,
        y: 700,
        rotationX: mobile ? 0 : 25,
        rotationZ: mobile ? 0 : -6,
        scale: 0.75,
        transformOrigin: 'center center',
        force3D: true // Only enable for animated elements
    });

    if (!mobile) {
        // Optimized desktop positioning with stagger
        const positions = [80, -80, 80, -80];
        cards.forEach((card, index) => {
            gsap.set(card, { x: positions[index] });
        });
    }
}


// Optimized card animations with reduced redundancy
export function cardsAnimation(mobile, tl, card1Ref, card2Ref, card3Ref, card4Ref) {
    const cards = [card1Ref, card2Ref, card3Ref, card4Ref];
    
    if (mobile) {
        // Mobile animations - optimized with shared properties
        const mobileTimeline = [
            { card: card1Ref, start: 0.55, driftStart: 1.3 },
            { card: card2Ref, start: 1.8, driftStart: 2.6 },
            { card: card3Ref, start: 3.1, driftStart: 3.9 },
            { card: card4Ref, start: 4.4, driftStart: 5.2 }
        ];

        mobileTimeline.forEach(({ card, start, driftStart }) => {
            // Card appearance
            tl.to(card.current, {
                opacity: 1,
                y: -50,
                scale: 1,
                ease: 'power3.out',
                duration: 0.8,
            }, start);
            
            // Card drift away
            tl.to(card.current, {
                scale: 0.75,
                y: -600,
                filter: 'blur(6px)',
                ease: 'power2.inOut',
                duration: 1.0,
            }, driftStart);
        });
    } else {
        // Desktop animations - batch operations where possible
        const cardPairs = [
            { cards: [card1Ref, card2Ref], appearStart: [0.55, 0.65], driftStart: 1.5, blurStart: 1.8 },
            { cards: [card3Ref, card4Ref], appearStart: [2.2, 2.3], driftStart: 3.25, blurStart: 3.5 }
        ];

        cardPairs.forEach(({ cards, appearStart, driftStart, blurStart }) => {
            // Staggered appearance
            cards.forEach((card, index) => {
                tl.to(card.current, {
                    opacity: 1,
                    y: index === 0 ? 0 : card.current == card2Ref.current ? 300 : -300,
                    x: 0,
                    rotationX: 0,
                    rotationZ: 0,
                    scale: 1,
                    ease: 'power3.out',
                    duration: 0.8,
                }, appearStart[index]);
            });

            // Batch drift animation
            tl.to(cards.map(card => card.current), {
                scale: 0.6,
                y: cards[0] === card1Ref ? -600 : -900,
                rotationX: -30,
                rotationZ: 10,
                ease: 'power2.inOut',
                duration: 1.2,
            }, driftStart);
            
            // Batch blur
            tl.to(cards.map(card => card.current), {
                filter: 'blur(6px)',
                ease: 'power2.inOut',
                duration: 0.8,
            }, blurStart);
        });
    }
}
