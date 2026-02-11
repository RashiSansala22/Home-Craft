import React from 'react'
import { Button } from '../ui/Button'
import { ArrowRight, CheckCircle } from 'lucide-react'
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-[#1a1a1a] via-[#252525] to-[#2d2d2d]">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#f5b800] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-white rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#f5b800]" />
              <span className="text-gray-300 text-sm font-medium">
                Trusted by 500+ businesses
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              We Make Your <br />
              <span className="text-[#f5b800]">Home Business</span> <br />
              Thrive
            </h1>

            <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
              Transform your passion into a professional enterprise with our
              comprehensive suite of digital tools and expert guidance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group">
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                View Our Work
              </Button>
            </div>

            <div className="pt-8 flex items-center gap-8 text-gray-400 text-sm font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#f5b800]" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#f5b800]" />
                <span>14-day free trial</span>
              </div>
            </div>
          </div>

          {/* Hero Image/Graphic */}
          <div className="relative hidden lg:block">
            <div className="relative z-10 bg-gray-800 rounded-2xl p-4 shadow-2xl border border-gray-700 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Modern office workspace"
                className="rounded-xl w-full h-auto object-cover"
              />

              {/* Floating Stat Card */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl max-w-xs animate-bounce-slow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">📈</span>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Monthly Growth</p>
                    <p className="text-gray-900 font-bold text-xl">+128%</p>
                  </div>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#f5b800] h-full w-3/4 rounded-full" />
                </div>
              </div>
            </div>

            {/* Decorative pattern */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
