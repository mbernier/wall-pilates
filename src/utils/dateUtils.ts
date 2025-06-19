export const isRegistrationClosed = (): boolean => {
  // Event date: June 30, 2025 at 11:00 AM MST
  const eventDate = new Date('2025-06-30T11:00:00-07:00'); // MST is UTC-7
  
  // Registration closes 24 hours before event (June 29, 2025 at 11:00 AM MST)
  const registrationCloseDate = new Date(eventDate.getTime() - (24 * 60 * 60 * 1000));
  
  const now = new Date();
  
  return now >= registrationCloseDate;
};