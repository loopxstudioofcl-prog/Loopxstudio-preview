"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Connect() {
  const titleRef = useRef<HTMLHeadingElement | null>(null)

  useEffect(() => {
    if (!titleRef.current) return

    const letters = titleRef.current.querySelectorAll(".letter")

    gsap.fromTo(
      letters,
      {
        y: 120,
        opacity: 0,
        rotateX: 90,
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.04,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        },
      }
    )
  }, [])

const splitWord = (text: string) =>
  text.split(" ").map((word, i) => (
    <span key={i} className="inline-block whitespace-nowrap mr-3">
      {word.split("").map((letter, j) => (
        <span key={j} className="letter inline-block">
          {letter}
        </span>
      ))}
    </span>
  ))

  return (
    <section id="connect" className="py-12 sm:py-16 md:py-28">
      <div className="container max-w-[900px]">

        {/* top line */}
        <div className="w-full bg-gray-300 mb-12"></div>

        {/* small heading */}
        <p className="text-center text-xs sm:text-2xl md:text-2xl lg:text-2xl xl:text-2xl 2xl:text-2xl 3xl:text-3xl font-anton tracking-[3px] mb-6">
          LET’S START THE CONVERSATION
        </p>

        {/* BIG TEXT */}
        <h2
          ref={titleRef}
          className="text-center font-anton text-[#1a1f2b] leading-none
          text-[2.8rem] sm:text-[4rem] md:text-[6rem] lg:text-[8rem] xl:text-[8rem] 2xl:text-[8rem] 3xl:text-[8rem]"
        >
          {splitWord("GREAT DESIGN")}
          <br />
          <span className="text-[1rem] sm:text-3xl tracking-[8px] block my-4">
            STARTS WITH
          </span>
          {splitWord("GREAT COLLABORATION")}
        </h2>

        {/* FREE BRAND CHECK */}
        <div className="mx-auto mt-16 w-[90%] rounded-2xl bg-black px-6 py-10 text-center text-white sm:w-[80%] md:w-[70%]">
          <h3 className="font-anton text-3xl tracking-wide text-[#6fed53] sm:text-4xl">
            Free Brand Check — 3 cheezein, bina charge
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed sm:text-lg">
            Apna Instagram page ya packaging bhejo, main bataunga: (1) pehli nazar mein kya samajh aata hai,
            (2) kahan visitor ruk jaata hai, (3) pehle 3 fixes kya hone chahiye.
          </p>
          <a
            href="https://ig.me/m/loopxstudio"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded bg-[#6fed53] px-6 py-3 font-anton tracking-wide text-black transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            DM &quot;CHECK&quot; karo
          </a>
        </div>

        {/* FORM */}
        <form
          className="mt-20 flex flex-col gap-10 justify-center items-center"
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            const subject = encodeURIComponent("Loopx Studio project enquiry")
            const body = encodeURIComponent(
              `Name: ${data.get("name") || ""}\nPhone: ${data.get("phone") || ""}\nEmail: ${data.get("email") || ""}\n\n${data.get("message") || ""}`
            )
            window.location.href = `mailto:loopxstudioofcl@gmail.com?subject=${subject}&body=${body}`
          }}
        >

          {[
            { label: "YOUR NAME*", name: "name", type: "text", required: true },
            { label: "PHONE*", name: "phone", type: "tel", required: true },
            { label: "YOUR EMAIL*", name: "email", type: "email", required: true },
            { label: "HOW CAN I HELP YOU", name: "message", type: "text", required: false }
          ].map(({ label, name, type, required }, i) => (
            <div key={i} className="flex flex-col gap-2 w-[90%] sm:w-[80%] md:w-[60%] lg:w-[60%] xl:w-[60%] 2xl:w-[60%] 3xl:w-[70%]">
              <label className="text-sm sm:text-lg md:text-xl font-anton tracking-[2px] text-black">
                {label}
              </label>
              <input
                name={name}
                type={type}
                required={required}
                className="bg-transparent border-b border-gray-400 focus:outline-none focus:border-black transition-all py-2"
              />
            </div>
          ))}

          {/* BUTTON */}
            <button
              type="submit"
              className="
                mt-10 
                text-xl sm:text-xl md:text-xl lg:text-xl xl:text-xl 2xl:text-xl 3xl:text-[30px] font-anton
                tracking-wide 
                flex items-center justify-center gap-3
                group
                transition-all duration-300
              "
            >
              <span
                className="
                  transition-colors duration-300 ease-out
                  group-hover:text-[#6fed53]
                "
              >
                LET'S DISCUSS THE PROJECT
              </span>

              <span
                className="
                  flex items-center justify-center
                  h-10 w-10
                  rounded-full
                  bg-black text-white
                  text-lg

                  transition-all duration-300 ease-out

                  group-hover:bg-[#6fed53]
                  group-hover:text-black
                  group-hover:translate-x-1
                "
              >
                ➜
              </span>
            </button>
        </form>
      </div>
    </section>
  )
}