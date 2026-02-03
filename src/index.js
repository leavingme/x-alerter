// x-alerter/src/index.js
require('./gateway');

const fs = require('fs');
const path = require('path');

console.log('--- x-alerter Engine Started ---');

const scenariosDir = path.join(__dirname, 'scenarios');

if (fs.existsSync(scenariosDir)) {
  fs.readdirSync(scenariosDir).forEach(file => {
    if (file.endsWith('.js')) {
      console.log(`[Engine] Loading internal scenario: ${file}`);
      require(path.join(scenariosDir, file));
    }
  });
}
