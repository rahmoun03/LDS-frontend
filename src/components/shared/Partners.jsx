import React, { useEffect ,useRef,useState} from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
// import Hero from '../components/shared/Hero';
import logo from '../../../public/logo/HiveXperience.png'


const InfiniteLogoMarquee = () => {
  const marqueeRef = useRef(null);
  const logos = [
    logo, logo, logo, logo, logo,
    logo, logo, logo // Add your logo paths
  ];

  // Double the array for seamless looping
  const duplicatedLogos = [...logos, ...logos];

  useGSAP(() => {
    const marquee = marqueeRef.current;
    const items = gsap.utils.toArray('.marquee-item');
    const speed = 100; // pixels per second - adjust as needed

    // Calculate total width
    let totalWidth = 0;
    items.forEach(item => {
      totalWidth += item.offsetWidth;
    });

    // Create animation
    const tl = gsap.timeline({ repeat: -1 });
    tl.fromTo(marquee,
      { x: 0 },
      {
        x: -totalWidth / 2,
        duration: totalWidth / speed,
        ease: 'none'
      }
    );
  }, { scope: marqueeRef });

  return (
    <div className="relative w-full overflow-hidden py-8 bg-white">
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
      <div
        ref={marqueeRef}
        className="flex items-center whitespace-nowrap "
      >
        {duplicatedLogos.map((logo, index) => (
          <div
            key={`logo-${index}`}
            className="marquee-item inline-flex px-8 mx-4 hover:scale-105 transition-transform duration-300 ease-in-out "
          >
            <img
              src={logo}
              alt={`Partner Logo ${index}`}
              className="h-16 object-contain max-w-[180px]"
            />
          </div>
        ))}
      </div>
    </div>
  );
};


export const Partners = () => {
  return (
    <>
      <div className='flex flex-col items-center justify-center min-h-50 bg-white gap-8 p-0 md:p-16'>
        <h2 className='text-4xl font-bold text-[#1F325A]'>Our Partners</h2>
        {/* <FinalCarousel /> */}
        <InfiniteLogoMarquee />
        {/* <InfiniteLogoCarousel
          logos={[logo, logo, logo]}
          velocity={80}
          logoHeight={80}
          gap={40}
          pauseOnHover={true}
          className="py-8 bg-gray-50"
        /> */}
      </div>
    </>
  );
}