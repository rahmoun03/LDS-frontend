import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/IsolateHeader';
// import SubHeader from '../components/SubHeader';
import FinalCarousel from '../components/FinalCarousel';
import Footer from '../components/Footer';
import Background from '@/components/Background';
// import { Button } from "@/components/ui/button"
import Hero from '../components/shared/Hero';
import HorizontalScroll from '../components/shared/HorizontalScroll';
import QAhive from '../components/shared/QAhive';
import AnimatedSVGOnScroll from '../components/shared/LineScroll';
import logo from '../../public/logo/HiveXperience.png'
import bg from '../../public/herosection/bg.jpg'
import { RecruterAndSeeker } from '../components/shared/RecruterAndSeeker';
import { Partners } from '../components/shared/Partners';
import { WhyHiveXperience } from '../components/shared/WhyHiveXperience';
import HowitWorks from '../components/shared/HowItWork';
import { CallToAction } from '../components/shared/CallToAction';
import Layout from './layout';
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Clone } from "@react-three/drei";
import { Suspense } from "react";
import { Group, Mesh } from "three";
// import FooterLanding from './FooterLanding';




const HiveXprience = () => {
  // const heroRef = useRef(null);

  return (
    <Layout>
      <Hero />
      <HorizontalScroll />
      <QAhive />
      {/* <FooterLanding /> */}
      {/* <HowitWorks />
      <RecruterAndSeeker />
      <Partners />
      <WhyHiveXperience />
      <CallToAction /> */}
    </Layout>
  )
}

export default HiveXprience;