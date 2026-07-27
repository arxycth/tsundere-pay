"use client"

import Image from "next/image"
import { TsundereEmotion } from "./types"
import { tsundereDialogues } from "./dialogues" // Import dialognya

interface AvatarProps {
  emotion: TsundereEmotion
  dialogue: string
  // Tambahkan props opsional untuk mengubah state dari luar jika diperlukan
  onPoke?: (newEmotion: TsundereEmotion, newDialogue: string) => void 
}

export function TsundereAvatar({ emotion, dialogue, onPoke }: AvatarProps) {
  const getImageSrc = () => {
    switch (emotion) {
      case "Neutral": return "/assets/Char_Emotion_Neutral_00224.png"
      case "Angry": return "/assets/Char_Emotion_Angry_00243.png"
      case "Annoyed": return "/assets/Char_Emotion_Annoyed_00107.png"
      case "Embarrassed": return "/assets/Char_Emotion_Embarrassed_00108.png"
      case "Happy": return "/assets/Char_Emotion_Happy_00107.png"
      case "Playful": return "/assets/Char_Emotion_Playful_00107.png"
      case "Sad": return "/assets/Char_Emotion_Sad_00107.png"
      case "Smug": return "/assets/Char_Emotion_Smug_00205.png"
      case "Surprised": return "/assets/Char_Emotion_Surprised_00107.png"
      case "processing": return "/assets/Char_Emotion_Surprised_00107.png"
      case "success": return "/assets/Char_Emotion_Happy_00107.png"
      default: return "/assets/Char_Emotion_Neutral_00224.png"
    }
  }

const handleAvatarClick = () => {
    if (onPoke) {
      // 1. Ekstrak objek kembaliannya
      const { text, emotion } = tsundereDialogues.avatarClick()
      
      // 2. Passing emosi yang terpilih secara dinamis (bisa Embarrassed, Angry, dll) dan teksnya
      onPoke(emotion, text)
    }
  }

  return (
    <div className="w-full text-center space-y-4">
      <div 
        className="relative mx-auto h-56 w-56 transition-transform duration-300 hover:scale-105 lg:h-64 lg:w-64 cursor-pointer active:scale-95"
        onClick={handleAvatarClick} // Event klik ditambahkan di sini
        title="Poke Tsundere-chan"
      >
        <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl" />
        <Image
          src={getImageSrc()}
          alt={`Tsundere ${emotion}`}
          fill
          className="relative z-10 object-contain drop-shadow-2xl select-none"
          priority
          draggable={false} // Mencegah gambar terseret saat diklik
        />
      </div>

      <div className="rounded-2xl border bg-muted/70 p-4 text-left shadow-inner backdrop-blur">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold text-primary">Tsundere-chan</p>
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
            {emotion}
          </span>
        </div>
        <p className="text-sm italic leading-relaxed">{dialogue}</p>
      </div>
    </div>
  )
}