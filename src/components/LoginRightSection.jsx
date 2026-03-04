import React, { useState, useEffect, useRef, useCallback } from 'react';
import Lottie from "lottie-react";
import animationData from "../../public/lottie/boolbs.json";

const LoginRightSection = ({ data }) => {
  return (
    <div className="hidden lg:flex relative w-1/2 h-full items-center justify-center   overflow-hidden z-10">
      <div className=" flex items-center justify-center">
        <Lottie
          animationData={animationData}
          loop={true}
 
          className="scale-animation"
        />
      </div>
    </div>
  );
};

export default LoginRightSection;