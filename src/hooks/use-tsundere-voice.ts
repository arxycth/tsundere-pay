import { useRef, useCallback } from "react"
import type { TsundereEmotion } from "../components/tsundere/types"

export function useTsundereVoice() {
  const currentAudioRef = useRef<HTMLAudioElement | null>(null)

  const playVoice = useCallback((emotion: TsundereEmotion, specificAudioFile?: string) => {
    if (currentAudioRef.current) {
      currentAudioRef.current.pause()
      currentAudioRef.current.currentTime = 0
    }

    const gruntMap: Record<TsundereEmotion, string> = {
      Neutral: "/sounds/neutral.wav",
      Angry: "/sounds/angry.wav",
      Annoyed: "/sounds/annoyed.wav",
      Embarrassed: "/sounds/embarrassed.wav",
      Happy: "/sounds/happy.wav",
      Playful: "/sounds/playful.wav",
      Sad: "/sounds/sad.wav",
      Smug: "/sounds/smug.wav",
      Surprised: "/sounds/surprised.wav",
      processing: "/sounds/processing.wav",
      success: "/sounds/success.wav",
    }

    // 3. Tentukan path audio akhir (Otomatis arahkan ke folder dub/)
    const audioPath = specificAudioFile 
      ? `/sounds/dub/${specificAudioFile}`  // <-- Berubah di sini!
      : gruntMap[emotion]

    if (audioPath) {
      const audio = new Audio(audioPath)
      audio.volume = 0.5 
      currentAudioRef.current = audio
      
      audio.play().catch((err) => {
        console.warn("Menunggu interaksi user sebelum memutar suara:", err.message)
      })
    }
  }, [])

  return { playVoice }
}