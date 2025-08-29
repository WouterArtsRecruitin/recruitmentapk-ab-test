export default async (request, context) => {
  // Force variant for testing
  const url = new URL(request.url);
  const forceVariant = url.searchParams.get('force_variant');
  
  // Check for existing variant cookie
  const cookies = request.headers.get('cookie') || '';
  let variant = forceVariant || extractCookie(cookies, 'ab_variant');
  
  // Assign variant if not set
  if (!variant) {
    // 50/50 split
    variant = Math.random() < 0.5 ? 'A' : 'B';
  }
  
  // Generate appropriate HTML based on variant
  let html;
  if (variant === 'A') {
    html = generateVariantA();
  } else {
    html = generateVariantB();
  }
  
  // Create response with variant assignment
  const response = new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Set-Cookie': `ab_variant=${variant}; Path=/; Max-Age=${30 * 24 * 60 * 60}; SameSite=Lax`,
      'Cache-Control': 'public, max-age=300'
    }
  });
  
  return response;
};

function extractCookie(cookies, name) {
  const match = cookies.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
}

function generateVariantA() {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Recruitment APK Test - Verbeter Uw Recruitment Performance</title>
    <meta name="description" content="Professionele assessment van uw recruitment proces. Krijg concrete aanbevelingen voor betere resultaten.">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        .header { background: linear-gradient(135deg, #1e40af, #3b82f6); color: white; padding: 60px 0; text-align: center; }
        .header h1 { font-size: 3rem; margin-bottom: 20px; font-weight: 700; }
        .header p { font-size: 1.2rem; opacity: 0.9; }
        .form-section { padding: 80px 0; background: #f8fafc; }
        .form-card { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); max-width: 600px; margin: 0 auto; }
        .form-title { font-size: 2rem; margin-bottom: 30px; color: #1e40af; text-align: center; }
        .form-group { margin-bottom: 25px; }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; color: #374151; }
        .form-group input, .form-group select { width: 100%; padding: 12px 16px; border: 2px solid #e5e7eb; border-radius: 8px; font-size: 16px; transition: border-color 0.3s; }
        .form-group input:focus, .form-group select:focus { outline: none; border-color: #3b82f6; }
        .cta-button { background: #1e40af; color: white; padding: 16px 32px; border: none; border-radius: 8px; font-size: 18px; font-weight: 600; cursor: pointer; width: 100%; transition: background 0.3s; }
        .cta-button:hover { background: #1d4ed8; }
        .benefits { padding: 60px 0; }
        .benefits-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; margin-top: 40px; }
        .benefit-card { text-align: center; padding: 30px; }
        .benefit-icon { font-size: 3rem; margin-bottom: 20px; }
        .benefit-title { font-size: 1.5rem; margin-bottom: 15px; color: #1e40af; }
    </style>
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-XXXXXXXXXX');
        gtag('event', 'ab_test_view', { 'variant': 'A' });
    </script>
</head>
<body>
    <header class="header">
        <div class="container">
            <h1>Recruitment Performance Assessment</h1>
            <p>Professionele analyse van uw recruitment proces door experts</p>
        </div>
    </header>

    <section class="form-section">
        <div class="container">
            <div class="form-card">
                <h2 class="form-title">Start Uw Assessment</h2>
                <form id="apk-form" action="/.netlify/functions/submit-lead" method="POST">
                    <input type="hidden" name="variant" value="A">
                    
                    <div class="form-group">
                        <label for="company_name">Bedrijfsnaam *</label>
                        <input type="text" id="company_name" name="company_name" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="first_name">Voornaam *</label>
                        <input type="text" id="first_name" name="first_name" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="last_name">Achternaam *</label>
                        <input type="text" id="last_name" name="last_name" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="email">E-mailadres *</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="phone">Telefoonnummer</label>
                        <input type="tel" id="phone" name="phone">
                    </div>
                    
                    <div class="form-group">
                        <label for="industry">Sector *</label>
                        <select id="industry" name="industry" required>
                            <option value="">Selecteer uw sector</option>
                            <option value="IT & Technology">IT & Technology</option>
                            <option value="Finance">Finance & Banking</option>
                            <option value="Healthcare">Healthcare</option>
                            <option value="Manufacturing">Manufacturing</option>
                            <option value="Retail">Retail & E-commerce</option>
                            <option value="Other">Anders</option>
                        </select>
                    </div>
                    
                    <button type="submit" class="cta-button">Start Assessment</button>
                </form>
            </div>
        </div>
    </section>

    <section class="benefits">
        <div class="container">
            <h2 style="text-align: center; font-size: 2.5rem; margin-bottom: 20px;">Wat U Krijgt</h2>
            <div class="benefits-grid">
                <div class="benefit-card">
                    <div class="benefit-icon">📊</div>
                    <h3 class="benefit-title">Gedetailleerde Analyse</h3>
                    <p>Complete doorlichting van uw recruitment proces met concrete metrics</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon">💰</div>
                    <h3 class="benefit-title">ROI Berekening</h3>
                    <p>Exacte berekening van potentiële besparingen en revenue impact</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon">🎯</div>
                    <h3 class="benefit-title">Actieplan</h3>
                    <p>Ready-to-implement aanbevelingen voor directe verbetering</p>
                </div>
            </div>
        </div>
    </section>

    <script>
        document.getElementById('apk-form').addEventListener('submit', function(e) {
            gtag('event', 'conversion', {
                'variant': 'A',
                'value': 2125,
                'currency': 'EUR'
            });
        });
    </script>
</body>
</html>`;
}

function generateVariantB() {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hoeveel Geld Verliest U Door Inefficiënte Recruitment?</title>
    <meta name="description" content="Ontdek waarom 87% van de bedrijven te veel betaalt voor recruitment. Gratis 5-minuten assessment.">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        .header { background: linear-gradient(135deg, #dc2626, #ef4444); color: white; padding: 60px 0; text-align: center; }
        .header h1 { font-size: 3rem; margin-bottom: 20px; font-weight: 700; }
        .header p { font-size: 1.2rem; opacity: 0.9; }
        .urgency { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 20px; margin: 40px auto; max-width: 800px; }
        .form-section { padding: 80px 0; background: #f8fafc; }
        .form-card { background: white; padding: 40px; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); max-width: 600px; margin: 0 auto; border: 3px solid #dc2626; }
        .form-title { font-size: 2rem; margin-bottom: 30px; color: #dc2626; text-align: center; }
        .form-group { margin-bottom: 25px; }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; color: #374151; }
        .form-group input, .form-group select { width: 100%; padding: 12px 16px; border: 2px solid #e5e7eb; border-radius: 8px; font-size: 16px; transition: border-color 0.3s; }
        .form-group input:focus, .form-group select:focus { outline: none; border-color: #dc2626; }
        .cta-button { background: #dc2626; color: white; padding: 16px 32px; border: none; border-radius: 8px; font-size: 18px; font-weight: 600; cursor: pointer; width: 100%; transition: background 0.3s; animation: pulse 2s infinite; }
        .cta-button:hover { background: #b91c1c; }
        @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.7); } 70% { box-shadow: 0 0 0 10px rgba(220, 38, 38, 0); } 100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0); } }
        .social-proof { padding: 40px 0; text-align: center; }
        .shocking-stats { background: #fee2e2; padding: 60px 0; }
        .stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; margin-top: 40px; }
        .stat-card { text-align: center; padding: 30px; background: white; border-radius: 8px; }
        .stat-number { font-size: 3rem; color: #dc2626; font-weight: bold; }
        .stat-label { font-size: 1.1rem; margin-top: 10px; }
    </style>
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-XXXXXXXXXX');
        gtag('event', 'ab_test_view', { 'variant': 'B' });
    </script>
</head>
<body>
    <header class="header">
        <div class="container">
            <h1>🚨 Verliest U €25.000+ Per Jaar?</h1>
            <p>87% van Nederlandse bedrijven betaalt te veel voor recruitment</p>
        </div>
    </header>

    <div class="urgency">
        <div class="container">
            <p style="font-size: 1.2rem; text-align: center; color: #92400e;">
                <strong>⏰ GRATIS Assessment eindigt over 48 uur</strong><br>
                Ontdek precies hoeveel geld uw recruitment proces u kost
            </p>
        </div>
    </div>

    <section class="shocking-stats">
        <div class="container">
            <h2 style="text-align: center; font-size: 2.5rem; margin-bottom: 20px;">De Harde Waarheid</h2>
            <div class="stat-grid">
                <div class="stat-card">
                    <div class="stat-number">€35K</div>
                    <div class="stat-label">Gemiddeld verlies per jaar door inefficiënte recruitment</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">47%</div>
                    <div class="stat-label">Van nieuwe hires vertrekt binnen 6 maanden</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">3x</div>
                    <div class="stat-label">Hogere kosten dan nodig bij verkeerde aanpak</div>
                </div>
            </div>
        </div>
    </section>

    <section class="form-section">
        <div class="container">
            <div class="form-card">
                <h2 class="form-title">🔍 Ontdek Uw Verlies in 5 Minuten</h2>
                <p style="text-align: center; margin-bottom: 30px; color: #6b7280;">
                    Personaliseerde berekening van uw recruitment kosten en besparingsmogelijkheden
                </p>
                
                <form id="apk-form" action="/.netlify/functions/submit-lead" method="POST">
                    <input type="hidden" name="variant" value="B">
                    
                    <div class="form-group">
                        <label for="company_name">Bedrijfsnaam *</label>
                        <input type="text" id="company_name" name="company_name" required placeholder="Uw bedrijf">
                    </div>
                    
                    <div class="form-group">
                        <label for="first_name">Voornaam *</label>
                        <input type="text" id="first_name" name="first_name" required placeholder="Uw voornaam">
                    </div>
                    
                    <div class="form-group">
                        <label for="last_name">Achternaam *</label>
                        <input type="text" id="last_name" name="last_name" required placeholder="Uw achternaam">
                    </div>
                    
                    <div class="form-group">
                        <label for="email">E-mailadres *</label>
                        <input type="email" id="email" name="email" required placeholder="uw.email@bedrijf.nl">
                    </div>
                    
                    <div class="form-group">
                        <label for="phone">Telefoonnummer</label>
                        <input type="tel" id="phone" name="phone" placeholder="+31 6 12345678">
                    </div>
                    
                    <div class="form-group">
                        <label for="industry">Sector *</label>
                        <select id="industry" name="industry" required>
                            <option value="">Wat is uw sector?</option>
                            <option value="IT & Technology">IT & Technology</option>
                            <option value="Finance">Finance & Banking</option>
                            <option value="Healthcare">Healthcare</option>
                            <option value="Manufacturing">Manufacturing</option>
                            <option value="Retail">Retail & E-commerce</option>
                            <option value="Other">Anders</option>
                        </select>
                    </div>
                    
                    <button type="submit" class="cta-button">🔍 BEREKEN MIJN VERLIES (GRATIS)</button>
                    
                    <p style="text-align: center; margin-top: 15px; font-size: 0.9rem; color: #6b7280;">
                        💡 Resultaten binnen 24 uur in uw mailbox
                    </p>
                </form>
            </div>
        </div>
    </section>

    <section class="social-proof">
        <div class="container">
            <p style="font-size: 1.1rem; color: #6b7280;">
                Al meer dan <strong>200+ Nederlandse bedrijven</strong> ontdekten hun recruitment inefficiënties<br>
                Gemiddelde besparing: <strong>€28.500 per jaar</strong>
            </p>
        </div>
    </section>

    <script>
        document.getElementById('apk-form').addEventListener('submit', function(e) {
            gtag('event', 'conversion', {
                'variant': 'B',
                'value': 2340,
                'currency': 'EUR'
            });
        });
    </script>
</body>
</html>`;
}
