'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { useLenis } from "lenis/react"

export default function Header(){
  const [open,setOpen]=useState(false);
  const lenis = useLenis();

//   useEffect(() => {
//   const buttons = document.querySelectorAll(".cta-btn")

//   buttons.forEach((btn) => {

//     const enter = (evt: Event) => {
//       const e = evt as MouseEvent

//       const letters = btn.querySelectorAll(".cta-letter")

//       gsap.fromTo(
//         letters,
//         { y: 0 },
//         {
//           y: -4,
//           stagger: 0.02,
//           duration: 0.3,
//           ease: "power2.out",
//         }
//       )
//     }

//     const leave = (evt: Event) => {
//       const e = evt as MouseEvent

//       const letters = btn.querySelectorAll(".cta-letter")

//       gsap.to(letters, {
//         y: 0,
//         stagger: 0.02,
//         duration: 0.25,
//         ease: "power2.out",
//       })
//     }

//     btn.addEventListener("mouseenter", enter)
//     btn.addEventListener("mouseleave", leave)
//   })


//   return () => {
//     document.querySelectorAll(".cta-btn").forEach((btn) => {
//       btn.replaceWith(btn.cloneNode(true))
//     })
//   }
// }, [])

// useEffect(() => {
//   const buttons = document.querySelectorAll(".cta-btn")

//   const handlers: { btn: Element; enter: () => void; leave: () => void }[] = []

//   buttons.forEach((btn) => {
//     const letters = btn.querySelectorAll(".cta-letter")

//     const enter = () => {
//       gsap.fromTo(
//         letters,
//         { y: 0 },
//         {
//           y: -4,
//           stagger: 0.02,
//           duration: 0.3,
//           ease: "power2.out",
//         }
//       )
//     }

//     const leave = () => {
//       gsap.to(letters, {
//         y: 0,
//         stagger: 0.02,
//         duration: 0.25,
//         ease: "power2.out",
//       })
//     }

//     btn.addEventListener("mouseenter", enter)
//     btn.addEventListener("mouseleave", leave)

//     handlers.push({ btn, enter, leave })
//   })

//   return () => {
//     handlers.forEach(({ btn, enter, leave }) => {
//       btn.removeEventListener("mouseenter", enter)
//       btn.removeEventListener("mouseleave", leave)
//     })
//   }
// }, [])


useEffect(() => {
  if (open) {
    document.body.style.overflow = "hidden"
  } else {
    document.body.style.overflow = "auto"
  }
}, [open])

  return (
    <header className="py-4 md:py-6 relative h-[90px]">
      <div className="w-full flex items-center justify-between pl-2 sm:pl-8 pr-8">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
          <Image
            src="/assets/Loopxstudio_Logo.png"
            alt="LoopxStudio"
            width={600}
            height={800}
            priority
            className="
              w-15 h-15 
              transition-all duration-300
              group-hover:scale-110
            "
          />
          <span className="font-medium transition-colors duration-300 group-hover:text-lime-600 text-[16px] sm:text-[16px] md:text-[16px] lg:text-[16px] xl:text-[16px] 2xl:text-[16px] 3xl:text-[20px]">
            loopxstudio
          </span>
        </Link>

        <nav className="hidden md:flex gap-8 items-center text-sm">

            {[
              { label: "About me", link: "#about" },
              { label: "Works", link: "#works" },
              { label: "Services", link: "#services" }
            ].map((item, i) => (
              <button
                key={item.link}
                onClick={() => {
                  if (!lenis) return

                  const el = document.querySelector<HTMLElement>(item.link)
                  if (!el) return

                  lenis.scrollTo(el, {
                    duration: 1.2,
                    easing: (t) => 1 - Math.pow(1 - t, 3),
                  })
                }}
                className="group relative font-semibold inline-block transition-colors duration-300 ease-out hover:text-lime-600"
              >
                <span
                  className="
                    inline-block
                    transition-transform duration-300 ease-out
                    will-change-transform
                    group-hover:-translate-y-[2px]
                    text-[16px] sm:text-[16px] md:text-[16px] lg:text-[16px] xl:text-[16px] 2xl:text-[16px] 3xl:text-[20px]
                  "
                >
                  {item.label}
                </span>
              </button>
            ))}

          {/* CTA */}
            <button
            onMouseEnter={(e) => {
              const letters = e.currentTarget.querySelectorAll(".cta-letter")

              gsap.fromTo(
                letters,
                { y: 0 },
                {
                  y: -4,
                  stagger: 0.02,
                  duration: 0.3,
                  ease: "power2.out",
                }
              )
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
              rounded-md
              bg-slate-900 
              text-white 
              overflow-hidden
              cursor-pointer
              transition-all 
              duration-300
              hover:bg-[#6fed53]
              hover:scale-105
              hover:shadow-xl
              "
            >
              <span className="cta-bg pointer-events-none absolute inset-0 bg-[#6fed53] scale-0"></span>

            <span className="relative z-10 cta-text flex font-semibold text-[16px] sm:text-[16px] md:text-[16px] lg:text-[16px] xl:text-[16px] 2xl:text-[16px] 3xl:text-[20px]">
              {"Let's Connect".split("").map((char, i) => (
                <span key={i} className="cta-letter inline-block pointer-events-none">
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
            </button>

        </nav>

        <button
          className="
            md:hidden text-2xl
            transition-transform duration-300
            hover:scale-110
            active:scale-95
          "
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden pointer-events-none">

        {/* backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`
            absolute top-[72px] left-0 right-0 bottom-0
            bg-black/30 backdrop-blur-md
            transition-all duration-300 ease-out
            ${open ? "opacity-40 pointer-events-auto" : "opacity-0"}
          `}
        />

        {/* menu */}
        <div
          className={`
            absolute top-[72px] left-0 w-full
            bg-white/80 backdrop-blur-xl
            border border-white/30
            rounded-b-2xl shadow-2xl
            p-6 flex flex-col gap-6

            transform transition-all duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]

            ${open 
              ? "translate-y-0 opacity-100 scale-100 pointer-events-auto" 
              : "-translate-y-8 opacity-0 scale-95"}
          `}
        >

            {[
              { label: "About me", link: "#about" },
              { label: "Works", link: "#works" },
              { label: "Services", link: "#services" },
            ].map((item) => (
              <button
                key={item.link}
                onClick={() => {
                  const el = document.querySelector<HTMLElement>(item.link)

                  if (!el) return

                  if (lenis) {
                    lenis.scrollTo(el, {
                      duration: 1.2,
                      easing: (t) => 1 - Math.pow(1 - t, 3),
                    })
                  } else {
                    el.scrollIntoView({ behavior: "smooth" })
                  }

                  setOpen(false) // close menu
                }}
                className="text-left font-bold text-lg hover:text-lime-600 transition"
              >
                {item.label}
              </button>
            ))}

            {/* CTA */}
            <button
              onClick={() => {
                const el = document.querySelector<HTMLElement>("#connect")

                if (!el) return

                if (lenis) {
                  lenis.scrollTo(el, {
                    duration: 1.2,
                    easing: (t) => 1 - Math.pow(1 - t, 3),
                  })
                } else {
                  el.scrollIntoView({ behavior: "smooth" })
                }

                setOpen(false)
              }}
              className="mt-4 px-4 py-3 bg-slate-900 text-white rounded font-bold hover:bg-[#6fed53] hover:text-black transition"
            >
              Let's Connect
            </button>

          </div>
        </div>
      )}
    </header>
  )
}
