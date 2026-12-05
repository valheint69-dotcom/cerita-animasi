/*
 * cerita-animasi — generic character rig template
 * Code-drawn 2D SVG characters for vertical story animations.
 * Copy this file, rename the character functions, and adjust the
 * pose/expression helpers to your own cast.
 */
// ============================================================
// Kisah Logis sample rig — based on Bimo & Tania rig.js.
// Adds: 'ibu' character (kerudung kuning + daster ungu), 'angry'
// expression, phone props + 'phone' / 'phoneOne' poses.
// ============================================================

const CH = {
  bimo:  { shirt:'#1e9be0', pants:'#2b2b30', hair:'#1c1c22', hairStroke:'#0d0d10' },
  tania: { shirt:'#f45b9b', pants:'#3f6fb5', hair:'#8a5a33', hairStroke:'#5b3a1e' },
  ibu:   { shirt:'#8b5cf6', pants:'#6d28d9', hair:'#f7c948', hairStroke:'#c9930a' },
};
const OUT = '#1a1a1a'; // outline

// ---------- face ----------
function eyePair(expr) {
  const cy = 176, lx = 112, rx = 208;
  if (expr === 'blink') {
    return `<path d="M${lx-26} ${cy} Q${lx} ${cy+14} ${lx+26} ${cy}" stroke="${OUT}" stroke-width="7" fill="none" stroke-linecap="round"/>
            <path d="M${rx-26} ${cy} Q${rx} ${cy+14} ${rx+26} ${cy}" stroke="${OUT}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  }
  if (expr === 'laughing') {
    return `<path d="M${lx-26} ${cy+4} Q${lx} ${cy-24} ${lx+26} ${cy+4}" stroke="${OUT}" stroke-width="7" fill="none" stroke-linecap="round"/>
            <path d="M${rx-26} ${cy+4} Q${rx} ${cy-24} ${rx+26} ${cy+4}" stroke="${OUT}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  }
  if (expr === 'love') {
    const heart = (cx) => `<path d="M${cx} ${cy+14} C${cx-20} ${cy-2} ${cx-13} ${cy-20} ${cx} ${cy-8} C${cx+13} ${cy-20} ${cx+20} ${cy-2} ${cx} ${cy+14}Z" fill="#e84393" stroke="#b81f6d" stroke-width="3"/>`;
    return `<circle cx="${lx}" cy="${cy}" r="31" fill="#fff" stroke="${OUT}" stroke-width="6"/>
            <circle cx="${rx}" cy="${cy}" r="31" fill="#fff" stroke="${OUT}" stroke-width="6"/>${heart(lx)}${heart(rx)}`;
  }
  let pr = 18, dx = 0, dy = 0;
  if (expr === 'shocked') pr = 10;
  if (expr === 'thinking') { dx = -7; dy = -8; }
  if (expr === 'sad') dy = 5;
  if (expr === 'lookdown') dy = 9;
  const eye = (cx) => `<circle cx="${cx}" cy="${cy}" r="31" fill="#fff" stroke="${OUT}" stroke-width="6"/>
    <circle cx="${cx+dx}" cy="${cy+dy}" r="${pr}" fill="#141414"/>
    <circle cx="${cx+dx+6}" cy="${cy+dy-7}" r="6" fill="#fff"/>`;
  return eye(lx) + eye(rx);
}

function brows(expr) {
  if (expr === 'angry')
    return `<path d="M86 124 L136 140" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>
            <path d="M234 124 L184 140" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>`;
  if (expr === 'shocked')
    return `<path d="M88 132 Q112 118 136 132" stroke="${OUT}" stroke-width="6" fill="none" stroke-linecap="round"/>
            <path d="M184 132 Q208 118 232 132" stroke="${OUT}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  if (expr === 'sad')
    return `<path d="M88 140 L134 126" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/>
            <path d="M232 140 L186 126" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/>`;
  if (expr === 'thinking')
    return `<path d="M88 130 Q112 120 136 130" stroke="${OUT}" stroke-width="6" fill="none" stroke-linecap="round"/>
            <path d="M184 142 L232 142" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/>`;
  return '';
}

function mouth(expr) {
  switch (expr) {
    case 'angry':   return `<path d="M144 240 Q160 226 176 240" stroke="${OUT}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    case 'shocked': return `<ellipse cx="160" cy="230" rx="10" ry="13" fill="#222"/>`;
    case 'sad':     return `<path d="M146 238 Q160 224 174 238" stroke="${OUT}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    case 'laughing':return `<path d="M138 222 Q160 258 182 222 Q160 234 138 222Z" fill="#7a2e1d" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>
                            <path d="M150 240 Q160 248 170 240 Q160 236 150 240Z" fill="#ff8fa3"/>`;
    case 'thinking':return `<path d="M148 232 Q160 228 172 232" stroke="${OUT}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    default:        return `<path d="M146 222 Q160 236 174 222" stroke="${OUT}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  }
}

function faceExtras(expr) {
  let s = '';
  if (expr === 'love' || expr === 'happy')
    s += `<ellipse cx="72" cy="212" rx="17" ry="10" fill="#ff9fb2" opacity="${expr==='love'?0.85:0.45}"/>
          <ellipse cx="248" cy="212" rx="17" ry="10" fill="#ff9fb2" opacity="${expr==='love'?0.85:0.45}"/>`;
  if (expr === 'sad')
    s += `<path d="M84 196 q8 14 0 22 q-8 -8 0 -22Z" fill="#7ec8f7" stroke="#3f8fc2" stroke-width="3"/>`;
  if (expr === 'shocked')
    s += `<path d="M252 120 q10 16 0 26 q-10 -10 0 -26Z" fill="#7ec8f7" stroke="#3f8fc2" stroke-width="3"/>`;
  return s;
}

// ---------- hair ----------
function hairBimo() {
  return `<path d="M48 190
    L30 138 L58 130 L36 88 L70 98 L58 40 L96 62 L104 14 L134 48 L158 8 L176 46
    L206 10 L212 52 L248 20 L244 64 L282 50 L264 94 L296 100 L272 132 L288 190
    L254 148 L244 98 L224 138 L206 94 L190 134 L170 92 L154 132 L134 90 L118 130
    L98 88 L84 128 L62 96 L54 156 Z"
    fill="${CH.bimo.hair}" stroke="${CH.bimo.hairStroke}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M96 74 q14 -10 26 -2 M196 66 q12 -8 24 -2 M146 52 q10 -8 22 -4" stroke="#3a3a44" stroke-width="5" fill="none" stroke-linecap="round"/>`;
}
function hairTaniaBack() {
  // ponytail (drawn behind body/head)
  return `<path d="M240 44 C298 28 324 92 318 186 C314 256 306 310 314 354 L288 328 L292 366 L266 332 L260 298 C250 208 246 118 240 44Z"
    fill="${CH.tania.hair}" stroke="${CH.tania.hairStroke}" stroke-width="6" stroke-linejoin="round"/>`;
}
function hairTaniaFront() {
  return `<path d="M40 164 C34 68 94 34 160 34 C226 34 286 68 280 164 C264 106 222 82 160 82 C98 82 56 106 40 164Z"
    fill="${CH.tania.hair}" stroke="${CH.tania.hairStroke}" stroke-width="6" stroke-linejoin="round"/>
    <ellipse cx="243" cy="50" rx="17" ry="11" fill="#e84393" stroke="#b81f6d" stroke-width="4" transform="rotate(24 243 50)"/>`;
}
// Ibu: yellow hijab (kerudung) wrapping the head down to the shoulders.
function hairIbuBack() {
  return `<path d="M38 300 C30 170 40 60 160 36 C280 60 290 170 282 300 C240 330 80 330 38 300Z"
    fill="${CH.ibu.hair}" stroke="${CH.ibu.hairStroke}" stroke-width="6" stroke-linejoin="round"/>`;
}
function hairIbuFront() {
  return `<path d="M46 168 C40 70 96 38 160 38 C224 38 280 70 274 168 C262 108 220 86 160 86 C100 86 58 108 46 168Z"
    fill="${CH.ibu.hair}" stroke="${CH.ibu.hairStroke}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M60 150 C90 96 230 96 260 150" stroke="${CH.ibu.hairStroke}" stroke-width="4" fill="none" opacity="0.55"/>`;
}
// Ibu: long daster (house dress) — trapezoid from shoulders to feet.
function dressIbu() {
  return `<path d="M96 262 C112 248 208 248 224 262 L252 444 C200 458 120 458 68 444 Z"
    fill="${CH.ibu.shirt}" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M138 254 Q160 268 182 254" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="120" cy="330" r="7" fill="#c4b5fd"/><circle cx="196" cy="356" r="7" fill="#c4b5fd"/>
    <circle cx="158" cy="398" r="7" fill="#c4b5fd"/><circle cx="214" cy="302" r="6" fill="#c4b5fd"/>
    <rect x="100" y="442" width="52" height="20" rx="10" fill="#fff" stroke="${OUT}" stroke-width="5"/>
    <rect x="168" y="442" width="52" height="20" rx="10" fill="#fff" stroke="${OUT}" stroke-width="5"/>`;
}

