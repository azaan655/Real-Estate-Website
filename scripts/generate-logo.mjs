import sharp from 'sharp';

const svgLogo = `
<svg width="600" height="140" viewBox="0 0 600 140" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Monogram Icon: Elegant Geometric Arrow / Peak in Champagne Gold -->
  <g transform="translate(20, 20)">
    <path d="M50 8 L92 88 L72 88 L50 44 L28 88 L8 88 Z" fill="#D4AF6A" />
    <path d="M50 32 L70 72 L30 72 Z" fill="#0B0907" />
    <path d="M46 54 L54 54 L54 94 L46 94 Z" fill="#D4AF6A" />
    <circle cx="50" cy="8" r="4" fill="#E9DCC0" />
  </g>

  <!-- Wordmark Text -->
  <text x="140" y="66" font-family="Georgia, serif" font-size="40" font-weight="600" fill="#F4EFE6" letter-spacing="4">
    DREAAMZARROW
  </text>
  <text x="144" y="98" font-family="'Inter', sans-serif" font-size="14" font-weight="500" fill="#D4AF6A" letter-spacing="6">
    HOMES &#183; HYDERABAD
  </text>
</svg>
`;

async function createLogo() {
  const svgBuffer = Buffer.from(svgLogo.trim());
  await sharp(svgBuffer)
    .png()
    .toFile('public/logo.png');

  await sharp(svgBuffer)
    .webp({ quality: 90 })
    .toFile('public/logo.webp');

  console.log('Successfully generated public/logo.png and public/logo.webp');
}

createLogo();
