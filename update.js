const fs = require('fs');
const path = require('path');

const dir = 'D:/nextjs/eastafricanpharma';
const files = ['index.html', 'about.html', 'products.html', 'contact.html'];

const iconMap = {
  'ico-building': 'fa-solid fa-building',
  'ico-shield': 'fa-solid fa-shield-halved',
  'ico-award': 'fa-solid fa-award',
  'ico-check': 'fa-solid fa-check',
  'ico-arrow-right': 'fa-solid fa-arrow-right',
  'ico-zap': 'fa-solid fa-bolt',
  'ico-activity': 'fa-solid fa-heart-pulse',
  'ico-heart': 'fa-solid fa-heart',
  'ico-pill': 'fa-solid fa-pills',
  'ico-flask': 'fa-solid fa-flask',
  'ico-layers': 'fa-solid fa-layer-group',
  'ico-map-pin': 'fa-solid fa-location-dot',
  'ico-phone': 'fa-solid fa-phone',
  'ico-mail': 'fa-solid fa-envelope',
  'ico-chevron-right': 'fa-solid fa-chevron-right',
  'ico-target': 'fa-solid fa-bullseye',
  'ico-eye': 'fa-solid fa-eye',
  'ico-settings': 'fa-solid fa-gear',
  'ico-microscope': 'fa-solid fa-microscope',
  'ico-wrench': 'fa-solid fa-wrench',
  'ico-globe': 'fa-solid fa-globe',
  'ico-trending': 'fa-solid fa-chart-line',
  'ico-briefcase': 'fa-solid fa-briefcase',
  'ico-clock': 'fa-solid fa-clock',
  'ico-send': 'fa-solid fa-paper-plane'
};

const faLink = `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"/>`;

files.forEach(file => {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');
  
  if (!content.includes('font-awesome')) {
    content = content.replace('<link rel="stylesheet" href="css/variables.css"/>', faLink + '\n  <link rel="stylesheet" href="css/variables.css"/>');
  }
  
  content = content.replace(/<script src="js\/icons\.js"><\/script>\n?/g, '');
  
  content = content.replace(/<svg\s+class="ico(.*?)"(.*?)><use\s+href="#([^"]+)"\/?><\/svg>/g, (match, classes, attrs, iconId) => {
    let faClass = iconMap[iconId] || 'fa-solid fa-circle';
    let extraStyle = '';
    if (attrs.includes('style=')) {
      const matchStyle = attrs.match(/style="([^"]+)"/);
      if (matchStyle) extraStyle = ` style="${matchStyle[1]}"`;
    }
    return `<i class="fa-icon ${faClass}${classes}"${extraStyle}></i>`;
  });

  content = content.replace(
    /<a href="index\.html" class="navbar__logo">[\s\S]*?<\/a>/,
    `<a href="index.html" class="navbar__logo">
        <img src="assets/images/logo.png" alt="East African Pharmaceuticals" class="navbar__logo-img"/>
      </a>`
  );
  
  content = content.replace(
    /<a href="index\.html" class="footer__brand-logo">[\s\S]*?<\/a>/,
    `<a href="index.html" class="footer__brand-logo">
          <img src="assets/images/logo.png" alt="East African Pharmaceuticals" class="footer__brand-img"/>
        </a>`
  );

  fs.writeFileSync(path.join(dir, file), content);
});

console.log('Done replacement');