// ---------- arms ----------
// Local arm points DOWN from shoulder (0,0). rotate: + clockwise.
function arm(shirt, angle, extra='') {
  return `<g transform="rotate(${angle})">
    <rect x="-19" y="-4" width="38" height="48" rx="17" fill="${shirt}" stroke="${OUT}" stroke-width="5"/>
    <rect x="-16" y="36" width="32" height="62" rx="16" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    ${extra}
  </g>`;
}
function armAt(shirt, sx, sy, angle, extra='') {
  return `<g transform="translate(${sx} ${sy})">${arm(shirt, angle, extra)}</g>`;
}
// Hands-on-hips arms (scolding pose): elbow out, hand planted at waist.
function hipsArms(shirt) {
  const side = (dir) => {
    const sx = dir < 0 ? 96 : 224;              // shoulder x
    const ex = sx + dir * 52, ey = 336;          // elbow out-down
    const hx = sx - dir * 6,  hy = 368;          // hand at waist
    return `<path d="M${sx} 282 L${ex} ${ey}" stroke="${OUT}" stroke-width="48" stroke-linecap="round" fill="none"/>
            <path d="M${sx} 282 L${ex} ${ey}" stroke="${shirt}" stroke-width="38" stroke-linecap="round" fill="none"/>
            <path d="M${ex} ${ey} L${hx} ${hy}" stroke="${OUT}" stroke-width="36" stroke-linecap="round" fill="none"/>
            <path d="M${ex} ${ey} L${hx} ${hy}" stroke="#ffffff" stroke-width="26" stroke-linecap="round" fill="none"/>
            <circle cx="${ex}" cy="${ey}" r="17" fill="${shirt}" stroke="${OUT}" stroke-width="5"/>
            <circle cx="${hx}" cy="${hy}" r="16" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>`;
  };
  return side(-1) + side(1);
}
// Custom bent arm for thumbs-up (right side, beside body so it isn't hidden by the head)
function thumbsUpArm(shirt) {
  return `<g>
    <rect x="248" y="262" width="30" height="66" rx="15" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <rect x="208" y="256" width="42" height="46" rx="18" fill="${shirt}" stroke="${OUT}" stroke-width="5" transform="rotate(20 229 279)"/>
    <rect x="272" y="204" width="17" height="40" rx="8" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <rect x="256" y="238" width="42" height="36" rx="14" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
  </g>`;
}

// ---------- props ----------
function walletClosed(cx, cy, rot=-6) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})">
    <rect x="-56" y="-40" width="112" height="80" rx="13" fill="#8a5a2b" stroke="#5f3d1a" stroke-width="6"/>
    <rect x="-46" y="-30" width="92" height="60" rx="9" fill="none" stroke="#c98d4b" stroke-width="3" stroke-dasharray="7 6"/>
    <rect x="34" y="-13" width="30" height="26" rx="9" fill="#a9743a" stroke="#5f3d1a" stroke-width="5"/>
    <circle cx="56" cy="0" r="5" fill="#ffd83d"/>
  </g>`;
}
function walletOpen(cx, cy) {
  const panel = (dir) => `<g transform="rotate(${dir*16})">
    <rect x="${dir<0?-86:0}" y="-42" width="86" height="84" rx="11" fill="#a9743a" stroke="#5f3d1a" stroke-width="6"/>
    <rect x="${dir<0?-74:12}" y="-30" width="62" height="16" rx="5" fill="#c98d4b" stroke="#5f3d1a" stroke-width="3"/>
    <rect x="${dir<0?-74:12}" y="-6" width="62" height="16" rx="5" fill="#c98d4b" stroke="#5f3d1a" stroke-width="3"/>
    <rect x="${dir<0?-74:12}" y="18" width="62" height="14" rx="5" fill="#b57f45" stroke="#5f3d1a" stroke-width="3"/>
  </g>`;
  return `<g transform="translate(${cx} ${cy})">${panel(-1)}${panel(1)}
    <rect x="-7" y="-46" width="14" height="92" rx="6" fill="#8a5a2b" stroke="#5f3d1a" stroke-width="4"/>
    <circle cx="0" cy="-66" r="11" fill="#ffd83d" stroke="#c9a227" stroke-width="4"/>
    <text x="0" y="-60" text-anchor="middle" font-size="15" font-weight="800" fill="#8a6d1f">Rp</text>
  </g>`;
}
function piggyChicken(cx, cy, rot=0) {
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})">
    <path d="M38 -18 q26 -14 30 6 q-16 8 -30 2Z" fill="#ffd83d" stroke="#d9a41f" stroke-width="5"/>
    <ellipse cx="0" cy="8" rx="58" ry="47" fill="#ffd83d" stroke="#d9a41f" stroke-width="6"/>
    <path d="M-14 -34 q26 -8 44 2" stroke="#8a6d1f" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M-4 2 q30 4 34 22 q-20 12 -38 -2 q-6 -12 4 -20Z" fill="#ffcf2e" stroke="#d9a41f" stroke-width="4"/>
    <circle cx="-48" cy="-24" r="27" fill="#ffd83d" stroke="#d9a41f" stroke-width="6"/>
    <path d="M-60 -48 q2 -12 10 -8 q2 -10 10 -6 q6 -6 10 0 q8 2 4 12 q-18 6 -34 2Z" fill="#e74c3c" stroke="#b03a2a" stroke-width="4"/>
    <path d="M-74 -22 l-14 6 14 8Z" fill="#f39c2c" stroke="#c97a14" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-68 -6 q-4 10 4 12 q6 -4 2 -12Z" fill="#e74c3c"/>
    <circle cx="-54" cy="-28" r="4" fill="#222"/><circle cx="-38" cy="-28" r="4" fill="#222"/>
    <path d="M-50 -14 q5 5 10 0" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <rect x="-30" y="50" width="16" height="10" rx="4" fill="#f39c2c"/>
    <rect x="16" y="50" width="16" height="10" rx="4" fill="#f39c2c"/>
  </g>`;
}
function bowlFood(cx, cy) {
  return `<g transform="translate(${cx} ${cy})">
    <path d="M-26 -44 q5 -9 0 -18 M0 -47 q5 -9 0 -18 M26 -44 q5 -9 0 -18" stroke="#b8c6cf" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="-18" rx="34" ry="15" fill="#ffffff" stroke="#dfe6ea" stroke-width="4"/>
    <path d="M-58 -12 A58 40 0 0 0 58 -12 Z" fill="#e74c3c" stroke="#b03a2a" stroke-width="6"/>
    <rect x="-20" y="26" width="40" height="9" rx="4" fill="#b03a2a"/>
    <g transform="translate(52 -34) rotate(38)"><rect x="-4" y="-34" width="8" height="44" rx="4" fill="#9aa5ad"/><ellipse cx="0" cy="16" rx="10" ry="13" fill="#c8d0d6" stroke="#9aa5ad" stroke-width="3"/></g>
  </g>`;
}

