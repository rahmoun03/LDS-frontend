import React from 'react';

const HiveBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-[#f0f8ff] overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {/* Hexagon Grid */}
        <div className="grid grid-cols-12 gap-4 p-4">
          <div className="col-span-2">
            <div className="aspect-[1.15] bg-blue-400 clip-hexagon"></div>
          </div>
          <div className="col-span-2">
            <div className="aspect-[1.15] bg-blue-400 clip-hexagon"></div>
          </div>
          <div className="col-span-2">
            <div className="aspect-[1.15] bg-blue-400 clip-hexagon"></div>
          </div>
          <div className="col-span-2">
            <div className="aspect-[1.15] bg-blue-400 clip-hexagon"></div>
          </div>
          <div className="col-span-2">
            <div className="aspect-[1.15] bg-blue-400 clip-hexagon"></div>
          </div>
          <div className="col-span-2">
            <div className="aspect-[1.15] bg-blue-400 clip-hexagon"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HiveBackground; 