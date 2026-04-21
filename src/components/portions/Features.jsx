// import React, { useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";

// const FeaturesScroll = () => {
//   const targetRef = useRef(null);

//   // This track the scroll progress of the container
//   // offset: ["start start", "end end"] means from when top of container hits top of viewport
//   // until bottom of container hits bottom of viewport.
//   const { scrollYProgress } = useScroll({
//     target: targetRef,
//   });

//   // We map the vertical scroll progress (0 to 1) to a horizontal movement (-percentage)
//   // Adjust "-70%" based on how many cards you have.
//   const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

//   const features = [
//     {
//       id: 1,
//       title: "Scale without chaos",
//       subtitle:
//         "Whether you're hiring for one startup or managing ten clients, Pin organizes it all effortlessly.",
//       img: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80&w=800",
//       accent: "text-orange-600",
//     },
//     {
//       id: 2,
//       title: "Your ATS' best friend",
//       subtitle:
//         "Pin integrates with your existing stack, making collaboration automatic.",
//       img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
//       accent: "text-green-700",
//     },
//     {
//       id: 3,
//       title: "AI-Powered Sourcing",
//       subtitle:
//         "Find the needle in the haystack with our advanced neural search algorithms.",
//       img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
//       accent: "text-purple-600",
//     },
//   ];

//   return (
//     <section ref={targetRef} className="relative h-[300vh] bg-[#fdfaf7]">
//       {/* The sticky wrapper that stays in the viewport */}
//       <div className="sticky top-0 flex h-screen items-center overflow-hidden px-6 md:px-24">
//         <div className="flex flex-col w-full">
//           {/* Header */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             className="mb-12"
//           >
//             <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
//               Your recruiting automation, <br />
//               <span className="text-indigo-600">supercharged.</span>
//             </h2>
//           </motion.div>

//           {/* Horizontal Moving Track */}
//           <motion.div style={{ x }} className="flex gap-8">
//             {features.map((feature) => (
//               <div
//                 key={feature.id}
//                 className="group relative h-[450px] w-[350px] md:w-[550px] flex-shrink-0 flex flex-col"
//               >
//                 {/* Image/UI Card */}
//                 <div className="h-[300px] w-full overflow-hidden rounded-3xl bg-white shadow-sm border border-gray-100 mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
//                   <img
//                     src={feature.img}
//                     alt={feature.title}
//                     className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
//                   />
//                 </div>

//                 {/* Text Content */}
//                 <div className="max-w-md">
//                   <h3 className={`text-xl font-bold mb-2 ${feature.accent}`}>
//                     {feature.title}
//                   </h3>
//                   <p className="text-gray-600 leading-relaxed font-medium">
//                     {feature.subtitle}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeaturesScroll;

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const FeaturesCenter = () => {
  const targetRef = useRef(null);
  const scrollRef = useRef(null);
  const [scrollRange, setScrollRange] = useState(0);
  const [viewportW, setViewportW] = useState(0);

  // Calculate the actual width of the horizontal content
  useEffect(() => {
    if (scrollRef.current) {
      setScrollRange(scrollRef.current.scrollWidth);
      setViewportW(window.innerWidth);
    }

    const handleResize = () => {
      setScrollRange(scrollRef.current?.scrollWidth || 0);
      setViewportW(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Calculate the exact travel distance: Total Content Width - Visible Screen Width
  // This ensures the last card stops perfectly at the right edge.
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -(scrollRange - viewportW + 40)],
  );

  const features = [
    {
      id: 1,
      title: "Scale without chaos",
      subtitle:
        "Whether you're hiring for one startup or managing ten clients, Pin organizes it all effortlessly.",
      img: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80&w=800",
      accent: "text-[#d95d39]", // Burnt Orange
    },
    {
      id: 2,
      title: "Your ATS' best friend",
      subtitle:
        "Pin integrates with your existing stack, making collaboration automatic.",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      accent: "text-[#3c664c]", // Deep Green
    },
    {
      id: 3,
      title: "Everything in one place",
      subtitle:
        "Keep track of every candidate, note, and interview stage in a unified dashboard.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      accent: "text-indigo-600",
    },
    {
      id: 4,
      title: "Smart Automations",
      subtitle:
        "Set up triggers that move candidates through the funnel while you sleep.",
      img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
      accent: "text-purple-600",
    },
  ];

  return (
    // The wrapper height controls the "scroll speed".
    // 400vh gives a nice, smooth pace for 4 cards.
    <section ref={targetRef} className="relative h-[400vh] bg-[#fdfaf7]">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {/* Header - Stays static while cards move */}
        <div className="px-6 md:px-24 mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight"
          >
            Your recruiting automation, <br />
            <span className="text-[#6366f1]">supercharged.</span>
          </motion.h2>
        </div>

        {/* The Horizontal Track */}
        <motion.div
          ref={scrollRef}
          style={{ x }}
          className="flex gap-6 md:gap-10 px-6 md:px-24"
        >
          {features.map((feature) => (
            <div
              key={feature.id}
              className="relative h-[400px] w-[80vw] md:h-[500px] md:w-[500px] flex-shrink-0 flex flex-col"
            >
              {/* Card UI */}
              <div className="h-[280px] md:h-[350px] w-full overflow-hidden rounded-[2rem] bg-white shadow-sm border border-gray-100 mb-6 group">
                <img
                  src={feature.img}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Card Text */}
              <div className="max-w-sm">
                <h3
                  className={`text-xl md:text-2xl font-bold mb-3 ${feature.accent}`}
                >
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm md:text-lg leading-relaxed font-medium">
                  {feature.subtitle}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesCenter;