// Phone prop (portrait). screen: 'game' | 'chat' | 'hot' | 'off'
function phoneProp(cx, cy, rot=0, screen='game') {
  const scr = screen === 'game'
    ? `<rect x="-26" y="-46" width="52" height="92" rx="6" fill="#7dd3fc"/>
       <circle cx="-10" cy="-18" r="9" fill="#f472b6"/><rect x="4" y="2" width="18" height="12" rx="3" fill="#facc15"/>
       <rect x="-20" y="24" width="40" height="8" rx="4" fill="#38bdf8"/>`
    : screen === 'chat'
    ? `<rect x="-26" y="-46" width="52" height="92" rx="6" fill="#dcfce7"/>
       <rect x="-20" y="-38" width="30" height="12" rx="6" fill="#fff"/><rect x="-8" y="-18" width="28" height="12" rx="6" fill="#86efac"/>
       <rect x="-20" y="2" width="24" height="12" rx="6" fill="#fff"/>`
    : screen === 'hot'
    ? `<rect x="-26" y="-46" width="52" height="92" rx="6" fill="#fca5a5"/>
       <path d="M0 -26 l7 14 h-14Z" fill="#dc2626"/><rect x="-3" y="-8" width="6" height="16" rx="3" fill="#dc2626"/>
       <circle cx="0" cy="16" r="3.5" fill="#dc2626"/>`
    : `<rect x="-26" y="-46" width="52" height="92" rx="6" fill="#334155"/>`;
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})">
    <rect x="-34" y="-56" width="68" height="112" rx="12" fill="#1f2937" stroke="#0b0f14" stroke-width="5"/>
    ${scr}
    <circle cx="0" cy="50" r="3.5" fill="#9ca3af"/>
  </g>`;
}

// ---------- body parts ----------
function legs(pants, pose) {
  if (pose === 'eat') {
    // sitting: crossed legs
    return `<rect x="88" y="404" width="150" height="40" rx="20" fill="${pants}" stroke="${OUT}" stroke-width="6"/>
            <rect x="82" y="420" width="156" height="38" rx="19" fill="${pants}" stroke="${OUT}" stroke-width="6"/>
            <rect x="66" y="424" width="52" height="26" rx="13" fill="#fff" stroke="${OUT}" stroke-width="5"/>
            <rect x="202" y="424" width="52" height="26" rx="13" fill="#fff" stroke="${OUT}" stroke-width="5"/>`;
  }
  return `<rect x="106" y="362" width="46" height="70" rx="14" fill="${pants}" stroke="${OUT}" stroke-width="6"/>
          <rect x="168" y="362" width="46" height="70" rx="14" fill="${pants}" stroke="${OUT}" stroke-width="6"/>
          <rect x="98" y="426" width="62" height="28" rx="14" fill="#fff" stroke="${OUT}" stroke-width="5"/>
          <rect x="160" y="426" width="62" height="28" rx="14" fill="#fff" stroke="${OUT}" stroke-width="5"/>
          <path d="M102 444 h54 M164 444 h54" stroke="#c8d0d6" stroke-width="4"/>`;
}
// Walk cycle legs (front view): each leg lifts + tilts outward during its
// swing half, plants straight during stance. phase 0..1 = 2 steps.
function legsWalk(pants, phase) {
  const t = phase * Math.PI * 2;
  const liftL = 20 * Math.max(0, Math.cos(t));
  const liftR = 20 * Math.max(0, -Math.cos(t));
  const rotL = 11 * (liftL / 20);   // foot swings outward (left) when lifted
  const rotR = -11 * (liftR / 20);  // foot swings outward (right) when lifted
  const legL = `<g transform="translate(0 ${-liftL}) rotate(${rotL} 129 366)">
      <rect x="106" y="362" width="46" height="70" rx="14" fill="${pants}" stroke="${OUT}" stroke-width="6"/>
      <rect x="98" y="426" width="62" height="28" rx="14" fill="#fff" stroke="${OUT}" stroke-width="5"/>
      <path d="M102 444 h54" stroke="#c8d0d6" stroke-width="4"/></g>`;
  const legR = `<g transform="translate(0 ${-liftR}) rotate(${rotR} 191 366)">
      <rect x="168" y="362" width="46" height="70" rx="14" fill="${pants}" stroke="${OUT}" stroke-width="6"/>
      <rect x="160" y="426" width="62" height="28" rx="14" fill="#fff" stroke="${OUT}" stroke-width="5"/>
      <path d="M164 444 h54" stroke="#c8d0d6" stroke-width="4"/></g>`;
  return legL + legR;
}
function torso(shirt) {
  return `<path d="M96 262 C112 248 208 248 224 262 L232 366 C200 380 120 380 88 366 Z"
    fill="${shirt}" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M138 254 Q160 268 182 254" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
}
// Thick jacket worn over the torso (runner analogy scene).
function jacketOver() {
  return `<path d="M92 258 C110 242 210 242 228 258 L238 372 C202 388 118 388 82 372 Z"
    fill="#374151" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M160 250 L160 384" stroke="#111827" stroke-width="7"/>
    <path d="M128 248 L160 282 L192 248 L206 262 L160 306 L114 262 Z" fill="#4b5563" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="104" y="330" width="34" height="22" rx="6" fill="#4b5563" stroke="${OUT}" stroke-width="4"/>
    <rect x="182" y="330" width="34" height="22" rx="6" fill="#4b5563" stroke="${OUT}" stroke-width="4"/>`;
}

// ---------- main builder ----------
function chibiSVG(o={}) {
  const who = o.who || 'bimo';
  const expr = o.expr || 'happy';
  const pose = o.pose || 'stand';
  const phase = (((o.phase || 0) % 1) + 1) % 1;
  const c = CH[who];
  // walk: upper body bobs twice per cycle (highest at passing, lowest at double support)
  const bob = pose === 'walk' ? -7 * (0.5 + 0.5 * Math.cos(phase * Math.PI * 4)) : 0;
  const shadow = o.shadow === false ? '' :
    `<ellipse cx="160" cy="462" rx="${86 + bob * 0.8}" ry="11" fill="rgba(0,0,0,.20)"/>`;

  // arms per pose. SVG rotate: hand(0,98) -> x'=-98*sin(A).
  // Left arm (x=96): A<0 swings hand inward(right). Right arm (x=224): A>0 swings inward(left).
  let aL = 8, aR = -8, exL = '', exR = '', prop = '', handOver = '';
  const finger = `<rect x="-5" y="88" width="11" height="26" rx="5" fill="#fff" stroke="${OUT}" stroke-width="4"/>`;
  const thumb  = `<rect x="4" y="74" width="16" height="36" rx="8" fill="#fff" stroke="${OUT}" stroke-width="4"/>`;
  switch (pose) {
    case 'wallet':
      aR = 52; prop = walletClosed(192, 352);
      handOver = `<circle cx="148" cy="340" r="15" fill="#fff" stroke="${OUT}" stroke-width="5"/>`;
      break;
    case 'walletOpen':
      aL = -18; aR = 18; prop = walletOpen(160, 368);
      handOver = `<circle cx="122" cy="372" r="15" fill="#fff" stroke="${OUT}" stroke-width="5"/>
                  <circle cx="198" cy="372" r="15" fill="#fff" stroke="${OUT}" stroke-width="5"/>`;
      break;
    case 'point':
      aR = -82; exR = finger;
      break;
    case 'thumbsup':
      aR = null; // custom arm below
      break;
    case 'hips':
      aL = null; aR = null; // custom arms below
      break;
    case 'piggy':
      aL = -20; aR = 20; prop = piggyChicken(160, 338);
      handOver = `<circle cx="128" cy="368" r="15" fill="#fff" stroke="${OUT}" stroke-width="5"/>
                  <circle cx="192" cy="368" r="15" fill="#fff" stroke="${OUT}" stroke-width="5"/>`;
      break;
    case 'eat':
      aL = -30; aR = 30; prop = bowlFood(160, 380);
      break;
    case 'phone':
      aL = -34; aR = 34; prop = phoneProp(160, 352, 0, o.screen || 'game');
      handOver = `<circle cx="120" cy="384" r="14" fill="#fff" stroke="${OUT}" stroke-width="5"/>
                  <circle cx="200" cy="384" r="14" fill="#fff" stroke="${OUT}" stroke-width="5"/>`;
      break;
    case 'phoneOne':
      aR = 40; prop = phoneProp(212, 344, -8, o.screen || 'game');
      handOver = `<circle cx="188" cy="372" r="14" fill="#fff" stroke="${OUT}" stroke-width="5"/>`;
      break;
    case 'walk': {
      const t = phase * Math.PI * 2;
      const liftL = Math.max(0, Math.cos(t)), liftR = Math.max(0, -Math.cos(t));
      aL = 8 + 15 * liftR;   // left arm swings out as right leg lifts
      aR = -8 - 15 * liftL;  // right arm swings out as left leg lifts
      break;
    }
  }

  const backHair = who === 'tania' ? hairTaniaBack() : who === 'ibu' ? hairIbuBack() : '';
  const frontHair = who === 'tania' ? hairTaniaFront() : who === 'ibu' ? hairIbuFront() : hairBimo();
  const body = who === 'ibu' ? dressIbu() : torso(c.shirt);

  const upper = `${body}
    ${o.jacket ? jacketOver() : ''}
    ${aL === null && aR === null ? hipsArms(c.shirt)
      : `${armAt(c.shirt, 96, 276, aL, exL)}
         ${aR === null ? thumbsUpArm(c.shirt) : armAt(c.shirt, 224, 276, aR, exR)}`}
    ${prop}
    ${handOver}
    <ellipse cx="160" cy="150" rx="122" ry="108" fill="#ffffff" stroke="${OUT}" stroke-width="7"/>
    ${eyePair(expr)}
    ${brows(expr)}
    ${mouth(expr)}
    ${faceExtras(expr)}
    ${frontHair}`;

  if (pose === 'walk') {
    const sway = 4 * Math.sin(phase * Math.PI * 2); // ponytail sway
    return `<svg viewBox="0 0 320 480" width="100%" height="100%">
      ${shadow}
      <g transform="translate(0 ${bob}) rotate(${sway} 250 50)">${backHair}</g>
      ${legsWalk(c.pants, phase)}
      <g transform="translate(0 ${bob})">${upper}</g>
    </svg>`;
  }

  return `<svg viewBox="0 0 320 480" width="100%" height="100%">
    ${shadow}
    ${backHair}
    ${who === 'ibu' ? '' : legs(c.pants, pose)}
    ${upper}
  </svg>`;
}

