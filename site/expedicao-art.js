'use strict';
// Ilustrações vetoriais originais do jogo (viewBox 0 0 120 120). Sem arquivos externos.
const ART = {
  cota: `<ellipse cx="58" cy="106" rx="40" ry="6" fill="#000" opacity=".12"/>
    <path d="M56 62 L94.6 72.4 A40 40 0 1 1 90.6 42 Z" fill="#f9c9d4" stroke="#8a5a44" stroke-width="7" stroke-linejoin="round"/>
    <path d="M56 62 L22 47 M56 62 L40 98 M56 62 L76 97" stroke="#eaa3b5" stroke-width="2"/>
    <g fill="#fff"><circle cx="36" cy="40" r="7"/><circle cx="27" cy="70" r="7"/><circle cx="56" cy="88" r="7"/><circle cx="58" cy="32" r="7"/></g>
    <g fill="#d93a4a"><circle cx="37" cy="37" r="3.8"/><circle cx="28" cy="67" r="3.8"/><circle cx="57" cy="85" r="3.8"/><circle cx="59" cy="29" r="3.8"/></g>
    <circle cx="56" cy="62" r="5" fill="#fff"/>
    <g transform="translate(11 -4)"><path d="M56 62 L90.6 42 A40 40 0 0 1 94.6 72.4 Z" fill="#ffd9e2" stroke="#e0764f" stroke-width="7" stroke-linejoin="round"/><circle cx="82" cy="57" r="6" fill="#fff"/><circle cx="83" cy="54" r="3.4" fill="#d93a4a"/></g>
    <g transform="translate(78 92)"><rect x="-4" y="-10" width="40" height="20" rx="10" fill="#17343b"/><text x="16" y="5" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="DM Sans,sans-serif">1/8</text></g>`,
  tokenizacao: `<ellipse cx="60" cy="104" rx="40" ry="6" fill="#000" opacity=".12"/>
    <g transform="rotate(-10 60 60)">
      <path d="M16 34 h88 a6 6 0 0 1 6 6 v10 a10 10 0 0 0 0 20 v10 a6 6 0 0 1 -6 6 h-88 a6 6 0 0 1 -6 -6 v-10 a10 10 0 0 0 0 -20 v-10 a6 6 0 0 1 6 -6z" fill="#f6c453"/>
      <path d="M16 34 h88 a6 6 0 0 1 6 6 v6 h-100 v-6 a6 6 0 0 1 6 -6z" fill="#e8a93a"/>
      <path d="M82 48 v34" stroke="#17343b" stroke-width="2.5" stroke-dasharray="4 4" opacity=".35"/>
      <polygon points="46,48 58,55 58,69 46,76 34,69 34,55" fill="#fff" stroke="#17343b" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="46,56 51,59 51,65 46,68 41,65 41,59" fill="#2a7d76"/>
      <rect x="89" y="54" width="12" height="3.5" rx="1.5" fill="#17343b" opacity=".35"/><rect x="89" y="61" width="12" height="3.5" rx="1.5" fill="#17343b" opacity=".35"/><rect x="89" y="68" width="8" height="3.5" rx="1.5" fill="#17343b" opacity=".35"/>
    </g>
    <path d="M96 18 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#fff"/>`,
  carteira: `<ellipse cx="60" cy="106" rx="42" ry="6" fill="#000" opacity=".12"/>
    <rect x="26" y="18" width="56" height="34" rx="6" fill="#f4a27f" transform="rotate(-12 54 35)"/>
    <rect x="34" y="22" width="56" height="34" rx="6" fill="#bfe6d8" transform="rotate(6 62 39)"/>
    <rect x="14" y="38" width="90" height="62" rx="14" fill="#2a7d76"/>
    <rect x="14" y="38" width="90" height="14" rx="7" fill="#348f86"/>
    <rect x="70" y="56" width="40" height="26" rx="9" fill="#1f5e59"/><circle cx="82" cy="69" r="5.5" fill="#f6c453"/>
    <g transform="rotate(-20 40 92)"><circle cx="26" cy="92" r="10" fill="none" stroke="#f6c453" stroke-width="6"/><rect x="35" y="89" width="34" height="6" rx="3" fill="#f6c453"/><rect x="58" y="94" width="5" height="9" rx="1.5" fill="#f6c453"/><rect x="65" y="94" width="5" height="7" rx="1.5" fill="#f6c453"/></g>`,
  registro: `<ellipse cx="60" cy="106" rx="44" ry="6" fill="#000" opacity=".12"/>
    <path d="M60 36 C46 28 24 28 10 32 v62 c14 -4 36 -4 50 4 c14 -8 36 -8 50 -4 v-62 c-14 -4 -36 -4 -50 4z" fill="#9fd0e0"/>
    <path d="M60 32 C46 24 26 24 14 28 v60 c12 -4 32 -4 46 4z" fill="#fff" stroke="#17343b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M60 32 C74 24 94 24 106 28 v60 c-12 -4 -32 -4 -46 4z" fill="#fff" stroke="#17343b" stroke-width="3" stroke-linejoin="round"/>
    <path d="M22 42 h28 M22 52 h28 M22 62 h20 M22 72 h26" stroke="#9fd0e0" stroke-width="4" stroke-linecap="round"/>
    <rect x="68" y="38" width="14" height="12" rx="3" fill="#2a7d76"/><rect x="88" y="38" width="12" height="12" rx="3" fill="#f6c453"/><rect x="68" y="58" width="14" height="12" rx="3" fill="#e0764f"/><rect x="88" y="58" width="12" height="12" rx="3" fill="#2a7d76"/>
    <path d="M82 44 h6 M82 64 h6 M75 50 v8 M94 50 v8" stroke="#17343b" stroke-width="2.5"/>
    <circle cx="98" cy="90" r="13" fill="#2f9c6e" stroke="#fff" stroke-width="3"/><path d="M92 90 l4 4 8 -8" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  risco: `<ellipse cx="60" cy="106" rx="50" ry="6" fill="#000" opacity=".12"/>
    <path d="M6 102 L42 42 L58 64 L78 30 L114 102 Z" fill="#2a7d76"/>
    <path d="M78 30 L114 102 H84 Z" fill="#1f5e59"/>
    <path d="M42 42 L33 57 L41 54 L47 59 L50 53 Z" fill="#fff"/><path d="M78 30 L69 45 L77 42 L84 47 L87 42 Z" fill="#fff"/>
    <path d="M78 30 V12" stroke="#17343b" stroke-width="3"/><path d="M78 12 L96 18 L78 24 Z" fill="#e0764f"/>
    <polyline points="12,86 28,74 40,80 56,60 68,70 84,52 98,62 108,50" fill="none" stroke="#f6c453" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(26 92)"><circle r="15" fill="#fff" stroke="#17343b" stroke-width="3"/><path d="M0 -10 L4 0 L0 10 L-4 0 Z" fill="#e0764f"/><path d="M0 0 L4 0 L0 10 L-4 0 Z" fill="#17343b"/></g>`,
  final: `<ellipse cx="60" cy="106" rx="34" ry="6" fill="#000" opacity=".12"/>
    <path d="M38 26 h-12 a12 12 0 0 0 14 22" fill="none" stroke="#e8a93a" stroke-width="6"/><path d="M82 26 h12 a12 12 0 0 1 -14 22" fill="none" stroke="#e8a93a" stroke-width="6"/>
    <path d="M36 18 h48 v22 a24 24 0 0 1 -48 0z" fill="#f6c453"/>
    <path d="M60 26 l3.5 7 7.5 1 -5.5 5 1.5 7.5 -7 -3.5 -7 3.5 1.5 -7.5 -5.5 -5 7.5 -1z" fill="#fff"/>
    <rect x="53" y="62" width="14" height="16" fill="#e8a93a"/><rect x="38" y="78" width="44" height="14" rx="4" fill="#17343b"/><rect x="46" y="82" width="28" height="5" rx="2" fill="#f6c453"/>`,
  lock: `<path d="M42 54 v-12 a18 18 0 0 1 36 0 v12" fill="none" stroke="#dfe9e6" stroke-width="8"/>
    <rect x="32" y="52" width="56" height="44" rx="10" fill="#dfe9e6"/><circle cx="60" cy="70" r="6" fill="#5c8c88"/><rect x="57" y="72" width="6" height="12" rx="3" fill="#5c8c88"/>`
};
function artSvg(key, cls = '') {
  return `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true" focusable="false">${ART[key] || ''}</svg>`;
}
