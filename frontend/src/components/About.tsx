import React from 'react'
import { Check } from 'lucide-react'
export function About() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Team collaboration"
                className="w-full h-auto"
              />
            </div>
            {/* Decorative background shape */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-[#f5b800] rounded-2xl -z-0" />

            {/* Stats Overlay */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur rounded-xl p-6 shadow-lg z-20 grid grid-cols-3 gap-4 text-center divide-x divide-gray-200">
              <div>
                <div className="text-3xl font-bold text-gray-900">10+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                  Years Exp
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">500+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                  Clients
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">1k+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                  Projects
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[#f5b800] font-semibold tracking-wide uppercase mb-3">
              About Us
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Building Success Stories Since 2014
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We started as a small home business ourselves, so we understand
              the unique challenges you face. Today, we're dedicated to
              empowering entrepreneurs with the tools and strategies they need
              to scale effectively without losing their personal touch.
            </p>

            <div className="space-y-4">
              {[
                'Tailored strategies for home-based operations',
                'Cost-effective solutions that maximize ROI',
                'Dedicated support team available 24/7',
                'Proven track record of scaling small businesses',
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-[#f5b800]/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-[#f5b800]" />
                  </div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