function addChibi(parent, x, y, h, opts={}) {
  const d = document.createElement('div');
  parent.appendChild(d);
  const w = h * (320/480);
  d.style.cssText = `position:absolute; left:${x}px; top:${y}px; width:${w}px; height:${h}px;` +
    (opts.flip ? ' transform:scaleX(-1);' : '');
  d.innerHTML = chibiSVG(opts);
  return d;
}

// ============================================================
// Lying pose (Ambisius Tengah Malam) — SIDE PROFILE view.
// Bimo lying on his back seen from the side: head in profile
// resting centered on the pillow, body straight along the
// bed, blanket neat over lower body, both arms bent at the
// elbows holding the phone above his face. viewBox 0 0 760 400.
// ============================================================
function bimoLyingSVG(o={}) {
  const c = CH.bimo;
  const farShirt = '#1783bd'; // far arm slightly darker for depth
  return `<svg viewBox="0 0 760 400" width="100%" height="100%">
    <defs>
      <radialGradient id="phGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#bfe6ff" stop-opacity="0.5"/>
        <stop offset="60%" stop-color="#7dd3fc" stop-opacity="0.2"/>
        <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <!-- soft shadow under body on mattress -->
    <ellipse cx="385" cy="314" rx="345" ry="15" fill="rgba(0,0,0,.16)"/>
    <!-- pillow -->
    <rect x="16" y="196" width="270" height="104" rx="40" fill="#fdf6e3" stroke="#d8c9a3" stroke-width="6"/>
    <rect x="34" y="212" width="234" height="72" rx="30" fill="none" stroke="#eadfc2" stroke-width="5"/>
    <!-- torso (straight along the bed, blue shirt) -->
    <path d="M232 228 C300 210 400 208 470 220 L478 296 C400 308 300 306 238 296 Z"
      fill="${c.shirt}" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M242 234 Q264 248 286 236" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <!-- neck -->
    <rect x="208" y="216" width="38" height="46" rx="11" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <!-- blanket over lower body (neat, folded top band) -->
    <path d="M446 214 C540 196 660 198 728 220 L736 298 C650 312 540 310 452 298 Z"
      fill="#5b8def" stroke="#3a6fd8" stroke-width="6" stroke-linejoin="round"/>
    <path d="M446 214 C540 196 660 198 728 220 L730 242 C656 222 544 220 450 236 Z" fill="#7aa8f5"/>
    <path d="M520 234 q4 32 -2 62 M596 228 q6 34 0 68 M668 234 q6 30 2 60" stroke="#3a6fd8" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.6"/>
    <!-- far arm (behind, darker) -->
    <path d="M292 246 L268 168" stroke="${OUT}" stroke-width="40" stroke-linecap="round" fill="none"/>
    <path d="M292 246 L268 168" stroke="${farShirt}" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M268 168 L340 72" stroke="${OUT}" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M268 168 L340 72" stroke="#f2f2f2" stroke-width="21" stroke-linecap="round" fill="none"/>
    <circle cx="268" cy="168" r="13" fill="${farShirt}" stroke="${OUT}" stroke-width="5"/>
    <!-- head in profile, centered on pillow -->
    <ellipse cx="148" cy="182" rx="86" ry="78" fill="#ffffff" stroke="${OUT}" stroke-width="7"/>
    <path d="M64 202 L52 152 L76 144 L58 106 L92 110 L84 68 L116 86 L118 46 L146 72 L162 36 L180 68 L206 42 L210 80 L236 64 L230 102
      L198 98 L190 128 L170 102 L158 132 L138 106 L128 136 L108 112 L98 142 L80 126 L76 168 Z"
      fill="${c.hair}" stroke="${c.hairStroke}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M104 78 q12 -8 22 -2 M152 62 q10 -6 20 -2" stroke="#3a3a44" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M168 140 Q186 132 202 140" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="186" cy="164" r="19" fill="#fff" stroke="${OUT}" stroke-width="5"/>
    <circle cx="191" cy="153" r="9.5" fill="#141414"/>
    <circle cx="195" cy="148" r="3.5" fill="#fff"/>
    <path d="M228 184 q11 8 5 19" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M196 226 Q210 236 224 228" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="194" cy="206" rx="13" ry="8" fill="#ff9fb2" opacity="0.5"/>
    <!-- near arm (bent at elbow, holding phone left end) -->
    <path d="M265 238 L235 160" stroke="${OUT}" stroke-width="44" stroke-linecap="round" fill="none"/>
    <path d="M265 238 L235 160" stroke="${c.shirt}" stroke-width="34" stroke-linecap="round" fill="none"/>
    <path d="M235 160 L248 94" stroke="${OUT}" stroke-width="32" stroke-linecap="round" fill="none"/>
    <path d="M235 160 L248 94" stroke="#ffffff" stroke-width="23" stroke-linecap="round" fill="none"/>
    <circle cx="235" cy="160" r="15" fill="${c.shirt}" stroke="${OUT}" stroke-width="5"/>
    <!-- phone above face (back to viewer, screen edge glowing down) -->
    <g transform="translate(300 75) rotate(-16)">
      <rect x="-58" y="-30" width="116" height="60" rx="12" fill="#1f2937" stroke="#0b0f14" stroke-width="5"/>
      <rect x="-50" y="15" width="100" height="9" rx="4" fill="#bfe6ff"/>
      <circle cx="-42" cy="-15" r="6" fill="#374151" stroke="#0b0f14" stroke-width="3"/>
      <circle cx="-42" cy="-1" r="3" fill="#374151"/>
      <circle cx="4" cy="-6" r="5" fill="#374151"/>
    </g>
    <!-- hands gripping both ends of the phone -->
    <circle cx="246" cy="90" r="14" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <circle cx="348" cy="64" r="13" fill="#f2f2f2" stroke="${OUT}" stroke-width="5"/>
    <!-- screen glow on face -->
    <ellipse cx="195" cy="148" rx="175" ry="125" fill="url(#phGlow)"/>
  </svg>`;
}

