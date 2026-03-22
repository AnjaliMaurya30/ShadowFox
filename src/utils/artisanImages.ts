import type { ProductCategory } from '../types';

type Palette = {
  base: string;
  panel: string;
  accent: string;
  accentSoft: string;
  glow: string;
  line: string;
  shadow: string;
  metal: string;
  leaf: string;
};

type SceneContext = {
  title: string;
  titleKey: string;
  category: ProductCategory;
  palette: Palette;
  variant: number;
  seed: number;
};

const palettes: Record<ProductCategory, Palette> = {
  Candles: {
    base: '#f5e5d6',
    panel: '#fffaf5',
    accent: '#c27d65',
    accentSoft: '#f0c8b6',
    glow: '#fff1c8',
    line: '#845749',
    shadow: '#6d483a',
    metal: '#d8b28e',
    leaf: '#8b9b72',
  },
  Jewelry: {
    base: '#ece5dd',
    panel: '#fdf8f2',
    accent: '#b38d62',
    accentSoft: '#ead7bd',
    glow: '#fff6e8',
    line: '#6b5844',
    shadow: '#514237',
    metal: '#cfa86a',
    leaf: '#7f8f79',
  },
  'Organic Soaps': {
    base: '#e1ecdf',
    panel: '#f7fbf6',
    accent: '#7e9b71',
    accentSoft: '#c7dbbc',
    glow: '#eff7dd',
    line: '#59704f',
    shadow: '#44543d',
    metal: '#d7b88c',
    leaf: '#6f9262',
  },
  Crochet: {
    base: '#f1e0d2',
    panel: '#fff8f1',
    accent: '#ba855b',
    accentSoft: '#e6c6ae',
    glow: '#fff1e4',
    line: '#855e46',
    shadow: '#5d4031',
    metal: '#d2b68b',
    leaf: '#8b9674',
  },
  'Resin Art': {
    base: '#dfe4f3',
    panel: '#f7f9ff',
    accent: '#7383aa',
    accentSoft: '#c8d1eb',
    glow: '#eef5ff',
    line: '#53607f',
    shadow: '#404a64',
    metal: '#d1bc9a',
    leaf: '#8ca2a0',
  },
};

const categoryAliases: Record<string, ProductCategory> = {
  candles: 'Candles',
  candle: 'Candles',
  jewelry: 'Jewelry',
  jewellery: 'Jewelry',
  soap: 'Organic Soaps',
  soaps: 'Organic Soaps',
  'organic soaps': 'Organic Soaps',
  crochet: 'Crochet',
  'crochet items': 'Crochet',
  resin: 'Resin Art',
  'resin art': 'Resin Art',
};

const captions = ['Studio Scene', 'Artisan Detail', 'Gift Ready'];

const escapeXml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const encodeSvg = (svg: string) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

const hashString = (value: string) => {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash;
};

const trimTitle = (value: string) => (value.length > 26 ? `${value.slice(0, 23)}...` : value);

export const normalizeCategory = (value: string): ProductCategory => {
  const lowered = value.trim().toLowerCase();
  return categoryAliases[lowered] ?? 'Candles';
};

export const getCategoryAccent = (category: ProductCategory | string) => {
  const normalized = typeof category === 'string' ? normalizeCategory(category) : category;
  return palettes[normalized].accent;
};

