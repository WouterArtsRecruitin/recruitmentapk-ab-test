const fs = require('fs');
const path = require('path');

console.log('🏗️  Building RecruitmentAPK A/B Test...');

// Create public directory if it doesn't exist
if (!fs.existsSync('public')) {
  fs.mkdirSync('public');
}

// Create thank you pages
const thankYouPageA = `<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bedankt - Assessment Wordt Verwerkt</title>
    <style>
        body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #f0f9ff; }
        .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; }
        h1 { color: #1e40af; margin-bottom: 20px; }
        p { color: #374151; line-height: 1.6; margin-bottom: 20px; }
        .next-steps { background: #e0f2fe; padding: 20px; border-radius: 8px; margin-top: 30px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>✅ Assessment Gestart!</h1>
        <p>Bedankt voor uw interesse in onze recruitment performance assessment.</p>
        <p><strong>Wat gebeurt er nu?</strong></p>
        <div class="next-steps">
            <p>📊 Uw gegevens worden geanalyseerd</p>
            <p>📧 U ontvangt binnen 24 uur een gedetailleerd rapport</p>
            <p>📞 Onze specialist neemt contact op voor toelichting</p>
        </div>
        <p style="margin-top: 30px;">
            <strong>Wouter Arts</strong><br>
            Recruitment Performance Specialist<br>
            📞 +31 6 14314593 | 📧 warts@recruitin.nl
        </p>
    </div>
</body>
</html>`;

const thankYouPageB = `<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🎯 Uw Besparingsrapport Wordt Berekend!</title>
    <style>
        body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #fef2f2; }
        .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; border: 3px solid #dc2626; }
        h1 { color: #dc2626; margin-bottom: 20px; }
        p { color: #374151; line-height: 1.6; margin-bottom: 20px; }
        .urgency { background: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b; }
        .calculator { background: #ecfdf5; padding: 20px; border-radius: 8px; margin-top: 30px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🔥 Berekening Gestart!</h1>
        <p>Uw persoonlijke recruitment kostencalculatie is in behandeling...</p>
        
        <div class="urgency">
            <p><strong>⚡ EXCLUSIEVE ANALYSE</strong></p>
            <p>U ontvangt binnen 2 uur een volledig rapport met:</p>
            <p>💰 Exacte besparingsmogelijkheden voor uw situatie<br>
            📊 Benchmark ten opzichte van uw sector<br>
            🎯 3 concrete quick wins voor directe impact</p>
        </div>
        
        <div class="calculator">
            <p><strong>🧮 Uw Assessment Bevat:</strong></p>
            <p>✅ Kostenverlies berekening<br>
            ✅ ROI projectie<br>
            ✅ Implementatie roadmap</p>
        </div>
        
        <p style="margin-top: 30px; color: #dc2626;">
            <strong>📞 Directe vragen? Bel nu: +31 6 14314593</strong><br>
            Wouter Arts - Recruitment Performance Specialist
        </p>
    </div>
</body>
</html>`;

// Write thank you pages
fs.writeFileSync('public/thank-you.html', thankYouPageA);
fs.writeFileSync('public/thank-you-b.html', thankYouPageB);

console.log('✅ Build complete!');
console.log('📁 Generated files:');
console.log('   - public/thank-you.html');
console.log('   - public/thank-you-b.html');