// ============================================================
// Lying pose, FRONT view along the bed (Ambisius Tengah Malam).
// Head on pillow at the headboard (far/top), body under blanket
// extending toward the foot/camera (near/bottom, wider).
// viewBox 0 0 520 780. Head center ~(260,152), blanket bottom ~745.
// ============================================================
function bimoLyingFrontSVG(o={}) {
  const c = CH.bimo;
  const farShirt = '#1783bd';
  return `<svg viewBox="0 0 520 780" width="100%" height="100%">
    <defs>
      <radialGradient id="phGlowF" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#bfe6ff" stop-opacity="0.5"/>
        <stop offset="60%" stop-color="#7dd3fc" stop-opacity="0.2"/>
        <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <!-- contact shadow on mattress -->
    <ellipse cx="260" cy="470" rx="185" ry="300" fill="rgba(0,0,0,.16)"/>
    <!-- pillow against headboard -->
    <rect x="105" y="38" width="310" height="158" rx="48" fill="#fdf6e3" stroke="#d8c9a3" stroke-width="6"/>
    <rect x="124" y="56" width="272" height="122" rx="38" fill="none" stroke="#eadfc2" stroke-width="5"/>
    <ellipse cx="260" cy="168" rx="100" ry="42" fill="#efe3c2" opacity="0.75"/>
    <!-- blanket body extending toward foot (wider near camera) -->
    <path d="M152 332 C205 312 315 312 368 332 L424 718 C345 746 175 746 96 718 Z"
      fill="#5b8def" stroke="#3a6fd8" stroke-width="6" stroke-linejoin="round"/>
    <path d="M152 332 C205 312 315 312 368 332 L376 372 C318 352 202 352 144 372 Z" fill="#7aa8f5"/>
    <path d="M205 380 q-6 160 -16 330 M260 386 q0 170 0 344 M315 380 q6 160 16 330" stroke="#3a6fd8" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.55"/>
    <!-- torso / shoulders -->
    <path d="M182 252 C218 234 302 234 338 252 L352 344 C302 360 218 360 168 344 Z"
      fill="${c.shirt}" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
    <rect x="240" y="222" width="40" height="38" rx="11" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <!-- arms: shoulders -> elbows out -> forearms up to phone -->
    <path d="M192 268 L152 348" stroke="${OUT}" stroke-width="42" stroke-linecap="round" fill="none"/>
    <path d="M192 268 L152 348" stroke="${c.shirt}" stroke-width="32" stroke-linecap="round" fill="none"/>
    <path d="M328 268 L368 348" stroke="${OUT}" stroke-width="42" stroke-linecap="round" fill="none"/>
    <path d="M328 268 L368 348" stroke="${farShirt}" stroke-width="32" stroke-linecap="round" fill="none"/>
    <path d="M152 348 L186 292" stroke="${OUT}" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M152 348 L186 292" stroke="#ffffff" stroke-width="21" stroke-linecap="round" fill="none"/>
    <path d="M368 348 L334 292" stroke="${OUT}" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M368 348 L334 292" stroke="#f2f2f2" stroke-width="21" stroke-linecap="round" fill="none"/>
    <circle cx="152" cy="348" r="14" fill="${c.shirt}" stroke="${OUT}" stroke-width="5"/>
    <circle cx="368" cy="348" r="14" fill="${farShirt}" stroke="${OUT}" stroke-width="5"/>
    <!-- head on pillow -->
    <ellipse cx="260" cy="152" rx="90" ry="84" fill="#ffffff" stroke="${OUT}" stroke-width="7"/>
    <g transform="translate(142 41) scale(0.738)">${hairBimo()}</g>
    <path d="M200 128 Q222 118 244 128" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M276 128 Q298 118 320 128" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="222" cy="152" r="20" fill="#fff" stroke="${OUT}" stroke-width="5"/>
    <circle cx="298" cy="152" r="20" fill="#fff" stroke="${OUT}" stroke-width="5"/>
    <circle cx="222" cy="141" r="10" fill="#141414"/>
    <circle cx="298" cy="141" r="10" fill="#141414"/>
    <circle cx="226" cy="137" r="3.5" fill="#fff"/>
    <circle cx="302" cy="137" r="3.5" fill="#fff"/>
    <path d="M244 198 Q260 210 276 198" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="192" cy="182" rx="14" ry="8" fill="#ff9fb2" opacity="0.5"/>
    <ellipse cx="328" cy="182" rx="14" ry="8" fill="#ff9fb2" opacity="0.5"/>
    <!-- phone above face (back to viewer, glowing edge toward face) -->
    <g transform="translate(260 292) rotate(-4)">
      <rect x="-80" y="-50" width="160" height="100" rx="14" fill="#1f2937" stroke="#0b0f14" stroke-width="5"/>
      <rect x="-70" y="-50" width="140" height="11" rx="5" fill="#bfe6ff"/>
      <circle cx="-58" cy="-26" r="7" fill="#374151" stroke="#0b0f14" stroke-width="3"/>
      <circle cx="-58" cy="-8" r="4" fill="#374151"/>
      <circle cx="6" cy="-18" r="6" fill="#374151"/>
    </g>
    <circle cx="182" cy="292" r="16" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <circle cx="338" cy="292" r="16" fill="#f2f2f2" stroke="${OUT}" stroke-width="5"/>
    <!-- screen glow on face -->
    <ellipse cx="260" cy="175" rx="155" ry="115" fill="url(#phGlowF)"/>
  </svg>`;
}

// ============================================================
// Sitting-up pose (Ambisius Tengah Malam) — "senderan".
// Bimo sitting up in bed, back leaning on a pillow propped
// against the headboard, FACING THE VIEWER, blanket over legs
// stretched along the bed, both hands holding the phone,
// eyes looking DOWN at the screen, motivated smile, glow.
// viewBox 0 0 760 560. Head center ~(255,145), blanket from hips right.
// ============================================================
function bimoSittingBedSVG(o={}) {
  const c = CH.bimo;
  const farShirt = '#1783bd';
  return `<svg viewBox="0 0 760 560" width="100%" height="100%">
    <defs>
      <radialGradient id="phGlowS" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#bfe6ff" stop-opacity="0.5"/>
        <stop offset="60%" stop-color="#7dd3fc" stop-opacity="0.2"/>
        <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <!-- contact shadow on mattress -->
    <ellipse cx="400" cy="520" rx="330" ry="15" fill="rgba(0,0,0,.16)"/>
    <!-- pillow propped against headboard, behind back (top below head) -->
    <g transform="rotate(-6 215 290)">
      <rect x="92" y="172" width="248" height="232" rx="44" fill="#fdf6e3" stroke="#d8c9a3" stroke-width="6"/>
      <rect x="110" y="189" width="212" height="198" rx="34" fill="none" stroke="#eadfc2" stroke-width="5"/>
    </g>
    <!-- torso (upright, leaning slightly back) -->
    <path d="M188 242 C220 224 292 224 324 242 L338 412 C292 426 222 426 176 412 Z"
      fill="${c.shirt}" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M232 236 Q255 250 278 236" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="236" y="208" width="38" height="36" rx="11" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <!-- blanket over legs stretched along the bed (from hips to the right, thin) -->
    <path d="M208 408 C340 392 540 394 712 408 Q736 412 734 448 Q732 492 700 498 C520 510 340 508 220 496 Z"
      fill="#5b8def" stroke="#3a6fd8" stroke-width="6" stroke-linejoin="round"/>
    <path d="M208 408 C340 392 540 394 712 408 Q728 411 731 428 C545 410 345 410 214 424 Z" fill="#7aa8f5"/>
    <path d="M330 422 q3 30 -1 62 M445 418 q5 32 0 68 M560 418 q5 32 1 66 M655 424 q5 28 1 58" stroke="#3a6fd8" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.55"/>
    <!-- arms: shoulders -> elbows out -> forearms in to phone -->
    <path d="M202 260 L178 338" stroke="${OUT}" stroke-width="42" stroke-linecap="round" fill="none"/>
    <path d="M202 260 L178 338" stroke="${c.shirt}" stroke-width="32" stroke-linecap="round" fill="none"/>
    <path d="M310 260 L334 338" stroke="${OUT}" stroke-width="42" stroke-linecap="round" fill="none"/>
    <path d="M310 260 L334 338" stroke="${farShirt}" stroke-width="32" stroke-linecap="round" fill="none"/>
    <path d="M178 338 L214 356" stroke="${OUT}" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M178 338 L214 356" stroke="#ffffff" stroke-width="21" stroke-linecap="round" fill="none"/>
    <path d="M334 338 L298 356" stroke="${OUT}" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M334 338 L298 356" stroke="#f2f2f2" stroke-width="21" stroke-linecap="round" fill="none"/>
    <circle cx="178" cy="338" r="14" fill="${c.shirt}" stroke="${OUT}" stroke-width="5"/>
    <circle cx="334" cy="338" r="14" fill="${farShirt}" stroke="${OUT}" stroke-width="5"/>
    <!-- phone in both hands (back to viewer, glowing top edge) -->
    <g transform="translate(256 360) rotate(-3)">
      <rect x="-40" y="-70" width="80" height="140" rx="13" fill="#1f2937" stroke="#0b0f14" stroke-width="5"/>
      <rect x="-32" y="-70" width="64" height="10" rx="5" fill="#bfe6ff"/>
      <circle cx="-23" cy="-48" r="6.5" fill="#374151" stroke="#0b0f14" stroke-width="3"/>
      <circle cx="-23" cy="-31" r="3.5" fill="#374151"/>
      <circle cx="7" cy="-40" r="5.5" fill="#374151"/>
    </g>
    <circle cx="216" cy="358" r="14" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <circle cx="296" cy="358" r="14" fill="#f2f2f2" stroke="${OUT}" stroke-width="5"/>
    <!-- head facing viewer, upright, above pillow -->
    <ellipse cx="255" cy="145" rx="88" ry="82" fill="#ffffff" stroke="${OUT}" stroke-width="7"/>
    <g transform="translate(140 37) scale(0.72)">${hairBimo()}</g>
    <path d="M202 135 Q221 126 240 135" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M270 135 Q289 126 308 135" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="221" cy="163" r="20" fill="#fff" stroke="${OUT}" stroke-width="5"/>
    <circle cx="289" cy="163" r="20" fill="#fff" stroke="${OUT}" stroke-width="5"/>
    <circle cx="223" cy="174" r="10" fill="#141414"/>
    <circle cx="287" cy="174" r="10" fill="#141414"/>
    <circle cx="227" cy="170" r="3.5" fill="#fff"/>
    <circle cx="291" cy="170" r="3.5" fill="#fff"/>
    <path d="M241 199 Q255 211 269 199" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="198" cy="187" rx="14" ry="8" fill="#ff9fb2" opacity="0.5"/>
    <ellipse cx="312" cy="187" rx="14" ry="8" fill="#ff9fb2" opacity="0.5"/>
    <!-- screen glow on face -->
    <ellipse cx="255" cy="208" rx="150" ry="115" fill="url(#phGlowS)"/>
  </svg>`;
}

