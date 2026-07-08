/**
 * Brand Asset Generator
 * Converts SVG source files into PNGs at all required sizes
 * for favicon, PWA, Apple touch icon, and OG image.
 *
 * Usage: node scripts/generate-brand-assets.mjs
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const pub = resolve(root, 'public');

/**
 * @param {string} svgPath - absolute path to SVG source
 * @param {object} outputs - { [outputRelPath]: { width, height } }
 */
async function renderSVG(svgPath, outputs) {
  const svgBuffer = readFileSync(svgPath);

  for (const [outRel, { width, height }] of Object.entries(outputs)) {
    const outPath = resolve(pub, outRel);
    const outDir = dirname(outPath);

    if (!existsSync(outDir)) {
      mkdirSync(outDir, { recursive: true });
    }

    await sharp(svgBuffer)
      .resize(width, height, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(outPath);

    console.log(`  ✓ ${outRel} (${width}×${height})`);
  }
}

async function main() {
  console.log('\n🎨 Generating brand assets...\n');

  // 1. Favicon PNG (32×32, legacy fallback)
  await renderSVG(resolve(pub, 'favicon.svg'), {
    'favicon-32.png': { width: 32, height: 32 },
  });

  // 2. Apple Touch Icon (180×180)
  await renderSVG(resolve(pub, 'assets/brand-mark.svg'), {
    'assets/apple-touch-icon.png': { width: 180, height: 180 },
  });

  // 3. Android / PWA Icons
  await renderSVG(resolve(pub, 'assets/brand-mark.svg'), {
    'assets/android-chrome-192.png': { width: 192, height: 192 },
    'assets/android-chrome-512.png': { width: 512, height: 512 },
  });

  // 4. OG / Social Share Image (1200×630)
  await renderSVG(resolve(pub, 'assets/og-image.svg'), {
    'assets/og-default.png': { width: 1200, height: 630 },
  });

  // 5. Also create a masked SVG for safari-pinned-tab (monochrome version)
  const monoMark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <rect x="72" y="96" width="96" height="320" rx="48" fill="black"/>
  <rect x="344" y="96" width="96" height="320" rx="48" fill="black"/>
  <path d="M168 160 L 256 340 L 256 416" stroke="black" stroke-width="68" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M344 160 L 256 340 L 256 416" stroke="black" stroke-width="68" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>`;
  const monoPath = resolve(pub, 'assets/safari-pinned-tab.svg');
  writeFileSync(monoPath, monoMark, 'utf-8');
  console.log('  ✓ assets/safari-pinned-tab.svg (monochrome)');

  console.log('\n✅ All brand assets generated.\n');
}

main().catch((err) => {
  console.error('❌ Generation failed:', err);
  process.exit(1);
});
