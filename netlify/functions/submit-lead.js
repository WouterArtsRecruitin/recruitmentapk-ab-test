exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    // Parse form data
    const formData = new URLSearchParams(event.body);
    const leadData = {
      company_name: formData.get('company_name'),
      first_name: formData.get('first_name'),
      last_name: formData.get('last_name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      industry: formData.get('industry'),
      variant: formData.get('variant'),
      timestamp: new Date().toISOString(),
      lead_source: 'recruitmentapk_ab_test',
      lead_value: formData.get('variant') === 'A' ? 2125 : 2340
    };

    // Here you would integrate with your CRM/Database
    // For now, we'll just log and return success
    console.log('New lead received:', leadData);

    // Integrate with existing systems if available
    if (process.env.ANTHROPIC_API_KEY) {
      // Could trigger Zapier automation here
      console.log('Triggering Zapier automation...');
    }

    // Return success response with redirect
    return {
      statusCode: 302,
      headers: {
        Location: '/thank-you?variant=' + leadData.variant
      },
      body: ''
    };

  } catch (error) {
    console.error('Lead submission error:', error);
    
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Submission failed' })
    };
  }
};
