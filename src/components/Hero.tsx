import React, { useState, useEffect } from 'react';
import RegistrationForm from './RegistrationForm';
import ClosedRegistration from './ClosedRegistration';
import { isRegistrationClosed } from '../utils/dateUtils';

const Hero: React.FC = () => {
  const [registrationClosed, setRegistrationClosed] = useState(false);

  useEffect(() => {
    setRegistrationClosed(isRegistrationClosed());
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-br from-stone-50 to-stone-100">
      <div className="container mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 lg:pr-8">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-light text-stone-800 leading-tight">
                Curious about wall pilates?{' '}
                <span className="text-emerald-700 font-normal">Start here.</span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-stone-600 font-light leading-relaxed">
                Join a free, 30-minute webinar to explore the basics of wall pilates—no mat rolling required.
              </p>
              
              <div className="prose prose-lg prose-stone max-w-none">
                <p className="text-stone-700 leading-relaxed">
                  Ever heard of wall pilates but weren't sure if it was for you? This quick intro session is made for curious minds and achy joints. Whether you're totally new or just rusty, we'll guide you through the what, why, and how of wall pilates—plus a few moves you can try at home.
                </p>
                <p className="text-stone-700 leading-relaxed">
                  You'll leave knowing what to expect in a class and whether it's a good fit for you. Come as you are. No experience, no judgment.
                </p>
              </div>
            </div>

            {/* Webinar Details */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-stone-200">
              <h3 className="text-lg font-medium text-stone-800 mb-4">Webinar Details</h3>
              <div className="space-y-2 text-stone-600">
                <p><span className="font-medium">Date:</span> June 30, 2025</p>
                <p><span className="font-medium">Time:</span> 11:00 AM MST</p>
                <p><span className="font-medium">Duration:</span> 30 minutes</p>
                <p><span className="font-medium">Platform:</span> Zoom</p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:pl-8">
            {registrationClosed ? <ClosedRegistration /> : <RegistrationForm />}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;