import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Features", href: "#features", hasDropdown: true },
  { label: "Built For", href: "#built-for", hasDropdown: true },
  { label: "Customers", href: "#customers" },
  { label: "Blog", href: "#blog" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-zinc-100"
          : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <a href="/" className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-md bg-zinc-900 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="5" fill="white" />
                <circle cx="7" cy="7" r="2.5" fill="#1a1a1a" />
              </svg>
            </div>
            <span className="font-semibold text-zinc-900 text-base tracking-tight">
              Pin
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-0.5 text-sm text-zinc-600 hover:text-zinc-900 px-3 py-1.5 rounded-md hover:bg-zinc-50 transition-colors"
              >
                {link.label}
                {link.hasDropdown && (
                  <ChevronDown size={13} className="opacity-50" />
                )}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="#signin"
              className="text-sm text-zinc-600 hover:text-zinc-900 px-3 py-1.5 transition-colors"
            >
              Sign in
            </a>
            <a
              href="#demo"
              className="text-sm text-zinc-700 border border-zinc-200 px-3 py-1.5 rounded-lg hover:bg-zinc-50 transition-colors"
            >
              Book a Demo
            </a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#signup"
              className="text-sm bg-pine-800 text-white px-3.5 py-1.5 rounded-lg hover:bg-pine-700 transition-colors font-medium"
            >
              Get Started for Free
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-md hover:bg-zinc-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-white border-t border-zinc-100"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-zinc-700 hover:text-zinc-900 py-2 px-3 rounded-md hover:bg-zinc-50 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 space-y-2 border-t border-zinc-100 mt-3">
                <a
                  href="#signin"
                  className="block text-sm text-zinc-600 py-2 px-3"
                >
                  Sign in
                </a>
                <a
                  href="#demo"
                  className="block text-sm text-center border border-zinc-200 py-2 px-3 rounded-lg"
                >
                  Book a Demo
                </a>
                <a
                  href="#signup"
                  className="block text-sm text-center bg-pine-800 text-white py-2 px-3 rounded-lg font-medium"
                >
                  Get Started for Free
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
