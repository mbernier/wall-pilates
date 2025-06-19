import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Bio from './components/Bio';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import PasswordGate from './components/PasswordGate';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isPasswordProtectionEnabled, setIsPasswordProtectionEnabled] = useState(true);

  // Check if user was previously authenticated (stored in sessionStorage)
  useEffect(() => {
    const wasAuthenticated = sessionStorage.getItem('siteAuthenticated') === 'true';
    if (wasAuthenticated) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleAuthenticated = () => {
    setIsAuthenticated(true);
    // Store authentication in session (will be cleared when browser is closed)
    sessionStorage.setItem('siteAuthenticated', 'true');
  };

  // TO DISABLE PASSWORD PROTECTION: Change this to false
  // TO ENABLE PASSWORD PROTECTION: Change this to true
  if (isPasswordProtectionEnabled && !isAuthenticated) {
    return <PasswordGate onAuthenticated={handleAuthenticated} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Bio />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;