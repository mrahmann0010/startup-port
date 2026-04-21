import React from "react";
import { motion } from "framer-motion";

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      text: "I haven't been this energized about a recruiting tool in years.",
      name: "Ben Caggia",
      role: "Advisor at Syelo",
      companyLogo: "https://logo.clearbit.com/syelo.com", // Placeholder logos
      avatar: "https://i.pravatar.cc/150?u=ben",
      size: "large", // Grid span indicator
    },
    {
      id: 2,
      text: "Pin has supercharged our sourcing.",
      name: "Nick Patrick",
      role: "CEO & Co-founder at Radar",
      companyLogo: "https://logo.clearbit.com/radar.com",
      avatar: "https://i.pravatar.cc/150?u=nick",
      size: "small",
    },
    {
      id: 3,
      text: "The speed and accuracy were unmatched.",
      name: "Fahad Hassan",
      role: "CEO & Co-founder at Range",
      companyLogo: "https://logo.clearbit.com/range.com",
      avatar: "https://i.pravatar.cc/150?u=fahad",
      size: "small",
    },
    {
      id: 4,
      text: "It finds candidates that don't appear on L*nkedIn Recruiter.",
      name: "Ryan Levy",
      role: "Managing Partner at Cruit Group",
      companyLogo: "https://logo.clearbit.com/cruit.com",
      avatar: "https://i.pravatar.cc/150?u=ryan",
      size: "small",
    },
    {
      id: 5,
      text: "Pin made it possible for us to focus on the people side of things!",
      name: "Miles Randle",
      role: "Head of People & Talent at Flip CX",
      companyLogo: "https://logo.clearbit.com/flip.com",
      avatar: "https://i.pravatar.cc/150?u=miles",
      size: "small",
    },
  ];

  return (
    <section className="bg-[#fdfaf7] py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header Area */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Hear it from our customers
          </h2>
          <p className="text-gray-500 text-lg">
            Pin holds a 4.8/5 average rating across 27 verified customer reviews
            on{" "}
            <a
              href="#"
              className="text-indigo-600 underline decoration-indigo-200 hover:decoration-indigo-600 transition-all"
            >
              G2
            </a>
            .
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-white border border-gray-100 rounded-[2rem] p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow
                ${review.size === "large" ? "lg:row-span-2" : ""}
              `}
            >
              <div>
                {/* Header: Logos & Avatars */}
                <div className="flex items-center space-x-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center overflow-hidden border border-gray-100">
                    <img
                      src={review.companyLogo}
                      alt="Logo"
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Testimonial Text */}
                <blockquote
                  className={`font-medium text-gray-900 leading-snug mb-8
                  ${review.size === "large" ? "text-3xl md:text-4xl" : "text-xl"}
                `}
                >
                  “{review.text}”
                </blockquote>
              </div>

              {/* Attribution */}
              <div className="mt-auto">
                <p className="font-bold text-gray-900 text-sm">{review.name}</p>
                <p className="text-gray-400 text-sm">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
