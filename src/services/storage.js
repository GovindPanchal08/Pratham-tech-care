import { supabase } from './supabase';

/**
 * Uploads a file to the 'uploads' bucket in Supabase storage.
 * @param {File} file - The file to upload
 * @param {string} folder - The subfolder in the bucket (e.g. 'avatars' or 'services')
 * @returns {Promise<string>} The public URL of the uploaded image
 */
export async function uploadImage(file, folder = 'general') {
  if (!file) throw new Error('No file provided');

  // Create a clean unique file name
  const fileExt = file.name.split('.').pop();
  const randomId = Math.random().toString(36).substring(2, 15);
  const fileName = `${randomId}-${Date.now()}.${fileExt}`;
  const filePath = `${folder}/${fileName}`;

  const { data, error } = await supabase.storage.from('uploads').upload(filePath, file, {
    cacheControl: '3600',
    upsert: true,
  });

  if (error) {
    throw error;
  }

  // Get public URL
  const { data: publicUrlData } = supabase.storage.from('uploads').getPublicUrl(filePath);

  if (!publicUrlData) {
    throw new Error('Failed to get public URL for uploaded file.');
  }

  return publicUrlData.publicUrl;
}

const WEB3FORMS_API_ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY; // Set this in your .env file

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
