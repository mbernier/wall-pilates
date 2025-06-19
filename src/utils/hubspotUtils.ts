// HubSpot Forms API integration
// You'll need to replace YOUR_PORTAL_ID and YOUR_FORM_ID with your actual values

interface FormData {
  firstName: string;
  email: string;
  experienceLevel: string;
}

interface FutureInterestData {
  firstName: string;
  email: string;
}

// Configuration - Replace these with your actual HubSpot values
const HUBSPOT_PORTAL_ID = 'YOUR_PORTAL_ID'; // Replace with your HubSpot Portal ID
const WEBINAR_FORM_ID = 'YOUR_WEBINAR_FORM_ID'; // Replace with your webinar registration form ID
const FUTURE_INTEREST_FORM_ID = 'YOUR_FUTURE_INTEREST_FORM_ID'; // Replace with your future interest form ID

export const submitToHubSpot = async (formData: FormData): Promise<void> => {
  try {
    const response = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${WEBINAR_FORM_ID}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fields: [
          {
            objectTypeId: "0-1",
            name: 'firstname',
            value: formData.firstName
          },
          {
            objectTypeId: "0-1", 
            name: 'email',
            value: formData.email
          },
          {
            objectTypeId: "0-1",
            name: 'experience_level', // Make sure this field exists in your HubSpot form
            value: formData.experienceLevel
          }
        ],
        context: {
          pageUri: window.location.href,
          pageName: 'Wall Pilates Webinar Registration'
        }
      })
    });

    if (!response.ok) {
      throw new Error(`HubSpot API error: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    console.log('Successfully submitted to HubSpot:', result);
    
  } catch (error) {
    console.error('HubSpot submission error:', error);
    throw error;
  }
};

export const submitFutureWebinarInterest = async (formData: FutureInterestData): Promise<void> => {
  try {
    const response = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${FUTURE_INTEREST_FORM_ID}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fields: [
          {
            objectTypeId: "0-1",
            name: 'firstname',
            value: formData.firstName
          },
          {
            objectTypeId: "0-1",
            name: 'email', 
            value: formData.email
          }
        ],
        context: {
          pageUri: window.location.href,
          pageName: 'Future Wall Pilates Webinar Interest'
        }
      })
    });

    if (!response.ok) {
      throw new Error(`HubSpot API error: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    console.log('Successfully submitted future interest to HubSpot:', result);
    
  } catch (error) {
    console.error('HubSpot future interest submission error:', error);
    throw error;
  }
};

// Alternative method using HubSpot's embed code approach
// This can be used if the API approach doesn't work due to CORS issues
export const submitViaEmbedScript = (formData: FormData): void => {
  // This approach loads HubSpot's form script dynamically
  // You would get this script from your HubSpot form's embed code
  
  if (typeof window !== 'undefined' && (window as any).hbspt) {
    (window as any).hbspt.forms.create({
      region: "na1", // or your region
      portalId: HUBSPOT_PORTAL_ID,
      formId: WEBINAR_FORM_ID,
      onFormSubmit: function($form: any) {
        console.log('Form submitted via HubSpot embed');
      }
    });
  }
};