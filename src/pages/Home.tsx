/**
 * Home Page Component
 * 
 * Purpose: Landing page / homepage
 * - Hero section with headline
 * - Call to action buttons
 * - Brief service overview
 * - Featured projects
 * - Contact CTA
 * 
 * This is a minimal template. Add content as needed.
 */

import FAQSection from "@/components/portions/Faq";
import FeaturesScroll from "@/components/portions/Features";
import CTAComponent from "@/components/portions/FooterTopCta";
import Testimonials from "@/components/portions/Testimonials";

export default function Home() {
  return (
    <div className="mx-auto">
      {/* Hero Section */}
      <section className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          AI-Powered Web Solutions for Modern Businesses
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Build, automate, and scale your business with cutting-edge AI and web technologies.
        </p>
        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            Book a Call
          </a>
          <a
            href="/portfolio"
            className="inline-block px-6 py-3 border border-input hover:bg-accent rounded-md transition-colors"
          >
            View Our Work
          </a>
        </div>
      </section>

      {/* Services Overview */}
      <section className="mb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">What We Offer</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Placeholder for services */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-6 border border-border rounded-lg">
              <h3 className="font-semibold mb-2">Service {i}</h3>
              <p className="text-sm text-muted-foreground">
                Brief description of what this service offers.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="text-center mb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Choose Us</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Add your unique value proposition here. Explain what makes your team stand out.
        </p>
      </section>
      <Testimonials />
      <FeaturesScroll />
          <FAQSection />
      <CTAComponent />
    </div>
  )
}