// ============================================================
// Seated-on-bed pose (Ambisius Tengah Malam v5) — matches the
// user's own edit: Bimo SITTING on the bed FACING THE VIEWER,
// blue pillow behind his back, legs stretched FORWARD toward
// the camera (foreshortened, shoe soles visible), phone held
// in both hands at chest level, eyes on the phone, smile.
// viewBox 0 0 560 600. Head center ~(280,148), soles ~y=540-570.
// ============================================================
function bimoSeatedBedSVG(o={}) {
  const c = CH.bimo;
  const farShirt = '#1783bd';
  // expr 'dream': pupils up-right toward the thought bubble + big open smile.
  // expr 'sleep': SAME seated cross-legged pose/framing, but asleep —
  // eyes closed, head nodding (tilted), phone slipped down to the lap,
  // drool + "Zzz", no screen glow.
  const dream = o.expr === 'dream';
  const sleep = o.expr === 'sleep';
  // expr 'smug': half-lidded confident eyes + smirk (CEO face, hook-2).
  // expr 'shocked': tiny centered pupils, raised brows, O mouth, sweat
  // drop + messy hair strands (11:00 wake-up jolt).
  // expr 'sad': pupils down, sad brows, frown, head drooped, phone in
  // lap (slumped "gagal total").
  const smug = o.expr === 'smug';
  const shocked = o.expr === 'shocked';
  const sad = o.expr === 'sad';
  const droop = sleep || sad;
  const pupL = dream ? [241,164] : shocked ? [230,175] : sad ? [232,192] : smug ? [238,188] : [232,186];
  const pupR = dream ? [337,164] : shocked ? [330,175] : sad ? [328,192] : smug ? [334,188] : [328,186];
  const hiL = [pupL[0]+5, pupL[1]-5];
  const hiR = [pupR[0]+5, pupR[1]-5];
  const pupRr = shocked ? 6.5 : 12.5;
  const mouthSVG = dream
    ? `<path d="M256 214 Q280 242 304 214 Q280 227 256 214Z" fill="#7a2e1d" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/><path d="M267 230 Q280 238 293 230 Q280 226 267 230Z" fill="#ff8fa3"/>`
    : sleep
    ? `<ellipse cx="280" cy="224" rx="9" ry="11" fill="#7a2e1d" stroke="${OUT}" stroke-width="4"/><path d="M286 232 q7 9 1 15 q-7 -5 -1 -15Z" fill="#7ec8f7" stroke="#3f8fc2" stroke-width="3"/>`
    : smug
    ? `<path d="M256 224 Q284 238 308 216" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : shocked
    ? `<ellipse cx="280" cy="230" rx="11" ry="14" fill="#222"/>`
    : sad
    ? `<path d="M262 236 Q280 221 298 236" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : `<path d="M263 218 Q280 231 297 218" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const browsSVG = shocked
    ? `<path d="M206 132 Q230 116 254 132" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
       <path d="M306 132 Q330 116 354 132" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : sad
    ? `<path d="M208 148 L252 134" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>
       <path d="M352 148 L308 134" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>`
    : smug
    ? `<path d="M206 143 Q230 131 254 143" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
       <path d="M306 135 Q330 121 354 135" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : `<path d="M206 143 Q230 131 254 143" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
       <path d="M306 143 Q330 131 354 143" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const shockedSVG = shocked
    ? `<path d="M222 44 L206 12 L234 28 L242 2 L258 26 L280 6 L286 30 L310 10 L306 40" stroke="${c.hair}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M336 58 q16 24 8 50" stroke="${c.hair}" stroke-width="7" fill="none" stroke-linecap="round"/>
       <path d="M404 108 q12 19 0 31 q-12 -12 0 -31Z" fill="#7ec8f7" stroke="#3f8fc2" stroke-width="3"/>`
    : '';
  const eyesSVG = (sleep || o.blink)
    ? `<path d="M206 172 Q230 186 254 172" stroke="${OUT}" stroke-width="7" fill="none" stroke-linecap="round"/>
       <path d="M306 172 Q330 186 354 172" stroke="${OUT}" stroke-width="7" fill="none" stroke-linecap="round"/>
       <path d="M214 180 l-6 7 M346 180 l6 7" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>`
    : `<circle cx="230" cy="175" r="25" fill="#fff" stroke="${OUT}" stroke-width="5"/>
       <circle cx="330" cy="175" r="25" fill="#fff" stroke="${OUT}" stroke-width="5"/>
       <circle cx="${pupL[0]}" cy="${pupL[1]}" r="${pupRr}" fill="#141414"/>
       <circle cx="${pupR[0]}" cy="${pupR[1]}" r="${pupRr}" fill="#141414"/>
       <circle cx="${hiL[0]}" cy="${hiL[1]}" r="4" fill="#fff"/>
       <circle cx="${hiR[0]}" cy="${hiR[1]}" r="4" fill="#fff"/>
       ${smug ? `<path d="M204 168 L256 168 L256 146 L204 146Z" fill="#ffffff"/>
       <path d="M304 168 L356 168 L356 146 L304 146Z" fill="#ffffff"/>
       <path d="M204 168 Q230 159 256 168" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
       <path d="M304 168 Q330 159 356 168" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>` : ''}`;
  // forearms + phone: awake = held at chest; droop (asleep/sad) = lowered to lap, phone slipped/tilted
  const foreL = droop ? 'M160 348 L228 392' : 'M160 348 L230 338';
  const foreR = droop ? 'M400 348 L332 392' : 'M400 348 L330 338';
  const phoneT = droop ? 'translate(280 396) rotate(17)' : 'translate(280 324) rotate(-2)';
  const handL = droop ? [234,394] : [238,338];
  const handR = droop ? [330,402] : [322,338];
  const headT = sleep ? 'rotate(8 280 250) translate(4 14)' : sad ? 'rotate(-5 280 250) translate(0 18)' : shocked ? 'translate(0 -6)' : '';
  const zzzSVG = sleep
    ? `<text x="408" y="118" font-family="'Baloo 2',sans-serif" font-size="36" font-weight="800" fill="#7dd3fc" stroke="#1e3a5f" stroke-width="1.5">z</text>
       <text x="438" y="84" font-family="'Baloo 2',sans-serif" font-size="50" font-weight="800" fill="#7dd3fc" stroke="#1e3a5f" stroke-width="2">z</text>
       <text x="476" y="42" font-family="'Baloo 2',sans-serif" font-size="68" font-weight="800" fill="#7dd3fc" stroke="#1e3a5f" stroke-width="2.5">Z</text>`
    : '';
  return `<svg viewBox="0 0 560 600" width="100%" height="100%">
    <defs>
      <radialGradient id="phGlowSeat" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#bfe6ff" stop-opacity="0.5"/>
        <stop offset="60%" stop-color="#7dd3fc" stop-opacity="0.2"/>
        <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <!-- contact shadow on mattress -->
    <ellipse cx="280" cy="538" rx="240" ry="15" fill="rgba(0,0,0,.16)"/>
    <!-- blue pillow behind back, resting on mattress (bottom at seat level) -->
    <rect x="40" y="175" width="480" height="230" rx="58" fill="#5b8def" stroke="#3a6fd8" stroke-width="6"/>
    <path d="M56 228 C200 207 360 207 504 228 L504 246 C360 227 200 227 56 246 Z" fill="#7aa8f5"/>
    <path d="M140 250 q3 68 0 138 M280 242 q4 72 0 146 M420 250 q3 68 0 138" stroke="#3a6fd8" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.5"/>
    <!-- legs crossed casually (bersila) on the mattress: seat/pelvis under
         the torso, one leg tucked under, the other crossing over it,
         shoes tucked at the outer ends. Reads instantly as sitting. -->
    <!-- seat / pelvis -->
    <path d="M188 384 L372 384 L398 446 C332 462 228 462 162 446 Z"
      fill="${c.pants}" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
    <!-- under leg (tucked, angled one way) -->
    <g transform="rotate(-4 280 468)">
      <rect x="142" y="440" width="276" height="56" rx="28" fill="${c.pants}" stroke="${OUT}" stroke-width="6"/>
      <path d="M176 458 q60 8 120 2 M300 456 q52 -4 92 -12" stroke="#4a4a54" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>
    </g>
    <!-- over leg (crossing over, angled the other way) -->
    <g transform="rotate(4 280 500)">
      <rect x="142" y="472" width="276" height="56" rx="28" fill="${c.pants}" stroke="${OUT}" stroke-width="6"/>
      <path d="M176 490 q60 8 120 2 M300 488 q52 -4 92 -12" stroke="#4a4a54" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>
    </g>
    <!-- crease where the legs cross -->
    <path d="M248 468 q32 10 64 0" stroke="#17171b" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.7"/>
    <!-- shoes tucked at the outer ends (side view, white) -->
    <g transform="rotate(-12 148 498)">
      <rect x="116" y="482" width="64" height="33" rx="16" fill="#ffffff" stroke="${OUT}" stroke-width="6"/>
      <path d="M120 502 h56" stroke="#c8d0d6" stroke-width="4" stroke-linecap="round"/>
      <path d="M128 490 q10 6 22 4" stroke="#c8d0d6" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="rotate(12 412 498)">
      <rect x="380" y="482" width="64" height="33" rx="16" fill="#ffffff" stroke="${OUT}" stroke-width="6"/>
      <path d="M384 502 h56" stroke="#c8d0d6" stroke-width="4" stroke-linecap="round"/>
      <path d="M410 494 q12 2 22 -4" stroke="#c8d0d6" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>
    <!-- torso (seated, shorter, leaning slightly back) -->
    <path d="M188 272 C224 254 336 254 372 272 L384 392 C336 406 224 406 176 392 Z"
      fill="${c.shirt}" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M252 266 Q280 280 308 266" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="262" y="234" width="36" height="36" rx="11" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <!-- arms: shoulders -> elbows out -> forearms in to phone -->
    <path d="M198 286 L160 348" stroke="${OUT}" stroke-width="42" stroke-linecap="round" fill="none"/>
    <path d="M198 286 L160 348" stroke="${c.shirt}" stroke-width="32" stroke-linecap="round" fill="none"/>
    <path d="M362 286 L400 348" stroke="${OUT}" stroke-width="42" stroke-linecap="round" fill="none"/>
    <path d="M362 286 L400 348" stroke="${farShirt}" stroke-width="32" stroke-linecap="round" fill="none"/>
    <path d="${foreL}" stroke="${OUT}" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="${foreL}" stroke="#ffffff" stroke-width="21" stroke-linecap="round" fill="none"/>
    <path d="${foreR}" stroke="${OUT}" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="${foreR}" stroke="#f2f2f2" stroke-width="21" stroke-linecap="round" fill="none"/>
    <circle cx="160" cy="348" r="14" fill="${c.shirt}" stroke="${OUT}" stroke-width="5"/>
    <circle cx="400" cy="348" r="14" fill="${farShirt}" stroke="${OUT}" stroke-width="5"/>
    <!-- phone: at chest when awake; slipped down to the lap (tilted, screen off) when asleep -->
    <g transform="${phoneT}">
      <rect x="-40" y="-66" width="80" height="132" rx="13" fill="#1f2937" stroke="#0b0f14" stroke-width="5"/>
      ${sleep ? '' : '<rect x="-32" y="-66" width="64" height="10" rx="5" fill="#bfe6ff"/>'}
      <circle cx="-23" cy="-44" r="6.5" fill="#374151" stroke="#0b0f14" stroke-width="3"/>
      <circle cx="-23" cy="-27" r="3.5" fill="#374151"/>
      <circle cx="7" cy="-36" r="5.5" fill="#374151"/>
    </g>
    <circle cx="${handL[0]}" cy="${handL[1]}" r="14" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <circle cx="${handR[0]}" cy="${handR[1]}" r="14" fill="#f2f2f2" stroke="${OUT}" stroke-width="5"/>
    <!-- head facing viewer (big chibi head); nodding tilt when asleep -->
    <g transform="${headT}">
    <ellipse cx="280" cy="150" rx="118" ry="105" fill="#ffffff" stroke="${OUT}" stroke-width="7"/>
    <g transform="translate(125 4) scale(0.967)">${hairBimo()}</g>
    ${browsSVG}
    ${eyesSVG}
    ${mouthSVG}
    <ellipse cx="200" cy="203" rx="15" ry="9" fill="#ff9fb2" opacity="0.5"/>
    <ellipse cx="360" cy="203" rx="15" ry="9" fill="#ff9fb2" opacity="0.5"/>
    ${shockedSVG}
    </g>
    ${zzzSVG}
    <!-- screen glow on face (awake only) -->
    ${droop ? '' : '<ellipse cx="280" cy="212" rx="170" ry="125" fill="url(#phGlowSeat)"/>'}
  </svg>`;
}

