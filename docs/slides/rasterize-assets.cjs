const sharp = require('sharp');

async function createGradient(file, c1, c2, angle = '135') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="563">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${c1}"/>
      <stop offset="100%" style="stop-color:${c2}"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(file);
}

async function createEggShape(file, color, w = 200, h = 260) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <ellipse cx="${w/2}" cy="${h*0.55}" rx="${w*0.45}" ry="${h*0.45}" fill="${color}" opacity="0.3"/>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(file);
}

async function main() {
  await createGradient('bg-title.png', '#5D3A8E', '#8B5CF6');
  await createGradient('bg-purple.png', '#4C1D95', '#7C3AED');
  await createGradient('bg-pink.png', '#BE185D', '#EC4899');
  await createGradient('bg-coral.png', '#DC2626', '#F97316');
  await createGradient('bg-green.png', '#065F46', '#10B981');
  await createGradient('bg-blue.png', '#1E3A5F', '#3B82F6');
  await createGradient('bg-warm.png', '#92400E', '#F59E0B');
  await createEggShape('egg-pink.png', '#F8A4C8');
  await createEggShape('egg-yellow.png', '#FDE68A');
  await createEggShape('egg-green.png', '#A8D5A2');
  await createEggShape('egg-purple.png', '#C4B5FD');
  console.log('Assets created');
}
main().catch(console.error);
