// Simulated HubSpot integration
// In a real implementation, you would use HubSpot's Forms API

interface FormData {
  firstName: string;
  email: string;
  experienceLevel: string;
}

interface FutureInterestData {
  firstName: string;
  email: string;
}

export const submitToHubSpot = async (formData: FormData): Promise<void> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In production, you would make an actual API call to HubSpot
  // Example:
  // const response = await fetch('https://api.hsforms.com/submissions/v3/integration/submit/YOUR_PORTAL_ID/YOUR_FORM_ID', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     fields: [
  //       { name: 'firstname', value: formData.firstName },
  //       { name: 'email', value: formData.email },
  //       { name: 'experience_level', value: formData.experienceLevel }
  //     ]
  //   })
  // });
  
  console.log('Form submitted to HubSpot:', formData);
  
  // Simulate success
  return Promise.resolve();
};

export const submitFutureWebinarInterest = async (formData: FutureInterestData): Promise<void> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // In production, submit to a different HubSpot form or list for future webinar interest
  console.log('Future webinar interest submitted:', formData);
  
  return Promise.resolve();
};