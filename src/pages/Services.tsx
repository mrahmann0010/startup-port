/**
 * Services Page Component
 * 
 * Purpose: Explain what services your company/team offers
 * 
 * Structure:
 * - List all service categories
 * - For each service include:
 *   - Description
 *   - Problems solved
 *   - Tech stack used
 *   - Example use cases
 * 
 * This is a minimal template. Add service details as needed.
 */

export default function Services() {
  // Service data - move to separate file if it grows
  const services = [
    {
      id: 1,
      title: 'AI Chatbot Development',
      description: 'Build intelligent conversational agents for customer support and engagement.',
    },
    {
      id: 2,
      title: 'Custom AI Web Applications',
      description: 'Develop full-stack applications powered by AI and modern frameworks.',
    },
    {
      id: 3,
      title: 'Business Automation Tools',
      description: 'Automate repetitive tasks and streamline your business processes.',
    },
    {
      id: 4,
      title: 'SaaS MVP Development',
      description: 'Launch your software-as-a-service product quickly and cost-effectively.',
    },
    {
      id: 5,
      title: 'AI Integration for Existing Systems',
      description: 'Add AI capabilities to your existing applications and workflows.',
    },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 md:py-20">
      {/* Page Header */}
      <div className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
        <p className="text-lg text-muted-foreground">
          A complete range of AI and web development solutions tailored to your business needs.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {services.map((service) => (
          <div key={service.id} className="p-6 border border-border rounded-lg hover:bg-accent/50 transition-colors">
            <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
            <p className="text-muted-foreground mb-4">{service.description}</p>
            {/* Placeholder sections - fill in with actual content */}
            <div className="space-y-2 text-sm">
              <p><strong>Problems Solved:</strong> Add details here</p>
              <p><strong>Technologies:</strong> List tech stack here</p>
              <p><strong>Use Cases:</strong> Add examples here</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <section className="mt-16 text-center p-8 border border-border rounded-lg bg-accent/50">
        <h2 className="text-2xl font-bold mb-4">Ready to get started?</h2>
        <a
          href="/contact"
          className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          Request a Quote
        </a>
      </section>
    </div>
  )
}
