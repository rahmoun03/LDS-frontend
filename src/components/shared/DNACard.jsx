import React from 'react';


function DNACard({ number, title, description }) {
    return (
        <div
            className="backdrop-blur-xl bg-white/10 
            rounded-[clamp(1.5rem,2vw,2.5rem)] p-[clamp(1rem,2.5vw,2rem)] 
            border border-black/10 shadow-[0_0.5rem_2rem_0_rgba(31,38,135,0.15)] transition-all duration-300 hover:shadow-[0_0.5rem_2rem_0_rgba(31,38,135,0.25)] hover:bg-white/15 relative overflow-hidden flex flex-col justify-between"
            style={{
                width: 'clamp(280px, 42vw, 650px)',
                minHeight: 'clamp(180px, 35vh, 280px)',
            }}
        >
            {/* Glassmorphism overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>

            {/* Large Number Background - Aggressively scaled */}
            <div
                className="absolute bottom-[-5%] sm:bottom-auto top-auto sm:top-[12%] left-[-4%] sm:left-[-2%] font-bold 
                leading-none select-none pointer-events-none"
                style={{
                    fontSize: 'clamp(100px, 18vw, 220px)',
                    background: 'linear-gradient(180deg, #F97316 0%, #FDBA74 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    opacity: 0.85,
                }}
            >
                {number}
            </div>

            {/* Content Container */}
            <div className="relative z-10 flex flex-col h-full justify-between">
                {/* Title - Fully fluid text */}
                <h2 className="font-bold text-gray-900 uppercase tracking-tight mb-[clamp(0.5rem,2vw,1.5rem)] drop-shadow-sm"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 1.8rem)' }}
                >
                    {title}
                </h2>

                {/* Description - Fully fluid text */}
                <div className="ml-auto w-40 text-left">
                    <p className="text-gray-800 font-medium leading-[1.4] drop-shadow-sm"
                        style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.95rem)' }}
                    >
                        {description}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default DNACard;
