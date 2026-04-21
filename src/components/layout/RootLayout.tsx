import React from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from '@/components/ui/header-2'
import Footer from '../portions/Footer'

/**
 * RootLayout Component
 * 
 * This is the main layout wrapper for all pages.
 * It includes:
 * - Header with navigation
 * - Page content via Outlet (rendered by React Router)
 * 
 * Props: None
 * 
 * Usage:
 * ```
 * <RootLayout />
 * ```
 * 
 * The Outlet component from React Router will render
 * the current page component as children of this layout.
 */
export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with navigation */}
      <Header />

      {/* Main content area - dynamically rendered by Router */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer section - can be added here later */}
      <Footer />
    </div>
  )
}
