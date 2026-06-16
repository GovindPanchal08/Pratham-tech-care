import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export async function submitContactForm(data) {
  if (!ACCESS_KEY) {
    throw new Error(
      'Web3Forms API key is not configured. Please set VITE_WEB3FORMS_KEY in your .env file.'
    );
  }

  try {
    // Prepare form data for Web3Forms
    const formData = new FormData();
    formData.append('access_key', ACCESS_KEY);
    formData.append('name', data.name);
    formData.append('company', data.company);
    formData.append('email', data.email);
    formData.append('phone', data.phone);
    formData.append('service', data.service);
    formData.append('message', data.message);

    // Optional: Add subject and other metadata
    formData.append('subject', `New Contact Form Submission from ${data.name}`);
    formData.append('from_name', 'Pratham Tech Care - Contact Form');

    const response = await fetch(WEB3FORMS_API_ENDPOINT, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || 'Failed to submit form');
    }

    return {
      success: true,
      message: "Your message has been received. We'll be in touch within 24 hours.",
    };
  } catch (error) {
    console.error('Form submission error:', error);
    throw {
      response: {
        data: {
          message: error.message || 'Failed to send message. Please try again.',
        },
      },
    };
  }
}
