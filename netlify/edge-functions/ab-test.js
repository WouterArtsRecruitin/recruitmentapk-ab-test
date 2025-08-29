export default async (request, context) => {
  const url = new URL(request.url);
  
  // Skip edge function for Netlify function calls and API endpoints
  if (url.pathname.startsWith('/.netlify/') || 
      url.pathname.startsWith('/api/') ||
      request.method === 'POST') {
    return;
  }
  
  // Force variant for testing
  const forceVariant = url.searchParams.get('force_variant');
  
  // Check for existing variant cookie
  const cookies = request.headers.get('cookie') || '';
  let variant = forceVariant || extractCookie(cookies, 'ab_variant');
  
  // Assign variant if not set
  if (!variant) {
    // 50/50 split
    variant = Math.random() < 0.5 ? 'A' : 'B';
  }
  
  // Get GA tracking ID from environment
  const gaTrackingId = context.env?.GA_TRACKING_ID || 'G-KZPV2MG4QW';
  
  // Generate appropriate HTML based on variant
  let html;
  if (variant === 'A') {
    html = generateVariantA(gaTrackingId);
  } else {
    html = generateVariantB(gaTrackingId);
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

function generateVariantA(gaTrackingId = 'G-KZPV2MG4QW') {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>RecruitmentAPK: Waarom verlies je €27.500 per jaar?</title>
    
    <!-- Performance Optimizations -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://www.googletagmanager.com">
    <link rel="preconnect" href="https://form.typeform.com">
    
    <!-- DNS Prefetch for external resources -->
    <link rel="dns-prefetch" href="//analytics.google.com">
    <link rel="dns-prefetch" href="//www.google-analytics.com">
    
    <!-- Typeform Embed SDK -->
    <script src="//embed.typeform.com/next/embed.js"></script>
    <link rel="stylesheet" href="//embed.typeform.com/next/css/popup.css" />
    
    <!-- SEO Optimizations -->
    <meta name="description" content="Ontdek waarom Nederlandse tech bedrijven €27.500 per jaar verliezen aan recruitment fouten. Gratis RecruitmentAPK analyse in 5 minuten.">
    <meta name="keywords" content="recruitment, tech hiring, HRM operations, hiring process, recruitment efficiency">
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#0f172a">
    
    <!-- Open Graph for social sharing -->
    <meta property="og:title" content="RecruitmentAPK: €27.500 Recruitment Fouten Analyse">
    <meta property="og:description" content="3 kritieke fouten kosten tech bedrijven €27.500/jaar. Ontdek welke in 5 minuten.">
    <meta property="og:type" content="website">
    
    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="RecruitmentAPK: €27.500 Recruitment Fouten">
    <meta name="twitter:description" content="Gratis analyse van je recruitment proces in 5 minuten.">
    
    <!-- Structured Data -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "RecruitmentAPK",
      "description": "Professionele analyse van recruitment processen voor tech bedrijven",
      "provider": {
        "@type": "Organization",
        "name": "RecruitIN",
        "url": "https://recruitin.nl"
      },
      "areaServed": "Nederland",
      "serviceType": "Recruitment Consultancy"
    }
    </script>
    
    <style>
        /* Performance Critical CSS */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        /* Reduce motion for accessibility */
        @media (prefers-reduced-motion: reduce) {
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        }
        
        :root {
            --deep-blue: #0f172a;
            --electric-orange: #ff6b35;
            --soft-gray: #f8fafc;
            --danger-red: #dc2626;
            --success-green: #059669;
            --warm-yellow: #f59e0b;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: white;
            background: linear-gradient(135deg, var(--deep-blue) 0%, #1e293b 100%);
            min-height: 100vh;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }
        
        /* Hero Section */
        .hero {
            padding: 4rem 0;
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        
        .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="rgba(255,255,255,0.05)"/><circle cx="75" cy="75" r="1" fill="rgba(255,255,255,0.03)"/><circle cx="50" cy="10" r="0.5" fill="rgba(255,255,255,0.04)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
            opacity: 0.3;
        }
        
        .hero-content {
            position: relative;
            z-index: 1;
        }
        
        .hero-hook {
            font-size: 3.5rem;
            font-weight: 900;
            margin-bottom: 1.5rem;
            line-height: 1.1;
            color: white;
        }
        
        .hero-subhook {
            font-size: 1.3rem;
            margin-bottom: 2.5rem;
            color: #cbd5e1;
        }
        
        .intrigue-statement {
            background: rgba(255, 107, 53, 0.15);
            border: 2px solid var(--electric-orange);
            padding: 2rem;
            border-radius: 12px;
            font-size: 1.2rem;
            max-width: 800px;
            margin: 2rem auto;
            backdrop-filter: blur(10px);
        }
        
        /* Mystery Section */
        .mystery-section {
            padding: 4rem 0;
            background: rgba(15, 23, 42, 0.8);
        }
        
        .mystery-title {
            text-align: center;
            font-size: 2.2rem;
            font-weight: 700;
            margin-bottom: 3rem;
            color: white;
        }
        
        .mystery-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
        }
        
        .mystery-box {
            background: linear-gradient(145deg, #1e293b, #334155);
            padding: 2rem;
            border-radius: 12px;
            text-align: center;
            position: relative;
            cursor: pointer;
            transition: all 0.3s ease;
            border: 2px solid transparent;
            transform: translateZ(0);
        }
        
        .mystery-box:hover {
            transform: translateY(-5px);
            border-color: var(--electric-orange);
            box-shadow: 0 10px 30px rgba(255, 107, 53, 0.2);
        }
        
        .mystery-number {
            font-size: 2.5rem;
            font-weight: 900;
            color: var(--electric-orange);
            margin-bottom: 1rem;
        }
        
        .mystery-hook {
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 1rem;
            color: white;
        }
        
        .mystery-tease {
            font-size: 0.95rem;
            color: #94a3b8;
            line-height: 1.5;
        }
        
        .mystery-reveal {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(145deg, var(--electric-orange), #e55a2b);
            border-radius: 12px;
            padding: 2rem;
            opacity: 0;
            transition: opacity 0.3s ease;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
        
        .mystery-box:hover .mystery-reveal {
            opacity: 1;
        }
        
        .reveal-title {
            font-size: 1.2rem;
            font-weight: 700;
            color: white;
            margin-bottom: 1rem;
        }
        
        .reveal-impact {
            font-size: 0.9rem;
            color: rgba(255, 255, 255, 0.9);
        }
        
        /* Interactive Questions */
        .questions-section {
            padding: 4rem 0;
        }
        
        .questions-container {
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
        }
        
        .questions-intro {
            margin-bottom: 3rem;
        }
        
        .questions-intro h2 {
            font-size: 2.5rem;
            font-weight: 800;
            color: white;
            margin-bottom: 1rem;
        }
        
        .question-card {
            background: rgba(30, 41, 59, 0.8);
            border-radius: 16px;
            padding: 2.5rem;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.3);
            border: 2px solid #334155;
            display: none;
            backdrop-filter: blur(10px);
            transform: translateZ(0);
        }
        
        .question-card.active {
            display: block;
            animation: fadeInUp 0.5s ease-out;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .progress-bar {
            background: #334155;
            height: 8px;
            border-radius: 4px;
            margin-bottom: 2rem;
            overflow: hidden;
        }
        
        .progress-fill {
            background: linear-gradient(90deg, var(--electric-orange), var(--danger-red));
            height: 100%;
            transition: width 0.3s ease;
        }
        
        .progress-info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
            font-size: 0.9rem;
            color: #94a3b8;
        }
        
        .question-title {
            font-size: 1.5rem;
            font-weight: 700;
            color: white;
            margin-bottom: 2rem;
        }
        
        .answer-options {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        
        .answer-option {
            background: rgba(51, 65, 85, 0.5);
            border: 2px solid #475569;
            border-radius: 12px;
            padding: 1.5rem;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: left;
            font-size: 1rem;
            color: white;
        }
        
        .answer-option:hover {
            border-color: var(--electric-orange);
            background: rgba(255, 107, 53, 0.1);
            transform: translateX(5px);
        }
        
        .results-card {
            display: none;
            background: linear-gradient(135deg, var(--danger-red), #b91c1c);
            color: white;
            border-radius: 16px;
            padding: 2.5rem;
            margin-top: 2rem;
            text-align: center;
        }
        
        .results-icon {
            background: rgba(255, 255, 255, 0.2);
            color: white;
            font-weight: 800;
            font-size: 0.9rem;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            display: inline-block;
            margin-bottom: 1rem;
        }
        
        .results-title {
            font-size: 1.5rem;
            font-weight: 700;
            margin-bottom: 1.5rem;
        }
        
        .personalized-preview {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            padding: 1.5rem;
            margin-bottom: 2rem;
        }
        
        .results-cta {
            margin-top: 2rem;
        }
        
        .results-text {
            margin-bottom: 1rem;
            font-size: 1.1rem;
        }
        
        /* CTA Section */
        .cta-section {
            padding: 4rem 0;
            text-align: center;
        }
        
        .cta-hook {
            font-size: 2.5rem;
            font-weight: 800;
            margin-bottom: 1rem;
            color: white;
        }
        
        .cta-subhook {
            font-size: 1.2rem;
            margin-bottom: 2rem;
            color: #cbd5e1;
        }
        
        .value-stack {
            background: rgba(255, 107, 53, 0.1);
            border: 2px solid var(--electric-orange);
            padding: 2rem;
            border-radius: 12px;
            margin: 2rem auto;
            max-width: 600px;
            text-align: left;
        }
        
        .value-item {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1rem;
            font-size: 1.1rem;
            color: #e2e8f0;
        }
        
        .value-check {
            color: var(--success-green);
            font-size: 1.2rem;
        }
        
        .cta-button {
            display: inline-block;
            background: linear-gradient(145deg, var(--electric-orange), #e55a2b);
            color: white;
            font-weight: 800;
            font-size: 1.3rem;
            padding: 1.5rem 3rem;
            border-radius: 8px;
            text-decoration: none;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            box-shadow: 0 10px 25px rgba(255, 107, 53, 0.3);
            transition: all 0.3s ease;
            animation: gentle-pulse 3s infinite;
            transform: translateZ(0);
        }
        
        .cta-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 35px rgba(255, 107, 53, 0.4);
        }
        
        @keyframes gentle-pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
        
        .guarantee {
            margin-top: 2rem;
            font-size: 0.95rem;
            color: #94a3b8;
        }
        
        .guarantee strong {
            color: var(--success-green);
        }
        
        /* Footer */
        .footer {
            padding: 3rem 0 2rem;
            background: rgba(2, 6, 23, 0.8);
            text-align: center;
            font-size: 0.9rem;
            color: #64748b;
            border-top: 1px solid #334155;
        }
        
        /* Mobile Responsiveness */
        @media (max-width: 768px) {
            .hero-hook {
                font-size: 2.2rem;
                line-height: 1.2;
            }
            
            .hero-subhook {
                font-size: 1.1rem;
            }
            
            .mystery-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .container {
                padding: 0 15px;
            }
        }
        
        /* Tablet optimization */
        @media (max-width: 1024px) and (min-width: 769px) {
            .hero-hook {
                font-size: 3rem;
            }
            
            .mystery-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
    </style>
    
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=${gaTrackingId}"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${gaTrackingId}');
        gtag('event', 'ab_test_view', { 'variant': 'A' });
    </script>
</head>
<body>
    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            <div class="hero-content">
                <h1 class="hero-hook">Waarom verlies je €27.500 per jaar aan kostbare recruitment fouten?</h1>
                <p class="hero-subhook">
                    3 kritieke fouten kosten technische bedrijven gemiddeld €27.500 per jaar aan gemiste talent. 
                    Ontdek in 10 minuten welke dat zijn voor jouw bedrijf.
                </p>
                <div class="intrigue-statement">
                    "Onze RecruitmentAPK toonde aan dat we €43.200 misliepen door 3 simpele fouten. 
                    Binnen 30 dagen waren we 40% effectiever." 
                    <strong>- Engineering Manager, 150+ werknemers</strong>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Mystery Section -->
    <section class="mystery-section">
        <div class="container">
            <h2 class="mystery-title">Welke van deze kostbare fouten herken jij?</h2>
            <div class="mystery-grid">
                <div class="mystery-box">
                    <div class="mystery-number">01</div>
                    <div class="mystery-hook">De "Zwarte Gat" Fout</div>
                    <div class="mystery-tease">
                        89% van kandidaten verdwijnt hierdoor spoorloos uit je proces binnen 72 uur...
                    </div>
                    <div class="mystery-reveal">
                        <div class="reveal-title">Geen Gestructureerde Follow-up</div>
                        <div class="reveal-impact">Kandidaten krijgen geen updates en kiezen voor snellere concurrenten. Gemiddeld verlies: €8.400 per jaar.</div>
                    </div>
                </div>
                
                <div class="mystery-box">
                    <div class="mystery-number">02</div>
                    <div class="mystery-hook">De "Onzichtbare Vacature"</div>
                    <div class="mystery-tease">
                        Je ideale kandidaten scrollen voorbij zonder je te zien...
                    </div>
                    <div class="mystery-reveal">
                        <div class="reveal-title">Zwakke Job Posting Optimalisatie</div>
                        <div class="reveal-impact">Slechte SEO en aantrekkingskracht zorgen voor 60% minder views. Gemist potentieel: €12.300 per jaar.</div>
                    </div>
                </div>
                
                <div class="mystery-box">
                    <div class="mystery-number">03</div>
                    <div class="mystery-hook">De "Interview Bottleneck"</div>
                    <div class="mystery-tease">
                        Goede kandidaten haken af tijdens jouw selectieproces...
                    </div>
                    <div class="mystery-reveal">
                        <div class="reveal-title">Trage Decision Making</div>
                        <div class="reveal-impact">11+ weken gemiddelde doorlooptijd terwijl A-players binnen 1 week beslissen. Kostenpost: €6.800 per jaar.</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Interactive Questions -->
    <section class="questions-section">
        <div class="container">
            <div class="questions-container">
                <div class="questions-intro">
                    <h2>Hoe groot is jouw verlies?</h2>
                    <p>Beantwoord 4 snelle vragen voor jouw persoonlijke Reality Check</p>
                </div>
                
                <div class="question-card active" data-question="1">
                    <div class="progress-info">
                        <span class="progress-indicator">Vraag 1 van 4</span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 25%"></div>
                        </div>
                        <span class="progress-text">1 van 4</span>
                    </div>
                    <h3 class="question-title">Hoe groot is jouw tech team momenteel?</h3>
                    <div class="answer-options">
                        <button class="answer-option" onclick="nextQuestion(2, '5-15 mensen')">
                            <span class="option-text">5-15 mensen (startup scale)</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(2, '15-50 mensen')">
                            <span class="option-text">15-50 mensen (scale-up fase)</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(2, '50+ mensen')">
                            <span class="option-text">50+ mensen (enterprise)</span>
                        </button>
                    </div>
                </div>
                
                <div class="question-card" data-question="2">
                    <div class="progress-info">
                        <span class="progress-indicator">Vraag 2 van 4</span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 50%"></div>
                        </div>
                        <span class="progress-text">2 van 4</span>
                    </div>
                    <h3 class="question-title">Hoe lang duurt het gemiddeld om een technische positie te vullen?</h3>
                    <div class="answer-options">
                        <button class="answer-option" onclick="nextQuestion(3, '4-8 weken')">
                            <span class="option-text">4-8 weken (snel)</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(3, '8-12 weken')">
                            <span class="option-text">8-12 weken (gemiddeld)</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(3, '12+ weken')">
                            <span class="option-text">12+ weken (te langzaam)</span>
                        </button>
                    </div>
                </div>
                
                <div class="question-card" data-question="3">
                    <div class="progress-info">
                        <span class="progress-indicator">Vraag 3 van 4</span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 75%"></div>
                        </div>
                        <span class="progress-text">3 van 4</span>
                    </div>
                    <h3 class="question-title">Wat is je grootste recruitment uitdaging?</h3>
                    <div class="answer-options">
                        <button class="answer-option" onclick="nextQuestion(4, 'Te weinig kandidaten')">
                            <span class="option-text">Te weinig kandidaten die solliciteren</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(4, 'Slechte kwaliteit')">
                            <span class="option-text">Kandidaten komen niet door screening</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(4, 'Proces te traag')">
                            <span class="option-text">Goede kandidaten haken af tijdens proces</span>
                        </button>
                    </div>
                </div>
                
                <div class="question-card" data-question="4">
                    <div class="progress-info">
                        <span class="progress-indicator">Vraag 4 van 4</span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 100%"></div>
                        </div>
                        <span class="progress-text">4 van 4</span>
                    </div>
                    <h3 class="question-title">Wat zou voor jou de meeste waarde opleveren?</h3>
                    <div class="answer-options">
                        <button class="answer-option" onclick="showResults('Kostenbesparing')">
                            <span class="option-text">€25K+ per jaar besparen</span>
                        </button>
                        <button class="answer-option" onclick="showResults('Snelheid')">
                            <span class="option-text">50% sneller posities vullen</span>
                        </button>
                        <button class="answer-option" onclick="showResults('Kwaliteit')">
                            <span class="option-text">Betere kandidaten aantrekken</span>
                        </button>
                    </div>
                </div>
                
                <div class="results-card" id="results-card">
                    <div class="results-icon">CRISIS GEDETECTEERD</div>
                    <h3 class="results-title">Op basis van jouw antwoorden zie je €34.200 mis...</h3>
                    <div class="personalized-preview" id="personalized-preview">
                        <!-- Dynamic content -->
                    </div>
                    <div class="results-cta">
                        <p class="results-text">Klaar voor jouw volledige RecruitmentAPK?</p>
                        <button onclick="openTypeformPopup()" class="cta-button">Ontdek mijn fouten</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- CTA Section -->
    <section class="cta-section">
        <div class="container">
            <h2 class="cta-hook">Stop met geld verspillen aan recruitment fouten</h2>
            <p class="cta-subhook">Professionele APK van je recruitment proces + concrete actieplan</p>
            
            <div class="value-stack">
                <div class="value-item">
                    <span class="value-check">✓</span>
                    <span>Uitgebreide audit van je wervingsproces vs. 150+ technische bedrijven</span>
                </div>
                <div class="value-item">
                    <span class="value-check">✓</span>
                    <span>Fouten-analyse met exacte kostenberekening + verlies per jaar</span>
                </div>
                <div class="value-item">
                    <span class="value-check">✓</span>
                    <span>30-dagen actieplan met prioriteiten en quick wins</span>
                </div>
                <div class="value-item">
                    <span class="value-check">✓</span>
                    <span>ROI calculator en verwachte besparingen overzicht</span>
                </div>
                <div class="value-item">
                    <span class="value-check">✓</span>
                    <span>Professioneel schriftelijk rapport + persoonlijk strategiegesprek</span>
                </div>
            </div>
            
            <button onclick="openTypeformPopup()" class="cta-button">Start Mijn RecruitmentAPK</button>
            
            <p class="guarantee">
                <strong>100% Kosteloos</strong> • Geen verplichtingen • <strong>Direct bruikbare inzichten</strong>
            </p>
        </div>
    </section>
    
    <footer class="footer">
        <div class="container">
            © 2025 Recruitin - Professional Recruitment Auditing | Specialist sinds 2011
        </div>
    </footer>

    <script>
        let userAnswers = {};
        
        function nextQuestion(questionNumber, answer) {
            // Store answer
            userAnswers[\`q\${questionNumber - 1}\`] = answer;
            
            // Hide current question
            document.querySelectorAll('.question-card').forEach(card => {
                card.classList.remove('active');
            });
            
            // Show next question
            if (questionNumber <= 4) {
                document.querySelector(\`[data-question="\${questionNumber}"]\`).classList.add('active');
            }
        }
        
        function showResults(finalAnswer) {
            userAnswers['q4'] = finalAnswer;
            
            // Hide questions
            document.querySelectorAll('.question-card').forEach(card => {
                card.classList.remove('active');
            });
            
            // Generate personalized preview
            let lossAmount = 34200; // Base amount
            let issues = [];
            
            // Adjust based on company size
            if (userAnswers.q1 === '50+ mensen') {
                lossAmount += 15000;
                issues.push("Enterprise-schaal inefficiënties");
            } else if (userAnswers.q1 === '15-50 mensen') {
                lossAmount += 8000;
                issues.push("Scale-up recruitment bottlenecks");
            }
            
            // Adjust based on timeline
            if (userAnswers.q2 === '12+ weken') {
                lossAmount += 12000;
                issues.push("Extreem trage decision-making");
            } else if (userAnswers.q2 === '8-12 weken') {
                lossAmount += 6000;
                issues.push("Suboptimale proces efficiency");
            }
            
            // Generate preview content
            const preview = \`
                <h4>📊 Jouw Geschatte Verlies: €\${lossAmount.toLocaleString()} per jaar</h4>
                <div style="background: rgba(255,255,255,0.2); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <strong>Gedetecteerde Problemen:</strong><br>
                    \${issues.map(issue => \`• \${issue}\`).join('<br>')}
                    <br><br>
                    <strong>Prioriteit:</strong> \${finalAnswer === 'Kostenbesparing' ? 'Directe kostenbesparing' : finalAnswer === 'Snelheid' ? 'Proces versnelling' : 'Kandidaat kwaliteit verbetering'}
                </div>
                <p>Ontdek in je volledige RecruitmentAPK hoe je dit kunt omdraaien in €\${Math.floor(lossAmount * 0.8).toLocaleString()} aan besparingen.</p>
            \`;
            
            document.getElementById('personalized-preview').innerHTML = preview;
            
            // Show results
            document.getElementById('results-card').style.display = 'block';
        }
        
        // GA4 tracking
        gtag('event', 'ab_test_view', { 'variant': 'A' });
        
        // Track question progression
        let originalNextQuestion = nextQuestion;
        nextQuestion = function(questionNumber, answer) {
            gtag('event', 'question_answered', {
                variant: 'A',
                question_number: questionNumber - 1,
                answer: answer,
                progress_percentage: ((questionNumber - 1) / 4) * 100
            });
            return originalNextQuestion(questionNumber, answer);
        };
        
        // Track results shown
        let originalShowResults = showResults;
        showResults = function(finalAnswer) {
            gtag('event', 'quiz_completed', {
                variant: 'A',
                final_answer: finalAnswer,
                completion_rate: 100
            });
            return originalShowResults(finalAnswer);
        };
        
        // Initialize Typeform Popup
        const typeformPopup = window.tf.createPopup('cuGe3IEC', {
            medium: 'recruitmentapk-ab-test',
            hidden: {
                variant: 'A',
                source: 'landing_page',
                utm_campaign: 'recruitment_apk',
                utm_medium: 'popup'
            },
            onSubmit: function(data) {
                gtag('event', 'typeform_submit', {
                    variant: 'A',
                    response_id: data.responseId,
                    conversion: true
                });
                
                gtag('event', 'conversion', {
                    variant: 'A',
                    event_category: 'form_submission',
                    event_label: 'typeform_submit',
                    value: 2125,
                    currency: 'EUR'
                });
            },
            onReady: function() {
                console.log('Typeform popup is ready');
            }
        });
        
        // Global function to open popup
        window.openTypeformPopup = function() {
            gtag('event', 'typeform_click', {
                variant: 'A',
                button_location: event.target.closest('section')?.className || 'unknown',
                button_text: event.target.textContent.trim(),
                conversion: true
            });
            
            typeformPopup.open();
        };
    </script>
</body>
</html>`;
}

function generateVariantB(gaTrackingId = 'G-KZPV2MG4QW') {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>RecruitmentAPK: Ontdek je €35.000 potentieel</title>
    
    <!-- Performance Optimizations -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://www.googletagmanager.com">
    <link rel="preconnect" href="https://form.typeform.com">
    
    <!-- DNS Prefetch for external resources -->
    <link rel="dns-prefetch" href="//analytics.google.com">
    <link rel="dns-prefetch" href="//www.google-analytics.com">
    
    <!-- Typeform Embed SDK -->
    <script src="//embed.typeform.com/next/embed.js"></script>
    <link rel="stylesheet" href="//embed.typeform.com/next/css/slider.css" />
    
    <!-- SEO Optimizations -->
    <meta name="description" content="Ontdek €35.000 onbenut recruitment potentieel bij Nederlandse tech bedrijven. Gratis Potentieel Analyse in 5 minuten.">
    <meta name="keywords" content="recruitment potentieel, tech hiring, HRM operations, hiring optimization, recruitment efficiency">
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#0f172a">
    
    <!-- Open Graph for social sharing -->
    <meta property="og:title" content="RecruitmentAPK: Ontdek je €35.000 Potentieel">
    <meta property="og:description" content="3 verborgen kansen leveren tech bedrijven €35.000 extra waarde per jaar op.">
    <meta property="og:type" content="website">
    
    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="RecruitmentAPK: €35.000 Potentieel">
    <meta name="twitter:description" content="Gratis potentieel analyse van je recruitment proces in 5 minuten.">
    
    <!-- Structured Data -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "RecruitmentAPK Potentieel Analyse",
      "description": "Ontdek onbenut potentieel in recruitment processen voor tech bedrijven",
      "provider": {
        "@type": "Organization",
        "name": "RecruitIN",
        "url": "https://recruitin.nl"
      },
      "areaServed": "Nederland",
      "serviceType": "Recruitment Consultancy"
    }
    </script>
    
    <style>
        /* Performance Critical CSS */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        /* Reduce motion for accessibility */
        @media (prefers-reduced-motion: reduce) {
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        }
        
        :root {
            --deep-blue: #0f172a;
            --electric-orange: #ff6b35;
            --soft-gray: #f8fafc;
            --success-green: #059669;
            --warm-yellow: #f59e0b;
            --bright-green: #10b981;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: white;
            background: linear-gradient(135deg, var(--deep-blue) 0%, #1e293b 100%);
            min-height: 100vh;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }
        
        /* Hero Section */
        .hero {
            padding: 4rem 0;
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        
        .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="rgba(255,255,255,0.05)"/><circle cx="75" cy="75" r="1" fill="rgba(255,255,255,0.03)"/><circle cx="50" cy="10" r="0.5" fill="rgba(255,255,255,0.04)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
            opacity: 0.3;
        }
        
        .hero-content {
            position: relative;
            z-index: 1;
        }
        
        .hero-hook {
            font-size: 3.5rem;
            font-weight: 900;
            margin-bottom: 1.5rem;
            line-height: 1.1;
            color: white;
        }
        
        .hero-subhook {
            font-size: 1.3rem;
            margin-bottom: 2.5rem;
            color: #cbd5e1;
        }
        
        .intrigue-statement {
            background: rgba(16, 185, 129, 0.15);
            border: 2px solid var(--bright-green);
            padding: 2rem;
            border-radius: 12px;
            font-size: 1.2rem;
            max-width: 800px;
            margin: 2rem auto;
            backdrop-filter: blur(10px);
        }
        
        /* Mystery Section */
        .mystery-section {
            padding: 4rem 0;
            background: rgba(15, 23, 42, 0.8);
        }
        
        .mystery-title {
            text-align: center;
            font-size: 2.2rem;
            font-weight: 700;
            margin-bottom: 3rem;
            color: white;
        }
        
        .mystery-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
        }
        
        .mystery-box {
            background: linear-gradient(145deg, #1e293b, #334155);
            padding: 2rem;
            border-radius: 12px;
            text-align: center;
            position: relative;
            cursor: pointer;
            transition: all 0.3s ease;
            border: 2px solid transparent;
            transform: translateZ(0);
        }
        
        .mystery-box:hover {
            transform: translateY(-5px);
            border-color: var(--bright-green);
            box-shadow: 0 10px 30px rgba(16, 185, 129, 0.2);
        }
        
        .mystery-number {
            font-size: 2.5rem;
            font-weight: 900;
            color: var(--bright-green);
            margin-bottom: 1rem;
        }
        
        .mystery-hook {
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 1rem;
            color: white;
        }
        
        .mystery-tease {
            font-size: 0.95rem;
            color: #94a3b8;
            line-height: 1.5;
        }
        
        .mystery-reveal {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(145deg, var(--bright-green), var(--success-green));
            border-radius: 12px;
            padding: 2rem;
            opacity: 0;
            transition: opacity 0.3s ease;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
        
        .mystery-box:hover .mystery-reveal {
            opacity: 1;
        }
        
        .reveal-title {
            font-size: 1.2rem;
            font-weight: 700;
            color: white;
            margin-bottom: 1rem;
        }
        
        .reveal-impact {
            font-size: 0.9rem;
            color: rgba(255, 255, 255, 0.9);
        }
        
        /* Interactive Questions */
        .questions-section {
            padding: 4rem 0;
        }
        
        .questions-container {
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
        }
        
        .questions-intro {
            margin-bottom: 3rem;
        }
        
        .questions-intro h2 {
            font-size: 2.5rem;
            font-weight: 800;
            color: white;
            margin-bottom: 1rem;
        }
        
        .question-card {
            background: rgba(30, 41, 59, 0.8);
            border-radius: 16px;
            padding: 2.5rem;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.3);
            border: 2px solid #334155;
            display: none;
            backdrop-filter: blur(10px);
            transform: translateZ(0);
        }
        
        .question-card.active {
            display: block;
            animation: fadeInUp 0.5s ease-out;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .progress-bar {
            background: #334155;
            height: 8px;
            border-radius: 4px;
            margin-bottom: 2rem;
            overflow: hidden;
        }
        
        .progress-fill {
            background: linear-gradient(90deg, var(--bright-green), var(--success-green));
            height: 100%;
            transition: width 0.3s ease;
        }
        
        .progress-info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
            font-size: 0.9rem;
            color: #94a3b8;
        }
        
        .question-title {
            font-size: 1.5rem;
            font-weight: 700;
            color: white;
            margin-bottom: 2rem;
        }
        
        .answer-options {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        
        .answer-option {
            background: rgba(51, 65, 85, 0.5);
            border: 2px solid #475569;
            border-radius: 12px;
            padding: 1.5rem;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: left;
            font-size: 1rem;
            color: white;
        }
        
        .answer-option:hover {
            border-color: var(--bright-green);
            background: rgba(16, 185, 129, 0.1);
            transform: translateX(5px);
        }
        
        .results-card {
            display: none;
            background: linear-gradient(135deg, var(--bright-green), var(--success-green));
            color: white;
            border-radius: 16px;
            padding: 2.5rem;
            margin-top: 2rem;
            text-align: center;
        }
        
        .results-icon {
            background: rgba(255, 255, 255, 0.2);
            color: white;
            font-weight: 800;
            font-size: 0.9rem;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            display: inline-block;
            margin-bottom: 1rem;
        }
        
        .results-title {
            font-size: 1.5rem;
            font-weight: 700;
            margin-bottom: 1.5rem;
        }
        
        .personalized-preview {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            padding: 1.5rem;
            margin-bottom: 2rem;
        }
        
        .results-cta {
            margin-top: 2rem;
        }
        
        .results-text {
            margin-bottom: 1rem;
            font-size: 1.1rem;
        }
        
        /* CTA Section */
        .cta-section {
            padding: 4rem 0;
            text-align: center;
        }
        
        .cta-hook {
            font-size: 2.5rem;
            font-weight: 800;
            margin-bottom: 1rem;
            color: white;
        }
        
        .cta-subhook {
            font-size: 1.2rem;
            margin-bottom: 2rem;
            color: #cbd5e1;
        }
        
        .value-stack {
            background: rgba(16, 185, 129, 0.1);
            border: 2px solid var(--bright-green);
            padding: 2rem;
            border-radius: 12px;
            margin: 2rem auto;
            max-width: 600px;
            text-align: left;
        }
        
        .value-item {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1rem;
            font-size: 1.1rem;
            color: #e2e8f0;
        }
        
        .value-check {
            color: var(--bright-green);
            font-size: 1.2rem;
        }
        
        .cta-button {
            display: inline-block;
            background: linear-gradient(145deg, var(--bright-green), var(--success-green));
            color: white;
            font-weight: 800;
            font-size: 1.3rem;
            padding: 1.5rem 3rem;
            border-radius: 8px;
            text-decoration: none;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
            transition: all 0.3s ease;
            animation: gentle-pulse 3s infinite;
            transform: translateZ(0);
        }
        
        .cta-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 35px rgba(16, 185, 129, 0.4);
        }
        
        @keyframes gentle-pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
        
        .guarantee {
            margin-top: 2rem;
            font-size: 0.95rem;
            color: #94a3b8;
        }
        
        .guarantee strong {
            color: var(--bright-green);
        }
        
        /* Footer */
        .footer {
            padding: 3rem 0 2rem;
            background: rgba(2, 6, 23, 0.8);
            text-align: center;
            font-size: 0.9rem;
            color: #64748b;
            border-top: 1px solid #334155;
        }
        
        /* Mobile Responsiveness */
        @media (max-width: 768px) {
            .hero-hook {
                font-size: 2.5rem;
            }
            
            .mystery-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .container {
                padding: 0 15px;
            }
        }
    </style>
    
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=${gaTrackingId}"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${gaTrackingId}');
        gtag('event', 'ab_test_view', { 'variant': 'B' });
    </script>
</head>
<body>
    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            <div class="hero-content">
                <h1 class="hero-hook">Waarom mis je €35.000 aan onbenut recruitment potentieel?</h1>
                <p class="hero-subhook">
                    3 verborgen kansen leveren technische bedrijven gemiddeld €35.000 extra waarde per jaar op. 
                    Ontdek in 10 minuten welke kansen er voor jouw bedrijf liggen.
                </p>
                <div class="intrigue-statement">
                    "Onze RecruitmentAPK onthulde €47.300 aan onbenut potentieel. 
                    Met de juiste optimalisaties realiseerden we binnen 6 weken 52% betere resultaten." 
                    <strong>- Technisch Manager, 150+ werknemers</strong>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Mystery Section -->
    <section class="mystery-section">
        <div class="container">
            <h2 class="mystery-title">Welke van deze waardevolle kansen herken jij?</h2>
            <div class="mystery-grid">
                <div class="mystery-box">
                    <div class="mystery-number">01</div>
                    <div class="mystery-hook">De "Verborgen Efficiency" Kans</div>
                    <div class="mystery-tease">
                        73% van bedrijven heeft 2-4 optimalisatie mogelijkheden die €15.200 per jaar kunnen opleveren...
                    </div>
                    <div class="mystery-reveal">
                        <div class="reveal-title">Proces Optimalisatie Potentieel</div>
                        <div class="reveal-impact">Door systematische analyse identificeren we gemiddeld 3,7 verbetermogelijkheden per bedrijf. Gemiddelde waarde: €15.200 per jaar.</div>
                    </div>
                </div>
                
                <div class="mystery-box">
                    <div class="mystery-number">02</div>
                    <div class="mystery-hook">De "Talent Magneet" Kans</div>
                    <div class="mystery-tease">
                        Je kunt 60% meer gekwalificeerde kandidaten aantrekken door slimme positionering...
                    </div>
                    <div class="mystery-reveal">
                        <div class="reveal-title">Werkgeversmerk Versterking</div>
                        <div class="reveal-impact">Geoptimaliseerd werkgeversmerk trekt 67% meer gekwalificeerde sollicitaties aan binnen 60 dagen. Waarde: €18.600 per jaar.</div>
                    </div>
                </div>
                
                <div class="mystery-box">
                    <div class="mystery-number">03</div>
                    <div class="mystery-hook">De "Smart Technology" Kans</div>
                    <div class="mystery-tease">
                        Door betere benutting van je huidige tools kun je 45% tijd besparen...
                    </div>
                    <div class="mystery-reveal">
                        <div class="reveal-title">Technologie Optimalisatie</div>
                        <div class="reveal-impact">Volledige benutting van bestaande systemen bespaart gemiddeld 45% administratieve tijd. Efficiency waarde: €11.500 per jaar.</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Interactive Questions -->
    <section class="questions-section">
        <div class="container">
            <div class="questions-container">
                <div class="questions-intro">
                    <h2>Hoeveel potentieel heb jij?</h2>
                    <p>Beantwoord 4 snelle vragen voor jouw persoonlijke Potentieel Analyse</p>
                </div>
                
                <div class="question-card active" data-question="1">
                    <div class="progress-info">
                        <span class="progress-indicator">Vraag 1 van 4</span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 25%"></div>
                        </div>
                        <span class="progress-text">1 van 4</span>
                    </div>
                    <h3 class="question-title">Hoe groot is jouw tech team momenteel?</h3>
                    <div class="answer-options">
                        <button class="answer-option" onclick="nextQuestion(2, '5-15 mensen')">
                            <span class="option-text">5-15 mensen (startup scale)</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(2, '15-50 mensen')">
                            <span class="option-text">15-50 mensen (scale-up fase)</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(2, '50+ mensen')">
                            <span class="option-text">50+ mensen (enterprise)</span>
                        </button>
                    </div>
                </div>
                
                <div class="question-card" data-question="2">
                    <div class="progress-info">
                        <span class="progress-indicator">Vraag 2 van 4</span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 50%"></div>
                        </div>
                        <span class="progress-text">2 van 4</span>
                    </div>
                    <h3 class="question-title">Hoe lang duurt het gemiddeld om een technische positie te vullen?</h3>
                    <div class="answer-options">
                        <button class="answer-option" onclick="nextQuestion(3, '4-8 weken')">
                            <span class="option-text">4-8 weken (efficiënt)</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(3, '8-12 weken')">
                            <span class="option-text">8-12 weken (gemiddeld)</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(3, '12+ weken')">
                            <span class="option-text">12+ weken (optimalisatie kans)</span>
                        </button>
                    </div>
                </div>
                
                <div class="question-card" data-question="3">
                    <div class="progress-info">
                        <span class="progress-indicator">Vraag 3 van 4</span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 75%"></div>
                        </div>
                        <span class="progress-text">3 van 4</span>
                    </div>
                    <h3 class="question-title">Waar zie je de grootste groeimogelijkheid?</h3>
                    <div class="answer-options">
                        <button class="answer-option" onclick="nextQuestion(4, 'Meer kandidaten')">
                            <span class="option-text">Meer gekwalificeerde kandidaten aantrekken</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(4, 'Betere matching')">
                            <span class="option-text">Betere matching tussen rol en kandidaat</span>
                        </button>
                        <button class="answer-option" onclick="nextQuestion(4, 'Sneller proces')">
                            <span class="option-text">Snellere besluitvorming en processen</span>
                        </button>
                    </div>
                </div>
                
                <div class="question-card" data-question="4">
                    <div class="progress-info">
                        <span class="progress-indicator">Vraag 4 van 4</span>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: 100%"></div>
                        </div>
                        <span class="progress-text">4 van 4</span>
                    </div>
                    <h3 class="question-title">Wat zou voor jou de meeste waarde opleveren?</h3>
                    <div class="answer-options">
                        <button class="answer-option" onclick="showResults('Kostenbesparing')">
                            <span class="option-text">€25K+ per jaar besparen/opleveren</span>
                        </button>
                        <button class="answer-option" onclick="showResults('Snelheid')">
                            <span class="option-text">50% sneller posities vullen</span>
                        </button>
                        <button class="answer-option" onclick="showResults('Kwaliteit')">
                            <span class="option-text">Betere kandidaten aantrekken</span>
                        </button>
                    </div>
                </div>
                
                <div class="results-card" id="results-card">
                    <div class="results-icon">POTENTIEEL ANALYSE</div>
                    <h3 class="results-title">Op basis van jouw antwoorden zien we interessante kansen...</h3>
                    <div class="personalized-preview" id="personalized-preview">
                        <!-- Dynamic content -->
                    </div>
                    <div class="results-cta">
                        <p class="results-text">Klaar om je volledige potentieel te ontdekken?</p>
                        <button onclick="openTypeformSlider()" class="cta-button">Ontdek mijn potentieel</button>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- CTA Section -->
    <section class="cta-section">
        <div class="container">
            <h2 class="cta-hook">Ontdek jouw verborgen recruitment potentieel</h2>
            <p class="cta-subhook">Professionele analyse van je huidige situatie en concrete kansen voor groei</p>
            
            <div class="value-stack">
                <div class="value-item">
                    <span class="value-check">✓</span>
                    <span>Uitgebreide potentieel analyse vs. 150+ technische bedrijven</span>
                </div>
                <div class="value-item">
                    <span class="value-check">✓</span>
                    <span>Kansen assessment van je wervingsproces + concrete verbeterpunten</span>
                </div>
                <div class="value-item">
                    <span class="value-check">✓</span>
                    <span>90-dagen implementatieplan met meetbare resultaten</span>
                </div>
                <div class="value-item">
                    <span class="value-check">✓</span>
                    <span>Waarde calculatie en potentiële opbrengsten overzicht</span>
                </div>
                <div class="value-item">
                    <span class="value-check">✓</span>
                    <span>Professioneel schriftelijk rapport + persoonlijk strategiegesprek</span>
                </div>
            </div>
            
            <button onclick="openTypeformSlider()" class="cta-button">Start Mijn Potentieel Analyse</button>
            
            <p class="guarantee">
                <strong>100% Kosteloos</strong> • Geen verplichtingen • <strong>Direct bruikbare inzichten</strong>
            </p>
        </div>
    </section>
    
    <footer class="footer">
        <div class="container">
            © 2025 Recruitin - Ontdek je Recruitment Potentieel | Professional sinds 2011
        </div>
    </footer>

    <script>
        let userAnswers = {};
        
        function nextQuestion(questionNumber, answer) {
            // Store answer
            userAnswers[\`q\${questionNumber - 1}\`] = answer;
            
            // Hide current question
            document.querySelectorAll('.question-card').forEach(card => {
                card.classList.remove('active');
            });
            
            // Show next question
            if (questionNumber <= 4) {
                document.querySelector(\`[data-question="\${questionNumber}"]\`).classList.add('active');
            }
        }
        
        function showResults(finalAnswer) {
            userAnswers['q4'] = finalAnswer;
            
            // Hide questions
            document.querySelectorAll('.question-card').forEach(card => {
                card.classList.remove('active');
            });
            
            // Generate personalized preview
            let potentialAmount = 35000; // Base amount
            let opportunities = [];
            
            // Adjust based on company size
            if (userAnswers.q1 === '50+ mensen') {
                potentialAmount += 18000;
                opportunities.push("Enterprise-schaal optimalisaties");
            } else if (userAnswers.q1 === '15-50 mensen') {
                potentialAmount += 12000;
                opportunities.push("Scale-up efficiency kansen");
            }
            
            // Adjust based on timeline
            if (userAnswers.q2 === '12+ weken') {
                potentialAmount += 15000;
                opportunities.push("Significante proces versnelling mogelijkheden");
            } else if (userAnswers.q2 === '8-12 weken') {
                potentialAmount += 8000;
                opportunities.push("Proces optimalisatie potentieel");
            }
            
            // Generate preview content
            const preview = \`
                <h4>🎯 Jouw Geschat Potentieel: €\${potentialAmount.toLocaleString()} per jaar</h4>
                <div style="background: rgba(255,255,255,0.2); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <strong>Geïdentificeerde Kansen:</strong><br>
                    \${opportunities.map(opp => \`• \${opp}\`).join('<br>')}
                    <br><br>
                    <strong>Focus Gebied:</strong> \${finalAnswer === 'Kostenbesparing' ? 'Waarde maximalisatie' : finalAnswer === 'Snelheid' ? 'Proces acceleratie' : 'Talent kwaliteit verbetering'}
                </div>
                <p>Ontdek in je volledige Potentieel Analyse hoe je dit kunt realiseren met een concrete 90-dagen roadmap.</p>
            \`;
            
            document.getElementById('personalized-preview').innerHTML = preview;
            
            // Show results
            document.getElementById('results-card').style.display = 'block';
        }
        
        // GA4 tracking
        gtag('event', 'ab_test_view', { 'variant': 'B' });
        
        // Track question progression
        let originalNextQuestion = nextQuestion;
        nextQuestion = function(questionNumber, answer) {
            gtag('event', 'question_answered', {
                variant: 'B',
                question_number: questionNumber - 1,
                answer: answer,
                progress_percentage: ((questionNumber - 1) / 4) * 100
            });
            return originalNextQuestion(questionNumber, answer);
        };
        
        // Track results shown
        let originalShowResults = showResults;
        showResults = function(finalAnswer) {
            gtag('event', 'quiz_completed', {
                variant: 'B',
                final_answer: finalAnswer,
                completion_rate: 100
            });
            return originalShowResults(finalAnswer);
        };
        
        // Initialize Typeform Slider
        const typeformSlider = window.tf.createSlider('cuGe3IEC', {
            medium: 'recruitmentapk-ab-test',
            position: 'right',
            hidden: {
                variant: 'B',
                source: 'landing_page',
                utm_campaign: 'recruitment_apk',
                utm_medium: 'slider'
            },
            onSubmit: function(data) {
                gtag('event', 'typeform_submit', {
                    variant: 'B',
                    response_id: data.responseId,
                    conversion: true
                });
                
                gtag('event', 'conversion', {
                    variant: 'B',
                    event_category: 'form_submission',
                    event_label: 'typeform_submit',
                    value: 2340,
                    currency: 'EUR'
                });
            },
            onReady: function() {
                console.log('Typeform slider is ready');
            }
        });
        
        // Global function to open slider
        window.openTypeformSlider = function() {
            gtag('event', 'typeform_click', {
                variant: 'B',
                button_location: event.target.closest('section')?.className || 'unknown',
                button_text: event.target.textContent.trim(),
                conversion: true
            });
            
            typeformSlider.open();
        };
    </script>
</body>
</html>`;
}
