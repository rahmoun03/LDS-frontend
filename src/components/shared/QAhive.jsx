import React, { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import FooterLanding from '@/pages/FooterLanding';

// Assets
import threes from '../../assets/hive/threes.png';
import beehome from '../../assets/hive/beehome.svg';
import lard from '../../assets/hive/lard.png';
import bee1 from '../../assets/hive/bee1.png';
import bee2 from '../../assets/hive/bee2.png';

gsap.registerPlugin(ScrollTrigger);

// FAQ Data
const faqData = [
    {
        question: 'What is "Made in Figma?"',
        answer: 'Open the website, browse through the library of pre-built UI components and UX flows, and click to copy them directly into your Figma design.'
    },
    {
        question: 'How does it work?',
        answer: 'Open the website, browse through the library of pre-built UI components and UX flows, and click to copy them directly into your Figma design.'
    },
    {
        question: 'What does the Pro plan include?',
        answer: 'The Pro plan includes access to all premium components, priority support, and exclusive updates.'
    },
    {
        question: 'Are the components responsive?',
        answer: 'Yes, all components are fully responsive and work on all screen sizes.'
    },
    {
        question: 'How often is the component library updated?',
        answer: 'We update the library regularly with new components and improvements.'
    },
    {
        question: 'Can I request new components or features?',
        answer: 'Yes, we welcome feature requests and regularly add new components based on user feedback.'
    },
    {
        question: 'Does Made in Figma offer mobile and desktop components?',
        answer: 'Yes, we offer both mobile and desktop components to cover all your design needs.'
    },
    {
        question: 'Can I use Made in Figma for commercial projects?',
        answer: 'Yes, you can use all components for both personal and commercial projects.'
    },
    {
        question: 'How do I contact support if I encounter issues?',
        answer: 'You can reach our support team through the contact form on our website or via email.'
    }
];

function QAhive() {
    const containerRef = useRef(null);
    const qaContentRef = useRef(null); // Added for fading out
    const footerWrapperRef = useRef(null); // Added for reveal and rising
    const beehomeRef = useRef(null);
    const bee1Ref = useRef(null);
    const bee2Ref = useRef(null);
    const bee3Ref = useRef(null);
    const bee4Ref = useRef(null); // Small bee 1
    const bee5Ref = useRef(null); // Small bee 2

    const [openIndex, setOpenIndex] = useState(1); // "How does it work?" open by default

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const ctx = gsap.context(() => {
            // Beehome initial state ensured via z-index and refs
            gsap.set(beehomeRef.current, { opacity: 1, scale: 1, y: 0 });

            // Bees Animation — يطيرو حول الـ beehome
            gsap.to(bee1Ref.current, {
                x: 20,
                y: -15,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            gsap.to(bee2Ref.current, {
                x: -15,
                y: 10,
                duration: 2.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            gsap.to(bee3Ref.current, {
                x: 10,
                y: 20,
                duration: 1.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // --- Sticky Reveal Transition ---
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: "bottom bottom", // Start transition when QA section reaches bottom
                    end: "+=100%", // Scroll distance for the transition
                    pin: true,
                    scrub: 1,
                    // onLeave, onEnterBack etc could be used for extra polish
                }
            });

            // Fade out the QA content
            tl.to(qaContentRef.current, {
                opacity: 0,
                y: -50,
                scale: 0.95,
                duration: 1,
                ease: "power2.inOut"
            }, 0);

            // Rise the Footer
            tl.fromTo(footerWrapperRef.current, {
                y: "100%",
                opacity: 0
            }, {
                y: "0%",
                opacity: 1,
                duration: 1.2,
                ease: "power2.out"
            }, 0.2); // Start footer slightly after QA starts fading

            // --- Persistent Elements Animation (Scale) ---
            tl.to([beehomeRef.current, bee1Ref.current, bee2Ref.current, bee3Ref.current, bee4Ref.current, bee5Ref.current], {
                scale: 1.7,
                duration: 1.5, // Slightly longer for smoothness
                ease: "power2.out", // Smooth landing
                immediateRender: false // Avoid jumping if multiple triggers
            }, 0);


        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen overflow-hidden bg-[#4a7c59]"
        >
            {/* --- Persistent Background Elements --- */}
            {/* الخلفية ديال الشجر — فوق */}
            <div className="absolute top-0 left-0 w-full h-full z-10">
                <img
                    src={threes}
                    alt="Trees Background"
                    className="w-full h-full object-cover object-top"
                />
            </div>

            {/* الشجر — فوق (Lard) */}
            <div className="absolute top-[-5%] lg:top-[-50%] left-0 w-full z-[5]">
                <img
                    src={lard}
                    alt="Trees Top"
                    className="w-full h-auto object-cover"
                />
            </div>

            {/* --- Fading QA Content Wrapper --- */}
            <div ref={qaContentRef} className="absolute inset-0 w-full h-full z-20">
                {/* FAQ Section — Center */}
                <div className="absolute inset-0 z-40 flex items-center justify-center px-3 sm:px-4 lg:px-16">
                    <div className="w-full max-w-5xl bg-black/50 rounded-2xl lg:rounded-3xl p-3 sm:p-4 lg:p-10 flex flex-col-reverse lg:flex-row gap-3 lg:gap-12">

                        {/* FAQ Accordion — Left Side */}
                        <div className="w-full lg:w-3/5 max-h-[50vh] lg:max-h-none overflow-y-auto">
                            {faqData.map((item, index) => (
                                <div key={index} className="border-b border-gray-500 last:border-b-0">
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        className="w-full flex items-center justify-between py-2 lg:py-3 text-left hover:opacity-80 transition-opacity"
                                    >
                                        <span className="text-white font-medium text-xs sm:text-sm lg:text-base pr-2 lg:pr-4">
                                            {item.question}
                                        </span>
                                        <ChevronDown
                                            className={`w-4 h-4 lg:w-5 lg:h-5 text-gray-300 flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''
                                                }`}
                                        />
                                    </button>

                                    {/* Answer */}
                                    <div
                                        className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-40 opacity-100 pb-2 lg:pb-3' : 'max-h-0 opacity-0'
                                            }`}
                                    >
                                        <p className="text-gray-300 text-[10px] sm:text-xs lg:text-sm">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Title — Right Side (Top on mobile) */}
                        <div className="w-full lg:w-2/5 flex items-start justify-center lg:justify-end">
                            <h2 className="text-xl sm:text-2xl lg:text-4xl xl:text-5xl font-bold leading-tight text-center lg:text-right">
                                <span className="text-orange-500">Frequently</span><br />
                                <span className="text-orange-500">asked </span>
                                <span className="text-orange-500">questions</span>
                            </h2>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- Persistent Bee Layer --- */}
            <div className="absolute inset-0 w-full h-full z-15 pointer-events-none">
                {/* Beehome فالـ center */}
                <div
                    ref={beehomeRef}
                    className="absolute left-1/2 top-[10%] lg:top-[20%] transform -translate-x-1/2 opacity-0"
                >
                    <img
                        src={beehome}
                        alt="Beehome"
                        className="w-32 sm:w-40 lg:w-64 h-auto"
                    />
                </div>

                {/* Flying Bees */}
                <img
                    ref={bee1Ref}
                    src={bee1}
                    alt="Bee"
                    className="absolute top-[3%] lg:top-[8%] left-[10%] lg:left-[15%] w-8 sm:w-10 lg:w-16"
                />
                <img
                    ref={bee2Ref}
                    src={bee2}
                    alt="Bee"
                    className="absolute top-[5%] lg:top-[10%] right-[15%] lg:right-[20%] w-10 sm:w-12 lg:w-20"
                />
                <img
                    ref={bee3Ref}
                    src={bee1}
                    alt="Bee"
                    className="absolute top-[12%] lg:top-[25%] right-[30%] lg:right-[35%] w-10 sm:w-14 lg:w-24"
                />

                {/* Bees صغار */}
                <img
                    ref={bee4Ref}
                    src={bee1}
                    alt="Bee"
                    className="absolute top-[2%] lg:top-[5%] left-[35%] lg:left-[40%] w-6 sm:w-8 lg:w-10"
                />
                <img
                    ref={bee5Ref}
                    src={bee2}
                    alt="Bee"
                    className="absolute top-[8%] lg:top-[12%] right-[8%] lg:right-[10%] w-7 sm:w-9 lg:w-12"
                />
            </div>


            {/* Sticky Reveal Footer */}
            <div
                ref={footerWrapperRef}
                className="absolute bottom-0 left-0 w-full z-40 pointer-events-auto"
            >
                <FooterLanding />
            </div>
        </section>
    );
}

export default QAhive;
