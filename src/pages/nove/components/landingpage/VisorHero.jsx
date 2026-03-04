import React, { forwardRef } from 'react';
import { useNavigate } from 'react-router-dom';

const VisorHero = forwardRef((props, ref) => {
    const navigate = useNavigate();

    return (
        <div
            ref={ref}
            className="absolute top-[26%] left-[45%] transform -translate-x-1/2 -translate-y-1/2 w-[50%] h-[25%] overflow-hidden z-0"
            style={{
                borderRadius: '50%' // Start round to match helmet
            }}
        >
            {/* Video Background in Visor */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover scale-150" // Slight zoom on video to fill visor curves
            >
                <source src='/video/LoopNove.webm' type="video/webm" />
            </video>

            {/* Visor Content - Optimized for the Helmet View */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center p-[2px]">
                {/* 
                    Note: We use small percentages/units here because this entire component 
                    is physically small inside the SVG, even if zoomed. 
                 */}
                {/* <h1 className="text-[4px] md:text-[6px] font-bold text-white leading-tight drop-shadow-md mb-[2px]">
                    IN THE CHAOS<br />WE SEE PATTERNS
                </h1> */}

                {/* <div className="flex gap-[2px] mt-[1px]">
                    <button
                        onClick={() => navigate('/nove/submit-project')}
                        className="bg-white text-black px-[3px] py-[0.5px] rounded-[1px] font-bold text-[2px] hover:bg-gray-200"
                    >
                        Launch
                    </button>
                    <button
                        onClick={() => navigate('/nove/offers')}
                        className="border border-white/50 text-white px-[3px] py-[0.5px] rounded-[1px] font-bold text-[2px] hover:bg-white/10"
                    >
                        Apply
                    </button>
                </div> */}
            </div>
        </div>
    );
});

export default VisorHero;
