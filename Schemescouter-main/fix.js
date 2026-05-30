const fs = require('fs');
const path = './frontend/src/pages/LandingPage.jsx';
let c = fs.readFileSync(path, 'utf8');

c = c.replace(/rgba\(13,17,38,[^\)]+\)/g, "'var(--card-bg)'");
c = c.replace(/rgba\(8,11,20,[^\)]+\)/g, "'var(--nav-bg)'");
c = c.replace(/1px solid rgba\(255,255,255,[^\)]+\)/g, "1px solid var(--card-border)");
c = c.replace(/1px solid rgba\(99,102,241,[^\)]+\)/g, "1px solid var(--card-border)");
c = c.replace(/1px solid rgba\(6,182,212,[^\)]+\)/g, "1px solid var(--card-border)");

c = c.replace(/color:\s*'#f1f5f9'/g, "color: 'var(--page-color)'");
c = c.replace(/color:\s*'#cbd5e1'/g, "color: 'var(--page-color)'");
c = c.replace(/color:\s*'#c7d2fe'/g, "color: 'var(--page-color)'");
c = c.replace(/color:\s*'#94a3b8'/g, "color: 'var(--text-muted)'");
c = c.replace(/color:\s*'#475569'/g, "color: 'var(--text-muted)'");
c = c.replace(/color:\s*'#64748b'/g, "color: 'var(--text-muted)'");

c = c.replace(/color:'#f1f5f9'/g, "color:'var(--page-color)'");
c = c.replace(/color:'#cbd5e1'/g, "color:'var(--page-color)'");
c = c.replace(/color:'#c7d2fe'/g, "color:'var(--page-color)'");
c = c.replace(/color:'#94a3b8'/g, "color:'var(--text-muted)'");
c = c.replace(/color:'#475569'/g, "color:'var(--text-muted)'");
c = c.replace(/color:'#64748b'/g, "color:'var(--text-muted)'");

fs.writeFileSync(path, c);
console.log('done');
