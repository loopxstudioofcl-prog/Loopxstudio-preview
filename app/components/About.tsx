"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useLenis } from "lenis/react"

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!titleRef.current) return

    const letters = titleRef.current.querySelectorAll(".letter")

    gsap.fromTo(
      letters,
      { 
        y: 120,
        opacity: 0,
        rotateX: 90,
        color: "#ffffff"
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        color: "#ffffff",
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        }
      }
    )
  }, [])

  const splitWord = (text: string) =>
    text.split("").map((letter, i) => (
      <span key={i} className="letter inline-block">
        {letter === " " ? "\u00A0" : letter}
      </span>
    ))

// const splitText = (text: string) =>
//   text.split("").map((ch, i) => (
//     <span key={i} className="char inline sm:inline-block">
//       {ch === " " ? (
//         <span className="inline-block w-2 sm:w-3"></span>
//       ) : (
//         ch
//       )}
//     </span>
//   ))

const splitText = (text: string) =>
  text.split(" ").map((word, wIdx) => (
    <span key={wIdx} className="inline-block mr-2">
      {word.split("").map((char, i) => (
        <span key={i} className="char inline-block">
          {char}
        </span>
      ))}
    </span>
  ))

 useEffect(() => {
  const textElements = gsap.utils.toArray<HTMLElement>(".about-me")

  textElements.forEach((text) => {
    const chars = text.querySelectorAll(".char")

    gsap.fromTo(
      chars,
      { color: "#888888" },
      {
        color: "black", 
        ease: "none",
        stagger: 0.04,
        scrollTrigger: {
          trigger: text,
          start: "center 80%",
          end: "center 30%",
          scrub: true,
        },
      }
    )
  })
}, [])

// useEffect(() => {
  // const buttons = document.querySelectorAll(".cta-btn")

  // buttons.forEach((btn) => {
    // const bg = btn.querySelector(".cta-bg") as HTMLElement
    // const letters = btn.querySelectorAll(".cta-letter")

    // const getDirection = (e: MouseEvent, el: Element) => {
    //   const rect = el.getBoundingClientRect()
    //   const x = e.clientX - rect.left
    //   const y = e.clientY - rect.top

    //   const top = y
    //   const bottom = rect.height - y
    //   const left = x
    //   const right = rect.width - x

    //   const min = Math.min(top, bottom, left, right)

    //   switch (min) {
    //     case top: return "top"
    //     case bottom: return "bottom"
    //     case left: return "left"
    //     case right: return "right"
    //     default: return "top"
    //   }
    // }

    // const enter = (evt: Event) => {
    //   const e = evt as MouseEvent
      // const dir = getDirection(e, btn)

      // let x = 0, y = 0
      // if (dir === "top") y = -100
      // if (dir === "bottom") y = 100
      // if (dir === "left") x = -100
      // if (dir === "right") x = 100

      // // bg animation
      // gsap.set(bg, { xPercent: x, yPercent: y, scale: 1 })
      // gsap.to(bg, {
      //   xPercent: 0,
      //   yPercent: 0,
      //   duration: 0.5,
      //   ease: "power3.out",
      // })

      // // text color
      // gsap.to(btn.querySelector(".cta-text"), {
      //   color: "#000",
      //   duration: 0.3,
      // })

      // letters animation
    //   gsap.fromTo(
    //     letters,
    //     { y: 0 },
    //     {
    //       y: -4,
    //       stagger: 0.02,
    //       duration: 0.3,
    //       ease: "power2.out",
    //     }
    //   )
    // }

    // const leave = (evt: Event) => {
    //   const e = evt as MouseEvent
      // const dir = getDirection(e, btn)

      // let x = 0, y = 0
      // if (dir === "top") y = -100
      // if (dir === "bottom") y = 100
      // if (dir === "left") x = -100
      // if (dir === "right") x = 100

      // // bg exit
      // gsap.to(bg, {
      //   xPercent: x,
      //   yPercent: y,
      //   duration: 0.4,
      //   ease: "power3.in",
      // })

      // // text reset
      // gsap.to(btn.querySelector(".cta-text"), {
      //   color: "#fff",
      //   duration: 0.3,
      // })

      // letters reset
  //     gsap.to(letters, {
  //       y: 0,
  //       stagger: 0.02,
  //       duration: 0.25,
  //       ease: "power2.out",
  //     })
  //   }

  //   btn.addEventListener("mouseenter", enter)
  //   btn.addEventListener("mouseleave", leave)
  // })

