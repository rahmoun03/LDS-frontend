import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import heroBg from '../../assets/hive/lds-bg.png';
import cloudSmall from '../../assets/hive/cloud01.png';
import cloudLarge from '../../assets/hive/cloud00.png';
import { brand } from '../../constants/brand';
import { useNavigate } from 'react-router-dom';


const Hero = ({ isSplash = false }) => {
  const navigate = useNavigate();
  const cloudRefLarge = useRef(null);
  const cloudRefSmall = useRef(null);
  const cloudRefSmall00 = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {

    const tl = gsap.timeline();

    tl.fromTo(
      heroRef.current,
      { scale: 1.2 },
      { scale: 1, duration: 2, ease: "power3.out" }
    );

    // clouds يدخلوا قبل ما zoom يسالي
    tl.fromTo(
      cloudRefLarge.current,
      { x: 400, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power1.inOut" },
      "-=1.5"
    );

    tl.fromTo(
      cloudRefSmall.current,
      { x: 400, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power1.inOut" },
      "<"
    );

    tl.fromTo(
      cloudRefSmall00.current,
      { x: -400, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power1.inOut" },
      "<"
    );

    // النصوص
    tl.fromTo(
      ".title-hero",
      { opacity: 0, y: 100 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.8"
    );

    tl.fromTo(
      ".subtitle-hero",
      { opacity: 0, y: 100 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.6"
    );

    tl.fromTo(
      ".buttons-hero",
      { opacity: 0, y: 100 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.4"
    );


  }, []);

  return (
    <section ref={heroRef} className={`bg-white overflow-hidden ${isSplash ? 'h-screen w-screen' : 'px-2 sm:px-4 lg:px-8 py-2'}`}>
      <div className={`relative ${isSplash ? 'h-full' : 'h-[70vh] sm:h-[80vh] lg:h-screen'} w-full`}>
        {/* Hero Image Container with Rounded Corners */}
        <div
          className={`relative overflow-hidden ${isSplash ? 'h-full w-full' : 'h-full rounded-xl sm:rounded-2xl lg:rounded-3xl'}`}
        >
          {/* Sky/Clouds Background Image */}
          <img
            src={heroBg}
            alt="Hero Background"
            className={`w-full object-cover h-full will-change-transform pointer-events-none`}
          />

          {/* Hero Content - Text & Buttons */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 z-10 ">
            {/* Title */}
            <h1
              className="title-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white drop-shadow-lg tracking-wide italic leading-tight"
            >
              YOUR PROJECTS ARE NECTAR
            </h1>

            {/* Subtitle */}
            <p
              className="subtitle-hero mt-3 sm:mt-4 text-xs sm:text-sm md:text-base lg:text-lg text-white/90 max-w-xs sm:max-w-md md:max-w-2xl px-2"
            >
              Our bees are digital resources trained to transform it into value,
              <br className="hidden sm:block" />
              <span className="sm:inline"> </span>without noise, without leaks
            </p>

            {/* Buttons */}
            <div
              className="buttons-hero mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0 "
            >
              <button
                onClick={() => navigate('/hive/login')}
                className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-white text-sm sm:text-base font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-xl text-center"
                style={{ backgroundColor: brand.primary.base }}
              >
                Order a Profile
              </button>
              <button
                onClick={() => navigate('/hive/careers')}
                className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-white text-sm sm:text-base font-semibold transition-all hover:scale-105 hover:shadow-lg text-center"
                style={{ color: brand.primary.base }}
              >
                Apply Now
              </button>
            </div>
          </div>

          {/* Clouds - Responsive positioning */}
          <div ref={cloudRefLarge} className="absolute top-10 sm:top-20 lg:top-30 right-10 sm:right-40 lg:right-70 w-[150px] sm:w-[250px] lg:w-auto">
            <img src={cloudLarge} alt="Cloud" className="w-full" />
          </div>
          <div ref={cloudRefSmall} className="absolute bottom-0 left-[60%] sm:left-[70%] w-[150px] sm:w-[250px] md:w-[400px] lg:w-[700px]">
            <img src={cloudSmall} alt="Cloud" className="w-full" />
          </div>
          <div ref={cloudRefSmall00} className="absolute bottom-0 left-[0%] w-[150px] sm:w-[250px] md:w-[400px] lg:w-[700px]">
            <img src={cloudSmall} alt="Cloud" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;