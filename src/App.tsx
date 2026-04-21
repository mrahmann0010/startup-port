/**
 * App Component
 * 
 * Main application router setup using React Router v6
 * 
 * Routes:
 * - / - Home page
 * - /services - Services page
 * - /portfolio - Portfolio/Case Studies page
 * - /about - About Us page
 * - /contact - Contact page
 * 
 * All routes are wrapped in RootLayout which provides
 * the Header navigation and Footer
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import Home from '@/pages/Home'
import Services from '@/pages/Services'
import Portfolio from '@/pages/Portfolio'
import About from '@/pages/About'
import Contact from '@/pages/Contact'

export default function App() {
  return (
    <Router>
      <Routes>
        {/* All routes are wrapped in RootLayout for consistent header/footer */}
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  )
}
