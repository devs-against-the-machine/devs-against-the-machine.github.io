// Gera a capa Open Graph (1200×630) + ícones (PWA/Apple/favicon) a partir da marca.
// Uso: node scripts/gen-og.mjs   (requer devDependency `sharp`)
import sharp from 'sharp';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const outDir = join(pub, 'og');
const iconDir = join(pub, 'icons');

const FONT = 'DejaVu Sans, Liberation Sans, sans-serif';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="purp" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#A66BFF"/><stop offset="1" stop-color="#5E1FCC"/>
    </linearGradient>
    <linearGradient id="edge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FF2D55"/><stop offset="1" stop-color="#863bff"/>
    </linearGradient>
    <radialGradient id="g1" cx="85%" cy="0%" r="70%">
      <stop offset="0" stop-color="#863bff" stop-opacity="0.45"/><stop offset="1" stop-color="#863bff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0%" cy="100%" r="70%">
      <stop offset="0" stop-color="#FF2D55" stop-opacity="0.30"/><stop offset="1" stop-color="#FF2D55" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="#0A0A0F"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>
  <rect x="0" y="0" width="1200" height="630" fill="none" stroke="#1E1E2E" stroke-width="2"/>

  <!-- emblema (cubo) à direita -->
  <g transform="translate(815,150) scale(1.55)">
    <g fill="none" stroke="#3a2a5e" stroke-width="2">
      <polygon points="120,26 202,70 120,114 38,70"/>
      <path d="M38,70 V108 L120,152 V114"/><path d="M202,70 V108 L120,152"/>
    </g>
    <polygon points="120,112 202,156 120,200 38,156" fill="url(#purp)"/>
    <polygon points="38,156 120,200 120,238 38,194" fill="#3a1f7a"/>
    <polygon points="202,156 120,200 120,238 202,194" fill="#28135c"/>
    <rect x="38" y="168" width="164" height="6" fill="url(#edge)" opacity="0.9"/>
    <rect x="92" y="150" width="10" height="74" fill="#0AFF9D" opacity="0.55"/>
  </g>

  <!-- texto -->
  <text x="80" y="150" font-family="${FONT}" font-size="26" letter-spacing="6" fill="#A66BFF" font-weight="700">DEVS AGAINST THE MACHINE</text>
  <text x="78" y="270" font-family="${FONT}" font-size="86" font-weight="700" fill="#F0F0F0">A verdade por trás</text>
  <text x="78" y="370" font-family="${FONT}" font-size="86" font-weight="700" fill="#FF2D55">do hype da IA.</text>
  <text x="80" y="452" font-family="${FONT}" font-size="30" fill="#9aa0ad">A mentira • a bolha • o custo humano e ambiental • como resistir</text>

  <rect x="80" y="520" width="560" height="52" rx="26" fill="#13131A" stroke="#1E1E2E"/>
  <text x="108" y="554" font-family="${FONT}" font-size="26" fill="#0AFF9D">devs-against-the-machine.github.io</text>
</svg>`;

await mkdir(outDir, { recursive: true });
await mkdir(iconDir, { recursive: true });
await writeFile(join(outDir, 'cover.svg'), svg);
await sharp(Buffer.from(svg)).png().toFile(join(outDir, 'cover.png'));
console.log('OG gerado em public/og/cover.png');

// ── Ícones a partir do favicon (raio roxo da marca) sobre fundo escuro ──────
const favicon = await readFile(join(pub, 'favicon.svg'));

async function icon(size, file, { pad = 0.22, bg = '#0A0A0F', dir = pub } = {}) {
  const inner = Math.round(size * (1 - pad * 2));
  const logo = await sharp(favicon)
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: logo, gravity: 'center' }])
    .png()
    .toFile(join(dir, file));
}

await icon(192, 'icon-192.png', { dir: iconDir });
await icon(512, 'icon-512.png', { dir: iconDir });
await icon(512, 'maskable-512.png', { dir: iconDir, pad: 0.30 }); // safe zone p/ maskable
await icon(180, 'apple-touch-icon.png', { pad: 0.18 });           // raiz: /apple-touch-icon.png
await icon(32, 'favicon-32.png', { pad: 0.12 });
console.log('Ícones gerados em public/icons/ e public/');
