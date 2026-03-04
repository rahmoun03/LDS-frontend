import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import glow1 from '../../../public/herosection/glow1.png';
import glow2 from '../../../public/herosection/glow2.png';
import glow3 from '../../../public/herosection/glow3.png';
import Seeker0 from '../../../public/herosection/seekr/seeker00.png';
import Seeker1 from '../../../public/herosection/seekr/seeker01.png';
import Seeker2 from '../../../public/herosection/seekr/seeker02.png';
import Seeker3 from '../../../public/herosection/seekr/seeker03.png';
import Seeker4 from '../../../public/herosection/seekr/seeker04.png';


gsap.registerPlugin(ScrollTrigger);

// Data for the 3-step Recruiter process
const ClientsData = [
  {
    number: "1",
    title: "Create Job Post",
    description: "Easily create and publish job listings to attract top-tier candidates.",
    img: glow1
  },
  {
    number: "2",
    title: "AI Matching",
    description: "Our smart algorithm instantly matches your job with qualified talent.",
    img: glow2
  },
  {
    number: "3",
    title: "Interview & Hire",
    description: "Streamline your interview process and hire the perfect fit with confidence.",
    img: glow3
  }
];

// Data for the 5-step Seeker process
const SeekersData = [
  {
    number: "1",
    title: "Upload Your CV",
    description: "Get started in minutes by uploading your resume. We'll parse it automatically.",
    img: Seeker0
  },
  {
    number: "2",
    title: "Smart Matching by AI",
    description: "Our AI analyzes your skills and experience to find the best job matches for you.",
    img: Seeker1
  },
  {
    number: "3",
    title: "Apply in One Click",
    description: "Apply to your matched jobs effortlessly with a single click. No more lengthy forms.",
    img: Seeker2
  },
  {
    number: "4",
    title: "Schedule Interviews",
    description: "Easily coordinate and schedule interviews with potential employers through our platform.",
    img: Seeker3
  },
  {
    number: "5",
    title: "Get Hired",
    description: "Ace your interviews and land your dream job. Your next career move starts here.",
    img: Seeker4
  }
];

// SVG path definitions for each process
const svgPathData = {
  recruiters: {
    viewBox: "0 0 5688 107",
    d: "M24 19.6901C200.078 32.9372 1082.55 81.8133 1900.33 59.0365C2797.23 34.0562 3052.6 -0.93648 4009.6 5.85898C4915.67 12.2928 5221.97 19.6901 5664 52.6024"
  },
  seekers: {
    viewBox: "0 0 9000 107",
    d: "M24 53.5C333 80.1667 1726.6 114.9 2869 53.5C4011.4 -8.89999 4403.4 17.1 5664 53.5C6924.6 89.9 7983 23.5 8976 53.5"
  }
}

