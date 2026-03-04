export default function SoundButton({ isOn, onToggle }) {

  return (
    <div className="flex items-center justify-center ">
      <button
        onClick={onToggle}
        className="relative group  bg-gray-900/100  rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        aria-label={isOn ? "Mute sound" : "Unmute sound"}
      >
        <div className="flex items-center justify-center gap-1 m-4 h-6">
          {/* First Line/Dot */}
          <div
            className={`bg-white rounded-full transition-all duration-500 ${
              isOn
                ? 'w-1.5 h-6 animate-pulse-slow'
                : 'w-1.5 h-1.5'
            }`}
            style={{
              animationDelay: '0ms',
              animationDuration: isOn ? '1.2s' : '0s'
            }}
          />
          
          {/* Second Line/Dot */}
          <div
            className={`bg-white rounded-full transition-all duration-500 ${
              isOn
                ? 'w-1.5 h-7 animate-pulse-slow'
                : 'w-1.5 h-1.5'
            }`}
            style={{
              animationDelay: '200ms',
              animationDuration: isOn ? '1.2s' : '0s'
            }}
          />
          
          {/* Third Line/Dot */}
          <div
            className={`bg-white rounded-full transition-all duration-500 ${
              isOn
                ? 'w-1.5 h-6 animate-pulse-slow'
                : 'w-1.5 h-1.5'
            }`}
            style={{
              animationDelay: '400ms',
              animationDuration: isOn ? '1.2s' : '0s'
            }}
          />
        </div>
        
        {/* Status text */}
        {/* <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="text-white text-sm font-medium">
            {isOn ? 'Sound On' : 'Sound Off'}
          </span>
        </div> */}
      </button>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% {
            transform: scaleY(1);
            opacity: 1;
          }
          50% {
            transform: scaleY(0.6);
            opacity: 0.7;
          }
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 1.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}