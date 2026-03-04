import { SlArrowDown } from "react-icons/sl";
import { useState, memo, useCallback } from "react";

const QAdata = [
    {
        question: "What is LDS Univers?",
        answer: "LDS Univers is a platform for learning and education."
    },
    {
        question: "How does it work?",
        answer: "It works by providing courses and resources for students."
    },
    {
        question: "What are the benefits?",
        answer: "The benefits include access to courses and resources, as well as a community of learners."
    },
    {
        question: "How can I get started?",
        answer: "You can get started by creating an account and exploring the available courses."
    },
    {
        question: "Is there a cost to use the platform?",
        answer: "Some courses may have a cost, while others are free. Check the course details for pricing information."
    },
    {
        question: "Can I access courses on mobile devices?",
        answer: "Yes, you can access courses on mobile devices through our mobile app or mobile browser."
    },
    {
        question: "How do I track my progress?",
        answer: "You can track your progress through the platform's dashboard, which shows your completed courses and achievements."
    },
    {
        question: "Can I get a certificate upon completion?",
        answer: "Yes, you can get a certificate upon completion of a course, which can be shared on your profile."
    }
];

const QASection = ({ QASectionRef, QAContainerRef, QABackgroundLeft, QABackgroundRight, isMobile }) => {

    const [openIndex, setOpenIndex] = useState(1);

    const toggleIndex = useCallback((index) => {
        setOpenIndex((prev) => prev === index ? null : index);
    }, []);

    return (
        <section
            ref={QASectionRef}
            className="absolute inset-0 w-full h-screen relative"
        >
            {/* background */}
            <img ref={QABackgroundLeft} src="/images/dust.webp" alt="dust" className="absolute left-[-100%] top-1/2 -translate-x-1/2 -translate-y-1/2 bg-cover bg-repeat opacity-80" />
            <img ref={QABackgroundRight} src="/images/dust.webp" alt="dust" className="absolute left-[200%] top-1/2 -translate-x-1/2 -translate-y-1/2 bg-cover bg-repeat opacity-80" />

            <div
                ref={QAContainerRef}
                className="
                    absolute top-[200%] left-1/2 transform -translate-x-1/2 -translate-y-1/2
                    bg-black/40 border border-white/20 rounded-lg
                    p-4 sm:p-6 md:p-10 lg:p-16
                    w-[92vw] md:w-full max-w-7xl
                    flex flex-col md:flex-row gap-6 md:gap-10
                "
            >
                <div className="
                    order-first md:order-none
                    flex-1 flex flex-col items-center md:items-start justify-start relative
                    gap-4
                ">
                    <h2 className="
                        text-white text-xl sm:text-2xl font-bold font-[Montserrat]
                        text-center md:text-left
                    ">
                        Frequently Asked Questions
                    </h2>
                    <img
                        src="/images/SecondAstro.webp"
                        alt="QA"
                        className={`object-contain absolute top-12 left-0 rotate-50 ${isMobile ? 'hidden' : 'block'}`}
                    />
                </div>

                {/* Accordion */}
                <div className="flex-1 space-y-2 md:space-y-4 z-10">
                    {QAdata.map((item, index) => (
                        <div key={index} className="flex flex-col items-center justify-between border-b border-white/20 pb-2 md:pb-3 transition-all duration-300">
                            <div className="w-full flex items-center justify-between gap-3">
                                <h3 className="text-white text-base md:text-lg">{item.question}</h3>
                                <button className="text-white/60 hover:text-white transition-colors cursor-pointer duration-300 shrink-0" onClick={() => toggleIndex(index)}>
                                    <SlArrowDown className={`${openIndex === index ? 'rotate-180' : ''} transition-transform duration-300`} />
                                </button>
                            </div>
                            <p className={`${openIndex === index ? 'block' : 'hidden'} text-white/60 text-sm md:text-base w-full transition-all duration-300 mt-1`}>{item.answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default memo(QASection);