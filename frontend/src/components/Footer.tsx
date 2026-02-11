import React from 'react'
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react'
export function Footer() {
  return (
    <footer className="bg-[#111111] text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#f5b800] rounded-lg flex items-center justify-center">
                <span className="text-gray-900 font-bold text-xl">H</span>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                HomeBase
              </span>
            </div>
            <p className="mb-6 text-sm leading-relaxed">
              Empowering home businesses with professional tools, expert
              guidance, and a community of like-minded entrepreneurs.
            </p>
            <div className="flex gap-4">
              <a
                href="/"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#f5b800] hover:text-gray-900 transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="/"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#f5b800] hover:text-gray-900 transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="/"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#f5b800] hover:text-gray-900 transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="/"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#f5b800] hover:text-gray-900 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="/about" className="hover:text-[#f5b800] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-[#f5b800] transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="/testimonials" className="hover:text-[#f5b800] transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-[#f5b800] transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-[#f5b800] transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="/services/business-consulting" className="hover:text-[#f5b800] transition-colors">
                  Business Consulting
                </a>
              </li>
              <li>
                <a href="/services/digital-marketing" className="hover:text-[#f5b800] transition-colors">
                  Digital Marketing
                </a>
              </li>
              <li>
                <a href="/services/web-design" className="hover:text-[#f5b800] transition-colors">
                  Web Design
                </a>
              </li>
              <li>
                <a href="/services/technical-support" className="hover:text-[#f5b800] transition-colors">
                  Technical Support
                </a>
              </li>
              <li>
                <a href="/services/seo-optimization" className="hover:text-[#f5b800] transition-colors">
                  SEO Optimization
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="mb-4 text-sm">
              Subscribe to our newsletter for the latest updates and tips.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-gray-800 border-none rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-[#f5b800] outline-none"
              />
              <button className="bg-[#f5b800] text-gray-900 font-bold py-3 rounded-lg hover:bg-[#d9a300] transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; 2024 HomeBase Inc. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-current" />{' '}
            for entrepreneurs
          </p>
        </div>
      </div>
    </footer>
  )
}
