"use client"
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

export default function Services(){
  const services = [
    {title: 'Brand Strategy', desc: 'Positioning, audience aur competitor research, taaki design guesswork na ho.'},
    {title: 'Brand Identity', desc: 'Logo system, colours, typography aur usage rules — ek poori pehchan, sirf ek logo nahi.'},
    {title: 'Packaging Design', desc: 'Shelf aur screen dono par dikhne wali packaging, print-ready files ke saath.'},
    {title: 'Social Media & Thumbnails', desc: 'Posts, carousels aur YouTube thumbnails jo click aur enquiry laayein.'},
  ]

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
        color: "black"
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        color: "black",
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
  return (
    <section id="services" className="sm:py-10 md:py-20 bg-slate-50 relative font-anton">
        <div className="overflow-hidden sm:pb-20">
          <h2
            ref={titleRef}
            className="text-center font-anton text-white py-10 px-5 text-[4rem] sm:text-8xl md:text-[8rem] lg:text-[8rem] xl:text-[10rem] tracking-tight"
          >
            {splitWord("SERVICES")}
          </h2>
        </div>
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-0 px-5 sm:grid-cols-2">
          {services.map((service, i) => (
            <div key={service.title} className="flex items-start gap-6 border-b border-gray-300 p-8 sm:p-10">
              <span className="block text-6xl font-medium sm:text-7xl">0{i + 1}</span>
              <div>
                <p className="mt-2 text-2xl uppercase tracking-wide sm:text-3xl">{service.title}</p>
                <p className="mt-3 font-sans text-base normal-case leading-relaxed text-gray-700 sm:text-lg">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
    </section>
  )
}
