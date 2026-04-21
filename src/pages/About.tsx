/**
 * About Page Component
 * 
 * Purpose: Tell your company/team story and build trust
 * 
 * Include:
 * - Company mission and story
 * - Team members
 * - Skills and expertise
 * - Development process
 * - Industries served
 * 
 * This is a minimal template. Add your story and team details as needed.
 */

export default function About() {
  // Team data - move to separate file if it grows
  const teamMembers = [
    {
      id: 1,
      name: 'Team Member 1',
      role: 'AI Engineer',
      description: 'Expert in machine learning and AI integration',
    },
    {
      id: 2,
      name: 'Team Member 2',
      role: 'Full Stack Developer',
      description: 'Specialized in React, Node.js, and cloud architecture',
    },
    {
      id: 3,
      name: 'Team Member 3',
      role: 'Product Manager',
      description: 'Drives innovation and client success',
    },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 md:py-20">
      {/* Page Header */}
      <div className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        <p className="text-lg text-muted-foreground">
          Learn about our mission, team, and what drives us.
        </p>
      </div>

      {/* Company Story */}
      <section className="mb-16 p-8 border border-border rounded-lg bg-accent/30">
        <h2 className="text-2xl font-bold mb-4">Our Story</h2>
        <p className="text-muted-foreground mb-4">
          Founded in [Year], we started with a mission to help businesses leverage AI and modern web technologies
          to solve real problems and achieve growth.
        </p>
        <p className="text-muted-foreground">
          Today, we work with startups and enterprises across multiple industries, delivering innovative solutions
          that make a tangible impact on their bottom line.
        </p>
      </section>

      {/* Mission */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 text-center">Our Mission</h2>
        <div className="p-6 border-l-4 border-primary bg-accent/20">
          <p className="text-lg">
            To empower businesses with intelligent automation and custom software solutions that drive growth,
            reduce costs, and create competitive advantage.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-8 text-center">Our Team</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="p-6 border border-border rounded-lg text-center">
              {/* Avatar placeholder */}
              <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-4" />
              <h3 className="font-semibold mb-1">{member.name}</h3>
              <p className="text-sm text-primary mb-3">{member.role}</p>
              <p className="text-sm text-muted-foreground">{member.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills & Expertise */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Our Expertise</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold mb-3">Technologies</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>✓ AI/ML (OpenAI, LLMs, Machine Learning)</li>
              <li>✓ Frontend (React, Next.js, Vue)</li>
              <li>✓ Backend (Node.js, Python, PostgreSQL)</li>
              <li>✓ Cloud & DevOps (AWS, Docker, CI/CD)</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Industries Served</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>✓ E-commerce & Retail</li>
              <li>✓ SaaS & Technology</li>
              <li>✓ Real Estate & Property Management</li>
              <li>✓ Finance & Fintech</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="mb-16 p-8 border border-border rounded-lg bg-accent/30">
        <h2 className="text-2xl font-bold mb-6">Our Development Process</h2>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h4 className="font-semibold">Discovery & Planning</h4>
              <p className="text-sm text-muted-foreground">Understand your needs and scope the project</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h4 className="font-semibold">Design & Architecture</h4>
              <p className="text-sm text-muted-foreground">Build scalable, maintainable solutions</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <h4 className="font-semibold">Development & Testing</h4>
              <p className="text-sm text-muted-foreground">Code with quality and best practices in mind</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
              4
            </div>
            <div>
              <h4 className="font-semibold">Launch & Support</h4>
              <p className="text-sm text-muted-foreground">Deploy and provide ongoing maintenance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center p-8 border border-border rounded-lg bg-accent/50">
        <h2 className="text-2xl font-bold mb-4">Want to learn more?</h2>
        <a
          href="/contact"
          className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          Get in Touch
        </a>
      </section>
    </div>
  )
}
