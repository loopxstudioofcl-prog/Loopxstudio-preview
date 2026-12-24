"use client"
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import{useGSAP} from "@gsap/react";
import project2 from '../../public/assets/bloomery.png';
import project4 from '../../public/assets/cuddle-cub.jpg';
gsap.registerPlugin(ScrollTrigger);

export default function Works(){

  const titleRef = useRef<HTMLHeadingElement | null>(null)

  const stickyCardData = [
    {
      index: "01",
      title: "SWAAD SUTRA",
      image: null,
      bg: "#f6c453",
      text: "#2d2a26",
      descriptioon:
        "Problem: masala shelf par sab ek jaise dikhte hain. Strategy: ghar ke swaad aur bharose ko affordable-premium pehchan mein badla. Design: bold identity aur packaging jo shelf aur screen dono par turant pehchani jaaye.",
      link: "https://www.behance.net/gallery/253937043/SWAAD-SUTRA-BRAND-IDENTITY-PACKAGING",
    },
    {
      index: "02",
      title: "SKILL HOUSE",
      image: null,
      bg: "#a1d1b5",
      text: "#1f2a26",
      descriptioon:
        "Problem: online learning platform ko students ka bharosa jeetna tha. Strategy: education aur real-world careers ke beech ka bridge clear kiya. Design: modern identity jo practical, industry-focused courses ko confident aur approachable banaye.",
      link: "https://www.behance.net/gallery/253618643/SKILL-HOUSE-BRAND-IDENTITY-",
    },
    {
      index: "03",
      title: "BLOOMERY",
      image: project2.src,
      bg: "#b8e6f2",
      text: "#1f2a26",
      descriptioon:
        "Problem: skincare brand ko premium feel ke saath trust bhi chahiye tha. Strategy: softness aur purity ko positioning ka centre banaya. Design: clean layouts, muted colours aur subtle typography ke saath elegant identity.",
      link: "https://www.behance.net/gallery/229719595/Brand-Identity-I-Bloomery-I-Skincare-Brand",
    },
    {
      index: "04",
      title: "CUDDLE CUB",
      image: project4.src,
      bg: "#f3d9cf",
      text: "#2d2a26",
      descriptioon:
        "Problem: bachchon ke brand ko parents ke liye bharosemand aur bachchon ke liye friendly dono lagna tha. Strategy: warmth aur playfulness ko ek saath rakha. Design: soft visual identity jo har touchpoint par pehchani jaaye.",
      link: "https://www.behance.net/gallery/217124149/Brand-Identity-Cuddle-Cub",
    },
  ];

  const container = useRef(null);

  useGSAP(() => {
    const stickyCards = document.querySelectorAll('.sticky-card');
    stickyCards.forEach((card, index) =>{
      if(index < stickyCards.length -1){
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          endTrigger: stickyCards[stickyCards.length - 1],
          end: "top top",
          pin: true,
          pinSpacing: false,
        })
    }

    if(index < stickyCards.length -1){
      ScrollTrigger.create({
        trigger: stickyCards[index + 1],
        start: 'top bottom',
        end: 'top top',
        onUpdate: (self) => {
          const progress = self.progress;
          const scale = 1 - progress * 0.05;
          const rotation = (index % 2 === 0 ? 5 : -5) * progress;
          const afterOpacity = progress;

          gsap.set(card, {
            scale: scale,
            rotation: rotation,
            "--after-opacity": afterOpacity
          })
        }
      })
    }
  });
  }, {scope: container});

  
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
  text.split("").map((letter, i) => {
    if (letter === " ") {
      return (
        <span key={i}>
          {/* desktop space */}
          <span className="hidden sm:inline">&nbsp;</span>

          {/* mobile new line */}
          <span className="block sm:hidden leading-none h-2"></span>
        </span>
      );
    }

    return (
      <span key={i} className="letter inline-block">
        {letter}
      </span>
    );
  });


  return (
    <section id="works" className="sticky-cards sm:pt-10 md:pt-20" ref={container}>
        <div className="overflow-hidden">
          <h2
            ref={titleRef}
            className="
              text-center font-anton text-black 
              py-10 pb-28 px-5 
              text-[4rem] sm:text-8xl md:text-[8rem] lg:text-[8rem] xl:text-[10rem]
              tracking-tight 
              leading-[0.9] sm:leading-none
            "
          >
            {splitWord("RECENT WORK")}
          </h2>
        </div>
      {stickyCardData.map((card)=>(
        <div
            key={card.index}
            className="sticky-card transition-colors duration-500"
            style={{ backgroundColor: card.bg, color: card.text }}
          >
          <div className="sticky-card-index">
            <h1 className='2xl:text-[110px] 3xl:text-[150px]'>{card.index}</h1>
          </div>
            <div className="sticky-card-content">
              <div className="sticky-card-content-wrapper">
                <h1 className="sticky-card-header lg:text-[16px] xl:text-[16px] 2xl:text-[16px] 3xl:text-[20px]">
                  {card.title}
                </h1>
                <div className="sticky-card-img hover:cursor-pointer overflow-hidden shadow-md">
                  <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                  >
                    {card.image ? (
                        <img src={card.image} alt={card.title} className="w-full object-cover" />
                      ) : (
                        <div className="flex aspect-[5/3] w-full items-center justify-center bg-black px-6 text-center">
                          <span className="font-anton text-4xl sm:text-6xl lg:text-7xl leading-none text-[#6fed53]">{card.title}</span>
                        </div>
                      )}
                  </a>
                </div>

                <div className="sticky-card-copy">
                  <div className="sticky-card-copy-title">
                    <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button
                        className="
                          bg-black 
                          text-white 
                          px-4 
                          py-2 
                          rounded 
                          cursor-pointer
                          transition-all 
                          duration-300
                          hover:bg-[#6fed53]
                          hover:scale-105
                          hover:shadow-xl
                        "
                      >
                        See Project
                      </button>
                    </a>
                  </div>
                  <div className="sticky-card-copy-description lg:text-[16px] xl:text-[16px] 2xl:text-[16px] 3xl:text-[20px]">
                    <p>{card.descriptioon}</p>
                  </div>
                </div>
              </div>
            </div>
        </div>
      ))}
    </section>
  )
}
