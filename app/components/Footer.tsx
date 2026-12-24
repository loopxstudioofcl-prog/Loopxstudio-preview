"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { useLenis } from "lenis/react"
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {

  const lenis = useLenis();

  const brandRef = useRef<HTMLHeadingElement | null>(null)

  useEffect(() => {
    if (!lenis) return

    lenis.on("scroll", ScrollTrigger.update)
  }, [lenis])

  //   useEffect(() => {
  //   const items = document.querySelectorAll(".nav-item")

  //   items.forEach((item) => {
  //     const left = item.querySelector(".bracket-left")
  //     const right = item.querySelector(".bracket-right")

  //     const enter = () => {
  //       gsap.to(left, {
  //         x: -8,
  //         scale: 1.08,
  //         duration: 0.35,
  //         ease: "expo.out",
  //       })

  //       gsap.to(right, {
  //         x: 8,
  //         scale: 1.08,
  //         duration: 0.35,
  //         ease: "expo.out",
  //         delay: 0.03,
  //       })
  //     }

  //     const leave = () => {
  //       gsap.to([left, right], {
  //         x: 0,
  //         scale: 1,
  //         duration: 0.3,
  //         ease: "power2.out",
  //       })
  //     }

  //     item.addEventListener("mouseenter", enter)
  //     item.addEventListener("mouseleave", leave)
  //   })

  //   return () => {
  //     items.forEach((item) => {
  //       item.replaceWith(item.cloneNode(true))
  //     })
  //   }
  // }, [])

  // BRAND HOVER ANIMATION


  type NavHandler = {
  item: Element
  enter: () => void
  leave: () => void
}

useEffect(() => {
  const items = document.querySelectorAll(".nav-item")

  const handlers: NavHandler[] = []

  items.forEach((item) => {
    const left = item.querySelector(".bracket-left")
    const right = item.querySelector(".bracket-right")

    const enter = () => {
      gsap.to(left, {
        x: -8,
        scale: 1.08,
        duration: 0.35,
        ease: "expo.out",
      })

      gsap.to(right, {
        x: 8,
        scale: 1.08,
        duration: 0.35,
        ease: "expo.out",
        delay: 0.03,
      })
    }

    const leave = () => {
      gsap.to([left, right], {
        x: 0,
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      })
    }

    item.addEventListener("mouseenter", enter)
    item.addEventListener("mouseleave", leave)

    handlers.push({ item, enter, leave })
  })

  return () => {
    handlers.forEach(({ item, enter, leave }) => {
      item.removeEventListener("mouseenter", enter)
      item.removeEventListener("mouseleave", leave)
    })
  }
}, [])

  useEffect(() => {
  const brand = brandRef.current
  if (!brand) return

  const letters = brand.querySelectorAll(".brand-letter")

  const enter = () => {
    gsap.to(letters, {
      y: -12,
      scale: 1.08,
      color: "#6fed53",
      stagger: 0.04,
      duration: 0.5,
      ease: "expo.out",
    })
  }

  const leave = () => {
    gsap.to(letters, {
      y: 0,
      scale: 1,
      color: "#1a1f2b",
      stagger: 0.03,
      duration: 0.4,
      ease: "power3.out",
    })
  }

  brand.addEventListener("mouseenter", enter)
  brand.addEventListener("mouseleave", leave)

  return () => {
    brand.removeEventListener("mouseenter", enter)
    brand.removeEventListener("mouseleave", leave)
  }
}, [])


  return (
      <footer className="pb-[70px] sm:pb-[90px] sm:px-20">

        <div className="container text-center">

          {/* top line */}
          <div className="w-full h-px bg-gray-300 mb-10"></div>

          {/* logo symbol */}
          <div className="flex justify-center mb-6">
            <Link href="/" className="flex items-center gap-3 group">
              <Image
                src="/assets/Loopxstudio_Logo.png"
                alt="LoopxStudio"
                priority
                width={100}
                height={100}
                className="
                  w-[120px] h-[110px]
                  sm:w-[150px] sm:h-[140px]
                  md:w-[180px] md:h-[160px]
                  group-hover:scale-110
                  transition
                "
              />
            </Link>
          </div>

          {/* contact row */}
          <div className="
                flex flex-col items-center
                md:flex-row md:justify-between
                text-sm sm:text-lg md:text-xl
                mb-16 gap-2 md:gap-4
                font-anton
              ">
            <a href="mailto:loopxstudioofcl@gmail.com" className="hover:text-lime-600">loopxstudioofcl@gmail.com</a>
            <a href="tel:+917558510923" className="hover:text-lime-600">+91 7558510923</a>
          </div>

          {/* nav */}
          <div className="
                flex flex-wrap justify-center sm:justify-between items-center
                gap-6 sm:gap-10 md:gap-20
                text-sm sm:text-xl md:text-2xl
                mb-12
                font-anton
              ">

              {[
                { label: "ABOUT", link: "about" },
                { label: "WORKS", link: "works" },
                { label: "SERVICE", link: "services" },
                { label: "LET'S CONNECT", link: "connect" }
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => {
                    const el = document.getElementById(item.link)
                    if (!el || !lenis) return

                    lenis.scrollTo(el, {
                      duration: 1.2,
                      easing: (t) => 1 - Math.pow(1 - t, 3),
                    })
                  }}
                  className="nav-item flex items-center gap-1 hover:text-lime-600 whitespace-nowrap"
                >
                  <span className="bracket-left inline-block origin-right will-change-transform">[</span>
                  <span>{item.label}</span>
                  <span className="bracket-right inline-block origin-left will-change-transform">]</span>
                </button>
              ))}

          </div>

          {/* BIG BRAND */}
            <h1
              ref={brandRef}
              className="
                footer-brand font-anton
                text-[3rem]
                sm:text-5xl
                md:text-[9rem]
                leading-none
                mb-6
                cursor-pointer
              "
            >
            {"LOOPXSTUDIO".split("").map((char, i) => (
              <span key={i} className="brand-letter inline-block">
                {char}
              </span>
            ))}
          </h1>

          {/* socials */}
          <div className="flex justify-center gap-6 sm:gap-8 mt-6">

            <Link href="https://www.instagram.com/loopxstudio/" rel="noopener noreferrer" aria-label="Loopx Studio on Instagram" target="_blank">
              <Image
                src="/assets/Instagram.png"
                alt="Instagram"
                width={30}
                height={30}
                className="hover:scale-125 transition duration-300"
              />
            </Link>

            <Link href="https://www.linkedin.com/in/prajyot-ramteke-%E2%9C%A8-8a89a9142/" rel="noopener noreferrer" aria-label="Prajot Ramteke on LinkedIn" target="_blank">
              <Image
                src="/assets/LinkedIn.png"
                alt="LinkedIn"
                width={30}
                height={30}
                className="hover:scale-125 transition duration-300"
              />
            </Link>

            <Link href="https://www.facebook.com/people/LoopxStudio/61566412628439/" rel="noopener noreferrer" aria-label="Loopx Studio on Facebook" target="_blank">
              <Image
                src="/assets/Facebook.png"
                alt="Facebook"
                width={30}
                height={30}
                className="hover:scale-125 transition duration-300"
              />
            </Link>

            <Link href="https://www.behance.net/PrajyotBrandDesigner" rel="noopener noreferrer" aria-label="Loopx Studio on Behance" target="_blank">
              <Image
                src="/assets/Behance.png"
                alt="Behance"
                width={30}
                height={30}
                className="hover:scale-125 transition duration-300"
              />
            </Link>

          </div>

          <p className="mt-8 text-sm sm:text-base text-gray-600">
            Pen, Maharashtra · Small brands ke liye strategy-first branding
          </p>

        </div>
      </footer>
  )
}