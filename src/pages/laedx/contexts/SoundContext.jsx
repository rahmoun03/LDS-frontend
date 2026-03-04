import { createContext, useContext, useState } from 'react';

const SoundContext = createContext();

export function SoundProvider({ children }) {
  const [volume, setVolume] = useState(0);

  const toggleSound = () => {
    console.log("Toggle sound from this value: ", volume);
    setVolume((v) => (v === 1 ? 0 : 1));
  };

  return (
    <SoundContext.Provider value={{ volume, setVolume, toggleSound }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}
