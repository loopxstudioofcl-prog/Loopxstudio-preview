'use client'
import Image from 'next/image'
import logo from '../../public/assets/Loopxstudio_Logo.png';

export default function Preloader() {
  return (
    <div
      id="preloader"
      className="fixed inset-0 z-50 flex items-center justify-center bg-lime-500"
    >
      <Image
        src={logo}
        alt="LoopxStudio"
        width={112}
        height={112}
        className="animate-pulse"
      />
    </div>
  )
}
