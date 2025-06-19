import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "John Smith",
    text: "I know this was aimed at women, but I decided to join anyway. Best decision I made! Sarah's approach was so welcoming and the movements were exactly what my stiff back needed. Definitely signing up for classes.",
    rating: 5,
  },
  {
    name: "Lisa K.",
    text: "Finally found a form of exercise that doesn't hurt my joints. The wall support makes all the difference, and I actually look forward to my sessions.",
    rating: 5,
  },
  {
    name: "Maria S.",
    text: "As someone who hadn't exercised in years, this was the perfect gentle introduction back to movement. I feel stronger and more confident.",
    rating: 5,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-light text-stone-800 mb-4">
              What <span className="text-emerald-700 font-normal">People Are Saying</span>
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Real experiences from people who discovered the benefits of wall pilates
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 relative"
              >
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-emerald-600" />
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-stone-700 leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full flex items-center justify-center mr-3">
                    <span className="text-emerald-700 font-medium text-sm">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-stone-800">{testimonial.name}</p>
                    <p className="text-sm text-stone-500">Verified Student</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Signal */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center space-x-8 bg-white px-8 py-4 rounded-2xl shadow-sm border border-stone-200">
              <div className="text-center">
                <p className="text-2xl font-medium text-emerald-600">500+</p>
                <p className="text-sm text-stone-600">Happy Students</p>
              </div>
              <div className="w-px h-8 bg-stone-200"></div>
              <div className="text-center">
                <p className="text-2xl font-medium text-emerald-600">4.9★</p>
                <p className="text-sm text-stone-600">Average Rating</p>
              </div>
              <div className="w-px h-8 bg-stone-200"></div>
              <div className="text-center">
                <p className="text-2xl font-medium text-emerald-600">10+</p>
                <p className="text-sm text-stone-600">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;