const sharp = require('sharp');
const fs = require('fs');

const width = 1200;
const height = 630;

// High-fidelity SVG OpenGraph Banner
const svgContent = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradient -->
    <linearGradient id="bgGradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0A0A0F" />
      <stop offset="60%" stop-color="#0D0E15" />
      <stop offset="100%" stop-color="#07070A" />
    </linearGradient>

    <!-- Ember Ambient Radial -->
    <radialGradient id="emberGlow" cx="85%" cy="15%" r="55%">
      <stop offset="0%" stop-color="#FF6A39" stop-opacity="0.22" />
      <stop offset="50%" stop-color="#FF6A39" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#FF6A39" stop-opacity="0" />
    </radialGradient>

    <!-- Accent Text Gradient -->
    <linearGradient id="accentGradient" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FF6A39" />
      <stop offset="50%" stop-color="#FB923C" />
      <stop offset="100%" stop-color="#F43F5E" />
    </linearGradient>

    <!-- Card Inner Border -->
    <linearGradient id="borderGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="rgba(255,255,255,0.18)" />
      <stop offset="50%" stop-color="rgba(255,255,255,0.06)" />
      <stop offset="100%" stop-color="rgba(255,255,255,0.02)" />
    </linearGradient>
  </defs>

  <!-- Base Ground -->
  <rect width="${width}" height="${height}" fill="url(#bgGradient)" />
  <rect width="${width}" height="${height}" fill="url(#emberGlow)" />

  <!-- Frame Border -->
  <rect x="24" y="24" width="${width - 48}" height="${height - 48}" rx="28" fill="none" stroke="url(#borderGradient)" stroke-width="1.5" />

  <!-- Top Left: Logo & Wordmark -->
  <g transform="translate(70, 75)">
    <!-- Logo Mark -->
    <g transform="scale(0.24)">
      <path d="M138 55 A55 55 0 1 0 138 145" fill="none" stroke="#FF6A39" stroke-width="20" stroke-linecap="round"/>
      <line x1="138" y1="100" x2="102" y2="100" stroke="#FF6A39" stroke-width="20" stroke-linecap="round"/>
    </g>
    <!-- Brand Name -->
    <text x="60" y="32" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="28" fill="#FFFFFF" letter-spacing="-0.02em">
      GRAVIT®
    </text>
  </g>

  <!-- Top Right: Status Badge -->
  <g transform="translate(840, 75)">
    <rect width="290" height="42" rx="21" fill="rgba(255,106,57,0.12)" stroke="rgba(255,106,57,0.3)" stroke-width="1" />
    <circle cx="24" cy="21" r="5" fill="#FF6A39" />
    <text x="40" y="26" font-family="monospace, monospace" font-size="12" font-weight="600" fill="#FF6A39" letter-spacing="0.1em">
      DIGITAL ENGINEERING STUDIO
    </text>
  </g>

  <!-- Main Headline -->
  <g transform="translate(70, 240)">
    <text font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="70" fill="#FFFFFF" letter-spacing="-0.04em">
      Engineering the
    </text>
    <text y="82" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="70" fill="url(#accentGradient)" letter-spacing="-0.04em">
      Extraordinary.
    </text>
  </g>

  <!-- Subtitle -->
  <g transform="translate(70, 420)">
    <text font-family="system-ui, -apple-system, sans-serif" font-weight="400" font-size="22" fill="#9E9EA8" letter-spacing="-0.015em">
      Fast websites, scalable SaaS products and autonomous AI systems,
    </text>
    <text y="34" font-family="system-ui, -apple-system, sans-serif" font-weight="400" font-size="22" fill="#9E9EA8" letter-spacing="-0.015em">
      designed, engineered and shipped under one roof.
    </text>
  </g>

  <!-- Bottom Divider -->
  <line x1="70" y1="515" x2="${width - 70}" y2="515" stroke="rgba(255,255,255,0.1)" stroke-width="1" />

  <!-- Bottom Telemetry Rail -->
  <g transform="translate(70, 555)">
    <text font-family="monospace, monospace" font-size="13" fill="#6B6B76" letter-spacing="0.08em">
      REACT 19 · TYPESCRIPT · SUPABASE · AI AUTOMATION · SIX STANDALONE CONCEPTS
    </text>
    <text x="960" y="0" font-family="monospace, monospace" font-size="13" font-weight="600" fill="#FF6A39" letter-spacing="0.05em">
      gravit.agency
    </text>
  </g>
</svg>
`;

async function generate() {
  const svgBuffer = Buffer.from(svgContent);

  // Generate PNG
  await sharp(svgBuffer)
    .resize(width, height)
    .png({ quality: 95, compressionLevel: 9 })
    .toFile('public/og-image.png');
  console.log('✓ Created public/og-image.png');

  // Generate JPG
  await sharp(svgBuffer)
    .resize(width, height)
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile('public/og-image.jpg');
  console.log('✓ Created public/og-image.jpg');
}

generate().catch(err => {
  console.error(err);
  process.exit(1);
});
