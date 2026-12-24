'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
import Image from 'next/image'

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [imgLoaded, setImgLoaded] = useState(false)
  const spanRefs = useRef<HTMLSpanElement[]>([])

  const headingText = 'BRAND  DESIGNER'

  // Split heading into words, then letters
    const splitTextToSpans = () => {
    spanRefs.current = []
    return headingText.split(' ').map((word, wIdx) => (
        <span key={wIdx} className="inline-block sm:mr-0 md:mr-4 break-break-words">
        {word.split('').map((char, idx) => (
            <span
            key={idx}
            className="inline-block"
            ref={(el) => {
                if (el) spanRefs.current.push(el)
                // return void explicitly to satisfy TS
            }}
            >
            {char}
            </span>
        ))}
        </span>
    ))
    }

  useEffect(() => {
    if (!imgLoaded) return
    const el = heroRef.current
    if (!el) return

    gsap.defaults({ overwrite: "auto" })

    const tl = gsap.timeline()
    tl.from(spanRefs.current, {
      x: 60,
      opacity: 0,
      stagger: 0.08, // slower stagger for smoother animation
      duration: 1,    // longer duration
      ease: 'power3.out',
    })
    .from(
      imgRef.current,
      {
        x: -30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      },
      '-=0.7'
    )

    // parallax
    gsap.to(imgRef.current, {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', scrub: 0.5 },
    })

    gsap.to(".hero-arrow", {
      y: 10,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
      ease: "power1.inOut",
    })

    // gsap.set(".hero-span", {
    //   scaleX: 1.9, 
    //   scaleY: 0.60,
    //   transformOrigin: "top left",
    // })

    // Hover animations for side spans
    const heroSpans = Array.from(
      document.querySelectorAll('.hero-span')
    ) as HTMLSpanElement[]
    heroSpans.forEach((span) => {
      const enter = () =>
            gsap.to(span, {
            // scaleX: 1.9, 
            // scaleY: 0.60,
            rotation: 2,
            color: '#6fed53',
            duration: 0.4,
            ease: 'power2.out',
            })
      const leave = () =>
              gsap.to(span, {
              // scaleX: 1.9, 
              // scaleY: 0.60,
              rotation: 0,
              color: '#000',
              duration: 0.4,
              ease: 'power2.out',
              })
      span.addEventListener('mouseenter', enter)
      span.addEventListener('mouseleave', leave)
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
      heroSpans.forEach((span) => {
        span.replaceWith(span.cloneNode(true))
      })
    }
  }, [imgLoaded])

  return (
    <section ref={heroRef} className="relative min-h-[100svh] lg:min-h-[110vh] xl:h-screen 2xl:h-screen 3.5xl:h-screen 3xl:h-screen overflow-hidden">
      <div className="flex flex-col items-center h-full justify-center">
        <div className="w-full text-center mt-0 md:mt-5">
          <div className="hero-strip p-6">
            <h1 className="text-[5rem] sm:text-8xl md:text-[9rem] lg:text-[8rem] xl:text-[10rem] 2xl:text-[10rem] 3.5xl:text-[11rem] 3xl:text-[13rem] font-anton text-slate-900 leading-none">
              {splitTextToSpans()}
            </h1>
          </div>
        </div>

        <div className="relative z-20 mx-4 rounded-2xl bg-white/95 px-4 py-5 text-center shadow-xl sm:mx-0 sm:rounded-none sm:bg-transparent sm:px-5 sm:pt-6 sm:pb-2 sm:shadow-none">
          <p className="mx-auto max-w-2xl text-base sm:text-xl md:text-2xl font-medium text-slate-900">
            Strategy-first branding for small brands — identity, packaging aur social, Pen, Maharashtra se.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href="https://ig.me/m/loopxstudio" target="_blank" rel="noopener noreferrer" className="rounded bg-black px-6 py-3 font-anton tracking-wide text-white transition-all duration-300 hover:bg-[#6fed53] hover:text-black hover:scale-105 hover:shadow-xl">
              Free Brand Check lo
            </a>
            <a href="https://wa.me/917558510923?text=Hi%20Prajot%2C%20mujhe%20apne%20brand%20ke%20liye%20free%20Brand%20Check%20chahiye" target="_blank" rel="noopener noreferrer" className="rounded border-2 border-black bg-white/80 px-6 py-3 font-anton tracking-wide text-black transition-all duration-300 hover:bg-[#6fed53] hover:scale-105 hover:shadow-xl">
              WhatsApp par baat karo
            </a>
          </div>
        </div>

        <div className="relative w-full md:w-full lg:w-[75%] xl:w-1/2 flex justify-center flex-1">
          <Image
            src="/assets/Arrow.png"
            alt="arrow"
            width={120}
            height={120}
            className="
              absolute
              left-10 sm:left-10 md:left-10 lg:left-12 xl:left-0 2xl:left-10 3xl:left-10
              top-6 sm:top-40 md:top-35 lg:top-40 xl:top-35 2xl:top-35 3xl:top-50
              w-[100px] sm:w-[100px] md:w-[200px]
              h-auto
              rotate-[-20deg]
              pointer-events-none
            "
          />

          <Image
            src="/assets/Arrow 1_.png"
            alt="arrow"
            width={120}
            height={120}
            className="
              absolute
              right-6 sm:right-10 md:right-16 lg:right-14 xl:right-1 2xl:right-10 3xl:right-23
              top-10 sm:top-40 md:top-28 lg:top-30 xl:top-28 2xl:top-28 3xl:top-35
              w-20 sm:w-[100px] md:w-[150px]
              h-auto
              rotate-[-10deg]
              sm:rotate-1
              pointer-events-none
            "
          />

          <Image
            ref={imgRef}
            src="/assets/prajyot.png"
            alt="LoopxStudio Hero"
            width={600}
            height={900}
            loading="eager"
            className="
            object-cover 
            absolute 
            -bottom-3
            sm:-bottom-2
            md:-bottom-2
            lg:-bottom-2
            xl:-bottom-2
            -left-2
            sm:left-11
            md:left-0 
            w-full 
            h-[85vh] 
            sm:h-[500px] 
            md:h-[900px]
            lg:h-[700px]
            xl:h-[800px]
            2xl:h-[850px]
            3.5xl:h-[930px]
            3xl:h-[1080px]
            "
            onLoad={() => setImgLoaded(true)}
          />
          <span className="
            hero-arrow
            absolute left-6 sm:left-8 md:-left-[50px] lg:left-2 xl:-left-[100px] 2xl:-left-[50px] 3xl:-left-30
            top-20 sm:top-60 md:top-40 lg:top-70 xl:top-60 2xl:top-60 3xl:top-80
            text-[10px] sm:text-[16px] md:text-[30px] lg:text-[25px] xl:text-[30px] 2xl:text-[30px] 3xl:text-[40px]
            cursor-pointer hero-span

            font-[MyCustomFont]
            tracking-[0.01em]
            leading-[0.85]"
          >
            <span className="block">Visual</span>
            <span className="block">Storyteller</span>
          </span>
            <span className="
            hero-arrow
            absolute right-2 sm:-right-6 md:-right-16 lg:right-4 xl:-right-30 2xl:-right-20 3xl:-right-16 
            top-6 sm:top-20
            text-[10px] sm:text-[16px] md:text-[30px] lg:text-[25px] xl:text-[30px] 2xl:text-[30px] 3xl:text-[40px]
            cursor-pointer hero-span

            font-[MyCustomFont]
            tracking-[0.01em]
            leading-[0.85]"
            >
              <span className="block">Brand</span>
              <span className="block">Strategist</span>
            </span>
        </div>
      </div>
    </section>
  )
}
