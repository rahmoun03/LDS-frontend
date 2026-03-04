import { memo } from 'react';
// Placeholder team data - replace with real data
const teamMembers = [
    {
        name: "Felicia Wilson",
        role: "Marketing",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=250&fit=crop&crop=face"
    },
    {
        name: "Matt Walsh",
        role: "Partnerships",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=250&fit=crop&crop=face"
    }
];

// Placeholder gallery images - replace with real images
const galleryImages = [
    "/images/galary/g1.webp",
    "/images/galary/g2.webp",
    "/images/galary/g3.webp"
];


export function ExplorersSectionAnimation(isMobile, tl, ExplorersSectionRef, explorersLeftRef, explorersRightRef) {

    tl.to(ExplorersSectionRef.current, {
        top: '0',
        opacity: '100%',
        ease: 'power3.inOut',
        duration: 0.8,
    }, 10.0)
    tl.fromTo(explorersLeftRef.current, {
        x: isMobile ? 0 : -150,
        y: isMobile ? 150 : 0,
    }, {
        x: 0,
        y: 0,
        ease: 'power2.inOut',
        duration: 1.0,
    }, 10.0)
    tl.fromTo(explorersRightRef.current, {
        x: 150,
    }, {
        x: 0,
        ease: 'power2.inOut',
        duration: 1.0,
    }, 10.0)

    tl.to(ExplorersSectionRef.current, {
        top: '-10vh',
        opacity: 0,
        ease: 'power3.inOut',
        duration: 1.0,
    }, 12.0)
}

const ExplorersSection = ({ ExplorersSectionRef, explorersLeftRef, explorersRightRef }) => {
    return (
        <section
            ref={ExplorersSectionRef}
            className="
                absolute left-0 top-[100vh] opacity-0
                w-full h-full
                pointer-events-none
                flex flex-col justify-end items-center px-8 py-8 gap-16 my-auto
            "
        >

            {/* Main Content Container */}
            <div className="flex justify-between items-center w-full h-full max-w-7xl mx-auto">

                {/* Left Side - Team & Content */}
                <div
                    ref={explorersLeftRef}
                    className="flex flex-col justify-end gap-8 max-w-2xl h-full"
                >

                    {/* Team Members */}
                    <div className="flex gap-4">
                        {teamMembers.map((member, index) => (
                            <div
                                key={index}
                                className="relative overflow-hidden w-[50%] border border-white/20 shadow-2xl"
                            >
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover grayscale"
                                    loading="lazy"
                                />
                                <div
                                    className="
                                        absolute bottom-0 left-0 right-0 
                                        bg-black/30 backdrop-blur-xs 
                                        p-4 text-center text-[0.6rem] md:text-[0.8rem]
                                        flex flex-row justify-between items-center
                                        mix-blend-difference
                                    "
                                >
                                    <p className="text-white font-medium">{member.name}</p>
                                    <p className="text-gray-400 ">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Title */}
                    <div className="explorers-title">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                            The Explorers<br />
                            Behind The Stars
                        </h2>
                    </div>

                    {/* Description */}
                    <p className="text-white md:text-sm font-regular max-w-lg">
                        Designers, developers, strategists and builders working together to turn ideas into real products.
                    </p>
                </div>

                {/* Gallery Container with Glass Background */}
                <div
                    ref={explorersRightRef}
                    className="
                        hidden md:flex flex-col items-center justify-center 
                        bg-black/40 backdrop-blur-xl rounded-md p-4 
                        border border-white/30 shadow-2xl
                    "
                >
                    {/* Gallery Header */}
                    <div
                        onClick={() => console.log('Gallery clicked')}
                        className="
                            group
                            w-full
                            pointer-events-auto cursor-pointer
                            flex items-center justify-center gap-2 
                            text-white mb-4 pb-3 border-b border-white/10
                        "
                    >
                        <span className="text-sm font-medium">Gallery</span>
                        <svg
                            className="w-4 h-4 group-hover:scale-110 transition-transform duration-200"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                        </svg>
                    </div>

                    {/* Gallery Images */}
                    <div className="flex flex-col gap-4 w-full">
                        {galleryImages.map((image, index) => (
                            <div key={index} className="gallery-image">
                                {/* Asymmetric border-radius: top-left top-right bottom-right bottom-left */}
                                <div
                                    className="w-36 h-28 overflow-hidden border-2 border-white/20 shadow-lg"
                                    style={{
                                        borderRadius: index % 2 === 0
                                            ? '1rem 1rem 5rem 1rem'   // Even: organic shape 1
                                            : '1rem 1rem 5rem 1rem'   // Odd: organic shape 2 (alternating)
                                    }}
                                >
                                    <img
                                        src={image}
                                        alt={`Gallery ${index + 1}`}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Button - Positioned at bottom center on the black curve */}
            <div className="flex justify-center w-full max-w-4xl mx-auto z-20">
                <button
                    className="
                        pointer-events-auto cursor-pointer
                        px-6 py-3 
                        bg-transparent 
                        border border-white/30 
                        text-white 
                        rounded-full 
                        hover:bg-white/10 
                        transition-all 
                        flex items-center gap-2 
                        group 
                        backdrop-blur-sm
                    "
                >
                    More about the explorers
                    <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                </button>
            </div>
        </section>
    );
};

export default memo(ExplorersSection);
