const fs = require('fs');
const https = require('https');

console.log('🔍 Validating RecruitmentAPK A/B Test Deployment...');

const checks = [
  { name: 'Project Structure', check: checkProjectStructure },
  { name: 'Configuration Files', check: checkConfigFiles },
  { name: 'Edge Functions', check: checkEdgeFunctions },
  { name: 'Serverless Functions', check: checkServerlessFunctions },
  { name: 'Environment Variables', check: checkEnvironment }
];

async function runValidation() {
  let passedChecks = 0;
  
  for (const check of checks) {
    try {
      const result = await check.check();
      if (result.success) {
        console.log(`✅ ${check.name}: ${result.message}`);
        passedChecks++;
      } else {
        console.log(`❌ ${check.name}: ${result.message}`);
      }
    } catch (error) {
      console.log(`❌ ${check.name}: ${error.message}`);
    }
  }
  
  console.log(`\n📊 Validation Results: ${passedChecks}/${checks.length} checks passed`);
  
  if (passedChecks === checks.length) {
    console.log('🎉 All validation checks passed! Deployment is ready.');
    process.exit(0);
  } else {
    console.log('⚠️  Some validation checks failed. Please review and fix issues.');
    process.exit(1);
  }
}

function checkProjectStructure() {
  const requiredDirs = ['netlify/edge-functions', 'netlify/functions', 'scripts', 'docs'];
  const requiredFiles = ['netlify.toml', 'package.json', 'README.md'];
  
  for (const dir of requiredDirs) {
    if (!fs.existsSync(dir)) {
      return { success: false, message: `Missing directory: ${dir}` };
    }
  }
  
  for (const file of requiredFiles) {
    if (!fs.existsSync(file)) {
      return { success: false, message: `Missing file: ${file}` };
    }
  }
  
  return { success: true, message: 'All required files and directories present' };
}

function checkConfigFiles() {
  try {
    const netlifyConfig = fs.readFileSync('netlify.toml', 'utf8');
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    
    if (!netlifyConfig.includes('edge_functions')) {
      return { success: false, message: 'Edge functions not configured in netlify.toml' };
    }
    
    if (!packageJson.scripts || !packageJson.scripts.build) {
      return { success: false, message: 'Build script missing in package.json' };
    }
    
    return { success: true, message: 'Configuration files are valid' };
  } catch (error) {
    return { success: false, message: `Configuration validation failed: ${error.message}` };
  }
}

function checkEdgeFunctions() {
  const edgeFunctionPath = 'netlify/edge-functions/ab-test.js';
  
  if (!fs.existsSync(edgeFunctionPath)) {
    return { success: false, message: 'Edge function file missing' };
  }
  
  const edgeFunction = fs.readFileSync(edgeFunctionPath, 'utf8');
  
  if (!edgeFunction.includes('generateVariantA') || !edgeFunction.includes('generateVariantB')) {
    return { success: false, message: 'Variant generation functions missing' };
  }
  
  return { success: true, message: 'Edge function is properly configured' };
}

function checkServerlessFunctions() {
  const functions = ['submit-lead.js', 'health.js'];
  
  for (const func of functions) {
    const funcPath = `netlify/functions/${func}`;
    if (!fs.existsSync(funcPath)) {
      return { success: false, message: `Missing function: ${func}` };
    }
  }
  
  return { success: true, message: 'All serverless functions present' };
}

function checkEnvironment() {
  if (!fs.existsSync('.env')) {
    return { success: false, message: 'Environment file (.env) not found' };
  }
  
  return { success: true, message: 'Environment configuration available' };
}

runValidation();
