import React from "react";
import { Mail, Globe, Share2, Users } from "lucide-react";
// Using a simple SVG for TikTok as it's often missing from standard icon packs
const TikTokIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const Footer = () => {
  const sections = [
    {
      title: "Features",
      links: [
        "AI Candidate Sourcing",
        "AI Recruiting Agent",
        "Automated Outreach",
        "AI Interview Scheduling",
      ],
    },
    {
      title: "Built For",
      links: [
        "Hiring Managers",
        "Founders",
        "Recruiting Teams",
        "Agencies",
        "Tech Companies",
        "Healthcare",
        "Cybersecurity",
        "FinTech",
      ],
    },
    {
      title: "Compare",
      links: [
        "Pin.com vs LinkedIn Recruiter",
        "Pin.com vs Noon AI",
        "Pin.com vs Humanly",
        "Pin.com vs GoPerfect",
        "Pin.com vs Juicebox",
      ],
    },
    {
      title: "Blog",
      links: [
        "AI Recruiting",
        "Sourcing",
        "Recruiting Tools",
        "Outreach",
        "Recruiting Automation",
        "LinkedIn Recruiting",
      ],
    },
    {
      title: "More",
      links: [
        "About",
        "Customers",
        "Terms of Service",
        "Privacy Policy",
        "Docs & Guides",
        "Trust Center",
      ],
    },
  ];

  return (
    <footer className="bg-[#0f1a11] text-[#e0e7e1] px-6 py-16 md:px-12 lg:px-24 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Main Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-20">
          {sections.map((section) => (
            <div key={section.title} className="flex flex-col space-y-4">
              <h3 className="text-white font-semibold text-lg">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm md:text-base inline-block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#0f1a11] font-bold text-xs">P</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Pin
              </span>
            </div>
            <span className="text-gray-500 text-sm">
              2026 © Love Thy Recruiting, Inc
            </span>
          </div>

          <div className="flex items-center space-x-6 text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              <Mail size={20} />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <TikTokIcon />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Globe size={20} />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Share2 size={20} />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <Users size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
