import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { useLocation } from 'react-router-dom'; // ✅ Add this import

// Brand tokens
import { brand } from "@/constants/brand";

const Stepper = () => {
  const location = useLocation(); // ✅ Add this
  const [currentStipper, setCurrentStipper] = useState(1);
  
  const steps = [
    { number: 1, label: 'Upload Resume' },
    { number: 2, label: 'Review Info' },
    { number: 3, label: 'Complete Profile' },
  ];

  const getCurrentStep = () => {
    const stored = parseInt(localStorage.getItem('currentStipper'), 10);
    return isNaN(stored) ? 1 : stored;
  };

  // ✅ Initial load
  useEffect(() => {
    const stored = getCurrentStep();
    console.log('Initial stepper value:', stored);
    setCurrentStipper(stored);
  }, []);

  // ✅ Listen for route changes
  useEffect(() => {
    const stored = getCurrentStep();
    console.log('Route changed, updating stepper to:', stored);
    setCurrentStipper(stored);
  }, [location.pathname]);

  // ✅ Listen for localStorage changes (in case another tab/component updates it)
  useEffect(() => {
    const handleStorageChange = () => {
      const stored = getCurrentStep();
      console.log('localStorage changed, updating stepper to:', stored);
      setCurrentStipper(stored);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="flex items-center justify-center mb-8 px-4">
      <div className="flex items-center w-full max-w-4xl">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            {/* Step Circle & Label */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-center justify-center flex-1">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-md transition-all duration-300"
                style={{
                  backgroundColor: step.number <= currentStipper ? brand.primary.base : brand.gray[400],
                }}
              >
                {step.number < currentStipper ? <Check size={24} /> : step.number}
              </div>
              <span
                className="text-center text-xs sm:text-sm font-semibold transition-colors duration-300"
                style={{
                  color: step.number <= currentStipper ? brand.primary.base : brand.gray[500],
                }}
              >
                {step.label}
              </span>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className="flex-1 h-1 rounded-full mx-2 sm:mx-4 relative overflow-hidden"
                style={{ backgroundColor: brand.gray[300] }}
              >
                <div
                  className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
                  style={{
                    width: step.number < currentStipper ? '100%' : step.number === currentStipper ? '50%' : '0%',
                    backgroundColor: brand.primary.base,
                  }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Stepper;
