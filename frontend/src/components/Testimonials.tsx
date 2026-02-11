import React from 'react'
import { Star } from 'lucide-react'
const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Creative Director',
    company: 'Design Studio',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    content:
      "HomeBase transformed how I manage my freelance design business. The tools are intuitive and the support is incredible. I've doubled my client base in just six months.",
  },
  {
    name: 'Michael Chen',
    role: 'Founder',
    company: 'TechStart Inc',
    image:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    content:
      'The strategic consulting provided gave us a clear roadmap for growth. It feels like having a full executive team backing your home office. Highly recommended!',
  },
  {
    name: 'Emily Davis',
    role: 'Owner',
    company: 'Artisan Crafts',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    content:
      'I was struggling to scale my handmade goods business until I found HomeBase. Their marketing strategies helped me reach customers I never thought possible.',
  },
]
export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[#f5b800] font-semibold tracking-wide uppercase mb-3">
            Testimonials
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            What Our Clients Say
          </h3>
          <p className="text-lg text-gray-600">
            Don't just take our word for it. Here's what successful business
            owners have to say about working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-[#f5b800] fill-current"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-8 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-[#f5b800]/20"
                />
                <div>
                  <h4 className="font-bold text-gray-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
