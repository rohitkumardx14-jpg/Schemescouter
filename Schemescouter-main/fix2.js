const fs = require('fs');
let c = fs.readFileSync('frontend/src/pages/LandingPage.jsx', 'utf8');
c = c.replace(/''var\(--card-bg\)''/g, "'var(--card-bg)'");
c = c.replace(/''var\(--nav-bg\)''/g, "'var(--nav-bg)'");
fs.writeFileSync('frontend/src/pages/LandingPage.jsx', c);
console.log('done syntax fix');
