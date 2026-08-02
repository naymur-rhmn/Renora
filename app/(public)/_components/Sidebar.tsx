'use client'

import Link from 'next/link'
import { X } from 'lucide-react'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 transition-opacity duration-300"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar - opens from left */}
      <div
        className={`fixed left-0 top-0 h-full w-64 bg-card/95 backdrop-blur-xl shadow-2xl z-40 transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-secondary transition-all duration-200 group"
            aria-label="Close menu"
          >
            <X className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
          </button>

          {/* Navigation Links */}
          <div className="mt-12 space-y-1">
            <Link
              href="/properties"
              className="block px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-all duration-200 font-medium hover:text-primary"
              onClick={onClose}
            >
              All Properties
            </Link>
            <Link
              href="/create-property"
              className="block px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-all duration-200 font-medium hover:text-primary"
              onClick={onClose}
            >
              Create a Property
            </Link>
            <Link
              href="/profile"
              className="block px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-all duration-200 font-medium hover:text-primary md:hidden"
              onClick={onClose}
            >
              Profile
            </Link>
          </div>

          {/* Mobile Auth Links */}
          <div className="md:hidden mt-8 space-y-3 border-t border-border pt-6">
            <Link
              href="/login"
              className="block w-full px-4 py-2.5 border-2 border-primary text-primary rounded-lg hover:bg-secondary transition-all duration-200 font-medium text-center"
              onClick={onClose}
            >
              Login
            </Link>
            <Link
              href="/register"
              className="block w-full px-4 py-2.5 bg-primary text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/20 transition-all duration-200 font-medium text-center"
              onClick={onClose}
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