//   return () => {
//     document.querySelectorAll(".cta-btn").forEach((btn) => {
//       btn.replaceWith(btn.cloneNode(true))
//     })
//   }
// }, [])




  return (
    <section id="about" className="relative">
      <div>
        <div className="bg-gray-900 overflow-hidden">
          <h2
            ref={titleRef}
            className="text-center font-anton text-white py-5 md:py-10 px-5 text-[4rem] sm:text-8xl md:text-[8rem] lg:text-[8rem] xl:text-[10rem] tracking-tight"
          >
            {splitWord("ABOUT ME")}
          </h2>
        </div>

        <div className="pb-12 sm:p-6 rounded flex justify-center items-center flex-col relative">
          <p className="text-center pt-10 text-2xl">Hello, I’m</p>
          <h4 className="font-semibold text-center text-4xl sm:text-4xl md:text-4xl lg:text-4xl xl:text-4xl 2xl:text-4xl 3.5xl:text-5xl 3xl:text-5xl">Prajot Ramteke</h4>
          <p className="about-me text-center text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-3xl 2xl:text-3xl 3.5xl:text-4xl 3xl:text-4xl w-[95%] sm:w-[80%] md:w-[80%] lg:w-[80%] xl:w-[80%] 2xl:w-[80%] 3xl:w-[70%] mt-10 leading-relaxed wrap-break-word">
            {splitText("Loopx Studio ke founder. Main ")}
            <span className="font-bold">{splitText("5+ saal")}</span>
            {splitText(" se small brands ke liye ")}
            <span className="font-bold">{splitText("strategy-first branding")}</span>
            {splitText(" karta hoon: pehle positioning clear, phir identity, packaging aur social design.")}
            <br />
            {splitText("Pen, Maharashtra based hoon, kaam India bhar ke brands ke saath karta hoon.")}
            <br />
            <span className="block mt-5 sm:mt-10">
              {splitText("Mera focus simple hai — design jo sirf accha dikhe nahi, brand ko yaadgar banaye aur enquiry laaye.")}
            </span>
          </p>
            <button
              onMouseEnter={(e) => {
                const letters = e.currentTarget.querySelectorAll(".cta-letter")

                gsap.fromTo(letters, { y: 0 }, {
                  y: -4,
                  stagger: 0.02,
                  duration: 0.3,
                  ease: "power2.out",
                })
              }}
              onMouseLeave={(e) => {
                const letters = e.currentTarget.querySelectorAll(".cta-letter")

                gsap.to(letters, {
                  y: 0,
                  stagger: 0.02,
                  duration: 0.25,
                  ease: "power2.out",
                })
              }}
              onClick={() => {
                const el = document.querySelector<HTMLElement>("#connect")

                if (!el) return

                if (lenis) {
                  lenis.scrollTo(el, {
                    duration: 1.2,
                    easing: (t) => 1 - Math.pow(1 - t, 3),
                  })
                } else {
                  // fallback (VERY IMPORTANT)
                  el.scrollIntoView({ behavior: "smooth" })
                }
              }}
             className="              
              cta-btn 
              relative 
              inline-flex 
              items-center 
              justify-center 
              px-5 
              py-2.5 
              rounded 
              bg-slate-900 
              text-white 
              overflow-hidden
              cursor-pointer
              transition-all 
              duration-300
              hover:bg-[#6fed53]
              hover:scale-105
              hover:shadow-xl
              mt-16
              "
              >
              
              {/* animated bg */}
              <span className="cta-bg absolute inset-0 bg-[#6fed53] scale-0"></span>

              {/* animated text */}
              <span className="relative z-10 cta-text flex text-[16px] sm:text-[16px] md:text-[20px] lg:text-[20px] xl:text-[20px] 2xl:text-[16px] 3.5xl:text-[16px] 3xl:text-[20px] font-medium">
                {"Let's Connect".split("").map((char, i) => (
                  <span key={i} className="cta-letter inline-block">
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </span>

            </button>
          <Image src="/assets/Loopxstudio Strip 1.png"  alt="LoopxStudio_strip" className="absolute -top-64 md:-top-[350px] left-0 overflow-hidden -z-50" width={600} height={800} />
        </div>
      </div>
    </section>
  )
}
