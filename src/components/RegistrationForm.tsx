import React, { useState } from 'react';
import { User, Mail, Activity } from 'lucide-react';
import { generateCalendarInvite } from '../utils/calendarUtils';
import { submitToHubSpot } from '../utils/hubspotUtils';

interface FormData {
  firstName: string;
  email: string;
  experienceLevel: string;
}

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    email: '',
    experienceLevel: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Submit to HubSpot
      await submitToHubSpot(formData);
      setIsSubmitted(true);
    } catch (err) {
      console.error('Form submission error:', err);
      setError('Unable to complete registration. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadCalendar = () => {
    const calendarData = generateCalendarInvite();
    const blob = new Blob([calendarData], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wall-pilates-webinar.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-8 rounded-3xl shadow-lg border border-stone-200">
        <div className="text-center space-y-6">
          <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h3 className="text-2xl font-medium text-stone-800 mb-2">You're registered for Wall Pilates Intro!</h3>
            <p className="text-stone-600 leading-relaxed">
              Check your email for confirmation details. We'll send you the Zoom link 24 hours before the webinar.
            </p>
          </div>
          <button
            onClick={handleDownloadCalendar}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-xl font-medium transition-colors duration-200"
          >
            Add to Calendar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-3xl shadow-lg border border-stone-200">
      <div className="mb-6">
        <h2 className="text-2xl font-medium text-stone-800 mb-2">Reserve Your Spot</h2>
        <p className="text-stone-600">Join us for this free introduction to wall pilates.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* First Name */}
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-stone-700 mb-2">
            First Name *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              required
              className="w-full pl-11 pr-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
              placeholder="Enter your first name"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full pl-11 pr-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
              placeholder="Enter your email"
            />
          </div>
        </div>

        {/* Experience Level */}
        <div>
          <label htmlFor="experienceLevel" className="block text-sm font-medium text-stone-700 mb-2">
            Experience Level
          </label>
          <div className="relative">
            <Activity className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
            <select
              id="experienceLevel"
              name="experienceLevel"
              value={formData.experienceLevel}
              onChange={handleInputChange}
              className="w-full pl-11 pr-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors appearance-none bg-white"
            >
              <option value="">Select your experience</option>
              <option value="never-tried">Never tried it</option>
              <option value="tried-once-twice">Tried once or twice</option>
              <option value="few-classes">Done a few classes</option>
              <option value="regular">I'm a regular</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-400 text-white py-4 px-6 rounded-xl font-medium transition-colors duration-200 text-lg"
        >
          {isSubmitting ? 'Registering...' : 'Register'}
        </button>

        <p className="text-xs text-stone-500 text-center leading-relaxed">
          By registering, you agree to receive email updates about this webinar and future offerings. 
          You can unsubscribe at any time.
        </p>
      </form>
    </div>
  );
};

export default RegistrationForm;