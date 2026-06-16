const ENDPOINT = 'https://api.web3forms.com/submit';
const KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export async function submitContactForm(data) {
  if (!KEY) {
    throw new Error(
      'Web3Forms API key is not configured. Please set VITE_WEB3FORMS_KEY in your .env file.'
    );
  }

  try {
    const payload = new FormData();
    payload.append('access_key', KEY);
    payload.append('name', data.name);
    payload.append('company', data.company);
    payload.append('email', data.email);
    payload.append('phone', data.phone);
    payload.append('service', data.service);
    payload.append('message', data.message);
    payload.append('subject', `New enquiry from ${data.name} — Pratham Tech Care`);
    payload.append('from_name', 'Pratham Tech Care Website');

    const res = await fetch(ENDPOINT, { method: 'POST', body: payload });

    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`);
    }

    const json = await res.json();

    if (!json.success) {
      throw new Error(json.message || 'Submission failed');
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
