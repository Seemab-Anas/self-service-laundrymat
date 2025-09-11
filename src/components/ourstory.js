"use client";
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FadeInElement from './FadeInElement';

export default function OurStory() {
  // Register ScrollTrigger plugin
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);
  
  // Create refs for timeline elements
  const timelineRef = useRef(null);
  const progressRef = useRef(null);
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const circleRefs = useRef([]);
  // Timeline data
  const timelineEvents = [
    {
      year: "2021",
      location: "Gulberg Lahore"
    },
    {
      year: "2024",
      location: "Johar Town Lahore"
    },
    {
      year: "2025",
      location: "Quaid e Azam University Islamabad"
    }
  ];

  // Initialize animations when component mounts
  useEffect(() => {
    const timeline = timelineRef.current;
    const progress = progressRef.current;
    const cards = cardRefs.current;
    const circles = circleRefs.current;
    
    if (!timeline || !progress || cards.length === 0 || circles.length === 0) return;
    
    // Set initial states
    gsap.set(cards, { opacity: 0, y: 50 });
    gsap.set(circles, { scale: 0.5, opacity: 0 });
    gsap.set(progress, { height: 0 });
    
    // Create main timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 20%",
        scrub: true,
        toggleActions: "play none none reverse"
      }
    });
    
    // Animate the progress line
    tl.to(progress, {
      height: "100%",
      duration: 1,
      ease: "none"
    }, 0);
    
    // Animate each timeline item
    cards.forEach((card, index) => {
      // Stagger the animations
      tl.to(circles[index], {
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: "back.out(1.7)"
      }, index * 0.2);
      
      tl.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out"
      }, index * 0.2 + 0.1);
    });
    
    // Cleanup function
    return () => {
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
      tl.kill();
    };
  }, []);
  
  return (
    <section id="about" ref={sectionRef} className="py-20 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <FadeInElement>
              <h2 className="text-5xl font-bold leading-tight">
                <span className="text-[#0B1B32]">Solving Laundry </span>
                <span className="text-[#2B7FFF]">Problems</span>
                <span className="text-[#0B1B32]"> One Load at A Time</span>
              </h2>
            </FadeInElement>
          </div>

          {/* Story and Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left side - Story */}
            <div className="prose prose-lg max-w-none text-[#26415E]">
              <FadeInElement direction="left" distance={40}>
                <p className="mb-6">
                  Who would've thought that frustration with dirty clothes and endless waiting could spark Pakistan's first self-service laundromat revolution?
                </p>
              </FadeInElement>
              <FadeInElement direction="left" distance={40} delay={0.2}>
                <p className="mb-6">
                  It all started with a simple observation in Lahore—people were stuck with traditional laundromats offering poor service, long waiting times, unhygienic conditions, and inconvenient hours that didn't work for busy professionals or students. There had to be a better way.
                </p>
              </FadeInElement>
              <FadeInElement direction="left" distance={40} delay={0.4}>
                <p className="mb-6">
                  In 2021, we opened our doors in Main Market Gulberg with Pakistan's first self-service laundromat. At first, nobody really noticed. The concept was new, unfamiliar. But slowly, our high-tech automated machines and hassle-free approach started getting validation.
                </p>
              </FadeInElement>
              <FadeInElement direction="left" distance={40} delay={0.6}>
                <p className="mb-6">
                  Each customer who gave us a chance helped us reach this point—you all became our family. As demand grew from customers traveling from Johar Town, we expanded to PIA Road, thanks to the trust and support of our extended family.
                </p>
              </FadeInElement>
              <FadeInElement direction="left" distance={40} delay={0.8}>
                <p className="mb-6">
                  Now in 2025, we're bringing our proven concept to Islamabad, starting with Quaid-e-Azam University. Our mission remains the same: maintaining high standards while reaching more places where busy people need convenient, quality laundry solutions.
                </p>
              </FadeInElement>
              <FadeInElement direction="left" distance={40} delay={1}>
                <p className="font-medium">
                  Warmly,<br />
                  Self Service Laundromat Family
                </p>
              </FadeInElement>
            </div>

            {/* Right side - Timeline */}
            <div className="relative flex items-start">
              {/* Timeline container - matches left content height */}
              <div ref={timelineRef} className="relative w-full h-full">
                {/* Vertical timeline line background */}
                <div className="absolute left-12 top-0 bottom-0 w-1 bg-gray-200 rounded-full"></div>
                
                {/* Animated progress line */}
                <div 
                  ref={progressRef} 
                  className="absolute left-12 top-0 w-1 bg-[#4A7AFF] rounded-full"
                  style={{ height: 0 }}
                ></div>
                
                {/* Timeline events - distributed evenly to match left content */}
                <div className="relative h-full flex flex-col justify-between py-4" style={{ minHeight: '500px' }}>
                  {timelineEvents.map((event, index) => (
                    <div 
                      key={index} 
                      className="flex items-center relative"
                    >
                      {/* Circle marker on timeline */}
                      <div 
                        ref={el => circleRefs.current[index] = el}
                        className="absolute left-8 w-8 h-8 bg-[#4A7AFF] text-white font-bold text-xs rounded-full border-2 border-white shadow-lg flex items-center justify-center z-10"
                      >
                        {index + 1}
                      </div>
                      
                      {/* Card - all on right side */}
                      <div 
                        ref={el => cardRefs.current[index] = el}
                        className="ml-20 w-full max-w-sm"
                      >
                        {/* Content card with rectangular styling */}
                        <div className="bg-white rounded-lg shadow-md p-4 border border-blue-100 hover:shadow-lg transition-shadow duration-300 relative">
                          {/* Left arrow pointer */}
                          <div className="absolute left-0 top-5 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[8px] border-r-white transform -translate-x-2"></div>
                          
                          <div className="uppercase tracking-wide text-xs text-[#4A7AFF] font-bold">{event.year}</div>
                          <h3 className="text-lg font-bold text-[#0B1B32] mt-1 leading-tight">{event.location}</h3>
                        </div>
                        
                        {/* Connector line - positioned outside the card container */}
                        <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-4 h-0.5 bg-[#4A7AFF]"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}