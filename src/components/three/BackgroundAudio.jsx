import { useEffect } from "react"
import * as THREE from "three"
import { useThree } from "@react-three/fiber"
import { useRef } from "react"
import { useSound } from "../contexts/SoundContext"

export default function BackgroundAudio({ url, play }) {
  const { camera, scene } = useThree()
  const soundRef = useRef();
  const { volume } = useSound();

  useEffect(() => {
    const listener = new THREE.AudioListener()
    camera.add(listener)

    const sound = new THREE.Audio(listener)
    soundRef.current = sound;
    const audioLoader = new THREE.AudioLoader()

    audioLoader.load(url, (buffer) => {
      sound.setBuffer(buffer)
      sound.setLoop(true)
      sound.setVolume(volume)
      if (play) sound.play()
    })
    scene.add(sound)

    return () => {
      if (sound.isPlaying) sound.stop()
      scene.remove(sound)
      camera.remove(listener)
    }
  }, [url, play])
  
  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.setVolume(volume)
    }
    console.log("Volume changed in BackgroundAudio:", volume)
  }, [volume])

  return null
}