// ============================================================
// Thought bubble (gelembung pikiran) — "mode CEO" fantasy.
// Cloud bubble (union of ellipses) with a mini Bimo in a suit
// + sunglasses (confident, thumbs up) and icons: alarm clock
// "05:00", dumbbell, book, checklist "Produktif!".
// viewBox 0 0 500 460. Trail circles are placed by the scene.
// ============================================================
function thoughtBubbleSVG() {
  const cloud = [
    [250,215,195,145],[125,185,92,78],[375,185,92,78],
    [165,118,82,62],[335,118,82,62],[250,98,98,64],
    [110,110,70,55],[390,110,70,55],
    [122,300,86,70],[378,300,86,70],[250,332,155,76]
  ];
  const ell = (stroke) => cloud.map(([cx,cy,rx,ry]) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffffff"${stroke ? ` stroke="${OUT}" stroke-width="11"` : ''}/>`).join('');
  const spark = (x,y,s) => `<path d="M${x} ${y-s} L${x+s*0.28} ${y-s*0.28} L${x+s} ${y} L${x+s*0.28} ${y+s*0.28} L${x} ${y+s} L${x-s*0.28} ${y+s*0.28} L${x-s} ${y} L${x-s*0.28} ${y-s*0.28}Z" fill="#ffd83d" stroke="#d9a41f" stroke-width="3" stroke-linejoin="round"/>`;
  const checkRow = (y) => `<rect x="-28" y="${y-8}" width="16" height="16" rx="4" fill="#ffffff" stroke="${OUT}" stroke-width="4"/>
    <path d="M-25 ${y} l4 5 l8 -10" stroke="#22a06b" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-4 ${y} h30" stroke="#9db8c8" stroke-width="6" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 500 460" width="100%" height="100%">
    ${ell(true)}
    ${ell(false)}
    <!-- mini CEO: Bimo in suit + sunglasses, thumbs up -->
    <g>
      <rect x="222" y="292" width="24" height="34" rx="8" fill="#2b2b30" stroke="${OUT}" stroke-width="5"/>
      <rect x="254" y="292" width="24" height="34" rx="8" fill="#2b2b30" stroke="${OUT}" stroke-width="5"/>
      <rect x="214" y="322" width="36" height="15" rx="7" fill="#141414" stroke="${OUT}" stroke-width="4"/>
      <rect x="250" y="322" width="36" height="15" rx="7" fill="#141414" stroke="${OUT}" stroke-width="4"/>
      <path d="M206 208 C224 196 276 196 294 208 L300 296 C272 306 228 306 200 296 Z" fill="#1f3a5f" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M236 200 L264 200 L250 248 Z" fill="#ffffff"/>
      <path d="M236 200 L250 248 L228 232 L224 206 Z" fill="#2c4f7c"/>
      <path d="M264 200 L250 248 L272 232 L276 206 Z" fill="#2c4f7c"/>
      <path d="M244 202 L256 202 L253 216 L247 216 Z" fill="#dc2626"/>
      <path d="M247 216 L253 216 L256 252 L250 264 L244 252 Z" fill="#dc2626" stroke="#991b1b" stroke-width="3"/>
      <path d="M208 214 L188 262" stroke="${OUT}" stroke-width="30" stroke-linecap="round" fill="none"/>
      <path d="M208 214 L188 262" stroke="#1f3a5f" stroke-width="21" stroke-linecap="round" fill="none"/>
      <circle cx="186" cy="268" r="11" fill="#ffffff" stroke="${OUT}" stroke-width="4"/>
      <path d="M292 214 L316 240" stroke="${OUT}" stroke-width="30" stroke-linecap="round" fill="none"/>
      <path d="M292 214 L316 240" stroke="#1f3a5f" stroke-width="21" stroke-linecap="round" fill="none"/>
      <path d="M316 240 L320 208" stroke="${OUT}" stroke-width="24" stroke-linecap="round" fill="none"/>
      <path d="M316 240 L320 208" stroke="#ffffff" stroke-width="16" stroke-linecap="round" fill="none"/>
      <rect x="312" y="182" width="13" height="28" rx="6" fill="#ffffff" stroke="${OUT}" stroke-width="4"/>
      <rect x="306" y="204" width="30" height="24" rx="9" fill="#ffffff" stroke="${OUT}" stroke-width="4"/>
      <rect x="240" y="182" width="20" height="22" rx="6" fill="#ffffff" stroke="${OUT}" stroke-width="4"/>
      <ellipse cx="250" cy="140" rx="54" ry="48" fill="#ffffff" stroke="${OUT}" stroke-width="6"/>
      <g transform="translate(179 74) scale(0.443)">${hairBimo()}</g>
      <rect x="206" y="128" width="38" height="27" rx="10" fill="#141414" stroke="#000000" stroke-width="4"/>
      <rect x="256" y="128" width="38" height="27" rx="10" fill="#141414" stroke="#000000" stroke-width="4"/>
      <path d="M244 136 L256 136" stroke="#000000" stroke-width="5"/>
      <path d="M206 134 L196 128 M294 134 L304 128" stroke="#000000" stroke-width="5" stroke-linecap="round"/>
      <path d="M214 134 l10 12 M262 134 l10 12" stroke="#5b8def" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
      <path d="M232 172 Q252 184 274 170" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>
    <!-- alarm clock 05:00 (top-left) -->
    <g class="bi" data-item="alarm"><g transform="translate(118 138)">
      <path d="M-24 -28 L-38 -42 M24 -28 L38 -42" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="-41" cy="-45" rx="13" ry="9" fill="#dc2626" stroke="#991b1b" stroke-width="4" transform="rotate(-35 -41 -45)"/>
      <ellipse cx="41" cy="-45" rx="13" ry="9" fill="#dc2626" stroke="#991b1b" stroke-width="4" transform="rotate(35 41 -45)"/>
      <path d="M-19 31 L-27 45 M19 31 L27 45" stroke="#991b1b" stroke-width="7" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="37" fill="#ffffff" stroke="#dc2626" stroke-width="8"/>
      <path d="M0 -29 v7 M29 0 h-7 M0 29 v-7 M-29 0 h7" stroke="#9ca3af" stroke-width="4" stroke-linecap="round"/>
      <path d="M0 0 L0 -23" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round"/>
      <path d="M0 0 L11 17" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="4.5" fill="#1a1a1a"/>
    </g>
    <text x="118" y="212" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-size="27" font-weight="800" fill="#1e3a5f">05:00</text></g>
    <!-- dumbbell (top-right) -->
    <g class="bi" data-item="dumbbell"><g transform="translate(394 132) rotate(-18)">
      <rect x="-30" y="-6" width="60" height="12" rx="6" fill="#374151" stroke="${OUT}" stroke-width="4"/>
      <rect x="-48" y="-26" width="15" height="52" rx="6" fill="#1e9be0" stroke="${OUT}" stroke-width="4"/>
      <rect x="-34" y="-19" width="12" height="38" rx="5" fill="#1783bd" stroke="${OUT}" stroke-width="4"/>
      <rect x="33" y="-26" width="15" height="52" rx="6" fill="#1e9be0" stroke="${OUT}" stroke-width="4"/>
      <rect x="22" y="-19" width="12" height="38" rx="5" fill="#1783bd" stroke="${OUT}" stroke-width="4"/>
    </g>
    </g>
    <!-- book (bottom-left) -->
    <g class="bi" data-item="book"><g transform="translate(110 300) rotate(-8)">
      <rect x="-44" y="-32" width="88" height="64" rx="8" fill="#2a9d8f" stroke="${OUT}" stroke-width="5"/>
      <rect x="-36" y="-24" width="72" height="48" rx="5" fill="#ffffff"/>
      <path d="M-36 -24 L-36 24" stroke="#2a9d8f" stroke-width="5"/>
      <path d="M-24 -12 h44 M-24 0 h44 M-24 12 h30" stroke="#9db8c8" stroke-width="5" stroke-linecap="round"/>
    </g>
    </g>
    <!-- checklist (bottom-right) -->
    <g class="bi" data-item="checklist"><g transform="translate(390 278)">
      <rect x="-38" y="-46" width="76" height="92" rx="9" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
      <rect x="-14" y="-56" width="28" height="16" rx="6" fill="#f4a261" stroke="${OUT}" stroke-width="4"/>
      ${checkRow(-24)}${checkRow(0)}${checkRow(24)}
    </g>
    <text x="374" y="354" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-size="24" font-weight="800" fill="#1e3a5f">Produktif!</text></g>
    <!-- shower (bottom-center, below CEO) -->
    <g class="bi" data-item="shower"><g transform="translate(250 376)">
      <path d="M0 -28 L0 -14" stroke="#374151" stroke-width="7" stroke-linecap="round"/>
      <path d="M-22 -14 L22 -14 L15 2 L-15 2 Z" fill="#9db8c8" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M-12 10 v9 M0 12 v10 M12 10 v9" stroke="#5b8def" stroke-width="5" stroke-linecap="round"/>
      <circle cx="-12" cy="24" r="3" fill="#5b8def"/><circle cx="0" cy="27" r="3" fill="#5b8def"/><circle cx="12" cy="24" r="3" fill="#5b8def"/>
    </g></g>
    ${spark(172,86,13)}${spark(332,78,11)}${spark(158,238,10)}
  </svg>`;
}


// ============================================================
// Sleeping pose (Ambisius Tengah Malam) — SIDE PROFILE lying
// on pillow, blanket over body, peaceful closed eyes, one arm
// resting on the blanket, "Zzz" floating. viewBox 0 0 760 400.
// ============================================================
function bimoSleepingSVG(o={}) {
  const c = CH.bimo;
  return `<svg viewBox="0 0 760 400" width="100%" height="100%">
    <ellipse cx="385" cy="314" rx="345" ry="15" fill="rgba(0,0,0,.16)"/>
    <!-- pillow -->
    <rect x="16" y="196" width="270" height="104" rx="40" fill="#fdf6e3" stroke="#d8c9a3" stroke-width="6"/>
    <rect x="34" y="212" width="234" height="72" rx="30" fill="none" stroke="#eadfc2" stroke-width="5"/>
    <!-- torso (blue shirt, under blanket edge) -->
    <path d="M232 228 C300 210 400 208 470 220 L478 296 C400 308 300 306 238 296 Z"
      fill="${c.shirt}" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M242 234 Q264 248 286 236" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="208" y="216" width="38" height="46" rx="11" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <!-- blanket over body (neat, folded top band) -->
    <path d="M446 214 C540 196 660 198 728 220 L736 298 C650 312 540 310 452 298 Z"
      fill="#5b8def" stroke="#3a6fd8" stroke-width="6" stroke-linejoin="round"/>
    <path d="M446 214 C540 196 660 198 728 220 L730 242 C656 222 544 220 450 236 Z" fill="#7aa8f5"/>
    <path d="M520 234 q4 32 -2 62 M596 228 q6 34 0 68 M668 234 q6 30 2 60" stroke="#3a6fd8" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.6"/>
    <!-- arm resting on top of blanket -->
    <path d="M300 252 L470 262" stroke="${OUT}" stroke-width="40" stroke-linecap="round" fill="none"/>
    <path d="M300 252 L470 262" stroke="${c.shirt}" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M455 261 L495 264" stroke="${OUT}" stroke-width="26" stroke-linecap="round" fill="none"/>
    <path d="M455 261 L495 264" stroke="#ffffff" stroke-width="17" stroke-linecap="round" fill="none"/>
    <circle cx="498" cy="264" r="13" fill="#ffffff" stroke="${OUT}" stroke-width="5"/>
    <!-- head in profile on pillow, sleeping -->
    <ellipse cx="148" cy="182" rx="86" ry="78" fill="#ffffff" stroke="${OUT}" stroke-width="7"/>
    <path d="M64 202 L52 152 L76 144 L58 106 L92 110 L84 68 L116 86 L118 46 L146 72 L162 36 L180 68 L206 42 L210 80 L236 64 L230 102
      L198 98 L190 128 L170 102 L158 132 L138 106 L128 136 L108 112 L98 142 L80 126 L76 168 Z"
      fill="${c.hair}" stroke="${c.hairStroke}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M104 78 q12 -8 22 -2 M152 62 q10 -6 20 -2" stroke="#3a3a44" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M168 146 Q186 138 202 146" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M170 168 Q188 180 206 168" stroke="${OUT}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M228 184 q11 8 5 19" stroke="${OUT}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="208" cy="228" rx="8" ry="10" fill="#7a2e1d" stroke="${OUT}" stroke-width="4"/>
    <ellipse cx="194" cy="206" rx="13" ry="8" fill="#ff9fb2" opacity="0.5"/>
    <!-- Zzz -->
    <text x="238" y="120" font-family="'Baloo 2',sans-serif" font-size="34" font-weight="800" fill="#7dd3fc" stroke="#1e3a5f" stroke-width="1.5">z</text>
    <text x="262" y="94" font-family="'Baloo 2',sans-serif" font-size="46" font-weight="800" fill="#7dd3fc" stroke="#1e3a5f" stroke-width="2">z</text>
    <text x="294" y="60" font-family="'Baloo 2',sans-serif" font-size="62" font-weight="800" fill="#7dd3fc" stroke="#1e3a5f" stroke-width="2.5">Z</text>
  </svg>`;
}
