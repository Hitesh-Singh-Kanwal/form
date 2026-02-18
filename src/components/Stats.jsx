
"use client";
import { useRef, useEffect, useState, useCallback } from "react";
import CountUp from "react-countup";
import gsap from "gsap";

const StatsSection = () => {
  const circlesRef = useRef([]);
  const textRef = useRef([]);
  const [isMobile, setIsMobile] = useState(false);

  const stats = [
    {
      value: 10,
      suffix: "-100X",
      description: "Faster optimization cycles.",
      borderColor: "border-blue-500",
      bgColor: "bg-gradient-to-b from-blue-700/20 to-black",
    },
    {
      value: 65000,
      suffix: "+",
      description:
        "GPUs validated at exascale.",
      borderColor: "border-[#FF34DD]",
      bgColor: "bg-gradient-to-b from-[#FF34DD]/20 to-black",
    },
    {
      value: 60,
      suffix: "%",
      description: "Reduction in infrastructure costs.",
      borderColor: "border-purple-500",
      bgColor: "bg-gradient-to-b from-purple-700/20 to-black",
    },
  ];

  // Detect mobile device and set initial state
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024; // lg breakpoint
      setIsMobile(mobile);
      
      if (mobile) {
        // Simple mobile animation - all circles start visible and fade in
        gsap.set(circlesRef.current, { autoAlpha: 0, y: 50 });
      } else {
        // Desktop animation - set default zoomed-in state
        gsap.set(circlesRef.current[1], { scale: 5 });
        gsap.set(textRef.current[1], { autoAlpha: 0 });
        gsap.set(circlesRef.current[0], { x: "-200%", autoAlpha: 0, scale: 0.5 });
        gsap.set(circlesRef.current[2], { x: "200%", autoAlpha: 0, scale: 0.5 });
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const animateIn = useCallback(() => {
    if (isMobile) {
      // Simple mobile animation - fade in all circles with stagger
      gsap.to(circlesRef.current, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
      });
    } else {
      // Desktop animation - complex hover effect
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(circlesRef.current[1], {
        scale: 1,
        duration: 1.2,
      });
      tl.to(
        [circlesRef.current[0], circlesRef.current[2]],
        {
          x: "0%",
          autoAlpha: 1,
          scale: 1,
          duration: 1.2,
        },
        "<"
      );
      tl.to(
        textRef.current[1],
        {
          autoAlpha: 1,
          duration: 0.6,
        },
        "<0.5"
      );
    }
  }, [isMobile]);

  const animateOut = () => {
    if (isMobile) {
      // Mobile doesn't need animate out - animation stays visible
      return;
    }
    
    // Desktop animation out
    const tl = gsap.timeline({ defaults: { ease: "power3.in" } });

    tl.to(circlesRef.current[1], {
      scale: 5,
      duration: 0.8,
    });
    tl.to(
      [circlesRef.current[0], circlesRef.current[2]],
      {
        x: (i) => (i === 0 ? "-200%" : "200%"),
        autoAlpha: 0,
        scale: 0.5,
        duration: 0.8,
      },
      "<"
    );
    tl.to(
      textRef.current[1],
      {
        autoAlpha: 0,
        duration: 0.3,
      },
      "<"
    );
  };

  // Add mobile animation trigger on component mount
  useEffect(() => {
    if (isMobile) {
      // Trigger mobile animation after a short delay
      const timer = setTimeout(() => {
        animateIn();
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [isMobile, animateIn]);

  return (
    <section
      onMouseEnter={!isMobile ? animateIn : undefined}
      onMouseLeave={!isMobile ? animateOut : undefined}
      className="py-20 px-6"
      style={{ background: "transparent", overflow: "hidden" }}
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row justify-center gap-3 items-center" style={{ overflow: "visible" }}>
        {stats.map((stat, index) => (
          <div
            key={index}
            className="text-center flex-1 max-w-sm relative flex justify-center"
          >
            <div
              ref={(el) => (circlesRef.current[index] = el)}
              className={`
                relative w-[300px] h-[300px] lg:w-[350px] lg:h-[350px] xl:w-[400px] xl:h-[400px]
                rounded-full flex flex-col items-center justify-center shadow-2xl
              `}
              style={{
                border: `2px solid var(--accent)`,
                background: `linear-gradient(180deg, rgba(249,115,22,0.06), var(--bg-card))`,
                boxShadow: "0 30px 80px rgba(0,0,0,0.25)",
                width: "clamp(220px, 36vw, 400px)",
                height: "clamp(220px, 36vw, 400px)",
                overflow: "hidden",
              }}
            >
              <div
                ref={(el) => (textRef.current[index] = el)}
                className="relative z-10 text-center px-8"
              >
                <div data-aos="fade-down" className="text-6xl lg:text-7xl scale-125 mb-4 tracking-tight" style={{ color: "var(--accent)" }}>
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.5}
                    suffix={stat.suffix}
                    separator=","
                    decimals={0}
                  />
                </div>
                <p data-aos="fade-up" className="text-sm lg:text-base leading-relaxed font-light max-w-48 mx-auto" style={{ color: "var(--text-secondary)" }}>
                  {stat.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