const ProcessCard = React.forwardRef(({ title, description, number, img }, ref) => {
  return (
    <div
      ref={ref}
      className="flex flex-row p-5 bg-white rounded-2xl gap-4 shadow-lg "
    >
      <div className='h-full w-1/3'>
        <img
          src={img}
          alt={`Illustration for ${title}`}
          className="w-[] h-[50] object-contain mb-4"
        />
      </div>
      <div className="flex items-center justify-end h-full w-2/3">
        <div className="flex items-center justify-between w-full">
          <div className="flex-grow">
            <h3 className="text-xl font-extrabold text-gray-900 leading-tight">
              {title}
            </h3>
            <p className="mt-4 text-sm text-gray-600 max-w-sm">
              {description}
            </p>
          </div>
          <div className="flex items-center gap-4 pl-8">
            <div className="w-4 h-4 bg-primary-500"></div>
            <div className="text-9xl font-extrabold text-primary-500 tracking-tighter">
              {number}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

ProcessCard.displayName = 'ProcessCard';

const AnimatedSVGOnScroll = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const boxesRef = useRef([]);
  const btnAnimateRef = useRef(null);
  const btnClientsRef = useRef(null);
  const btnSeekersRef = useRef(null);

  const [activeProcess, setActiveProcess] = useState('recruiters');

  const currentData = activeProcess === 'seekers' ? SeekersData : ClientsData;
  const currentPath = activeProcess === 'seekers' ? svgPathData.seekers : svgPathData.recruiters;

  useGSAP(() => {
    const boxes = boxesRef.current.filter(Boolean);
    const container = containerRef.current;
    const section = sectionRef.current;
    const path = pathRef.current;

    if (!boxes.length || !container || !section || !path) return;

    const numCards = currentData.length;
    const sectionWidth = section.offsetWidth;
    const boxWidth = Math.min(sectionWidth * 0.8, 450);
    const totalWidth = sectionWidth * numCards;

    gsap.set(container, { width: totalWidth });

    const pathLength = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength
    });

    const viewBox = path.ownerSVGElement.viewBox.baseVal;

    const positionPercentages = Array.from({ length: numCards }, (_, i) => {
      if (numCards <= 1) return 0.5;
      const padding = 0.1;
      return padding + (i / (numCards - 1)) * (1 - padding * 2);
    });

    boxes.forEach((box, i) => {
      const point = path.getPointAtLength(pathLength * positionPercentages[i]);
      let xPercent = (point.x / viewBox.width) * 100;
      let yPercent = (point.y / viewBox.height) * 100;

      // Apply a manual Y-offset for specific cards
      if (activeProcess === 'recruiters') {
        if (i === 0) { // Card 2 (index 1)
          yPercent += -10;
        }
        if (i === 1) { // Card 2 (index 1)
          yPercent += 15;
          // xPercent += -1; // Nudge right by 10%
        }
        if (i === 2) { // Card 3 (index 2)
          yPercent += 35;
        }
      } else if (activeProcess === 'seekers') {
        if (i === 0) { 
          yPercent += -45;
          xPercent += -4; // Nudge right by 10%
          
          // xPercent += 10; // Nudge right by 10%
        }
        if (i === 2) { // Card 3 (index 2)
          yPercent += 30; // Nudge down by 30%. Adjust as needed.
        }
      }

      gsap.set(box, {
        position: 'absolute',
        left: `${xPercent}%`,
        top: `${yPercent}%`,
        xPercent: -50,
        yPercent: -50,
        width: boxWidth,
      });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        start: "top top", // << CHANGE #2: Animation now starts when the section hits the top of the viewport
        end: () => `+=${totalWidth - sectionWidth}`,
        invalidateOnRefresh: true,
      }
    });

    tl.to(container, { x: () => -(totalWidth - sectionWidth), ease: "none" })
      .to(path, { strokeDashoffset: 0, ease: "none" }, 0);

  }, { dependencies: [activeProcess], scope: sectionRef, revertOnUpdate: true });


  const handleSwitch = (process) => {
    if (process === activeProcess) return;
    setActiveProcess(process);

    const isClients = process === 'recruiters';
    gsap.to(btnAnimateRef.current, {
      x: isClients ? "0%" : "100%",
      duration: 0.5,
      ease: "power2.inOut",
    });
    gsap.to(btnClientsRef.current, {
      color: isClients ? "#FFF" : "#FF5500",
      duration: 0.5
    });
    gsap.to(btnSeekersRef.current, {
      color: isClients ? "#FF5500" : "#FFF",
      duration: 0.5
    });
  };

  useGSAP(() => {
    gsap.set(btnClientsRef.current, { color: "#FFF" });
    gsap.set(btnSeekersRef.current, { color: "#FF5500" });
  }, []);

  return (
    <div className="min-h-screen bg-white ">
      <div className="flex flex-col items-center justify-center overflow-hidden m-4">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-black">How It Works</h2>
          <p className="text-xl text-gray-400">
            Hivexperience connects top talent with the right opportunities. Start your journey now.
          </p>
        </div>

        <div className="relative flex w-64 flex-row items-center justify-center overflow-hidden border border-primary-500 rounded-lg">
          <div ref={btnAnimateRef} className='bg-primary-500 w-1/2 h-full rounded-md absolute top-0 left-0 z-10'></div>
          <button
            onClick={() => handleSwitch('recruiters')}
            className="px-6 py-3 w-1/2 rounded-md z-20 font-semibold"
            ref={btnClientsRef}
          >
            Clients
          </button>
          <button
            onClick={() => handleSwitch('seekers')}
            className="px-6 py-3 w-1/2 rounded-md z-20 font-semibold"
            ref={btnSeekersRef}
          >
            Seekers
          </button>
        </div>
      </div>

      <section ref={sectionRef} className="relative w-full min-h-screen overflow-hidden">
        <div ref={containerRef} className="relative h-full flex items-center">
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <svg
              width="100%"
              height="100%"
              viewBox={currentPath.viewBox}
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                ref={pathRef}
                d={currentPath.d}
                stroke="#FF5500"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {(() => { boxesRef.current = []; })()}
          {currentData.map((card, index) => (
            <ProcessCard
              key={`${activeProcess}-${index}`}
              ref={el => boxesRef.current[index] = el}
              {...card}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default AnimatedSVGOnScroll;