const withSceneFrame = (context: SceneContext, content: string) => {
  const { title, category, palette, variant, seed } = context;
  const safeTitle = escapeXml(trimTitle(title));
  const safeCategory = escapeXml(category);
  const orbX = 170 + (seed % 180);
  const orbY = 170 + ((seed >> 3) % 140);
  const orbSize = 170 + ((seed >> 6) % 50);
  const flareX = 720 - ((seed >> 2) % 80);
  const flareY = 220 + ((seed >> 5) % 120);

  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 1180" fill="none">
      <defs>
        <linearGradient id="bg" x1="90" y1="40" x2="860" y2="1120" gradientUnits="userSpaceOnUse">
          <stop stop-color="${palette.panel}" />
          <stop offset="1" stop-color="${palette.base}" />
        </linearGradient>
        <linearGradient id="glass" x1="300" y1="180" x2="690" y2="900" gradientUnits="userSpaceOnUse">
          <stop stop-color="white" stop-opacity="0.86" />
          <stop offset="1" stop-color="${palette.accentSoft}" stop-opacity="0.54" />
        </linearGradient>
        <linearGradient id="metal" x1="320" y1="220" x2="700" y2="820" gradientUnits="userSpaceOnUse">
          <stop stop-color="${palette.glow}" />
          <stop offset="1" stop-color="${palette.metal}" />
        </linearGradient>
        <radialGradient id="orb" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(${orbX} ${orbY}) rotate(90) scale(${orbSize})">
          <stop stop-color="${palette.glow}" stop-opacity="0.95" />
          <stop offset="1" stop-color="${palette.glow}" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="flare" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(${flareX} ${flareY}) rotate(90) scale(140)">
          <stop stop-color="${palette.accentSoft}" stop-opacity="0.7" />
          <stop offset="1" stop-color="${palette.accentSoft}" stop-opacity="0" />
        </radialGradient>
        <filter id="blur">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <filter id="softShadow">
          <feDropShadow dx="0" dy="26" stdDeviation="24" flood-color="${palette.shadow}" flood-opacity="0.22" />
        </filter>
      </defs>
      <rect width="960" height="1180" rx="56" fill="url(#bg)" />
      <rect x="70" y="70" width="820" height="1040" rx="42" fill="rgba(255,255,255,0.32)" />
      <circle cx="${orbX}" cy="${orbY}" r="${orbSize}" fill="url(#orb)" />
      <circle cx="${flareX}" cy="${flareY}" r="140" fill="url(#flare)" />
      <ellipse cx="482" cy="884" rx="248" ry="${70 + variant * 6}" fill="${palette.shadow}" opacity="0.12" filter="url(#blur)" />
      <path d="M112 980C274 910 674 900 842 974" stroke="${palette.line}" stroke-opacity="0.11" stroke-width="4" stroke-linecap="round" />
      <path d="M120 204C278 130 694 138 834 234" stroke="${palette.line}" stroke-opacity="0.08" stroke-width="4" stroke-linecap="round" />
      ${content}
      <g transform="translate(96 1010)">
        <rect width="768" height="92" rx="28" fill="rgba(255,255,255,0.72)" />
        <text x="34" y="38" fill="${palette.line}" font-family="Manrope, Arial, sans-serif" font-size="18" letter-spacing="5">${safeCategory.toUpperCase()} / ${captions[variant].toUpperCase()}</text>
        <text x="34" y="74" fill="${palette.shadow}" font-family="Fraunces, Georgia, serif" font-size="34" font-weight="600">${safeTitle}</text>
      </g>
    </svg>
  `);
};

const renderCandles = (context: SceneContext) => {
  const { titleKey, palette, variant, seed } = context;
  const isTravel = titleKey.includes('travel');
  const vesselWidth = isTravel ? 300 : 250;
  const vesselHeight = isTravel ? 190 : 355;
  const vesselX = 480 - vesselWidth / 2;
  const vesselY = isTravel ? 430 : 285;
  const waxHeight = isTravel ? 130 : 245;
  const labelY = vesselY + vesselHeight * 0.48;
  const lidVisible = titleKey.includes('jar') || titleKey.includes('cedar');
  const flameScale = isTravel ? 0.84 : 1;
  const ribbonVisible = variant === 2 || titleKey.includes('ritual');
  const petalShift = (seed % 36) - 18;

  return `
    <g filter="url(#softShadow)">
      <rect x="${vesselX}" y="${vesselY}" width="${vesselWidth}" height="${vesselHeight}" rx="${isTravel ? 80 : 52}" fill="url(#glass)" stroke="${palette.line}" stroke-opacity="0.12" />
      <rect x="${vesselX + 26}" y="${vesselY + 42}" width="${vesselWidth - 52}" height="${waxHeight}" rx="${isTravel ? 58 : 38}" fill="${palette.glow}" opacity="0.95" />
      <ellipse cx="480" cy="${vesselY + 44}" rx="${vesselWidth / 2 - 26}" ry="${isTravel ? 24 : 20}" fill="${palette.glow}" />
      <ellipse cx="480" cy="${vesselY + vesselHeight - 18}" rx="${vesselWidth / 2 - 18}" ry="16" fill="${palette.shadow}" opacity="0.08" />
      <rect x="${vesselX + 50}" y="${labelY}" width="${vesselWidth - 100}" height="88" rx="24" fill="rgba(255,255,255,0.64)" />
      <path d="M480 ${vesselY - 10} L480 ${vesselY + 24}" stroke="${palette.line}" stroke-width="6" stroke-linecap="round" opacity="0.65" />
      <path d="M480 ${vesselY - 94 * flameScale} C514 ${vesselY - 48 * flameScale} 520 ${vesselY - 10 * flameScale} 480 ${vesselY + 4} C442 ${vesselY - 12 * flameScale} 448 ${vesselY - 48 * flameScale} 480 ${vesselY - 94 * flameScale}Z" fill="${palette.accent}" />
      <path d="M480 ${vesselY - 68 * flameScale} C500 ${vesselY - 40 * flameScale} 500 ${vesselY - 18 * flameScale} 480 ${vesselY - 2} C461 ${vesselY - 18 * flameScale} 462 ${vesselY - 40 * flameScale} 480 ${vesselY - 68 * flameScale}Z" fill="${palette.glow}" />
      ${lidVisible ? `<rect x="${vesselX + 34}" y="${vesselY - 28}" width="${vesselWidth - 68}" height="24" rx="12" fill="url(#metal)" opacity="0.88" />` : ''}
      ${ribbonVisible ? `<path d="M${vesselX + 24} ${vesselY + 80} C${vesselX - 6} ${vesselY + 186} ${vesselX + 6} ${vesselY + 304} ${vesselX + 66} ${vesselY + 348}" stroke="${palette.accentSoft}" stroke-width="16" stroke-linecap="round" opacity="0.68" />` : ''}
    </g>
    <g opacity="0.9">
      <path d="M248 752C280 662 326 594 394 526" stroke="${palette.leaf}" stroke-width="6" stroke-linecap="round" />
      <path d="M330 632C302 620 276 618 258 628" stroke="${palette.leaf}" stroke-width="6" stroke-linecap="round" />
      <path d="M354 570C328 556 300 550 278 560" stroke="${palette.leaf}" stroke-width="6" stroke-linecap="round" />
      <path d="M712 756C676 654 636 580 576 516" stroke="${palette.leaf}" stroke-width="6" stroke-linecap="round" />
      <path d="M620 612C648 600 676 598 700 610" stroke="${palette.leaf}" stroke-width="6" stroke-linecap="round" />
      <path d="M594 560C620 548 650 546 676 558" stroke="${palette.leaf}" stroke-width="6" stroke-linecap="round" />
      <ellipse cx="${322 + petalShift}" cy="792" rx="70" ry="26" fill="${palette.accentSoft}" opacity="0.74" />
      <ellipse cx="${632 - petalShift}" cy="810" rx="82" ry="28" fill="${palette.glow}" opacity="0.68" />
    </g>
  `;
};

const renderJewelry = (context: SceneContext) => {
  const { titleKey, palette, variant } = context;

  if (titleKey.includes('necklace')) {
    return `
      <g filter="url(#softShadow)">
        <path d="M340 288C374 234 438 208 484 208C530 208 596 236 624 288V720H340V288Z" fill="rgba(255,255,255,0.68)" />
        <path d="M404 298C426 274 450 264 482 264C514 264 540 276 560 298" stroke="url(#metal)" stroke-width="14" stroke-linecap="round" />
        <path d="M420 300C438 372 458 430 482 468C506 430 526 372 544 300" stroke="url(#metal)" stroke-width="12" stroke-linecap="round" />
        <circle cx="482" cy="488" r="${54 + variant * 6}" fill="${palette.accentSoft}" />
        <circle cx="482" cy="488" r="28" fill="${palette.glow}" />
        <ellipse cx="482" cy="822" rx="190" ry="44" fill="${palette.shadow}" opacity="0.12" />
      </g>
      <circle cx="332" cy="386" r="18" fill="${palette.glow}" opacity="0.84" />
      <circle cx="636" cy="354" r="12" fill="${palette.accentSoft}" opacity="0.7" />
    `;
  }

  if (titleKey.includes('earring')) {
    return `
      <g filter="url(#softShadow)">
        <rect x="296" y="428" width="368" height="236" rx="36" fill="rgba(255,255,255,0.72)" />
        <rect x="324" y="382" width="108" height="74" rx="22" fill="${palette.panel}" />
        <rect x="532" y="382" width="108" height="74" rx="22" fill="${palette.panel}" />
        <path d="M378 434C378 492 354 520 340 542" stroke="url(#metal)" stroke-width="12" stroke-linecap="round" />
        <path d="M586 434C586 492 610 520 624 542" stroke="url(#metal)" stroke-width="12" stroke-linecap="round" />
        <path d="M340 542C364 578 394 610 424 632" stroke="${palette.accent}" stroke-width="14" stroke-linecap="round" />
        <path d="M624 542C600 578 570 610 540 632" stroke="${palette.accent}" stroke-width="14" stroke-linecap="round" />
        <circle cx="424" cy="632" r="24" fill="${palette.glow}" />
        <circle cx="540" cy="632" r="24" fill="${palette.glow}" />
      </g>
    `;
  }

  if (titleKey.includes('ring')) {
    return `
      <g filter="url(#softShadow)">
        <ellipse cx="482" cy="822" rx="220" ry="48" fill="${palette.shadow}" opacity="0.14" />
        <rect x="302" y="516" width="360" height="162" rx="34" fill="rgba(255,255,255,0.72)" />
        <path d="M382 540C424 460 536 460 578 540" stroke="url(#metal)" stroke-width="34" stroke-linecap="round" />
        <circle cx="480" cy="486" r="${58 + variant * 6}" fill="${palette.accentSoft}" />
        <path d="M438 486L480 432L522 486L480 540Z" fill="${palette.glow}" />
      </g>
    `;
  }

  return `
    <g filter="url(#softShadow)">
      <path d="M284 636C350 546 410 510 482 510C554 510 618 546 680 636C620 696 562 724 482 724C402 724 344 696 284 636Z" fill="rgba(255,255,255,0.76)" />
      <path d="M348 634C386 598 434 576 482 576C530 576 578 598 616 634" stroke="url(#metal)" stroke-width="18" stroke-linecap="round" />
      <circle cx="482" cy="634" r="${34 + variant * 4}" fill="${palette.glow}" />
      <circle cx="420" cy="624" r="12" fill="${palette.accentSoft}" />
      <circle cx="544" cy="624" r="12" fill="${palette.accentSoft}" />
      <ellipse cx="482" cy="822" rx="210" ry="46" fill="${palette.shadow}" opacity="0.14" />
    </g>
  `;
};

const renderSoaps = (context: SceneContext) => {
  const { palette, variant, seed } = context;
  const topTone = seed % 2 === 0 ? palette.accentSoft : palette.glow;
  const lowerTone = seed % 3 === 0 ? palette.base : palette.panel;

  return `
    <g filter="url(#softShadow)">
      <rect x="286" y="560" width="358" height="156" rx="34" fill="${lowerTone}" />
      <rect x="334" y="430" width="296" height="146" rx="34" fill="${palette.accentSoft}" />
      <rect x="374" y="314" width="246" height="132" rx="30" fill="${topTone}" />
      <path d="M374 380C430 362 474 366 520 380C564 394 594 392 620 374" stroke="${palette.accent}" stroke-width="16" stroke-linecap="round" opacity="0.72" />
      <path d="M334 498C386 478 436 478 494 496C546 512 590 512 630 494" stroke="${palette.accent}" stroke-width="18" stroke-linecap="round" opacity="0.66" />
      <path d="M286 634C356 612 418 616 486 636C554 654 608 654 644 638" stroke="${palette.accent}" stroke-width="18" stroke-linecap="round" opacity="0.62" />
      <circle cx="${654 - variant * 12}" cy="${304 + variant * 12}" r="32" fill="rgba(255,255,255,0.68)" />
      <circle cx="${710 - variant * 10}" cy="${362 + variant * 8}" r="18" fill="rgba(255,255,255,0.62)" />
      <circle cx="${262 + variant * 8}" cy="${376 + variant * 14}" r="20" fill="rgba(255,255,255,0.56)" />
    </g>
    <g opacity="0.94">
      <path d="M242 768C280 700 316 648 372 614" stroke="${palette.leaf}" stroke-width="6" stroke-linecap="round" />
      <path d="M704 776C666 698 628 640 574 604" stroke="${palette.leaf}" stroke-width="6" stroke-linecap="round" />
      <path d="M314 672C286 660 260 660 240 672" stroke="${palette.leaf}" stroke-width="6" stroke-linecap="round" />
      <path d="M650 660C674 648 700 646 724 658" stroke="${palette.leaf}" stroke-width="6" stroke-linecap="round" />
    </g>
  `;
};

const renderCrochet = (context: SceneContext) => {
  const { titleKey, palette } = context;

  if (titleKey.includes('tote')) {
    return `
      <g filter="url(#softShadow)">
        <path d="M324 384C324 326 364 286 418 286H546C602 286 640 326 640 384V708C640 758 602 794 550 794H414C362 794 324 758 324 708V384Z" fill="${palette.accentSoft}" />
        <path d="M390 332C390 276 426 238 480 238C534 238 570 276 570 332" stroke="${palette.accent}" stroke-width="20" stroke-linecap="round" />
        <path d="M366 430H598" stroke="${palette.line}" stroke-opacity="0.18" stroke-width="8" stroke-linecap="round" />
        <path d="M366 490H598" stroke="${palette.line}" stroke-opacity="0.18" stroke-width="8" stroke-linecap="round" />
        <path d="M366 550H598" stroke="${palette.line}" stroke-opacity="0.18" stroke-width="8" stroke-linecap="round" />
        <path d="M366 610H598" stroke="${palette.line}" stroke-opacity="0.18" stroke-width="8" stroke-linecap="round" />
        <path d="M392 408L570 678" stroke="${palette.line}" stroke-opacity="0.12" stroke-width="5" />
        <path d="M570 408L392 678" stroke="${palette.line}" stroke-opacity="0.12" stroke-width="5" />
      </g>
    `;
  }

  if (titleKey.includes('coaster')) {
    return `
      <g filter="url(#softShadow)">
        <circle cx="404" cy="584" r="118" fill="${palette.accentSoft}" />
        <circle cx="558" cy="530" r="118" fill="${palette.panel}" />
        <circle cx="520" cy="680" r="118" fill="${palette.glow}" />
        <circle cx="404" cy="584" r="88" fill="none" stroke="${palette.line}" stroke-opacity="0.18" stroke-width="14" stroke-dasharray="14 12" />
        <circle cx="558" cy="530" r="88" fill="none" stroke="${palette.line}" stroke-opacity="0.18" stroke-width="14" stroke-dasharray="14 12" />
        <circle cx="520" cy="680" r="88" fill="none" stroke="${palette.line}" stroke-opacity="0.18" stroke-width="14" stroke-dasharray="14 12" />
      </g>
    `;
  }

  if (titleKey.includes('booties')) {
    return `
      <g filter="url(#softShadow)">
        <path d="M306 628C306 550 354 510 420 510H504C526 510 548 516 568 526C562 620 530 694 434 694H352C326 694 306 668 306 628Z" fill="${palette.accentSoft}" />
        <path d="M442 664C442 586 490 546 556 546H640C662 546 684 552 704 562C698 656 666 730 570 730H488C462 730 442 704 442 664Z" fill="${palette.panel}" />
        <path d="M338 560H548" stroke="${palette.line}" stroke-opacity="0.16" stroke-width="8" stroke-dasharray="10 12" />
        <path d="M472 596H682" stroke="${palette.line}" stroke-opacity="0.16" stroke-width="8" stroke-dasharray="10 12" />
        <path d="M414 470L448 520" stroke="${palette.accent}" stroke-width="14" stroke-linecap="round" />
        <path d="M534 506L568 556" stroke="${palette.accent}" stroke-width="14" stroke-linecap="round" />
      </g>
    `;
  }

  return `
    <g filter="url(#softShadow)">
      <path d="M252 476C252 442 280 414 314 414H650C686 414 712 442 712 476V702C712 736 686 764 650 764H314C280 764 252 736 252 702V476Z" fill="${palette.accentSoft}" />
      ${Array.from({ length: 9 })
        .map((_, index) => `<path d="M290 ${458 + index * 32}H672" stroke="${palette.line}" stroke-opacity="0.16" stroke-width="7" stroke-linecap="round" />`)
        .join('')}
      ${Array.from({ length: 8 })
        .map((_, index) => `<path d="M314 ${438 + index * 36}L650 ${438 + index * 36}" stroke="${palette.panel}" stroke-opacity="0.34" stroke-width="2" stroke-dasharray="7 12" />`)
        .join('')}
      <path d="M318 414L278 372" stroke="${palette.accent}" stroke-width="18" stroke-linecap="round" />
      <path d="M646 414L686 372" stroke="${palette.accent}" stroke-width="18" stroke-linecap="round" />
    </g>
  `;
};

const renderResin = (context: SceneContext) => {
  const { titleKey, palette, variant } = context;

  if (titleKey.includes('frame')) {
    return `
      <g filter="url(#softShadow)">
        <rect x="280" y="278" width="402" height="520" rx="34" fill="rgba(255,255,255,0.72)" />
        <rect x="336" y="338" width="290" height="404" rx="22" fill="${palette.glow}" opacity="0.9" />
        <path d="M346 652C418 566 486 522 614 458" stroke="${palette.accentSoft}" stroke-width="22" stroke-linecap="round" opacity="0.6" />
        <circle cx="414" cy="456" r="18" fill="${palette.accent}" opacity="0.7" />
        <circle cx="462" cy="522" r="12" fill="${palette.leaf}" opacity="0.7" />
        <circle cx="534" cy="458" r="16" fill="${palette.accent}" opacity="0.7" />
        <circle cx="572" cy="542" r="12" fill="${palette.leaf}" opacity="0.7" />
        <path d="M418 798L480 880L544 798" stroke="${palette.metal}" stroke-width="20" stroke-linecap="round" />
      </g>
    `;
  }

  if (titleKey.includes('coaster')) {
    return `
      <g filter="url(#softShadow)">
        <circle cx="382" cy="598" r="132" fill="rgba(255,255,255,0.7)" />
        <circle cx="572" cy="544" r="132" fill="${palette.glow}" opacity="0.92" />
        <circle cx="516" cy="734" r="132" fill="${palette.panel}" opacity="0.9" />
        <path d="M300 598C352 554 420 554 464 598C420 640 352 644 300 598Z" fill="${palette.accentSoft}" opacity="0.7" />
        <path d="M490 544C540 500 612 500 654 544C612 590 540 592 490 544Z" fill="${palette.accentSoft}" opacity="0.7" />
        <path d="M432 734C484 688 554 688 596 734C554 778 484 782 432 734Z" fill="${palette.accentSoft}" opacity="0.7" />
      </g>
    `;
  }

  if (titleKey.includes('charm')) {
    return `
      <g filter="url(#softShadow)">
        <path d="M482 232V376" stroke="${palette.metal}" stroke-width="18" stroke-linecap="round" />
        <path d="M360 410C360 332 418 276 482 276C546 276 604 332 604 410V606C604 682 550 746 482 746C414 746 360 682 360 606V410Z" fill="rgba(255,255,255,0.72)" />
        <circle cx="430" cy="426" r="18" fill="${palette.accent}" opacity="0.72" />
        <circle cx="518" cy="500" r="16" fill="${palette.leaf}" opacity="0.72" />
        <circle cx="472" cy="578" r="20" fill="${palette.accentSoft}" opacity="0.78" />
      </g>
    `;
  }

  return `
    <g filter="url(#softShadow)">
      <rect x="262" y="462" width="442" height="230" rx="${88 + variant * 4}" fill="rgba(255,255,255,0.72)" />
      <path d="M302 504C396 454 566 454 660 504" stroke="${palette.accentSoft}" stroke-width="24" stroke-linecap="round" opacity="0.72" />
      <path d="M320 622C408 562 554 562 646 622" stroke="${palette.accent}" stroke-width="18" stroke-linecap="round" opacity="0.58" />
      <circle cx="414" cy="560" r="16" fill="${palette.leaf}" opacity="0.72" />
      <circle cx="542" cy="530" r="14" fill="${palette.accent}" opacity="0.72" />
      <circle cx="604" cy="612" r="12" fill="${palette.leaf}" opacity="0.72" />
    </g>
  `;
};

const renderCategoryScene = (context: SceneContext) => {
  switch (context.category) {
    case 'Candles':
      return renderCandles(context);
    case 'Jewelry':
      return renderJewelry(context);
    case 'Organic Soaps':
      return renderSoaps(context);
    case 'Crochet':
      return renderCrochet(context);
    case 'Resin Art':
      return renderResin(context);
    default:
      return renderCandles(context);
  }
};

export const createProductImages = (title: string, category: ProductCategory | string): string[] => {
  const normalized = typeof category === 'string' ? normalizeCategory(category) : category;
  const seed = hashString(`${normalized}:${title}`);
  const titleKey = title.toLowerCase();

  return captions.map((_, variant) =>
    withSceneFrame(
      {
        title,
        titleKey,
        category: normalized,
        palette: palettes[normalized],
        variant,
        seed,
      },
      renderCategoryScene({
        title,
        titleKey,
        category: normalized,
        palette: palettes[normalized],
        variant,
        seed,
      }),
    ),
  );
};
