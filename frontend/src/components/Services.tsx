import React from 'react'
import { LineChart, Globe, Users, Shield, ArrowRight } from 'lucide-react'
const services = [
  {
    icon: LineChart,
    title: 'Strategic Consulting',
    description:
      'Expert guidance to help you navigate market challenges and identify growth opportunities for your home business.',
  },
  {
    icon: Globe,
    title: 'Digital Marketing',
    description:
      'Comprehensive digital strategies to boost your online presence and reach your target audience effectively.',
  },
  {
    icon: Users,
    title: 'Web Design',
    description:
      'Stunning, responsive websites designed to convert visitors into loyal customers and showcase your brand.',
  },
  {
    icon: Shield,
    title: 'Business Support',
    description:
      'Ongoing technical and operational support to ensure your business runs smoothly 24/7.',
  },
]
export function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[#f5b800] font-semibold tracking-wide uppercase mb-3">
            Our Services
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Everything You Need to Succeed
          </h3>
          <p className="text-lg text-gray-600">
            We provide a comprehensive suite of services tailored specifically
            for home-based entrepreneurs and small businesses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#f5b800] transition-colors duration-300">
                <service.icon className="w-7 h-7 text-gray-700 group-hover:text-gray-900 transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <a
                href="/services"
                className="inline-flex items-center text-[#f5b800] font-semibold hover:text-[#d9a300] transition-colors"
              >
                Learn more <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
