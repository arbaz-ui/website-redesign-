// ═══════════════════════════════════════
// VERIFICATION SCRIPT FOR FIXFIT REVAMP
// ═══════════════════════════════════════
const fs = require('fs');
const path = require('path');
const htmlPath = path.join(__dirname, 'index.html');
const cssPath = path.join(__dirname, 'style.css');
const jsPath = path.join(__dirname, 'app.js');
console.log('🔍 Starting local code integration checks...');
// Check if all files exist
const files = [htmlPath, cssPath, jsPath];
files.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ File exists: ${path.basename(file)} (${fs.statSync(file).size} bytes)`);
  } else {
    console.error(`❌ Missing file: ${path.basename(file)}`);
    process.exit(1);
  }
});
const htmlContent = fs.readFileSync(htmlPath, 'utf8');
const jsContent = fs.readFileSync(jsPath, 'utf8');
// Verify critical DOM elements matching script selectors
const expectedIds = [
  'navbar',
  'selected-garment',
  'selected-issue',
  'estimate-price',
  'estimate-time',
  'estimate-tier',
  'estimate-desc',
  'estimate-cta',
  'wa-clock-display'
];
let idsPassed = true;
expectedIds.forEach(id => {
  if (htmlContent.includes(`id="${id}"`)) {
    console.log(`✅ DOM ID defined: "${id}"`);
  } else {
    console.error(`❌ Missing critical DOM ID: "${id}"`);
    idsPassed = false;
  }
});
// Verify classes used in script selectors
const expectedClasses = [
  'garment-card',
  'issue-btn',
  'step-item',
  'chat-thread',
  'faq-item',
  'faq-question',
  'faq-answer'
];
let classesPassed = true;
expectedClasses.forEach(className => {
  if (htmlContent.includes(`class="${className}`) || htmlContent.includes(` ${className}`)) {
    console.log(`✅ DOM Class defined: "${className}"`);
  } else {
    console.error(`❌ Missing DOM Class: "${className}"`);
    classesPassed = false;
  }
});
if (!idsPassed || !classesPassed) {
  console.error('❌ DOM binding checks failed.');
  process.exit(1);
} else {
  console.log('✅ DOM bindings successfully verified!');
}
// Simple JS syntax check
try {
  require(jsPath);
  console.log('✅ JS Syntax check passed (require succeeded)!');
} catch (e) {
  // It might fail because of browser globals like 'document', which is expected in Node environment.
  if (e.message.includes('document is not defined') || e.message.includes('window is not defined')) {
    console.log('✅ JS Syntax check passed (only failed on browser globals, which is correct)!');
  } else {
    console.error('❌ JS Syntax error:', e);
    process.exit(1);
  }
}