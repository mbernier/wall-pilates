import React from 'react';
import { Heart, Users, Award } from 'lucide-react';

const Bio: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Image */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-stone-200 to-stone-300 rounded-3xl overflow-hidden">
                <img
                  src="/matt.hat.jpg"
                  alt="Certified pilates instructor"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-100 rounded-full opacity-60"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-stone-100 rounded-full opacity-40"></div>
            </div>

            {/* Right Column - Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl lg:text-4xl font-light text-stone-800 mb-6">
                  Meet Your <span className="text-emerald-700 font-normal">Instructor</span>
                </h2>
                <p className="text-lg text-stone-700 leading-relaxed mb-6">
                  Sarah Mitchell is a certified pilates instructor with over a decade of experience helping women feel better in their bodies. She believes movement should be empowering, not intimidating.
                </p>
                <p className="text-stone-600 leading-relaxed">
                  After discovering pilates during her own recovery from chronic back pain, Sarah became passionate about making this transformative practice accessible to everyone. Her gentle, encouraging approach has helped hundreds of women build strength, improve flexibility, and rediscover joy in movement.
                </p>
              </div>

              {/* Credentials */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="text-center p-4">
                  <div className="w-12 h-12 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-3">
                    <Award className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h4 className="font-medium text-stone-800 mb-1">Certified</h4>
                  <p className="text-sm text-stone-600">PMA Certified Instructor</p>
                </div>
                
                <div className="text-center p-4">
                  <div className="w-12 h-12 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-3">
                    <Users className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h4 className="font-medium text-stone-800 mb-1">Experience</h4>
                  <p className="text-sm text-stone-600">10+ Years Teaching</p>
                </div>
                
                <div className="text-center p-4">
                  <div className="w-12 h-12 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-3">
                    <Heart className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h4 className="font-medium text-stone-800 mb-1">Philosophy</h4>
                  <p className="text-sm text-stone-600">Movement for All</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bio;