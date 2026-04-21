/**
 * Portfolio / Case Studies Page Component
 * 
 * Purpose: Showcase completed projects and build credibility
 * 
 * For each project include:
 * - Project name
 * - Client/Industry
 * - Problem statement
 * - Solution implemented
 * - Tech stack used
 * - Screenshots (placeholder for now)
 * 
 * This is a minimal template. Add project details as needed.
 */

export default function Portfolio() {
  // Project data - move to separate file if it grows
  const projects = [
    {
      id: 1,
      name: 'AI Customer Support Bot',
      client: 'E-commerce Platform',
      problem: 'High support ticket volume',
      solution: 'Deployed AI chatbot to handle 80% of inquiries',
      tech: ['Next.js', 'OpenAI API', 'PostgreSQL'],
    },
    {
      id: 2,
      name: 'Real Estate Analytics Dashboard',
      client: 'Property Management Firm',
      problem: 'Manual data collection and analysis',
      solution: 'Built interactive dashboard for market insights',
      tech: ['React', 'Python', 'Data Visualization'],
    },
    {
      id: 3,
      name: 'E-commerce Automation Tool',
      client: 'Online Retailer',
      problem: 'Inventory and order processing delays',
      solution: 'Automated workflows reduced processing by 70%',
      tech: ['Node.js', 'MongoDB', 'AWS'],
    },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 md:py-20">
      {/* Page Header */}
      <div className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Portfolio</h1>
        <p className="text-lg text-muted-foreground">
          Real-world projects that showcase our expertise and impact.
        </p>
      </div>

      {/* Projects List */}
      <div className="space-y-12">
        {projects.map((project, index) => (
          <div key={project.id} className="border border-border rounded-lg p-8 hover:border-foreground/30 transition-colors">
            {/* Project Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">{project.name}</h2>
              <p className="text-sm text-muted-foreground">Client: {project.client}</p>
            </div>

            {/* Project Details Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-semibold mb-2">Problem</h3>
                <p className="text-muted-foreground">{project.problem}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Solution</h3>
                <p className="text-muted-foreground">{project.solution}</p>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Technology Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1 bg-accent text-sm rounded-md">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Screenshot Placeholder */}
            <div className="bg-accent/50 rounded-md p-12 text-center text-muted-foreground">
              <p>Project screenshot or demo video goes here</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <section className="mt-16 text-center p-8 border border-border rounded-lg bg-accent/50">
        <h2 className="text-2xl font-bold mb-4">Ready to work together?</h2>
        <a
          href="/contact"
          className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          Start Your Project
        </a>
      </section>
    </div>
  )
}
