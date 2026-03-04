import React from 'react';

const Section = ({ title, bgColor, animation }) => {
  return (
    <section
      className={`h-screen flex items-center justify-center ${bgColor} text-white`}
      data-aos={animation}
    >
      <h1 className="text-5xl font-bold">{title}</h1>
    </section>
  );
};

export default Section;
