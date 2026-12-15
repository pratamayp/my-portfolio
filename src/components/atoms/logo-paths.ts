export const LOGO_VIEWBOX = '0 0 800 1025';

/** Outer P arch and left stem */
export const LOGO_P_ARCH_PATH =
  'M0.500488 1024.06H173.5V384.063C176 339.063 205.776 236.061 307 195.062C457 134.309 551.5 236.562 551.5 236.562C551.5 236.562 583.5 221.562 628.5 209.562C673.5 197.562 739 195.062 739 195.062C702.5 121.062 602.2 32.0628 491 10.0628C352 -17.4372 267 21.5628 233 37.0628C199 52.5628 90.5005 112.562 39.0005 226.563C-3.12289 319.807 2.50049 353.062 1.00049 384.063L0.500488 1024.06Z';

/** Inner r letter */
export const LOGO_R_INNER_PATH =
  'M234.5 1023.56H322.5C345.334 1024.4 392.6 1011.36 399 952.562C405.4 893.763 403.667 687.062 401 628.062C406.167 576.062 437.5 530.362 529.5 467.562C621.5 404.763 746.5 376.562 794.5 370.562C794.5 370.562 793 337.062 783.5 302.062C774 267.062 759 234.062 759 234.062C680 234.896 498.5 268.562 399.5 385.062C399.5 329.062 399.5 312.896 399.5 307.062L233.5 408.062L234.5 1023.56Z';

/** Outer P lower-right bowl segment */
export const LOGO_P_BOWL_PATH =
  'M470.5 628.562V804.562C526.5 791.062 631 766.562 716 658.062C799.5 547.062 799.5 431.062 799.5 431.062C704.5 442.562 613.5 484.562 613.5 484.562C597.667 522.896 547.3 611.763 470.5 628.562Z';

export interface StandaloneLogoSvgOptions {
  pFill: string;
  rFill: string;
  bowlFill?: string;
  pStroke?: string;
  rStroke?: string;
  strokeWidth?: number;
  pOpacity?: number;
  rOpacity?: number;
  gradientStops?: {
    from: string;
    to: string;
  };
}

/**
 * Generates standalone SVG markup for clipboard export.
 */
export function buildLogoSvgMarkup({
  pFill,
  rFill,
  bowlFill,
  pStroke,
  rStroke,
  strokeWidth = 16,
  pOpacity = 1,
  rOpacity = 1,
  gradientStops,
}: StandaloneLogoSvgOptions): string {
  const defs = gradientStops
    ? `\n  <defs>\n    <linearGradient id="timber-grad" x1="0%" y1="0%" x2="100%" y2="100%">\n      <stop offset="0%" stop-color="${gradientStops.from}" />\n      <stop offset="100%" stop-color="${gradientStops.to}" />\n    </linearGradient>\n  </defs>`
    : '';

  const resolvedPFill = gradientStops ? 'url(#timber-grad)' : pFill;
  const resolvedBowlFill = bowlFill ?? resolvedPFill;
  const pStrokeAttrs = pStroke
    ? ` stroke="${pStroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"`
    : '';
  const rStrokeAttrs = rStroke
    ? ` stroke="${rStroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"`
    : '';
  const pOpacityAttr = pOpacity !== 1 ? ` fill-opacity="${pOpacity}"` : '';
  const rOpacityAttr = rOpacity !== 1 ? ` fill-opacity="${rOpacity}"` : '';

  return `<svg width="800" height="1025" viewBox="${LOGO_VIEWBOX}" xmlns="http://www.w3.org/2000/svg">${defs}
  <path d="${LOGO_P_ARCH_PATH}" fill="${resolvedPFill}"${pOpacityAttr}${pStrokeAttrs} />
  <path d="${LOGO_R_INNER_PATH}" fill="${rFill}"${rOpacityAttr}${rStrokeAttrs} />
  <path d="${LOGO_P_BOWL_PATH}" fill="${resolvedBowlFill}"${pOpacityAttr}${pStrokeAttrs} />
</svg>`;
}
