const pptxgen = require('pptxgenjs');
const path = require('path');
const html2pptx = require('/Users/mattbernier/.claude/plugins/cache/anthropic-agent-skills/document-skills/f23222824449/skills/pptx/scripts/html2pptx.js');

async function build() {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'EggDrop Team';
  pptx.title = 'EggDrop - Feature Overview';
  pptx.subject = 'Complete feature scope of the EggDrop app';

  const slides = [
    'slide01-title.html',
    'slide02-overview.html',
    'slide03-premise.html',
    'slide04-swipe-deck.html',
    'slide05-mascots.html',
    'slide06-matching.html',
    'slide07-messaging.html',
    'slide08-neighborhood.html',
    'slide09-profile.html',
    'slide10-design-system.html',
    'slide11-navigation.html',
    'slide12-tech-stack.html',
  ];

  for (const file of slides) {
    const htmlPath = path.join(__dirname, file);
    console.log(`Processing ${file}...`);
    await html2pptx(htmlPath, pptx);
  }

  const outPath = path.join(__dirname, '..', 'EggDrop-Feature-Overview.pptx');
  await pptx.writeFile({ fileName: outPath });
  console.log(`Presentation saved to ${outPath}`);
}

build().catch(err => { console.error(err); process.exit(1); });
