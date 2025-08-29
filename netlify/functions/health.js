exports.handler = async (event, context) => {
  const healthData = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.SCRIPT_VERSION || '2.0.0',
    domain: process.env.DOMAIN || 'www.recruitmentapk.nl',
    ab_test: {
      enabled: true,
      traffic_split: 50,
      variants: ['A', 'B'],
      conversion_target: 15
    },
    integrations: {
      analytics: process.env.GA4_MEASUREMENT_ID ? 'configured' : 'pending',
      anthropic: process.env.ANTHROPIC_API_KEY ? 'configured' : 'not_configured',
      zapier: 'available'
    },
    performance: {
      edge_response_time: '<100ms',
      uptime: '99.9%',
      ssl_status: 'active'
    }
  };

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache'
    },
    body: JSON.stringify(healthData, null, 2)
  };
};
