/* ============================================================
   ZIGGY CARDS – Avatar · Music · Status · Home (kombiniert)
   Enthält: ZiggyAvatarCard, ZiggyMusicCard, ZiggyStatusCard, ZiggyHomeCard
   ============================================================ */

/* ---------- Ziggy Avatar Card ---------- */
const EMO = {
  idle:     { color: '#6fd3ff', lid: 0.03, symbol: 'clock',   text: '' },
  listening:{ color: '#35e08a', lid: 0.00, symbol: 'mic',     text: 'Ich höre zu' },
  thinking: { color: '#ffb13b', lid: 0.26, symbol: 'dots',    text: 'Moment …' },
  speaking: { color: '#6fd3ff', lid: 0.00, symbol: 'wave',    text: '' },
  happy:    { color: '#35e08a', lid: 0.34, symbol: 'smile',   text: '' },
  music:    { color: '#d58cff', lid: 0.20, symbol: 'note',    text: 'Musik' },
  alert:    { color: '#ff4d4d', lid: 0.00, symbol: 'warning', text: 'Achtung' },
  sleep:    { color: '#5b6b8c', lid: 1.00, symbol: 'moon',    text: 'Schlafmodus' },
};

const SYMBOLS = {
  mic:     '<rect x="-9" y="-24" width="18" height="30" rx="9"/><path d="M-17-4a17 17 0 0 0 34 0M0 13v11M-10 24h20" fill="none"/>',
  dots:    '<circle class="d" cx="-20" r="6"/><circle class="d" r="6"/><circle class="d" cx="20" r="6"/>',
  wave:    '<path d="M-30-5v10M-18-14v28M-6-22v44M6-12v24M18-20v40M30-6v12" fill="none"/>',
  smile:   '<path d="M-20-10q6-9 12 0M8-10q6-9 12 0M-22 6q22 24 44 0" fill="none"/>',
  note:    '<path d="M-10 16v-36l28-6v36" fill="none"/><ellipse cx="-17" cy="16" rx="8" ry="6"/><ellipse cx="11" cy="10" rx="8" ry="6"/>',
  warning: '<path d="M0-24L27 20H-27Z" fill="none"/><path d="M0-9v14M0 12v1" fill="none"/>',
  moon:    '<path d="M8-22a23 23 0 1 0 14 36A20 20 0 0 1 8-22Z"/>',
  door:    '<path d="M-17 24v-48h34v48M-25 24h50" fill="none"/><circle cx="8" r="3"/>',
  light:   '<path d="M-8 10c-16-12-12-34 8-34s24 22 8 34v6H-8ZM-7 24H7" fill="none"/>',
  temp:    '<path d="M-6 6v-26a6 6 0 0 1 12 0V6a12 12 0 1 1-12 0Z" fill="none"/><circle cy="15" r="6"/>',
  mail:    '<path d="M-27-17h54v34h-54ZM-27-17L0 4l27-21" fill="none"/>',
};

const blade = 'M-2-6C-6-15-12-33-5-41C0-46 11-43 10-35C9-26 5-15 2-6Z';
const range = n => [...Array(n).keys()];
const screw = (x, y, r = 4.5) => `<g transform="translate(${x} ${y})"><circle r="${r+1.6}" fill="#050607"/><circle r="${r}" fill="url(#steel)"/><path d="M${-r*.55} 0H${r*.55}M0 ${-r*.55}V${r*.55}" stroke="#2a2d33" stroke-width="1.4"/></g>`;
const eye = (s, x) => `
<circle cx="${x}" cy="241" r="48" fill="#000" opacity=".3" filter="url(#blur6)"/>
<circle cx="${x}" cy="238" r="45" fill="url(#rim)"/>
<circle cx="${x}" cy="238" r="40" fill="url(#white)"/>
<g clip-path="url(#eye${s})">
  <g class="pupil">
    <circle class="glow" cx="${x}" cy="241" r="23"/><circle cx="${x}" cy="241" r="23" fill="url(#iris)" stroke="#000" stroke-opacity=".45" stroke-width="2"/>
    <circle cx="${x}" cy="241" r="12" fill="#06101f"/>
    <circle cx="${x-8}" cy="232" r="7.5" fill="#fff"/>
    <circle cx="${x+9}" cy="250" r="3.5" fill="#fff" opacity=".9"/>
  </g>
  <g class="lid"><path d="M${x-52} 108H${x+52}V194Q${x} 214 ${x-52} 194Z" fill="url(#lidg)"/><path d="M${x-52} 194Q${x} 214 ${x+52} 194" stroke="#0b0c10" stroke-width="5" fill="none"/></g>
</g>`;
const ear = (id, m) => `<g id="${id}"><g transform="${m}">
  <path d="M106 238L72 234" stroke="#08090b" stroke-width="11" stroke-linecap="round"/><path d="M106 236L72 232" stroke="url(#steel)" stroke-width="4" stroke-linecap="round"/>
  <path d="M52 214L68 208L78 218V252L68 262L52 254Z" fill="url(#shell)" stroke="#6a707c" stroke-width="1.2"/>
  <path d="M56 219L67 215V254L56 250Z" fill="#fff" opacity=".07"/></g></g>`;

const SVG = `
<svg viewBox="0 0 400 500" role="img" aria-label="Ziggy Avatar">
<defs>
  <radialGradient id="room" cx=".5" cy=".36" r=".75"><stop offset="0" stop-color="#39414f"/><stop offset=".55" stop-color="#1a1e26"/><stop offset="1" stop-color="#0b0d11"/></radialGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4522"/><stop offset=".12" stop-color="#4e2a14"/><stop offset="1" stop-color="#1c0f08"/></linearGradient>
  <linearGradient id="shell" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#15171c"/><stop offset=".18" stop-color="#4b505b"/><stop offset=".42" stop-color="#20232a"/><stop offset=".78" stop-color="#101216"/><stop offset=".92" stop-color="#333843"/><stop offset="1" stop-color="#0b0c0f"/></linearGradient>
  <linearGradient id="front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
  <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f5f8"/><stop offset=".4" stop-color="#8f96a1"/><stop offset=".7" stop-color="#d5d9df"/><stop offset="1" stop-color="#4d535d"/></linearGradient>
  <linearGradient id="rim" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#9ea5b1"/><stop offset=".3" stop-color="#343842"/><stop offset=".7" stop-color="#0d0f13"/><stop offset="1" stop-color="#565c68"/></linearGradient>
  <radialGradient id="ball" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#7b8494"/><stop offset=".3" stop-color="#2a2f3a"/><stop offset=".72" stop-color="#0b0d11"/><stop offset="1" stop-color="#1f242d"/></radialGradient>
  <linearGradient id="chrome" gradientUnits="userSpaceOnUse" x1="0" y1="-58" x2="0" y2="18"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#aab1bd"/><stop offset=".55" stop-color="#59606c"/><stop offset=".8" stop-color="#c4cad4"/><stop offset="1" stop-color="#6c737f"/></linearGradient>
  <linearGradient id="key" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe0ff" stop-opacity=".16"/><stop offset="1" stop-color="#cfe0ff" stop-opacity="0"/></linearGradient>
  <radialGradient id="vignette" cx=".5" cy=".45" r=".72"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient>
  <radialGradient id="white" cx=".45" cy=".4" r=".65"><stop offset=".55" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d6e8"/></radialGradient>
  <radialGradient id="iris" cx=".5" cy=".72" r=".72"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
  <linearGradient id="sidefill" x1="1" y1="0" x2="0" y2=".25"><stop offset="0" stop-color="#434956"/><stop offset=".35" stop-color="#23262e"/><stop offset="1" stop-color="#07080a"/></linearGradient>
  <linearGradient id="topface" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f97a6"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>
  <linearGradient id="cell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3f4a"/><stop offset=".45" stop-color="#121419"/><stop offset="1" stop-color="#050608"/></linearGradient>
  <radialGradient id="shade"><stop offset=".65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
  <linearGradient id="lidg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#111318"/><stop offset=".35" stop-color="#4a505c"/><stop offset="1" stop-color="#15171c"/></linearGradient>
  <linearGradient id="alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".12" stop-color="#cfd3d9"/><stop offset=".55" stop-color="#a9aeb7"/><stop offset=".9" stop-color="#c3c7ce"/><stop offset="1" stop-color="#5d626c"/></linearGradient>
  <linearGradient id="prop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset=".45" stop-color="#ff9a14"/><stop offset="1" stop-color="#c85a00"/></linearGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".45" stop-color="#fff" stop-opacity=".03"/><stop offset=".46" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <pattern id="layers" width="4" height="3" patternUnits="userSpaceOnUse"><path d="M0 .5H4" stroke="#fff" stroke-opacity=".045"/></pattern>
  <pattern id="scan" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0H3" stroke="#000" stroke-opacity=".35"/></pattern>
  <filter id="blur6" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="drop" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="3" dy="6" stdDeviation="5" flood-opacity=".22"/></filter>
  <clipPath id="eyeL"><circle cx="146" cy="238" r="40"/></clipPath>
  <clipPath id="eyeR"><circle cx="254" cy="238" r="40"/></clipPath>
</defs>

<rect width="400" height="500" fill="#fff"/>
<ellipse class="halo" cx="200" cy="270" rx="140" ry="160" opacity=".10" filter="url(#blur6)"/>
<ellipse cx="200" cy="484" rx="120" ry="7" fill="#1b2330" opacity=".22" filter="url(#blur6)"/>
<g id="side" opacity="0">
  <ellipse id="sshadow" cy="455" ry="11" fill="#1b2330" opacity=".25" filter="url(#blur6)"/>
  <path id="stop" fill="url(#topface)" stroke="#8a92a0" stroke-width=".8" stroke-linejoin="round"/>
  <path id="swall" fill="url(#sidefill)" stroke="#6b7280" stroke-width="1.2" stroke-linejoin="round"/>
  <path id="sinset" fill="#06070a" fill-opacity=".6" stroke="#fff" stroke-opacity=".18" stroke-linejoin="round"/>
  <path id="sedge" fill="none" stroke="#b9d4ff" stroke-opacity=".55" stroke-width="2.5"/>
  <path id="svents" fill="none" stroke="#020304" stroke-width="5" stroke-linecap="round"/>
  <circle class="sscrew" r="4" fill="url(#steel)" stroke="#050607" stroke-width="1.5"/><circle class="sscrew" r="4" fill="url(#steel)" stroke="#050607" stroke-width="1.5"/><circle class="sscrew" r="4" fill="url(#steel)" stroke="#050607" stroke-width="1.5"/><circle class="sscrew" r="4" fill="url(#steel)" stroke="#050607" stroke-width="1.5"/>
  <g id="solar">
    <path d="M24 0V20M60 0V20" stroke="#2a2d34" stroke-width="5" stroke-linecap="round"/><path d="M24 0V20M60 0V20" stroke="url(#steel)" stroke-width="2"/>
    <rect x="3" y="-34" width="80" height="40" rx="3" fill="url(#cell)" stroke="#4b515d" stroke-width="2.5"/>
    <path d="M23 -32V4M43 -32V4M63 -32V4M5 -21H81M5 -8H81" stroke="#8b93a1" stroke-opacity=".45" stroke-width="1"/>
    <path d="M10 -32L32 -32L18 4L5 4V-18Z" fill="#fff" opacity=".07"/>
  </g>
  <g id="ring">
    <circle cx="-5" cy="6" r="49" fill="#000" opacity=".55" filter="url(#blur6)"/>
    <circle cx="-3" r="47" fill="#14161b"/><circle r="47" fill="url(#rim)"/><circle r="43" fill="url(#steel)"/><circle cx="2" cy="-1" r="40" fill="#050608"/>
    <circle class="ringglow" r="33" fill="none" stroke-width="12" opacity=".25" filter="url(#blur6)"/>
    <circle class="rled" r="5" cx="0.0" cy="-33.0" fill="#2c313a"/><circle class="rled" r="5" cx="12.6" cy="-30.5" fill="#2c313a"/><circle class="rled" r="5" cx="23.3" cy="-23.3" fill="#2c313a"/><circle class="rled" r="5" cx="30.5" cy="-12.6" fill="#2c313a"/><circle class="rled" r="5" cx="33.0" cy="-0.0" fill="#2c313a"/><circle class="rled" r="5" cx="30.5" cy="12.6" fill="#2c313a"/><circle class="rled" r="5" cx="23.3" cy="23.3" fill="#2c313a"/><circle class="rled" r="5" cx="12.6" cy="30.5" fill="#2c313a"/><circle class="rled" r="5" cx="0.0" cy="33.0" fill="#2c313a"/><circle class="rled" r="5" cx="-12.6" cy="30.5" fill="#2c313a"/><circle class="rled" r="5" cx="-23.3" cy="23.3" fill="#2c313a"/><circle class="rled" r="5" cx="-30.5" cy="12.6" fill="#2c313a"/><circle class="rled" r="5" cx="-33.0" cy="0.0" fill="#2c313a"/><circle class="rled" r="5" cx="-30.5" cy="-12.6" fill="#2c313a"/><circle class="rled" r="5" cx="-23.3" cy="-23.3" fill="#2c313a"/><circle class="rled" r="5" cx="-12.6" cy="-30.5" fill="#2c313a"/>
    <circle cx="-4" cy="3" r="21" fill="#000" opacity=".6"/><circle r="20" fill="url(#rim)"/><circle cx="3" cy="-1" r="15" fill="url(#ball)"/><circle class="glow" cx="4" cy="-1" r="4.5" filter="url(#glow)"/><circle cx="-2" cy="-8" r="3" fill="#fff" opacity=".7"/>
  </g>
</g>
<g id="head">
<g filter="url(#drop)">
<g class="back">
  <circle cx="75.5" cy="126" r="8" fill="url(#rim)"/><path d="M72 134V196" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>
  <rect x="69" y="126" width="13" height="112" rx="6.5" fill="url(#shell)"/><rect x="67" y="200" width="17" height="14" rx="2" fill="url(#steel)"/>

  <path d="M277 222V66L287 56H301V222Z" fill="url(#shell)" stroke="#4a505c"/>
  <rect x="262" y="44" width="50" height="40" rx="6" fill="url(#shell)" stroke="#69707d"/>
  <rect x="268" y="50" width="12" height="4" fill="#d99b4e"/>
  <circle cx="286" cy="65" r="13" fill="url(#rim)"/><circle cx="286" cy="65" r="8.5" fill="url(#ball)"/><circle cx="283" cy="62" r="2.2" fill="#bfe0ff"/>
  <circle cx="304" cy="52" r="2.5" fill="#ff3b30" filter="url(#glow)"/>
  <path d="M298 130H326" stroke="#0c0d10" stroke-width="13" stroke-linecap="round"/><path d="M298 127H326" stroke="#4a505c" stroke-width="2"/>
  <g transform="translate(332 130)">
    <circle id="blur" r="45" fill="#ff9a14" opacity="0"/>
    <g id="rotor">${range(5).map(i => `<g transform="rotate(${i*72})"><path d="${blade}" fill="url(#prop)" fill-opacity=".9" stroke="#ffe0a8" stroke-width=".5"/><path d="M0-7C-6-18-7-30-1-40" stroke="#fff" stroke-opacity=".45" fill="none"/></g>`).join('')}</g>
    <circle r="7" fill="url(#steel)"/><circle r="4.5" fill="#c9421a"/><circle r="1.8" fill="url(#steel)"/>
  </g>

</g>
  <path d="M100 212Q100 206 112 206H288Q300 206 300 212L310 232V404Q310 438 276 442H124Q90 438 90 404V232Z" fill="url(#shell)"/>
  <path d="M100 212Q100 206 112 206H288Q300 206 300 212L310 232V404Q310 438 276 442H124Q90 438 90 404V232Z" fill="url(#front)" stroke="#737a87" stroke-width="1.2"/>
  <path d="M100 212Q100 206 112 206H288Q300 206 300 212L310 232V404Q310 438 276 442H124Q90 438 90 404V232Z" fill="none"/>
  <path d="M98 290V400Q100 428 122 433" stroke="#fff" stroke-opacity=".12" stroke-width="3" fill="none"/>
  <path d="M308 234V402Q307 430 284 437" stroke="#9fc4ff" stroke-opacity=".45" stroke-width="2" fill="none"/>
  <path d="M112 207.5H288" stroke="#fff" stroke-opacity=".35"/>
</g>

<g class="pop">
<g class="extr" data-d="1" opacity="0" fill="#07080a" stroke="#3d424d" stroke-width=".6"><circle cx="146" cy="238" r="45"/><circle cx="254" cy="238" r="45"/><rect x="114" y="295" width="172" height="50" rx="9"/><rect x="112" y="350" width="176" height="128" rx="14"/></g><g class="extr" data-d="0.75" opacity="0" fill="#101217" stroke="#3d424d" stroke-width=".6"><circle cx="146" cy="238" r="45"/><circle cx="254" cy="238" r="45"/><rect x="114" y="295" width="172" height="50" rx="9"/><rect x="112" y="350" width="176" height="128" rx="14"/></g><g class="extr" data-d="0.5" opacity="0" fill="#181b21" stroke="#3d424d" stroke-width=".6"><circle cx="146" cy="238" r="45"/><circle cx="254" cy="238" r="45"/><rect x="114" y="295" width="172" height="50" rx="9"/><rect x="112" y="350" width="176" height="128" rx="14"/></g><g class="extr" data-d="0.25" opacity="0" fill="#222630" stroke="#3d424d" stroke-width=".6"><circle cx="146" cy="238" r="45"/><circle cx="254" cy="238" r="45"/><rect x="114" y="295" width="172" height="50" rx="9"/><rect x="112" y="350" width="176" height="128" rx="14"/></g>
${eye('L',146)}${eye('R',254)}
<circle cx="200" cy="238" r="9" fill="url(#rim)"/><circle cx="200" cy="238" r="5.5" fill="#05070a"/><circle id="status" class="glow" cx="200" cy="238" r="3.8" filter="url(#glow)"/>
${ear('earL','')}${ear('earR','translate(400 0) scale(-1 1)')}

${[['browL','translate(146 180)'],['browR','translate(254 180) scale(-1 1)']].map(([id,m]) => `<g transform="${m}"><g id="${id}" filter="url(#drop)">
  <path d="M-46 4C-34-19 14-24 42-8Q50 0 42 6C16-7-16-7-36 11Q-49 17-46 4Z" fill="url(#shell)" stroke="#6b7280"/>
  <path d="M-34-4C-18-15 10-16 32-7" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/></g></g>`).join('')}
<g filter="url(#drop)">
  <rect x="114" y="295" width="172" height="50" rx="9" fill="url(#alu)"/>
  <rect x="124" y="302" width="152" height="38" rx="19" fill="#0a0b0e" stroke="#676d77"/>
</g>
<path id="mouth" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill-opacity=".35" filter="url(#glow)"/>

<g filter="url(#drop)">
  <path class="cable" d="M286 402C338 388 346 434 312 446S262 458 252 470" stroke="#8d929b" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path class="cable" d="M286 400C338 386 346 432 312 444" stroke="#e8eaee" stroke-width="2" fill="none"/>
  <rect class="cable" x="282" y="392" width="18" height="20" rx="3" fill="url(#steel)"/>
  <rect x="112" y="350" width="176" height="128" rx="14" fill="url(#shell)" stroke="#6b727f"/>
  <rect x="122" y="358" width="156" height="96" rx="4" fill="#02050a" stroke="#000" stroke-width="3"/>
</g>
<ellipse class="halo" cx="200" cy="405" rx="55" ry="30" opacity=".12" filter="url(#blur6)"/>
<g transform="translate(200 396)"><g id="symbol" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"></g></g>
<text id="label" x="200" y="443" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12.5" letter-spacing=".5"></text>
<text x="203" y="471" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="700" letter-spacing="7" fill="#eef1f6">ZIGGY</text>
<rect x="122" y="358" width="156" height="96" fill="url(#scan)"/><rect x="122" y="358" width="156" height="96" fill="url(#glass)"/>
</g>
</g>
</svg>`;

class ZiggyAvatarCard extends HTMLElement {
  setConfig(config) {
    this._config = { reactions: [], ...config };
    if (!Array.isArray(this._config.reactions)) throw new Error('reactions muss eine Liste sein');
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>
      .wrap{display:block;overflow:hidden;background:#fff;border-radius:var(--ha-card-border-radius,12px);cursor:pointer}
      svg{display:block;width:100%;max-height:75vh}
      #symbol .d{animation:p 1s infinite}#symbol .d:nth-child(2){animation-delay:.2s}#symbol .d:nth-child(3){animation-delay:.4s}
      .led{animation:p 1.6s infinite}@keyframes p{50%{opacity:.25}}
    </style><ha-card class="wrap">${SVG}</ha-card>`;
    if (this._config.float) this._applyFloat(this._config.float === true ? {} : this._config.float);
    if (this._config.bubble) this._applyBubble(String(this._config.bubble));
    const q = s => this.shadowRoot.querySelector(s);
    const all = s => [...this.shadowRoot.querySelectorAll(s)];
    this._el = { rotor: q('#rotor'), mouth: q('#mouth'), symbol: q('#symbol'), label: q('#label'),
      blur: q('#blur'), rings: all('.ring'), halos: all('.halo'), head: q('#head'), status: q('#status'), side: q('#side'), ringglow: q('.ringglow'), ring: q('#ring'), solar: q('#solar'), sshadow: q('#sshadow'), stop: q('#stop'), swall: q('#swall'),
      sinset: q('#sinset'), sedge: q('#sedge'), svents: q('#svents'), sscrews: all('.sscrew'), back: q('.back'), pop: q('.pop'), extr: all('.extr'), rleds: all('.rled'), cables: all('.cable'), browL: q('#browL'), browR: q('#browR'), earL: q('#earL'), earR: q('#earR'), lids: all('.lid'), pupils: all('.pupil'), glows: all('.glow') };
    q('.wrap').addEventListener('click', () => { this._startQuirk(['wink', 'turn', 'grin', 'spin'][this._taps++ % 4]); });
    this._taps = 0; this._quirk = null; this._next = 0;
    q('.wrap').addEventListener('dblclick', () => {
      const id = [this._config.assistant].flat()[0];
      if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: id } }));
    });
    if (this._config.lock_scroll && this.isConnected) this._lockScroll();
    this._angle = 0; this._speed = 0; this._lid = 0.2; this._key = '';
  }

  _applyFloat(f) {
    const top = f.top === undefined ? null : String(f.top);
    const width = Number(f.width ?? 240), left = Number(f.left ?? 8), bottom = Number(f.bottom ?? 0);
    const ratio = 338 / 452;
    this.shadowRoot.querySelector('svg').setAttribute('viewBox', '44 38 338 452');
    const style = document.createElement('style');
    style.textContent = `
      :host{display:block;position:fixed!important;z-index:9999;
        left:${left}px;${top === null ? `bottom:calc(${bottom}px + env(safe-area-inset-bottom, 0px))` : `top:${/^\d+$/.test(top) ? top + 'px' : top}`};
        width:min(${width}px, 55vw, calc((50vh - 44px) * ${ratio}))}
      .wrap{border:none!important;box-shadow:none!important;background:${f.background === 'transparent' ? 'transparent' : '#fff'}!important}
      svg{max-height:none}`;
    this.shadowRoot.append(style);
    if (f.background === 'transparent') this.shadowRoot.querySelector('svg > rect').setAttribute('fill', 'none');
  }

  _applyBubble(text) {
    const card = this.shadowRoot.querySelector('.wrap'), svg = card.querySelector('svg');
    svg.setAttribute('viewBox', '44 38 338 452');
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.textContent = text;
    card.prepend(bubble);
    const style = document.createElement('style');
    style.textContent = `
      .wrap{display:flex!important;flex-direction:column;align-items:center;border:none!important;box-shadow:none!important;background:#fff!important}
      .bubble{position:relative;margin:16px 12px 18px;padding:14px 28px;border-radius:32px;background:#fff;border:3px solid #1c1e23;
        color:#1c1e23;font:700 clamp(22px,4.5vmin,44px)/1.25 system-ui,sans-serif;text-align:center;animation:pop .45s cubic-bezier(.3,1.6,.5,1) both}
      .bubble::after{content:'';position:absolute;left:50%;bottom:-11px;width:18px;height:18px;margin-left:-9px;background:#fff;
        border-right:3px solid #1c1e23;border-bottom:3px solid #1c1e23;transform:rotate(45deg)}
      @keyframes pop{from{transform:scale(.4);opacity:0}}
      svg{width:100%;height:calc(100vh - 210px);max-height:none}`;
    this.shadowRoot.append(style);
  }

  _lockScroll() {
    if (this._unlock) return;
    const editing = () => /[?&]edit=1/.test(window.location?.search ?? '');
    if (editing()) return;
    const saved = [];
    const fix = el => {
      saved.push([el, el.style.overflow, el.style.overscrollBehavior]);
      el.style.overflow = 'hidden'; el.style.overscrollBehavior = 'none';
    };
    fix(document.documentElement); fix(document.body);
    for (let el = this.parentNode || this.getRootNode().host; el; el = el.parentNode || el.host) {
      if (el.nodeType !== 1 || el === document.body || el === document.documentElement) continue;
      if (/(auto|scroll)/.test(getComputedStyle(el).overflowY)) fix(el);
    }
    window.scrollTo(0, 0);
    let x = 0, y = 0;
    const start = e => { x = e.touches[0].clientX; y = e.touches[0].clientY; };
    const move = e => {
      if (editing() || e.touches.length > 1 || !e.cancelable) return;
      if (e.composedPath().some(n => /DIALOG|DRAWER|SIDEBAR|MENU|POPUP/.test(n.tagName ?? ''))) return;
      if (Math.abs(e.touches[0].clientY - y) > Math.abs(e.touches[0].clientX - x)) e.preventDefault();
    };
    window.addEventListener('touchstart', start, { passive: true, capture: true });
    window.addEventListener('touchmove', move, { passive: false, capture: true });
    this._unlock = () => {
      window.removeEventListener('touchstart', start, { capture: true });
      window.removeEventListener('touchmove', move, { capture: true });
      saved.forEach(([el, o, b]) => { el.style.overflow = o; el.style.overscrollBehavior = b; });
      this._unlock = null;
    };
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (old) for (const r of this._config.reactions) {
      if (r.mode !== 'event') continue;
      const a = old.states[r.entity], b = hass.states[r.entity];
      if (!a || !b || a.state === b.state || ['unavailable', 'unknown'].includes(a.state)) continue;
      if (b.state !== String(r.state ?? 'on')) continue;
      this._event = { rule: r, until: Date.now() + (r.duration ?? 5) * 1000 };
    }
    this._update();
  }

  _state(id) { return id ? this._hass?.states[id]?.state : undefined; }

  _resolve() {
    const c = this._config;
    const event = this._event && Date.now() < this._event.until ? this._event.rule : null;
    const active = c.reactions.filter(r => r.mode !== 'event' && this._state(r.entity) === String(r.state ?? 'on'));
    const urgent = [...active, event].find(r => r?.priority);
    if (urgent) return urgent;
    const states = [c.assistant].flat().map(id => this._state(id));
    const voice = [['listening', 'listening'], ['processing', 'thinking'], ['responding', 'speaking']].find(([s]) => states.includes(s))?.[1];
    if (voice) return { emotion: voice };
    if (event) return event;
    if (active[0]) return active[0];
    const playing = [c.media_player].flat().filter(id => this._state(id) === 'playing').map(id => this._hass.states[id].attributes);
    const isTts = m => /tts_proxy|media-source:\/\/tts/.test(m.media_content_id ?? '');
    if (playing.some(isTts)) return { emotion: 'speaking' };
    if (playing.length) return { emotion: 'music', text: playing[0].media_title };
    if (this._isSleeping()) return { emotion: 'sleep' };
    return { emotion: 'idle' };
  }

  _isSleeping() {
    const s = this._config.sleep;
    if (!s) return false;
    if (s.entity) return this._state(s.entity) === String(s.state ?? 'on');
    if (!s.from || !s.to) return false;
    const min = v => { const [h, m] = String(v).split(':').map(Number); return h * 60 + (m || 0); };
    const d = new Date(), now = d.getHours() * 60 + d.getMinutes(), from = min(s.from), to = min(s.to);
    return from < to ? now >= from && now < to : now >= from || now < to;
  }

  _isTired() {
    const from = this._config.sleep?.from;
    if (!from) return false;
    const [h, m] = String(from).split(':').map(Number);
    const d = new Date();
    const left = (h * 60 + (m || 0) - d.getHours() * 60 - d.getMinutes() + 1440) % 1440;
    return left > 0 && left <= 60;
  }

  _update() {
    if (!this._hass || !this._el) return;
    const r = this._resolve();
    const name = EMO[r.emotion] ? r.emotion : 'happy';
    const emo = EMO[name];
    const symbol = r.symbol ?? emo.symbol;
    let text = String(r.text ?? emo.text ?? '');
    if (name === 'idle' && !r.text) text = new Date().toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
    const time = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    if (name === 'listening' && this._emotion && this._emotion !== 'listening') this._startQuirk('startle');
    if (name === 'idle' && this._emotion === 'sleep') this._startQuirk('wake');
    this._emotion = name;
    const key = [name, symbol, text, symbol === 'clock' ? time : ''].join('|');
    if (key === this._key) return;
    this._key = key;
    const { symbol: s, label, glows } = this._el;
    s.innerHTML = symbol === 'clock'
      ? `<text text-anchor="middle" y="12" font-family="system-ui,sans-serif" font-size="38">${time}</text>`
      : SYMBOLS[symbol] ?? SYMBOLS.smile;
    s.setAttribute('fill', emo.color); s.setAttribute('stroke', symbol === 'clock' ? 'none' : emo.color);
    label.textContent = text.length > 22 ? text.slice(0, 21) + '…' : text;
    label.setAttribute('fill', emo.color);
    glows.forEach(g => g.setAttribute('fill', emo.color));
    this._el.rings.forEach(g => g.setAttribute('stroke', emo.color));
    this._el.halos.forEach(g => g.setAttribute('fill', emo.color));
    this._el.mouth.setAttribute('stroke', emo.color);
    this._el.mouth.setAttribute('fill', emo.color);
    this._color = emo.color;
  }

  connectedCallback() {
    if (this._config?.lock_scroll) this._lockScroll();
    this._onPointer = ev => { this._gaze = { x: ev.clientX, y: ev.clientY, at: performance.now() / 1000 }; };
    window.addEventListener('pointermove', this._onPointer, { passive: true });
    window.addEventListener('pointerdown', this._onPointer, { passive: true });
    this._timer = setInterval(() => this._update(), 500);
    let last = performance.now();
    const frame = now => {
      this._animate(now / 1000, Math.min((now - last) / 1000, 0.05));
      last = now;
      this._raf = requestAnimationFrame(frame);
    };
    this._raf = requestAnimationFrame(frame);
  }

  disconnectedCallback() {
    clearInterval(this._timer); cancelAnimationFrame(this._raf);
    this._unlock?.();
    window.removeEventListener('pointermove', this._onPointer);
    window.removeEventListener('pointerdown', this._onPointer);
  }

  _animate(t, dt) {
    if (!this._el) return;
    const e = this._emotion ?? 'idle', el = this._el;
    let speed = { idle: 25, listening: 120, thinking: 900, speaking: 240, happy: 420, music: 360, alert: 1100, sleep: 0 }[e];
    if (this._state(this._config.rotor) === 'on') speed = 900;
    if (['spin', 'wake'].includes(this._quirk?.type) && performance.now() / 1000 < this._quirk.start + this._quirk.dur) speed = 1400;
    this._speed += (speed - this._speed) * Math.min(dt * 3, 1);
    this._angle = (this._angle + this._speed * dt) % 360;
    el.rotor.setAttribute('transform', `rotate(${this._angle})`);
    el.blur.setAttribute('opacity', Math.min(this._speed / 4000, 0.22));

    const blink = e !== 'sleep' && t % 4.7 < 0.14 ? 1 : EMO[e].lid;
    this._lid += (blink - this._lid) * Math.min(dt * 22, 1);
    const now = performance.now() / 1000;
    if (e === 'idle' && now > this._next) {
      const pool = this._isTired() ? ['yawn', 'yawn', 'look'] : ['curious', 'look', 'wink', 'spin', 'grin', 'skeptic'];
      if (this._next) this._startQuirk(pool[Math.floor(Math.random() * pool.length)]);
      this._next = now + 5 + Math.random() * 5;
    }
    this._nextTurn ??= now + 40 + Math.random() * 50;
    if (e === 'idle' && now > this._nextTurn && !this._isTired()) {
      this._startQuirk('turn');
      this._nextTurn = now + 60 + Math.random() * 90;
    }
    const k = this._quirk && now < this._quirk.start + this._quirk.dur ? this._quirk : null;
    const q = k ? k.type : '';
    const w = k ? Math.sin(Math.PI * (now - k.start) / k.dur) : 0;
    el.lids.forEach((l, i) => {
      let v = this._lid;
      if (q === 'wink' && i === 1) v = Math.max(v, Math.min(w * 1.8, 1));
      if (q === 'grin') v = Math.max(v, w * 0.55);
      if (q === 'skeptic' && i === 0) v = Math.max(v, w * 0.55);
      if (e === 'idle' && this._isTired()) v = Math.max(v, 0.3);
      if (q === 'yawn') v = Math.max(v, Math.min(w * 1.3, 1));
      if (q === 'startle') v = 0;
      if (q === 'wake') {
        const p = (now - k.start) / k.dur;
        v = Math.max(v, p < 0.45 ? 1 - p * 1.3 : (p > 0.55 && p < 0.62) || (p > 0.7 && p < 0.77) ? 1 : 0);
      }
      l.setAttribute('transform', `translate(0 ${v * 80})`);
    });

    let x = Math.sin(t * 0.6) * 5, y = 0;
    if (e === 'thinking') { x = Math.cos(t * 3) * 9; y = -6 + Math.sin(t * 3) * 4; }
    if (e === 'listening') x = 0;
    if (q === 'look') x = Math.sin((now - k.start) / k.dur * Math.PI * 2) * 13;
    if (q === 'curious') { x += w * 11; y -= w * 6; }
    const g = this._gaze;
    if (g && now - g.at < 2.5 && e !== 'thinking') {
      const r = el.head.ownerSVGElement.getBoundingClientRect();
      const dx = g.x - (r.left + r.width / 2), dy = g.y - (r.top + r.height * 0.42);
      const d = Math.hypot(dx, dy) || 1, s = Math.min(d / 150, 1);
      x = dx / d * 13 * s; y = dy / d * 11 * s;
    }
    this._px = (this._px ?? 0) + (x - (this._px ?? 0)) * Math.min(dt * 14, 1);
    this._py = (this._py ?? 0) + (y - (this._py ?? 0)) * Math.min(dt * 14, 1);
    el.pupils.forEach(p => p.setAttribute('transform', `translate(${this._px} ${this._py})`));

    const tilt = e === 'listening' ? -10 : e === 'music' ? Math.sin(t * 7) * 9 : e === 'alert' ? Math.sin(t * 14) * 8 : 0;
    el.earL.setAttribute('transform', `rotate(${tilt} 104 238)`);
    el.earR.setAttribute('transform', `rotate(${-tilt} 296 238)`);
    const gape = q === 'yawn' || q === 'startle' ? (q === 'yawn' ? w : 0.6) : 0;
    el.mouth.setAttribute('d', gape
      ? `M${200 - 10 - gape * 12} 321a${10 + gape * 12} ${3 + gape * 13} 0 1 0 ${20 + gape * 24} 0a${10 + gape * 12} ${3 + gape * 13} 0 1 0 ${-20 - gape * 24} 0Z`
      : this._mouth(q === 'grin' || q === 'wink' ? 'happy' : q === 'skeptic' ? 'thinking' : e, t));
    const beat = Math.abs(Math.sin(t * 5));
    const [l, r] = {
      idle: [[0, 0], [0, 0]], listening: [[-7, -7], [-7, -7]], thinking: [[-9, -10], [3, 8]],
      speaking: [[-beat * 3, -2], [-beat * 3, -2]], happy: [[-6, -9], [-6, -9]],
      music: [[-beat * 7, 0], [-(1 - beat) * 7, 0]], alert: [[4, 17], [4, 17]], sleep: [[7, -4], [7, -4]],
    }[e];
    this._brow ??= [0, 0, 0, 0];
    [...l, ...r].forEach((v, i) => this._brow[i] += (v - this._brow[i]) * Math.min(dt * 10, 1));
    let [ly, la, ry, ra] = this._brow;
    if (q === 'curious') { ry -= w * 12; ra -= w * 8; }
    if (q === 'skeptic') { ly += w * 5; la += w * 10; ry -= w * 10; }
    if (q === 'wink') { ly -= w * 8; ry += w * 6; }
    if (q === 'grin') { ly -= w * 7; ry -= w * 7; la -= w * 6; ra -= w * 6; }
    if (q === 'startle') { ly -= w * 12; ry -= w * 12; }
    if (q === 'yawn') { ly -= w * 6; ry -= w * 6; }
    el.browL.setAttribute('transform', `translate(0 ${ly * 1.25}) rotate(${la * 1.2})`);
    el.browR.setAttribute('transform', `translate(0 ${ry * 1.25}) rotate(${ra * 1.2})`);
    el.status.setAttribute('opacity', e === 'alert' ? (t % 0.5 < 0.25 ? 1 : 0.15) : e === 'thinking' ? 0.55 + Math.sin(t * 7) * 0.45 : e === 'sleep' ? 0.2 : 1);
    let lean = { listening: -3, thinking: 3.5, music: Math.sin(t * 3.5) * 3, alert: Math.sin(t * 28) * 1.2, speaking: Math.sin(t * 2.3) * 1.2 }[e] ?? 0;
    if (q === 'curious') lean = w * 4.5;
    if (q === 'skeptic') lean = -w * 3;
    let bob = e === 'sleep' ? Math.sin(t * 1.1) * 1.6 : Math.sin(t * 1.8) * 0.9;
    if (e === 'happy') bob = -Math.abs(Math.sin(t * 7)) * 6;
    if (q === 'grin') bob -= w * 5;
    if (q === 'startle') bob -= w * 14;
    if (q === 'wake' || q === 'yawn') bob -= w * 8;
    this._lean = (this._lean ?? 0) + (lean - (this._lean ?? 0)) * Math.min(dt * 12, 1);
    this._drawTurn(bob, dt, now, e, k);
  }

  _drawTurn(bob, dt, now, e, k) {
    const el = this._el;
    const forced = this._state(this._config.ring) === 'on';
    const wanted = forced || (k?.type === 'turn' && e === 'idle' && now < k.start + k.dur - 0.9);
    if (wanted && !this._turnStart) this._turnStart = now;
    this._tv = ((this._tv ?? 0) + ((wanted ? 1 : 0) - (this._turn ?? 0)) * 45 * dt) * Math.exp(-9.5 * dt);
    this._turn = (this._turn ?? 0) + this._tv * dt;
    const still = !wanted && Math.abs(this._turn) < 0.004 && Math.abs(this._tv) < 0.03;
    if (still) { this._turn = 0; this._tv = 0; this._turnStart = 0; }
    const p = Math.max(0, Math.min(this._turn, 1.08));
    const sx = 1 - 0.3 * p;
    el.head.setAttribute('transform', `translate(0 ${bob}) rotate(${this._lean * (1 - p)} 200 440) translate(340 0) scale(${sx} 1) translate(-340 0)`);
    el.back.setAttribute('transform', `translate(${-16 * p} ${-3 * p})`);
    el.pop.setAttribute('transform', `translate(${9 * p} 0)`);
    el.extr.forEach(g => {
      g.setAttribute('opacity', p > 0.02 ? 1 : 0);
      g.setAttribute('transform', `translate(${-15 * p * g.dataset.d} 0)`);
    });
    el.earR.setAttribute('opacity', 1 - Math.min(p, 1));
    el.cables.forEach(c => c.setAttribute('opacity', 1 - Math.min(p, 1)));
    el.side.setAttribute('opacity', Math.min(p * 4, 1));
    if (!p) return;

    const edge = 340 - 250 * sx, depth = 122 * p;
    const P = (u, y) => `${(edge - depth * u).toFixed(1)} ${(320 + (y - 320) * (1 - 0.17 * u * p) + bob).toFixed(1)}`;
    el.side.removeAttribute('transform');
    el.swall.setAttribute('d', `M${P(0, 208)}L${P(0.86, 208)}Q${P(1, 210)} ${P(1, 238)}L${P(1, 400)}Q${P(1, 430)} ${P(0.8, 434)}L${P(-0.25, 443)}L${P(0, 300)}Z`);
    el.stop.setAttribute('d', `M${P(0.02, 209)}L${P(0.88, 209)}L${edge - depth * 0.88 + 22 * p} ${320 - 128 * (1 - 0.15 * p) - 13 * p + bob}L${340 - 60 * sx} ${208 - 15 * p + bob}L${340 - 42 * sx} ${208 + bob}Z`);
    el.sinset.setAttribute('d', `M${P(0.1, 232)}L${P(0.9, 236)}L${P(0.9, 402)}L${P(0.1, 418)}Z`);
    el.sedge.setAttribute('d', `M${P(0.01, 228)}L${P(0.01, 426)}`);
    el.svents.setAttribute('d', [0.24, 0.37, 0.5, 0.63, 0.76].map(u => `M${P(u, 380)}L${P(u, 404)}`).join(''));
    [[0.17, 245], [0.83, 249], [0.17, 402], [0.83, 392]].forEach(([u, y], i) => {
      const [cx, cy] = P(u, y).split(' ');
      el.sscrews[i].setAttribute('cx', cx); el.sscrews[i].setAttribute('cy', cy);
    });
    el.ring.setAttribute('transform', `translate(${P(0.52, 316)}) scale(${Math.max(0.86 * p, 0.01)} ${1 - 0.08 * p})`);
    el.solar.setAttribute('transform', `translate(${edge - depth * 0.93} ${191 + bob}) scale(${Math.max(p, 0.01)} 1)`);
    el.sshadow.setAttribute('cx', edge - depth / 3); el.sshadow.setAttribute('rx', 60 + depth / 2);

    const step = Math.floor((now - this._turnStart) / 0.055) % 24;
    const hue = i => `hsl(${Math.round(i * 22.5 + now * 120) % 360} 100% 58%)`;
    el.rleds.forEach((led, i) => {
      const on = step >= 16 ? step % 4 < 2 : i <= step;
      led.setAttribute('fill', on ? hue(i) : '#2c313a');
      led.setAttribute('filter', on ? 'url(#glow)' : 'none');
    });
    el.ringglow.setAttribute('stroke', hue(Math.min(step, 15)));
  }

  _startQuirk(type) {
    this._quirk = { type, start: performance.now() / 1000, dur: { wink: 0.8, look: 2.4, startle: 0.7, wake: 3.5, yawn: 2.8, turn: 4.5 }[type] ?? 1.7 };
    this._next = this._quirk.start + this._quirk.dur + 5;
  }

  _mouth(e, t) {
    if (e === 'speaking') {
      const h = 3 + Math.abs(Math.sin(t * 11) * Math.sin(t * 4.3 + 1)) * 13;
      const w = 34 + Math.sin(t * 6) * 8;
      return `M${200 - w} 321Q200 ${321 - h} ${200 + w} 321Q200 ${321 + h} ${200 - w} 321Z`;
    }
    if (e === 'music') {
      const p = [...Array(17)].map((_, i) => `${160 + i * 5} ${321 + (i % 16 ? Math.sin(t * 9 + i * 1.3) * 7 : 0)}`);
      return 'M' + p.join('L') + 'L' + p.reverse().join('L') + 'Z';
    }
    if (e === 'happy') return 'M168 314Q200 346 232 314Q200 326 168 314Z';
    if (e === 'alert') return 'M185 321a15 11 0 1 0 30 0a15 11 0 1 0-30 0Z';
    if (e === 'listening') return 'M188 321a12 6 0 1 0 24 0a12 6 0 1 0-24 0Z';
    if (e === 'thinking') return 'M178 323L222 318Z';
    if (e === 'sleep') return 'M184 321L216 321Z';
    return 'M168 315Q200 342 232 315Q200 330 168 315Z';
  }

  getCardSize() { return 8; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
  static getStubConfig() { return { reactions: [] }; }
}

if (!customElements.get('ziggy-avatar-card')) customElements.define('ziggy-avatar-card', ZiggyAvatarCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ziggy-avatar-card', name: 'Ziggy Avatar', description: 'Animierter Avatar mit Reaktionen' });

/* ---------- Ziggy Music Card ---------- */
const ZM_ICONS = {
  play: 'M8 5v14l11-7z', pause: 'M6 5h4v14H6zM14 5h4v14h-4z',
  prev: 'M6 6h2v12H6zM20 6v12l-9-6z', next: 'M16 6h2v12h-2zM4 6l9 6-9 6z',
  shuffle: 'M10.6 9.2 5.4 4 4 5.4l5.2 5.2zM14.5 4l2 2L4 18.6 5.4 20 18 7.5l2 2V4zM14.8 13.4l-1.4 1.4 3.1 3.1-2 2.1H20v-5.5l-2 2z',
  vol: 'M3 9v6h4l5 5V4L7 9zM16.5 12A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z',
  back: 'M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z',
  note: 'M12 3v10.6A4 4 0 1 0 14 17V7h4V3z',
  search: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
};
const zmIcon = n => `<svg viewBox="0 0 24 24"><path d="${ZM_ICONS[n]}"/></svg>`;

class ZiggyMusicCard extends HTMLElement {
  setConfig(config) {
    if (!Array.isArray(config.players) || !config.players.length) throw new Error('players fehlt');
    this._config = config;
    this._players = config.players.map(p => (typeof p === 'string' ? { entity: p } : p));
    this._active = 0; this._path = []; this._loaded = false; this._req = 0;
    this._searching = false; this._searchQuery = ''; this._searchResults = null;
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>
      :host{display:block;--accent:#ff9a14}
      *{box-sizing:border-box;font-family:system-ui,sans-serif}
      button{border:0;background:none;color:inherit;cursor:pointer;padding:0;font:inherit;-webkit-tap-highlight-color:transparent}
      button:active{transform:scale(.95)}
      svg{width:100%;height:100%;fill:currentColor}
      .app{position:relative;overflow:hidden;color:#fff;background:#0c0e14;height:calc(100vh - var(--header-height,56px));display:grid;grid-template-columns:minmax(320px,5fr) 7fr;gap:20px;padding:20px}
      .bg{position:absolute;inset:-60px;background-size:cover;background-position:center;filter:blur(70px) saturate(1.5);opacity:.38}
      .panel{position:relative;min-height:0;display:flex;flex-direction:column;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09);border-radius:26px;padding:20px}
      .rooms{display:flex;gap:10px}
      .room{flex:1;padding:14px 10px;border-radius:16px;background:rgba(255,255,255,.08);font-size:18px;font-weight:600}
      .room small{display:block;font-size:12px;font-weight:400;opacity:.65;margin-top:2px}
      .room.on{background:var(--accent);color:#151006}
      .cover{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;margin:18px 0}
      .art{height:100%;max-width:100%;aspect-ratio:1;border-radius:22px;background:linear-gradient(145deg,#2a2f3d,#141720) center/cover;box-shadow:0 20px 50px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center}
      .art svg{width:35%;height:35%;opacity:.25}
      .title,.artist{text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .title{font-size:24px;font-weight:700}.artist{font-size:16px;opacity:.65;margin-top:3px;min-height:1.3em}
      .controls{display:flex;justify-content:center;align-items:center;gap:28px;margin:16px 0}
      .controls button{width:34px;height:34px}
      .controls .main{width:72px;height:72px;border-radius:50%;background:#fff;color:#0c0e14;padding:18px}
      .controls .sh{width:28px;height:28px;opacity:.45}.controls .sh.on{opacity:1;color:var(--accent)}
      .spacer{width:28px}
      .volume{display:flex;align-items:center;gap:12px}
      .volume svg{width:24px;height:24px;flex:none;opacity:.8}
      input[type=range]{flex:1;accent-color:var(--accent);height:34px}
      .volume span{width:44px;text-align:right;font-size:14px;opacity:.7}
      .head{display:flex;align-items:center;gap:12px;margin-bottom:14px;min-height:40px}
      .head h2{margin:0;font-size:22px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .back{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.1);padding:9px}
      .back[hidden],.all[hidden],.search-btn[hidden],.search-close[hidden]{display:none}
      .all{padding:10px 18px;border-radius:20px;background:var(--accent);color:#151006;font-weight:700}
      .search-btn,.search-close{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.1);padding:9px;flex-shrink:0}
      .search-btn:hover,.search-close:hover{background:rgba(255,255,255,.18)}
      .search-bar{display:none;flex:1;align-items:center;gap:10px;min-width:0}
      .search-bar.active{display:flex}
      .search-bar input{flex:1;min-width:0;height:40px;border:0;border-radius:20px;padding:0 18px;background:rgba(255,255,255,.12);color:#fff;font-size:16px;outline:none}
      .search-bar input::placeholder{color:rgba(255,255,255,.45)}
      .search-bar input:focus{background:rgba(255,255,255,.18)}
      .head.hidden-title h2,.head.hidden-title .all{display:none}
      .grid{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:14px;align-content:start}
      .item{position:relative;text-align:left;min-width:0}
      .thumb{aspect-ratio:1;border-radius:16px;background:linear-gradient(145deg,#333a4b,#181b25) center/cover;display:flex;align-items:center;justify-content:center}
      .thumb svg{width:36%;height:36%;opacity:.35}
      .name{display:block;font-size:14px;margin-top:7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .go{position:absolute;right:8px;top:8px;width:40px;height:40px;border-radius:50%;background:var(--accent);color:#151006;padding:9px;box-shadow:0 4px 12px rgba(0,0,0,.4)}
      .msg{grid-column:1/-1;opacity:.6;text-align:center;padding:40px 10px}
      @media (orientation:portrait),(max-width:800px){.app{grid-template-columns:1fr;grid-template-rows:auto auto;height:auto}.cover{height:280px;flex:none}.grid{max-height:60vh}}
    </style>
    <div class="app"><div class="bg"></div>
      <section class="panel">
        <div class="rooms"></div>
        <div class="cover"><div class="art">${zmIcon('note')}</div></div>
        <div class="title"></div><div class="artist"></div>
        <div class="controls">
          <button class="sh" aria-label="Zufall">${zmIcon('shuffle')}</button>
          <button class="prev" aria-label="Zurück">${zmIcon('prev')}</button>
          <button class="main" aria-label="Wiedergabe"></button>
          <button class="next" aria-label="Weiter">${zmIcon('next')}</button>
          <span class="spacer"></span>
        </div>
        <div class="volume">${zmIcon('vol')}<input type="range" min="0" max="100" aria-label="Lautstärke"><span></span></div>
      </section>
      <section class="panel">
        <div class="head">
          <button class="back" aria-label="Zurück zur Liste" hidden>${zmIcon('back')}</button>
          <h2>Musik</h2>
          <div class="search-bar">
            <input type="search" placeholder="Suchen …" enterkeyhint="search" autocomplete="off" spellcheck="false">
            <button class="search-close" aria-label="Suche schließen">${zmIcon('close')}</button>
          </div>
          <button class="search-btn" aria-label="Suchen">${zmIcon('search')}</button>
          <button class="all" hidden>Alles abspielen</button>
        </div>
        <div class="grid"></div>
      </section>
    </div>`;
    const q = s => this.shadowRoot.querySelector(s);
    this._el = { bg: q('.bg'), rooms: q('.rooms'), art: q('.art'), title: q('.title'), artist: q('.artist'), main: q('.main'), sh: q('.sh'),
      range: q('input[type=range]'), pct: q('.volume span'), back: q('.back'), head: q('.head'), headTitle: q('h2'), all: q('.all'), grid: q('.grid'),
      searchBtn: q('.search-btn'), searchBar: q('.search-bar'), searchInput: q('.search-bar input'), searchClose: q('.search-close') };
    this._players.forEach((p, i) => {
      const b = document.createElement('button');
      b.className = 'room';
      b.addEventListener('click', () => {
        this._active = i;
        this._path = [];
        this._closeSearch();
        this._render();
        this._browse();
      });
      this._el.rooms.append(b);
    });
    q('.prev').addEventListener('click', () => this._call('media_previous_track'));
    q('.next').addEventListener('click', () => this._call('media_next_track'));
    this._el.main.addEventListener('click', () => this._call('media_play_pause'));
    this._el.sh.addEventListener('click', () => this._call('shuffle_set', { shuffle: !this._stateObj()?.attributes.shuffle }));
    this._el.range.addEventListener('input', () => { this._sliding = true; this._el.pct.textContent = `${this._el.range.value} %`; });
    this._el.range.addEventListener('change', () => { this._sliding = false; this._call('volume_set', { volume_level: this._el.range.value / 100 }); });
    this._el.back.addEventListener('click', () => {
      if (this._searching) {
        this._closeSearch();
        this._browse();
        return;
      }
      this._path.pop();
      this._browse();
    });
    this._el.all.addEventListener('click', () => this._play(this._path[this._path.length - 1]));

    this._el.searchBtn.addEventListener('click', () => this._openSearch());
    this._el.searchClose.addEventListener('click', () => {
      this._closeSearch();
      this._browse();
    });
    this._el.searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this._doSearch();
      } else if (e.key === 'Escape') {
        this._closeSearch();
        this._browse();
      }
    });
    this._searchTimer = null;
    this._el.searchInput.addEventListener('input', () => {
      clearTimeout(this._searchTimer);
      const val = this._el.searchInput.value.trim();
      if (!val) {
        this._searchResults = null;
        this._message('Tippe etwas zum Suchen …');
        return;
      }
      this._searchTimer = setTimeout(() => this._doSearch(), 400);
    });
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
    if (!this._loaded) { this._loaded = true; this._browse(); }
  }

  _entity() { return this._players[this._active].entity; }
  _stateObj() { return this._hass?.states[this._entity()]; }
  _call(service, data = {}) { this._hass.callService('media_player', service, { entity_id: this._entity(), ...data }); }
  _play(item) { if (item) this._call('play_media', { media_content_id: item.media_content_id, media_content_type: item.media_content_type }); }

  _openSearch() {
    this._searching = true;
    this._el.searchBar.classList.add('active');
    this._el.head.classList.add('hidden-title');
    this._el.searchBtn.hidden = true;
    this._el.back.hidden = false;
    this._el.all.hidden = true;
    this._el.headTitle.textContent = 'Suche';
    this._el.searchInput.value = this._searchQuery || '';
    this._el.searchInput.focus();
    if (this._searchResults) {
      this._showSearchResults(this._searchResults);
    } else {
      this._message('Tippe etwas zum Suchen …');
    }
  }

  _closeSearch() {
    this._searching = false;
    this._searchQuery = '';
    this._searchResults = null;
    clearTimeout(this._searchTimer);
    this._el.searchBar.classList.remove('active');
    this._el.head.classList.remove('hidden-title');
    this._el.searchBtn.hidden = false;
    this._el.searchInput.value = '';
  }

  async _doSearch() {
    const query = this._el.searchInput.value.trim();
    if (!query) {
      this._message('Tippe etwas zum Suchen …');
      return;
    }
    this._searchQuery = query;
    const el = this._el, req = ++this._req;
    this._message('Suche läuft …');
    try {
      const msg = {
        type: 'media_player/search_media',
        entity_id: this._entity(),
        search_query: query,
      };
      const here = this._path[this._path.length - 1];
      if (here) {
        msg.media_content_id = here.media_content_id;
        msg.media_content_type = here.media_content_type;
      }
      const result = await this._hass.callWS(msg);
      if (req !== this._req) return;
      const items = result?.result ?? result?.children ?? result?.items ?? (Array.isArray(result) ? result : []);
      this._searchResults = items;
      this._showSearchResults(items);
    } catch (err) {
      if (req === this._req) {
        this._message(`Suche nicht verfügbar: ${err?.message ?? err}`);
      }
    }
  }

  _showSearchResults(items) {
    const el = this._el;
    if (!items || !items.length) {
      this._message('Keine Ergebnisse gefunden.');
      return;
    }
    el.grid.replaceChildren(...items.map(item => this._tile(item)));
    el.grid.scrollTop = 0;
  }

  _render() {
    if (!this._hass) return;
    const el = this._el;
    [...el.rooms.children].forEach((b, i) => {
      const p = this._players[i], s = this._hass.states[p.entity];
      const status = !s ? 'nicht gefunden' : s.state === 'playing' ? 'spielt' : s.state === 'unavailable' ? 'nicht verfügbar' : 'bereit';
      b.className = i === this._active ? 'room on' : 'room';
      b.innerHTML = '<span></span><small></small>';
      b.firstChild.textContent = p.name ?? s?.attributes.friendly_name ?? p.entity;
      b.lastChild.textContent = status;
    });
    const s = this._stateObj(), a = s?.attributes ?? {};
    const art = a.entity_picture_local || a.entity_picture;
    if (art !== this._art) {
      this._art = art;
      const css = art ? `url("${String(art).replace(/"/g, '%22')}")` : '';
      el.art.style.backgroundImage = css; el.bg.style.backgroundImage = css;
      el.art.innerHTML = art ? '' : zmIcon('note');
    }
    el.title.textContent = a.media_title ?? 'Keine Wiedergabe';
    el.artist.textContent = a.media_artist ?? a.media_album_name ?? '';
    el.main.innerHTML = zmIcon(s?.state === 'playing' ? 'pause' : 'play');
    el.sh.className = a.shuffle ? 'sh on' : 'sh';
    if (!this._sliding) {
      const v = Math.round((a.volume_level ?? 0) * 100);
      el.range.value = v; el.pct.textContent = `${v} %`;
    }
  }

  async _browse() {
    if (this._searching) return;
    const el = this._el, here = this._path[this._path.length - 1], req = ++this._req;
    el.back.hidden = !this._path.length;
    el.all.hidden = !here?.can_play;
    el.headTitle.textContent = here?.title ?? 'Musik';
    el.searchBtn.hidden = false;
    this._message('Lädt …');
    try {
      const msg = { type: 'media_player/browse_media', entity_id: this._entity() };
      if (here) Object.assign(msg, { media_content_id: here.media_content_id, media_content_type: here.media_content_type });
      const result = await this._hass.callWS(msg);
      if (req !== this._req) return;
      const items = result.children ?? [];
      if (!items.length) return this._message('Hier ist nichts zu finden.');
      el.grid.replaceChildren(...items.map(item => this._tile(item)));
      el.grid.scrollTop = 0;
    } catch (err) {
      if (req === this._req) this._message(`Bibliothek nicht erreichbar: ${err?.message ?? err}`);
    }
  }

  _message(text) {
    const div = document.createElement('div');
    div.className = 'msg'; div.textContent = text;
    this._el.grid.replaceChildren(div);
  }

  _tile(item) {
    const wrap = document.createElement('div');
    wrap.className = 'item';
    const main = document.createElement('button');
    main.style.cssText = 'display:block;width:100%;text-align:left';
    main.innerHTML = `<div class="thumb">${zmIcon('note')}</div><span class="name"></span>`;
    main.querySelector('.name').textContent = item.title;
    if (item.thumbnail) {
      const t = main.querySelector('.thumb');
      t.style.backgroundImage = `url("${String(item.thumbnail).replace(/"/g, '%22')}")`;
      t.innerHTML = '';
    }
    main.addEventListener('click', () => {
      if (this._searching) {
        if (item.can_expand) {
          this._closeSearch();
          this._path = [item];
          this._browse();
        } else if (item.can_play) {
          this._play(item);
        }
        return;
      }
      if (item.can_expand) { this._path.push(item); this._browse(); } else if (item.can_play) this._play(item);
    });
    wrap.append(main);
    if (item.can_play && item.can_expand) {
      const go = document.createElement('button');
      go.className = 'go'; go.setAttribute('aria-label', 'Abspielen'); go.innerHTML = zmIcon('play');
      go.addEventListener('click', () => this._play(item));
      wrap.append(go);
    }
    return wrap;
  }

  getCardSize() { return 12; }
}

if (!customElements.get('ziggy-music-card')) customElements.define('ziggy-music-card', ZiggyMusicCard);

/* ---------- Ziggy Status Card (unverändert) ---------- */
const ZS_ICONS = {
  cpu: 'M4 4h16v16H4zM9 9h6v6H9zM2 9h2M2 15h2M20 9h2M20 15h2M9 2v2M15 2v2M9 20v2M15 20v2',
  temp: 'M12 2a3 3 0 0 0-3 3v7.5a5 5 0 1 0 6 0V5a3 3 0 0 0-3-3zM12 8v6',
  ram: 'M4 6h16v10H4zM7 9h2v4H7zM11 9h2v4h-2zM15 9h2v4h-2zM6 19h2v2H6zM10 19h2v2h-2zM14 19h2v2h-2z',
  disk: 'M4 6h16v12H4zM7 15h10M7 11h10',
  net: 'M5 12a7 7 0 0 1 14 0M8 12a4 4 0 0 1 8 0M12 12v0M4 20h16',
  fan: 'M12 12a3 3 0 1 0 0 .01M12 12c0-5 2-8 4-8s2 3 0 5-4 3-4 3zM12 12c5 0 8 2 8 4s-3 2-5 0-3-4-3-4zM12 12c0 5-2 8-4 8s-2-3 0-5 4-3 4-3zM12 12c-5 0-8-2-8-4s3-2 5 0 3 4 3 4z',
  shield: 'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zM9 12l2 2 4-4',
  warn: 'M12 2L2 22h20zM12 9v6M12 18v1',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2',
  bolt: 'M13 2L4 14h6l-1 8 9-12h-6z',
  history: 'M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 8v5l3 2',
  docker: 'M3 10h3v3H3zM7 10h3v3H7zM11 10h3v3h-3zM15 10h3v3h-3zM7 6h3v3H7zM11 6h3v3h-3zM3 14c3 4 12 5 16 0',
  battery: 'M4 8h14v8H4zM18 10h2v4h-2zM6 10v4M9 10v4M12 10v4',
  signal: 'M4 18v-3M9 18v-6M14 18v-9M19 18V6',
  zigbee: 'M12 2l3 5-3 5 3 5-3 5M5 7h14M5 17h14',
  motion: 'M4 8c2-4 6-4 8 0M8 14a2 2 0 1 0 0 .01M12 18l4 2M12 18l-4 2',
  radar: 'M12 12a8 8 0 0 1 8 8M12 12a4 4 0 0 1 4 4M12 12v0M4 20a16 16 0 0 1 16-16',
  people: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7v1H4z"/>',
};
const zsIcon = (n, cls = '', fill = false) => {
  if (fill) return `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="currentColor">${ZS_ICONS[n]}</svg>`;
  return `<svg class="ico ${cls}" viewBox="0 0 24 24"><path d="${ZS_ICONS[n] ?? ZS_ICONS.check}"/></svg>`;
};

class ZiggyStatusCard extends HTMLElement {
  setConfig(config) {
    this._config = config || {};
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this._build();
  }

  _build() {
    this._IGNORE = new Set([
      'binary_sensor.flur_tablet_browser_dark_mode',
      'binary_sensor.flur_tablet_browser_fullykiosk',
      'sensor.flur_tablet_browser_height',
      'sensor.flur_tablet_browser_id',
      'sensor.flur_tablet_browser_path',
      'sensor.flur_tablet_browser_user',
      'sensor.flur_tablet_browser_useragent',
      'sensor.flur_tablet_browser_visibility',
      'sensor.flur_tablet_browser_width',
      'update.browser_mod',
      'binary_sensor.flur_tablet',
      'light.flur_tablet_screen',
      'media_player.flur_tablet',
      'sensor.flur_tablet_panel',
    ]);

    this._docker = [
      ['Home Assistant', 'binary_sensor.ziggy_docker_uberwachung_docker_homeassistant', 'home'],
      ['Zigbee2MQTT', 'binary_sensor.ziggy_docker_uberwachung_docker_zigbee2mqtt', 'zigbee'],
      ['Mosquitto', 'binary_sensor.ziggy_docker_uberwachung_docker_mosquitto', 'docker'],
      ['Music Assistant', 'binary_sensor.ziggy_docker_uberwachung_docker_music_assistant', 'bolt'],
      ['Mira', 'binary_sensor.ziggy_docker_uberwachung_docker_mira', 'cpu'],
      ['Speaker ID', 'binary_sensor.ziggy_docker_uberwachung_docker_speaker_id', 'signal'],
      ['ESPHome', 'binary_sensor.ziggy_docker_uberwachung_docker_esphome', 'cpu'],
      ['Matter Server', 'binary_sensor.ziggy_docker_uberwachung_docker_matter_server', 'docker'],
      ['OpenAI / Groq', 'binary_sensor.ziggy_docker_uberwachung_docker_wyoming_openai_groq', 'cpu'],
      ['Piper', 'binary_sensor.ziggy_docker_uberwachung_docker_wyoming_piper', 'signal'],
    ];
    this._sys = [
      'sensor.system_monitor_prozessor_auslastung',
      'sensor.system_monitor_prozessortemperatur',
      'sensor.system_monitor_arbeitsspeicher_auslastung',
      'sensor.system_monitor_belegter_arbeitsspeicher',
      'sensor.system_monitor_freier_arbeitsspeicher',
      'sensor.system_monitor_belegter_massenspeicher',
      'sensor.system_monitor_freier_massenspeicher',
      'sensor.system_monitor_betriebszeit',
      'sensor.system_monitor_eingehender_netzwerkdurchsatz_wlan0',
      'sensor.system_monitor_netzwerkausgang_wlan0',
      'sensor.system_monitor_pwmfan_lufterdrehzahl',
    ];
    this._batt = [
      ['Bewegungsmelder Flur', 'sensor.bewegungsmelder_flur_battery', 'sensor.bewegungsmelder_flur_linkquality', 'sensor.bewegungsmelder_flur_last_seen', 'motion'],
      ['Bewegungsmelder Schlafzimmer Karlo', 'sensor.bewegungsmelder_schlafzimmer_karlo_battery', 'sensor.bewegungsmelder_schlafzimmer_karlo_linkquality', 'sensor.bewegungsmelder_schlafzimmer_karlo_last_seen', 'motion'],
      ['Presence Sensor Wohnzimmer', 'sensor.presence_sensor_wohnzimmer_battery', 'sensor.presence_sensor_wohnzimmer_linkquality', 'sensor.presence_sensor_wohnzimmer_last_seen', 'radar'],
    ];
    this._persons = [
      ['Antonia', 'binary_sensor.192_168_0_58'],
      ['Kevin', 'binary_sensor.192_168_0_234'],
    ];

    this.shadowRoot.innerHTML = `<style>
      :host{display:block;width:100%;max-width:none!important;--bg:#eef3f9;--surface:#fff;--surface-2:#f7fafd;
        --line:#dce5f0;--line-2:#e8eef6;--txt:#1a2b3c;--txt-2:#4a5b6e;--dim:#7b8a9c;
        --accent:#2b7fff;--accent-2:#6c5ce7;
        --ok:#12b76a;--ok-bg:#e6f7ef;--ok-line:#b9ead1;
        --warn:#f59e0b;--warn-bg:#fff4e2;--warn-line:#f6dfb8;
        --bad:#ef4444;--bad-bg:#feecec;--bad-line:#f6c9c9;
        --radius:18px;--shadow:0 1px 2px rgba(20,40,70,.04),0 6px 20px rgba(20,40,70,.06);
        --shadow-hover:0 2px 4px rgba(20,40,70,.06),0 12px 32px rgba(20,40,70,.10);
        font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--txt)}
      *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
      .wrap{width:100%;max-width:none;margin:0;display:flex;flex-direction:column;gap:18px}
      .ico{width:1em;height:1em;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none}

      .hero{display:flex;align-items:center;gap:18px;padding:20px 24px;border-radius:22px;
        background:linear-gradient(120deg,#fff 0%,#f2f8ff 100%);border:1px solid var(--line);
        box-shadow:var(--shadow);position:relative;overflow:hidden}
      .hero::after{content:'';position:absolute;right:-40px;top:-60px;width:200px;height:200px;
        background:radial-gradient(circle,rgba(43,127,255,.10),transparent 70%);pointer-events:none}
      .hero .logo{width:60px;height:60px;border-radius:16px;display:grid;place-items:center;flex:none;
        background:linear-gradient(145deg,#2b7fff,#6c5ce7);color:#fff;font-size:30px;
        box-shadow:0 6px 18px rgba(43,127,255,.30)}
      .hero h1{margin:0;font-size:23px;font-weight:800;letter-spacing:.2px}
      .hero .sub{font-size:12.5px;color:var(--dim);letter-spacing:1.1px;text-transform:uppercase;margin-top:4px;font-weight:600}
      .hero .clock{margin-left:auto;text-align:right}
      .hero .clock .t{font-size:38px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1;letter-spacing:-.5px}
      .hero .clock .d{font-size:13px;color:var(--txt-2);margin-top:5px;font-weight:500}
      .hero .live{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:var(--ok);font-weight:700;letter-spacing:.4px;margin-top:6px}
      .pulse{width:9px;height:9px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 0 rgba(18,183,106,.55);animation:pulse 2.2s infinite}
      @keyframes pulse{70%{box-shadow:0 0 0 9px rgba(18,183,106,0)}100%{box-shadow:0 0 0 0 rgba(18,183,106,0)}}

      .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(360px,1fr));gap:18px}
      .panel{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:20px;box-shadow:var(--shadow);min-width:0}
      .panel h2{margin:0 0 16px;font-size:13px;letter-spacing:1.4px;text-transform:uppercase;color:var(--txt-2);
        display:flex;align-items:center;gap:9px;font-weight:800}
      .panel h2 .ico{font-size:18px;color:var(--accent)}

      .overall{display:flex;align-items:center;gap:22px;padding:20px;border-radius:16px;
        background:linear-gradient(120deg,var(--ok-bg),#f4fdf8);border:1px solid var(--ok-line)}
      .overall.bad{background:linear-gradient(120deg,var(--bad-bg),#fff7f7);border-color:var(--bad-line)}
      .ring{position:relative;width:92px;height:92px;flex:none}
      .ring svg{width:100%;height:100%;display:block}
      .ring .track{fill:none;stroke:#e3ebf4;stroke-width:8}
      .ring .bar{fill:none;stroke:var(--ok);stroke-width:8;stroke-linecap:round;
        transform:rotate(-90deg);transform-origin:50% 50%;
        transition:stroke-dashoffset .9s cubic-bezier(.3,1.1,.5,1),stroke .4s}
      .overall.bad .ring .bar{stroke:var(--bad)}
      .ring .mid{position:absolute;inset:0;display:grid;place-items:center;color:var(--ok)}
      .overall.bad .ring .mid{color:var(--bad)}
      .ring .mid .ico{width:34px;height:34px;stroke-width:2.4}
      .ring .check-glow{filter:drop-shadow(0 0 6px rgba(18,183,106,.45))}
      .overall.bad .ring .check-glow{filter:drop-shadow(0 0 6px rgba(239,68,68,.45))}
      .overall .txt{min-width:0}
      .overall .txt .big{font-size:20px;font-weight:800}
      .overall .txt .small{font-size:13.5px;color:var(--txt-2);margin-top:5px;line-height:1.5}
      .overall .txt .pills{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
      .overall .txt .pill{font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:8px;
        background:#fff;border:1px solid var(--ok-line);color:var(--ok)}
      .overall.bad .txt .pill{border-color:var(--bad-line);color:var(--bad)}

      .metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:13px}
      .metric{background:var(--surface-2);border:1px solid var(--line-2);border-radius:14px;padding:15px 16px;
        transition:transform .18s,box-shadow .18s,border-color .18s}
      .metric:hover{transform:translateY(-2px);box-shadow:var(--shadow-hover);border-color:#cfdbe9}
      .metric .row{display:flex;align-items:center;gap:11px}
      .metric .ic{width:40px;height:40px;border-radius:11px;display:grid;place-items:center;flex:none;
        font-size:20px;background:#eaf3ff;color:var(--accent)}
      .metric .lab{font-size:12.5px;color:var(--dim);letter-spacing:.3px;font-weight:600}
      .metric .val{font-size:23px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.1}
      .metric .val small{font-size:12.5px;font-weight:700;color:var(--txt-2);margin-left:2px}
      .metric .track2{margin-top:12px;height:7px;border-radius:7px;background:#e6eef7;overflow:hidden}
      .metric .fill{height:100%;border-radius:7px;background:linear-gradient(90deg,var(--accent),var(--accent-2));
        transition:width .8s cubic-bezier(.3,1.2,.5,1)}
      .metric.warn .ic{color:var(--warn);background:var(--warn-bg)}
      .metric.warn .fill{background:linear-gradient(90deg,#f59e0b,#f97316)}
      .metric.bad .ic{color:var(--bad);background:var(--bad-bg)}
      .metric.bad .fill{background:linear-gradient(90deg,#ef4444,#dc2626)}

      .docker{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:11px}
      .svc{display:flex;align-items:center;gap:11px;padding:13px 14px;border-radius:13px;
        background:var(--surface-2);border:1px solid var(--line-2);transition:all .2s;min-height:56px}
      .svc .dot{width:10px;height:10px;border-radius:50%;flex:none;background:var(--dim)}
      .svc.on .dot{background:var(--ok);box-shadow:0 0 0 3px rgba(18,183,106,.18)}
      .svc.off .dot{background:var(--bad);box-shadow:0 0 0 3px rgba(239,68,68,.18)}
      .svc.on{background:var(--ok-bg);border-color:var(--ok-line)}
      .svc.off{background:var(--bad-bg);border-color:var(--bad-line)}
      .svc .ic{font-size:16px;color:var(--txt-2);flex:none}
      .svc.on .ic{color:var(--ok)}
      .svc.off .ic{color:var(--bad)}
      .svc .n{font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1}
      .svc .u{font-size:11.5px;color:var(--dim);font-variant-numeric:tabular-nums;font-weight:600}

      .batt{display:flex;flex-direction:column;gap:10px}
      .brow{display:flex;align-items:center;gap:13px;padding:13px 14px;border-radius:13px;
        background:var(--surface-2);border:1px solid var(--line-2)}
      .brow .ic{font-size:20px;color:var(--accent);flex:none}
      .brow .info{flex:1;min-width:0}
      .brow .name{font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .brow .meta{font-size:11.5px;color:var(--dim);margin-top:3px;display:flex;gap:12px;flex-wrap:wrap;font-weight:500}
      .brow .batt-pill{font-size:14px;font-weight:800;font-variant-numeric:tabular-nums;padding:6px 12px;
        border-radius:10px;background:var(--ok-bg);color:var(--ok);flex:none}
      .brow.low .batt-pill{background:var(--warn-bg);color:var(--warn)}
      .brow.low{border-color:var(--warn-line);background:linear-gradient(120deg,#fffaf1,#fff)}
      .brow.crit .batt-pill{background:var(--bad-bg);color:var(--bad)}
      .brow.crit{border-color:var(--bad-line);background:linear-gradient(120deg,#fff5f5,#fff)}

      .people{display:grid;grid-template-columns:1fr 1fr;gap:11px}
      .person{display:flex;align-items:center;gap:14px;padding:15px;border-radius:14px;
        background:var(--surface-2);border:1px solid var(--line-2);min-height:80px;transition:all .2s}
      .person .avatar{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;
        flex:none;background:#e8eef6;color:#94a3b8;position:relative}
      .person .avatar svg{width:28px;height:28px}
      .person.home{background:var(--ok-bg);border-color:var(--ok-line)}
      .person.home .avatar{background:#c9f0dc;color:var(--ok)}
      .person.home .avatar::after{content:'';position:absolute;right:-2px;bottom:-2px;
        width:16px;height:16px;border-radius:50%;background:var(--ok);border:2.5px solid #fff;
        box-shadow:0 1px 3px rgba(0,0,0,.15)}
      .person .pn{font-size:15px;font-weight:800}
      .person .ps{font-size:12.5px;color:var(--dim);margin-top:4px;font-weight:600;display:inline-flex;align-items:center;gap:6px}
      .person.home .ps{color:var(--ok);font-weight:700}
      .person .ps .status-dot{width:7px;height:7px;border-radius:50%;background:var(--dim)}
      .person.home .ps .status-dot{background:var(--ok)}

      .events{display:flex;flex-direction:column;gap:9px;max-height:230px;overflow-y:auto;overscroll-behavior:contain;padding-right:4px}
      .ev{display:flex;gap:11px;align-items:flex-start;padding:11px 13px;border-radius:12px;
        background:var(--surface-2);border-left:4px solid var(--dim);font-size:13px;line-height:1.45;color:var(--txt-2)}
      .ev.off{border-left-color:var(--bad);background:#fff7f7;color:#a32424}
      .ev.on{border-left-color:var(--ok);background:#f4fdf8;color:#0b7a48}
      .ev .badge{font-size:10px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;padding:3px 8px;
        border-radius:6px;flex:none;background:#e8eef6;color:var(--txt-2)}
      .ev.off .badge{background:#fbdede;color:var(--bad)}
      .ev.on .badge{background:#c9f0dc;color:var(--ok)}
      .empty{font-size:12.5px;color:var(--dim);text-align:center;padding:16px}

      @media(max-width:900px){.hero .clock .t{font-size:30px}.hero .clock .d{font-size:12px}
        .people{grid-template-columns:1fr}.cols{grid-template-columns:1fr}}
      @media(max-width:640px){.hero{padding:16px 18px;gap:14px}.hero .logo{width:52px;height:52px;font-size:26px}
        .hero h1{font-size:19px}.hero .clock .t{font-size:24px}.hero .clock .d{font-size:11px}
        .panel{padding:16px}.metrics{grid-template-columns:1fr 1fr}}
      @media(max-width:420px){.metrics{grid-template-columns:1fr}}
    </style>
    <div class="wrap">
      <div class="hero">
        <div class="logo">${zsIcon('cpu')}</div>
        <div><h1>ZIGGY STATUS CENTER</h1><div class="sub">Raspberry Pi 5 · Home Assistant</div></div>
        <div class="clock"><div class="t" id="clock">--:--:--</div><div class="d" id="date"></div>
          <div class="live"><span class="pulse"></span> LIVE</div></div>
      </div>

      <div class="panel">
        <h2>${zsIcon('shield')} Systemstatus</h2>
        <div class="overall" id="overall">
          <div class="ring">
            <svg viewBox="0 0 100 100">
              <circle class="track" cx="50" cy="50" r="42"/>
              <circle class="bar" id="ringBar" cx="50" cy="50" r="42" stroke-dasharray="263.9" stroke-dashoffset="263.9"/>
            </svg>
            <div class="mid" id="ringIcon">${zsIcon('check', 'check-glow')}</div>
          </div>
          <div class="txt">
            <div class="big" id="overallTitle">Prüfe …</div>
            <div class="small" id="overallText"></div>
            <div class="pills" id="overallPills"></div>
          </div>
        </div>
      </div>

      <div class="cols">
        <div class="panel"><h2>${zsIcon('cpu')} CPU &amp; RAM</h2><div class="metrics" id="cpuMetrics"></div></div>
        <div class="panel"><h2>${zsIcon('disk')} Speicher &amp; Netzwerk</h2><div class="metrics" id="diskMetrics"></div></div>
        <div class="panel"><h2>${zsIcon('clock')} Laufzeit &amp; Fehler</h2><div class="metrics" id="runtimeMetrics"></div>
          <div style="margin-top:14px" id="lastError"></div></div>
      </div>

      <div class="cols">
        <div class="panel"><h2>${zsIcon('docker')} Docker Server</h2><div class="docker" id="docker"></div></div>
        <div class="panel"><h2>${zsIcon('battery')} Zigbee Watchdog</h2><div class="batt" id="batt"></div></div>
      </div>

      <div class="panel"><h2>${zsIcon('people')} Anwesenheit</h2><div class="people" id="people"></div></div>

      <div class="panel"><h2>${zsIcon('history')} Ereignisse</h2><div class="events" id="events"></div></div>
    </div>`;

    const q = s => this.shadowRoot.querySelector(s);
    this._el = {
      clock: q('#clock'), date: q('#date'), overall: q('#overall'), overallTitle: q('#overallTitle'),
      overallText: q('#overallText'), overallPills: q('#overallPills'),
      ringBar: q('#ringBar'), ringIcon: q('#ringIcon'),
      cpuMetrics: q('#cpuMetrics'), diskMetrics: q('#diskMetrics'), runtimeMetrics: q('#runtimeMetrics'),
      lastError: q('#lastError'), docker: q('#docker'), batt: q('#batt'), people: q('#people'),
      events: q('#events'),
    };
    this._tickClock();
    this._clockTimer = setInterval(() => this._tickClock(), 1000);
  }

  _tickClock() {
    const d = new Date();
    const t = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dt = d.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
    if (this._el.clock) this._el.clock.textContent = t;
    if (this._el.date) this._el.date.textContent = dt;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._el) return;
    this._renderAll();
  }

  connectedCallback() { if (this._el) this._tickClock(); }
  disconnectedCallback() { clearInterval(this._clockTimer); }

  _state(id) { return this._hass?.states?.[id]?.state; }
  _num(id) { const v = this._state(id); return (v === undefined || v === null || v === '' || ['unknown', 'unavailable'].includes(v)) ? null : Number(v); }
  _attr(id, a) { return this._hass?.states?.[id]?.attributes?.[a]; }
  _name(id) { return this._attr(id, 'friendly_name') || id; }

  _computeProblems() {
    const problems = [];
    const ignored = id => this._IGNORE.has(id) || /^sensor\.flur_tablet_browser_|^binary_sensor\.flur_tablet_browser_/.test(id);

    for (const [label, id] of this._docker) {
      if (ignored(id)) continue;
      const s = this._state(id);
      if (s === 'off') problems.push(`Docker gestoppt: ${label}`);
      else if (s !== 'on') problems.push(`Docker-Status unbekannt: ${label}`);
    }
    for (const id of this._sys) {
      if (ignored(id)) continue;
      const s = this._state(id);
      if (['unknown', 'unavailable', 'none', ''].includes(s) || s === undefined) problems.push(`${this._name(id)}: nicht erreichbar`);
    }
    const cpu = this._num('sensor.system_monitor_prozessortemperatur');
    if (cpu !== null && cpu >= 80) problems.push(`CPU-Temperatur kritisch: ${cpu} °C`);
    else if (cpu !== null && cpu >= 70) problems.push(`CPU-Temperatur erhöht: ${cpu} °C`);
    for (const [name, bat] of this._batt) {
      if (ignored(bat)) continue;
      const b = this._state(bat);
      if (['unknown', 'unavailable', 'none', ''].includes(b) || b === undefined) problems.push(`${name}: Batterie-/Sensorstatus nicht verfügbar`);
      else if (isFinite(Number(b)) && Number(b) < 10) problems.push(`${name}: Batterie kritisch (${b}%)`);
    }
    const aktive = this._state('input_text.ziggy_manager_aktive_fehler');
    if (aktive && !['unknown', 'unavailable', 'none', ''].includes(aktive)) {
      const verwaltet = new Set([...this._docker.map(d => d[1]), ...this._sys, ...this._batt.map(b => b[1])]);
      for (const raw of aktive.split('\n')) {
        const e = raw.trim();
        if (!e || verwaltet.has(e)) continue;
        if (ignored(e)) continue;
        if (this._state(e) === 'unavailable') problems.push(`${this._name(e)}: nicht erreichbar`);
      }
    }
    return problems;
  }

  _renderAll() {
    this._renderOverall(); this._renderCpu(); this._renderDiskNet(); this._renderRuntime();
    this._renderDocker(); this._renderBatt(); this._renderPeople(); this._renderEvents();
  }

  _renderOverall() {
    const problems = this._computeProblems();
    const bad = problems.length > 0;
    const el = this._el;
    el.overall.classList.toggle('bad', bad);
    el.overallTitle.textContent = bad ? `${problems.length} Problem${problems.length === 1 ? '' : 'e'} erkannt` : 'Alle Systeme in Ordnung';
    el.overallText.textContent = bad ? problems.slice(0, 6).join(' · ') : 'Alle überwachten Systeme erreichbar · Docker · System · Zigbee';
    const total = this._docker.length + this._sys.length + this._batt.length;
    const okCount = total - Math.min(problems.length, total);
    const frac = bad ? Math.max(0.15, okCount / total) : 1;
    el.ringBar.style.strokeDashoffset = String(263.9 * (1 - frac));
    el.ringBar.style.stroke = bad ? 'var(--bad)' : 'var(--ok)';
    el.ringIcon.innerHTML = zsIcon(bad ? 'warn' : 'check', 'check-glow');
    el.ringIcon.style.color = bad ? 'var(--bad)' : 'var(--ok)';
    const okDocker = this._docker.filter(([, id]) => this._state(id) === 'on').length;
    const okSys = this._sys.filter(id => this._num(id) !== null).length;
    const okBatt = this._batt.filter(([, b]) => {
      const v = this._state(b);
      return v !== undefined && !['unknown', 'unavailable'].includes(v) && isFinite(Number(v)) && Number(v) >= 10;
    }).length;
    el.overallPills.innerHTML = [
      `${okDocker}/${this._docker.length} Docker`,
      `${okSys}/${this._sys.length} Sensoren`,
      `${okBatt}/${this._batt.length} Batterien`,
    ].map(t => `<span class="pill">● ${t}</span>`).join('');
  }

  _metric({ label, value, unit, icon, pct, state }) {
    const cls = state ? ` ${state}` : '';
    const bar = pct !== undefined && pct !== null
      ? `<div class="track2"><div class="fill" style="width:${Math.max(0, Math.min(100, pct))}%"></div></div>` : '';
    return `<div class="metric${cls}">
      <div class="row"><div class="ic">${zsIcon(icon)}</div>
        <div style="min-width:0"><div class="lab">${label}</div>
          <div class="val">${value ?? '–'}${unit ? `<small>${unit}</small>` : ''}</div></div></div>${bar}
    </div>`;
  }

  _renderCpu() {
    const cpuLast = this._num('sensor.system_monitor_prozessor_auslastung');
    const cpuTemp = this._num('sensor.system_monitor_prozessortemperatur');
    const ramLast = this._num('sensor.system_monitor_arbeitsspeicher_auslastung');
    const ramUsed = this._num('sensor.system_monitor_belegter_arbeitsspeicher');
    const ramFree = this._num('sensor.system_monitor_freier_arbeitsspeicher');
    const tempState = cpuTemp === null ? '' : cpuTemp >= 80 ? 'bad' : cpuTemp >= 70 ? 'warn' : '';
    this._el.cpuMetrics.innerHTML = [
      this._metric({ label: 'CPU Last', value: cpuLast, unit: '%', icon: 'cpu', pct: cpuLast,
        state: cpuLast !== null && cpuLast >= 85 ? 'bad' : cpuLast !== null && cpuLast >= 65 ? 'warn' : '' }),
      this._metric({ label: 'CPU Temp', value: cpuTemp, unit: '°C', icon: 'temp', pct: cpuTemp !== null ? (cpuTemp / 100) * 100 : null, state: tempState }),
      this._metric({ label: 'RAM Last', value: ramLast, unit: '%', icon: 'ram', pct: ramLast,
        state: ramLast !== null && ramLast >= 90 ? 'bad' : ramLast !== null && ramLast >= 75 ? 'warn' : '' }),
      this._metric({ label: 'RAM Belegt', value: ramUsed, unit: 'GB', icon: 'ram' }),
      this._metric({ label: 'RAM Frei', value: ramFree, unit: 'GB', icon: 'ram' }),
    ].join('');
  }

  _renderDiskNet() {
    const diskUsed = this._num('sensor.system_monitor_belegter_massenspeicher');
    const diskFree = this._num('sensor.system_monitor_freier_massenspeicher');
    const down = this._num('sensor.system_monitor_eingehender_netzwerkdurchsatz_wlan0');
    const up = this._num('sensor.system_monitor_netzwerkausgang_wlan0');
    const fan = this._num('sensor.system_monitor_pwmfan_lufterdrehzahl');
    const total = (diskUsed ?? 0) + (diskFree ?? 0);
    const diskPct = total > 0 ? (diskUsed / total) * 100 : null;
    this._el.diskMetrics.innerHTML = [
      this._metric({ label: 'Disk Belegt', value: diskUsed, unit: 'GB', icon: 'disk', pct: diskPct,
        state: diskPct !== null && diskPct >= 90 ? 'bad' : diskPct !== null && diskPct >= 75 ? 'warn' : '' }),
      this._metric({ label: 'Disk Frei', value: diskFree, unit: 'GB', icon: 'disk' }),
      this._metric({ label: 'WLAN Down', value: down, unit: 'kB/s', icon: 'net' }),
      this._metric({ label: 'WLAN Up', value: up, unit: 'kB/s', icon: 'net' }),
      this._metric({ label: 'Lüfter RPM', value: fan, unit: 'U/min', icon: 'fan' }),
    ].join('');
  }

  _renderRuntime() {
    const raw = this._state('sensor.system_monitor_betriebszeit');
    let runtime = '–';
    if (raw && !['unknown', 'unavailable', 'none', ''].includes(raw)) {
      const d = new Date(raw);
      if (!isNaN(d.getTime())) {
        const sek = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
        const w = Math.floor(sek / 604800);
        const t = Math.floor((sek % 604800) / 86400);
        const h = Math.floor((sek % 86400) / 3600);
        const m = Math.floor((sek % 3600) / 60);
        runtime = `${w} W · ${t} T · ${h} Std · ${m} Min`;
      } else {
        const num = Number(raw);
        if (isFinite(num) && num > 0) {
          const nowSec = Math.floor(Date.now() / 1000);
          const sek = num > 1e9 ? Math.max(0, nowSec - Math.floor(num)) : Math.max(0, Math.floor(num));
          const w = Math.floor(sek / 604800);
          const t = Math.floor((sek % 604800) / 86400);
          const h = Math.floor((sek % 86400) / 3600);
          const m = Math.floor((sek % 3600) / 60);
          runtime = `${w} W · ${t} T · ${h} Std · ${m} Min`;
        }
      }
    }
    const letzter = this._state('input_datetime.ziggy_manager_letzter_fehler');
    this._el.runtimeMetrics.innerHTML = [
      this._metric({ label: 'Laufzeit', value: runtime, icon: 'clock' }),
      this._metric({ label: 'Letzter Fehler', value: letzter && !['unknown', 'unavailable'].includes(letzter) ? letzter.replace('T', ' ').slice(0, 16) : '–', icon: 'history' }),
    ].join('');
    const activeCount = this._computeProblems().length;
    this._el.lastError.innerHTML = `<span class="pulse" style="background:${activeCount ? 'var(--bad)' : 'var(--ok)'}"></span>` +
      `<span style="font-size:13.5px;color:${activeCount ? 'var(--bad)' : 'var(--ok)'};font-weight:700">` +
      (activeCount ? `${activeCount} aktive Auffälligkeiten` : 'Keine aktuellen Auffälligkeiten') + '</span>';
  }

  _renderDocker() {
    this._el.docker.innerHTML = this._docker.map(([label, id, icon]) => {
      const s = this._state(id), on = s === 'on';
      const up = this._attr(id, 'uptime_seconds');
      const uptime = on && up ? `${Math.floor(Number(up) / 3600)} Std.` : (on ? '' : s === 'off' ? 'Gestoppt' : 'Unbekannt');
      return `<div class="svc ${on ? 'on' : s === 'off' ? 'off' : ''}" title="${id}">
        <span class="dot"></span><span class="ic">${zsIcon(icon)}</span>
        <span class="n">${label}</span><span class="u">${uptime}</span>
      </div>`;
    }).join('');
  }

  _renderBatt() {
    this._el.batt.innerHTML = this._batt.map(([name, batId, sigId, seenId, icon]) => {
      const b = this._state(batId);
      const bNum = b !== undefined && b !== null && b !== '' && !['unknown', 'unavailable'].includes(b) ? Number(b) : null;
      const sig = this._state(sigId) ?? '–';
      const seen = this._state(seenId) ?? '–';
      const cls = bNum === null ? '' : bNum < 10 ? 'crit' : bNum <= 30 ? 'low' : '';
      const pill = bNum === null ? '–' : `${bNum}%`;
      return `<div class="brow ${cls}"><span class="ic">${zsIcon(icon)}</span>
        <div class="info"><div class="name">${name}</div>
          <div class="meta"><span>Signal: ${sig}</span><span>Kontakt: ${seen}</span></div></div>
        <div class="batt-pill">${pill}</div></div>`;
    }).join('');
  }

  _renderPeople() {
    this._el.people.innerHTML = this._persons.map(([name, id]) => {
      const home = this._state(id) === 'on';
      return `<div class="person ${home ? 'home' : ''}">
        <div class="avatar">${zsIcon('person', '', true)}</div>
        <div><div class="pn">${name}</div>
          <div class="ps"><span class="status-dot"></span>${home ? 'Zuhause' : 'Abwesend'}</div></div>
      </div>`;
    }).join('');
  }

  _renderEvents() {
    const hist = this._state('input_text.ziggy_manager_fehlerhistorie');
    const el = this._el.events;
    if (!hist || ['unknown', 'unavailable', 'none', ''].includes(hist)) {
      el.innerHTML = `<div class="empty">🟢 Keine Ereignisse</div>`; return;
    }
    const rows = hist.split('\n').map(s => s.trim()).filter(Boolean);
    if (!rows.length) { el.innerHTML = `<div class="empty">🟢 Keine Ereignisse</div>`; return; }
    el.innerHTML = rows.map(e => {
      const off = e.includes('OFFLINE'), on = e.includes('ONLINE');
      const cls = off ? 'off' : on ? 'on' : '';
      const badge = off ? 'Offline' : on ? 'Online' : 'Info';
      const text = e.replace(/OFFLINE|ONLINE/g, '').trim() || e;
      return `<div class="ev ${cls}"><span class="badge">${badge}</span><span>${text}</span></div>`;
    }).join('');
  }

  getCardSize() { return 20; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
  static getStubConfig() { return {}; }
}

if (!customElements.get('ziggy-status-card')) customElements.define('ziggy-status-card', ZiggyStatusCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ziggy-status-card', name: 'Ziggy Status Center', description: 'Helles Status-Dashboard mit System-, Docker-, Zigbee-, Anwesenheits- und Energieüberwachung' });

/* ============================================================
   ZIGGY HOME CARD – echte Entitäten, alle offenen Punkte umgesetzt
   ============================================================ */
class ZiggyHomeCard extends HTMLElement {
  setConfig(config) {
    this._config = config || {};
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this._build();
  }

  _build() {
    this._ENT = {
      weather: 'weather.hamburg_innenstadt',
      news: 'sensor.tagesschau_news',
      persons: [
        { name: 'Antonia', entity: 'binary_sensor.192_168_0_58', steps: 'sensor.sm_s931b_daily_steps', emoji: '👩' },
        { name: 'Kevin',   entity: 'binary_sensor.192_168_0_234', steps: 'sensor.sm_s711b_daily_steps', emoji: '👨' },
      ],
      besuch: 'input_boolean.besuch',
      urlaub: 'input_boolean.urlaubsmodus',
      actions: [
        { name: 'Nachtlicht Wohnzimmer', icon: '🌙', type: 'automation', entity: 'automation.wohnzimmer_nachtlicht', sub: 'Auslösen' },
        { name: 'Gute-Nacht-Geschichte', icon: '📖', type: 'automation', entity: 'automation.ziggy_nachtgeschichte_abspielen', sub: 'Abspielen' },
        { name: 'Aufstehen', icon: '⏰', type: 'tts', message: 'Zeit aufzustehen!', sub: 'Ansage' },
        { name: 'Essen', icon: '🍽', type: 'tts', message: 'Essen ist fertig!', sub: 'Ansage' },
        { name: 'Gute Nacht', icon: '🌙', type: 'tts', message: 'Gute Nacht!', sub: 'Ansage' },
        { name: 'Wohnzimmer', icon: '🛋', type: 'tts', message: 'Komm ins Wohnzimmer!', sub: 'Ansage' },
        { name: 'Chat-Assistent', icon: '💬', type: 'assist', pipeline_id: '01kewezgg66e2w614fsk37mvrd', sub: 'Öffnen' },
        { name: 'Morning Briefing', icon: '🌅', type: 'automation', entity: 'automation.morning_briefing_per_sprache', sub: 'Starten' },
      ],
      ttsMediaPlayers: [
        'media_player.satellite1_ce2d3c_sat1_media_player',
        'media_player.satellite1_8eff64_sat1_media_player',
        'media_player.satellite1_d13aa8_sat1_media_player',
      ],
      // ─── Räume ──────────────────────────────────────────────
      // "name" wird durch friendly_name aus HA ersetzt, wenn vorhanden (Option C)
      rooms: [
        {
          name: 'Wohnzimmer', icon: '🛋',
          devices: [
            { entity: 'switch.arbeitsplatz', name: 'Arbeitsplatz', icon: '💻', type: 'switch' },
            { entity: 'switch.licht_spieleecke_schalter_1', name: 'Spielecke', icon: '💡', type: 'switch' },
            { entity: 'switch.smart_plug_steckdose_1', name: 'Smart Plug 1', icon: '💡', type: 'switch' },
            { entity: 'switch.smart_plug_2_steckdose_1', name: 'Smart Plug 2', icon: '💡', type: 'switch' },
            // ─── Korrektur: war fälschlich "Fernseher", ist Licht ───
            { entity: 'switch.licht_fernseher', name: 'Licht Fernseher', icon: '💡', type: 'switch' },
            { entity: 'sensor.satellite1_ce2d3c_humidity', name: 'Luftfeuchte', icon: '💧', type: 'sensor', unit: '%', precision: 1 },
            { entity: 'sensor.satellite1_ce2d3c_temperature', name: 'Temperatur', icon: '🌡', type: 'sensor', unit: '°C', precision: 1 },
            { entity: 'media_player.wohnzimmer', name: 'Mediaplayer', icon: '🔊', type: 'media' },
            { entity: 'binary_sensor.0x54ef4410016ec853_occupancy', name: 'Schlafzimmer Karlo', icon: '🚶', type: 'binary' },
            { entity: 'binary_sensor.0x54ef44100159d2cc_presence', name: 'Raumbelegung', icon: '👥', type: 'binary' },
          ]
        },
        {
          name: 'Flur', icon: '🚪',
          devices: [
            { entity: 'binary_sensor.0x54ef4410016ec516_occupancy', name: 'Bewegungsmelder', icon: '🚶', type: 'binary' },
            { entity: 'light.copy_t21', name: 'Nachtlicht', icon: '💡', type: 'light' },
          ]
        },
        {
          name: 'Küche', icon: '🍳',
          devices: [
            { entity: 'switch.kaffeemaschine_steckdose_1', name: 'Kaffeemaschine', icon: '☕', type: 'switch' },
            { entity: 'sensor.satellite1_8eff64_humidity', name: 'Luftfeuchte', icon: '💧', type: 'sensor', unit: '%', precision: 1 },
            { entity: 'sensor.satellite1_8eff64_temperature', name: 'Temperatur', icon: '🌡', type: 'sensor', unit: '°C', precision: 1 },
            { entity: 'media_player.satellite1_8eff64_sat1_media_player', name: 'Satellite Küche', icon: '🎙', type: 'media' },
            { entity: 'media_player.sonos_roam', name: 'Sonos Roam', icon: '🔊', type: 'media' },
            { entity: 'sensor.personen_in_kuche', name: 'Personen', icon: '👥', type: 'sensor', unit: '', precision: 0 },
          ]
        },
        {
          name: 'Schlafzimmer', icon: '🛏',
          devices: [
            { entity: 'switch.babyphone_steckdose_1', name: 'Babyphone', icon: '📹', type: 'switch' },
            { entity: 'switch.t34_smart_plug_2_schalter_1', name: 'Luftbefeuchter', icon: '💨', type: 'switch' },
            { entity: 'sensor.wifi_smart_switch_luftfeuchtigkeit', name: 'Luftfeuchte', icon: '💧', type: 'sensor', unit: '%', precision: 1 },
            { entity: 'sensor.wifi_smart_switch_temperatur', name: 'Temperatur', icon: '🌡', type: 'sensor', unit: '°C', precision: 1 },
            { entity: 'sensor.wifi_smart_switch_luftqualitat', name: 'Luftqualität', icon: '🌫', type: 'sensor', unit: '', precision: 0 },
            { entity: 'media_player.satellite1_d13aa8_sat1_media_player', name: 'Satellite Schlafzimmer', icon: '🎙', type: 'media' },
          ]
        },
      ],
      // ─── Ziggy ──────────────────────────────────────────────
      ziggyDevices: [
        { entity: 'switch.wifi_smart_power_strip_steckdose_2', name: 'Aufwecken', icon: '🤖', type: 'switch' },
        { entity: 'switch.wifi_smart_power_strip_steckdose_4', name: 'Ladestation', icon: '🔋', type: 'switch' },
        { entity: 'switch.2ch_wifi_usb_switch_module_cbu_schalter_1', name: 'USB 1', icon: '🔌', type: 'switch' },
        { entity: 'switch.2ch_wifi_usb_switch_module_cbu_schalter_2', name: 'USB 2', icon: '🔌', type: 'switch' },
        { entity: 'switch.wifi_smart_power_strip_steckdose_1', name: 'Raspberry Pi 5', icon: '🍓', type: 'switch' },
        { entity: 'switch.wifi_smart_power_strip_steckdose_3', name: 'Satellite 1', icon: '🎙', type: 'switch' },
        { entity: 'switch.wifi_smart_power_strip_steckdose_5', name: 'Kamera', icon: '📷', type: 'switch' },
        { entity: 'media_player.satellite1_media_player', name: 'Ziggy Mediaplayer', icon: '🔊', type: 'media' },
      ],
      camera: 'camera.192_168_0_153',
      cameraPan: 'input_number.kamera_pan',
      cameraTilt: 'input_number.kamera_tilt',
      cameraHomeScript: 'script.kamera_home_position',
      anniversaryPrefix: 'sensor.anniversary_',
      autoTimer: 'timer.auto_laden_timer',
    };

    this.shadowRoot.innerHTML = `<style>
      :host{display:block;width:100%;max-width:none!important;
        --bg:#eef3f9;--surface:#fff;--surface-2:#f7fafd;
        --line:#dce5f0;--line-2:#e8eef6;
        --txt:#1a2b3c;--txt-2:#4a5b6e;--dim:#7b8a9c;
        --accent:#2b7fff;--accent-2:#6c5ce7;
        --ok:#12b76a;--ok-bg:#e6f7ef;--ok-line:#b9ead1;
        --warn:#f59e0b;--warn-bg:#fff4e2;--warn-line:#f6dfb8;
        --bad:#ef4444;--bad-bg:#feecec;--bad-line:#f6c9c9;
        --gold:#e0a800;
        --radius:18px;
        --shadow:0 1px 2px rgba(20,40,70,.04),0 6px 20px rgba(20,40,70,.06);
        --shadow-hover:0 2px 4px rgba(20,40,70,.06),0 12px 32px rgba(20,40,70,.10);
        font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--txt)}
      *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
      .wrap{width:100%;max-width:none;margin:0;display:flex;flex-direction:column;gap:18px}
      .ico{width:1em;height:1em;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none}

      .hero{display:flex;align-items:center;gap:18px;padding:20px 24px;border-radius:22px;
        background:linear-gradient(120deg,#fff 0%,#f2f8ff 100%);border:1px solid var(--line);
        box-shadow:var(--shadow);position:relative;overflow:hidden}
      .hero::after{content:'';position:absolute;right:-40px;top:-60px;width:220px;height:220px;
        background:radial-gradient(circle,rgba(43,127,255,.12),transparent 70%);pointer-events:none}
      .hero .logo{width:60px;height:60px;border-radius:16px;display:grid;place-items:center;flex:none;
        background:linear-gradient(145deg,#2b7fff,#6c5ce7);color:#fff;font-size:30px;
        box-shadow:0 6px 18px rgba(43,127,255,.30)}
      .hero h1{margin:0;font-size:23px;font-weight:800;letter-spacing:.2px}
      .hero .sub{font-size:12.5px;color:var(--dim);letter-spacing:1.1px;text-transform:uppercase;margin-top:4px;font-weight:600}
      .hero .clock{margin-left:auto;text-align:right}
      .hero .clock .t{font-size:38px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1;letter-spacing:-.5px}
      .hero .clock .d{font-size:13px;color:var(--txt-2);margin-top:5px;font-weight:500}
      .hero .live{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:var(--ok);font-weight:700;letter-spacing:.4px;margin-top:6px}
      .pulse{width:9px;height:9px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 0 rgba(18,183,106,.55);animation:pulse 2.2s infinite}
      @keyframes pulse{70%{box-shadow:0 0 0 9px rgba(18,183,106,0)}100%{box-shadow:0 0 0 0 rgba(18,183,106,0)}}

      /* ═══════════════════════════════════════════
         ZIGGY PANEL – Avatar OBEN, Geräte UNTEN
         ═══════════════════════════════════════════ */
      .ziggy-panel{position:relative;overflow:hidden;border-radius:24px;
        background:
          radial-gradient(140% 90% at 10% -20%,#e8f2ff 0%,transparent 55%),
          radial-gradient(120% 80% at 100% 0%,#ede6ff 0%,transparent 60%),
          linear-gradient(135deg,#ffffff 0%,#f5f9ff 55%,#f1ecff 100%);
        border:1px solid var(--line);box-shadow:var(--shadow);
        display:flex;flex-direction:column;align-items:center;gap:22px;
        padding:24px 24px 28px}
      .ziggy-panel::after{content:'';position:absolute;inset:0;
        background-image:
          linear-gradient(rgba(43,127,255,.03) 1px,transparent 1px),
          linear-gradient(90deg,rgba(43,127,255,.03) 1px,transparent 1px);
        background-size:32px 32px;pointer-events:none;
        mask-image:radial-gradient(70% 70% at 50% 40%,#000,transparent)}

      /* Avatar-Bühne – höher + mehr Platz */
      .avatar-stage{position:relative;height:420px;width:100%;max-width:480px;display:grid;place-items:center;z-index:1;
        animation:bob 4s ease-in-out infinite}
      @keyframes bob{50%{transform:translateY(-4px)}}
      .avatar-stage::before{content:'';position:absolute;width:340px;height:340px;border-radius:50%;
        background:radial-gradient(circle,rgba(43,127,255,.22),transparent 65%);
        filter:blur(28px);animation:halo 4s ease-in-out infinite}
      @keyframes halo{50%{transform:scale(1.08);opacity:.85}}
      .avatar-stage ziggy-avatar-card{width:100%;height:100%;display:block;
        --ha-card-background:transparent;--ha-card-box-shadow:none;--ha-card-border-width:0;
        --ha-card-border-radius:0}
      .avatar-stage ziggy-avatar-card::part(card){background:transparent!important;box-shadow:none!important;border:none!important}

      /* Ziggy-Geräte – unter dem Avatar, volle Breite */
      .ziggy-devices{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;
        width:100%;max-width:960px;z-index:1}
      .zdev{position:relative;display:flex;align-items:center;gap:11px;padding:13px 14px;border-radius:14px;
        background:rgba(255,255,255,.8);border:1px solid var(--line-2);cursor:pointer;
        transition:all .2s;backdrop-filter:blur(6px);user-select:none;min-height:60px;overflow:hidden}
      .zdev::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--dim);
        transition:background .25s}
      .zdev:hover{background:#fff;border-color:#cfdbe9;box-shadow:var(--shadow-hover);transform:translateY(-1px)}
      .zdev:active{transform:scale(.97)}
      .zdev.on::before{background:var(--ok)}
      .zdev.on{background:var(--ok-bg);border-color:var(--ok-line)}
      .zdev .ic{width:38px;height:38px;border-radius:10px;display:grid;place-items:center;flex:none;
        background:#eaf3ff;color:var(--accent);font-size:18px;transition:all .25s}
      .zdev.on .ic{background:#c9f0dc;color:var(--ok);box-shadow:0 0 12px rgba(18,183,106,.35)}
      .zdev .txt{min-width:0;flex:1}
      .zdev .n{font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .zdev .s{font-size:11px;color:var(--dim);font-weight:700;margin-top:2px;letter-spacing:.3px}
      .zdev.on .s{color:var(--ok)}
      .zdev .dot{width:8px;height:8px;border-radius:50%;background:var(--dim);flex:none}
      .zdev.on .dot{background:var(--ok);box-shadow:0 0 0 3px rgba(18,183,106,.18)}
      .zdev.hidden{display:none}

      /* LAYOUT */
      .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:18px}
      .cols-2{display:grid;grid-template-columns:1fr 1fr;gap:18px}
      .panel{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);
        padding:20px;box-shadow:var(--shadow);min-width:0}
      .panel h2{margin:0 0 16px;font-size:13px;letter-spacing:1.4px;text-transform:uppercase;
        color:var(--txt-2);display:flex;align-items:center;gap:9px;font-weight:800}
      .panel h2 .ico{font-size:18px;color:var(--accent)}
      .panel .sub-action{margin-left:auto;font-size:11px;letter-spacing:.4px;color:var(--accent);
        font-weight:700;text-transform:none}

      /* Wetter */
      .weather{display:flex;align-items:center;gap:24px}
      .weather .icon{font-size:64px;line-height:1;flex:none}
      .weather .cur{font-size:42px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-1px}
      .weather .cond{font-size:14px;color:var(--txt-2);margin-top:4px;font-weight:600}
      .weather .extra{margin-left:auto;display:flex;flex-direction:column;gap:8px;min-width:160px}
      .weather .extra .row{display:flex;justify-content:space-between;font-size:13px;color:var(--txt-2);font-weight:600}
      .weather .extra .row b{color:var(--txt);font-weight:800}
      .forecast{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:18px}
      .fc{text-align:center;padding:10px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line-2)}
      .fc .day{font-size:11px;color:var(--dim);text-transform:uppercase;letter-spacing:.4px;font-weight:700}
      .fc .ic{font-size:24px;margin:6px 0}
      .fc .hi{font-size:14px;font-weight:800}
      .fc .lo{font-size:11px;color:var(--dim);font-weight:600}

      /* Nachrichten */
      .news{display:flex;flex-direction:column;gap:10px}
      .news .item{padding:12px 14px 12px 18px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line-2);
        font-size:13.5px;line-height:1.45;color:var(--txt);font-weight:600;position:relative}
      .news .item::before{content:'';position:absolute;left:8px;top:10px;bottom:10px;width:3px;
        background:var(--accent);border-radius:3px}
      .news .empty-news{padding:16px;text-align:center;color:var(--dim);font-size:13px;font-weight:600}

      /* Personen */
      .people{display:grid;grid-template-columns:1fr 1fr;gap:11px}
      .person{display:flex;align-items:center;gap:14px;padding:15px;border-radius:14px;
        background:var(--surface-2);border:1px solid var(--line-2);min-height:80px;transition:all .2s}
      .person .avatar{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;
        flex:none;background:#e8eef6;color:#94a3b8;position:relative;font-size:20px}
      .person.home{background:var(--ok-bg);border-color:var(--ok-line)}
      .person.home .avatar{background:#c9f0dc;color:var(--ok)}
      .person.home .avatar::after{content:'';position:absolute;right:-2px;bottom:-2px;
        width:16px;height:16px;border-radius:50%;background:var(--ok);border:2.5px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.15)}
      .person .pn{font-size:15px;font-weight:800}
      .person .ps{font-size:12.5px;color:var(--dim);margin-top:4px;font-weight:600;display:inline-flex;align-items:center;gap:6px}
      .person.home .ps{color:var(--ok);font-weight:700}
      .person .ps .dot{width:7px;height:7px;border-radius:50%;background:var(--dim)}
      .person.home .ps .dot{background:var(--ok)}
      .person .steps{font-size:11.5px;color:var(--dim);margin-top:2px;font-weight:600}

      .badges{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
      .badge{font-size:11.5px;font-weight:700;padding:5px 11px;border-radius:8px;background:#eaf3ff;
        border:1px solid #cfdffb;color:var(--accent);display:inline-flex;align-items:center;gap:6px;cursor:pointer;transition:all .2s;user-select:none}
      .badge:hover{transform:translateY(-1px)}
      .badge.on{background:var(--ok-bg);border-color:var(--ok-line);color:var(--ok)}
      .badge.off{background:#e8eef6;border-color:#d6e0ec;color:var(--dim)}

      /* RÄUME */
      .rooms{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
      .room{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px;
        box-shadow:var(--shadow);transition:all .2s;min-width:0;position:relative;overflow:hidden}
      .room:hover{transform:translateY(-2px);box-shadow:var(--shadow-hover);border-color:#cfdbe9}
      .room::after{content:'';position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .4s;
        background:radial-gradient(circle at 50% 0%,rgba(18,183,106,.12),transparent 60%)}
      .room.active::after{opacity:1}
      .room .head{display:flex;align-items:center;gap:10px;margin-bottom:12px;position:relative;z-index:1}
      .room .head .ic{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;
        background:#eaf3ff;color:var(--accent);font-size:18px;transition:all .3s}
      .room.active .head .ic{background:#c9f0dc;color:var(--ok);box-shadow:0 0 14px rgba(18,183,106,.35)}
      .room .head .name{font-size:15px;font-weight:800;flex:1}
      .room .rows{display:flex;flex-direction:column;gap:8px;position:relative;z-index:1}
      .room .r{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;
        background:var(--surface-2);font-size:13px;font-weight:600;color:var(--txt-2);
        cursor:pointer;transition:all .25s;user-select:none;position:relative;overflow:hidden}
      .room .r:hover{background:#eef4ff}
      .room .r:active{transform:scale(.98)}
      .room .r .ic{font-size:16px;color:var(--dim);flex:none;transition:all .3s}
      .room .r .val{margin-left:auto;font-size:12px;color:var(--dim);font-weight:700;font-variant-numeric:tabular-nums}
      .room .r .lbl{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

      .room .r.on{
        background:linear-gradient(90deg,rgba(18,183,106,.18),var(--ok-bg));
        color:var(--txt);
        box-shadow:0 0 0 1px rgba(18,183,106,.35), 0 0 14px rgba(18,183,106,.30)
      }
      .room .r.on .ic{color:var(--ok);filter:drop-shadow(0 0 6px rgba(18,183,106,.7))}
      .room .r.on .val{color:var(--ok);text-shadow:0 0 5px rgba(18,183,106,.4)}

      /* Spezifische Animationen */
      .room .r[data-type="light"].on .ic,
      .room .r[data-type="switch"].on .ic{animation:lampGlow 2.4s ease-in-out infinite}
      @keyframes lampGlow{50%{filter:drop-shadow(0 0 12px rgba(18,183,106,1)) brightness(1.15)}}

      .room .r[data-icon="☕"].on .ic{animation:coffeeSteam 2.2s ease-in-out infinite}
      @keyframes coffeeSteam{50%{transform:translateY(-2px)}}

      .room .r[data-icon="📹"].on::after{
        content:'';position:absolute;right:10px;top:50%;transform:translateY(-50%);
        width:7px;height:7px;border-radius:50%;background:var(--ok);
        box-shadow:0 0 0 0 rgba(18,183,106,.55);animation:livePulse 1.4s infinite}
      @keyframes livePulse{70%{box-shadow:0 0 0 7px rgba(18,183,106,0)}100%{box-shadow:0 0 0 0 rgba(18,183,106,0)}}

      .room .r[data-icon="🔊"].on .ic{animation:mediaPulse 1.2s ease-in-out infinite}
      @keyframes mediaPulse{50%{transform:scale(1.1);opacity:.85}}

      .room .r[data-icon="🚶"].on .ic{animation:motionPulse 1.6s ease-in-out infinite}
      @keyframes motionPulse{50%{transform:scale(1.15);filter:drop-shadow(0 0 12px rgba(18,183,106,1))}}

      /* Aktionen */
      .actions{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
      .action{display:flex;align-items:center;gap:11px;padding:14px;border-radius:14px;
        background:var(--surface-2);border:1px solid var(--line-2);cursor:pointer;transition:all .2s;
        min-height:60px;user-select:none}
      .action:hover{background:#fff;border-color:#cfdbe9;box-shadow:var(--shadow-hover);transform:translateY(-1px)}
      .action:active{transform:scale(.97)}
      .action .ic{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;flex:none;
        background:linear-gradient(145deg,#2b7fff,#6c5ce7);color:#fff;font-size:18px;
        transition:all .3s}
      .action:hover .ic{box-shadow:0 0 14px rgba(18,183,106,.5);transform:scale(1.05)}
      .action .txt{min-width:0;flex:1}
      .action .n{font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .action .a{font-size:11px;color:var(--dim);font-weight:600;margin-top:2px}

      /* Kamera */
      .cam{display:grid;grid-template-columns:1.4fr 1fr;gap:16px;align-items:start}
      .cam .feed{border-radius:14px;overflow:hidden;background:#0a0b0e;aspect-ratio:16/10;position:relative;border:1px solid var(--line-2)}
      .cam .feed img{width:100%;height:100%;object-fit:cover;display:block}
      .cam .feed::before{content:'LIVE';position:absolute;left:12px;top:12px;font-size:10px;font-weight:800;
        letter-spacing:.8px;padding:3px 8px;border-radius:6px;background:var(--ok);color:#fff;z-index:1;animation:blink 2s infinite}
      @keyframes blink{50%{opacity:.6}}
      .cam .feed .offline{width:100%;height:100%;display:grid;place-items:center;color:#94a3b8;font-size:48px;background:radial-gradient(circle at 50% 50%,#3a4252,#0a0b0e)}
      .cam .controls{display:flex;flex-direction:column;gap:10px}
      .cam .slider{padding:12px 14px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line-2)}
      .cam .slider label{font-size:12px;color:var(--dim);font-weight:700;text-transform:uppercase;letter-spacing:.4px;display:flex;justify-content:space-between}
      .cam .slider label .v{color:var(--txt);font-variant-numeric:tabular-nums}
      .cam .slider .track{margin-top:8px;height:8px;border-radius:8px;background:#e6eef7;position:relative;cursor:pointer;touch-action:none}
      .cam .slider .fill{height:100%;border-radius:8px;background:linear-gradient(90deg,#12b76a,#35e08a);width:50%;pointer-events:none}
      .cam .slider .thumb{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
        width:20px;height:20px;border-radius:50%;background:#fff;border:3px solid var(--ok);
        box-shadow:0 2px 6px rgba(0,0,0,.2);pointer-events:none;transition:left .15s ease}
      .cam .home-btn{display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;
        border-radius:12px;background:var(--ok);color:#fff;font-weight:700;font-size:13.5px;
        cursor:pointer;transition:all .2s;user-select:none}
      .cam .home-btn:hover{background:#0a9a58;box-shadow:0 0 14px rgba(18,183,106,.5)}
      .cam .home-btn:active{transform:scale(.97)}

      /* Geburtstage */
      .bday{display:flex;flex-direction:column;gap:8px}
      .bday .row{display:flex;align-items:center;gap:12px;padding:11px 13px;border-radius:12px;
        background:var(--surface-2);border:1px solid var(--line-2)}
      .bday .row:first-child{background:linear-gradient(120deg,#fffbea,#fff);border-color:#f3dfbc;
        box-shadow:0 0 14px rgba(224,168,0,.18)}
      .bday .row .ic{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;
        background:#fff;color:var(--gold);font-size:18px;flex:none}
      .bday .row:first-child .ic{animation:bdayPulse 2s ease-in-out infinite}
      @keyframes bdayPulse{50%{filter:drop-shadow(0 0 8px var(--gold))}}
      .bday .row .n{font-size:13.5px;font-weight:700;flex:1}
      .bday .row .d{font-size:13px;font-weight:800;color:var(--txt)}
      .bday .row .d small{font-size:11px;color:var(--dim);font-weight:600;display:block;margin-top:1px}
      .bday .empty-bday{padding:16px;text-align:center;color:var(--dim);font-size:13px;font-weight:600}

      /* Auto-Laden */
      .ev{display:flex;align-items:center;gap:16px}
      .ev .big-ic{width:64px;height:64px;border-radius:18px;display:grid;place-items:center;flex:none;
        background:linear-gradient(145deg,#12b76a,#0a8a52);color:#fff;font-size:30px;
        box-shadow:0 6px 18px rgba(18,183,106,.35)}
      .ev .big-ic.charging{animation:charging 1.5s ease-in-out infinite}
      @keyframes charging{50%{box-shadow:0 6px 28px rgba(18,183,106,.7);transform:scale(1.05)}}
      .ev .info{flex:1;min-width:0}
      .ev .info .lab{font-size:12px;color:var(--dim);letter-spacing:.4px;font-weight:700;text-transform:uppercase}
      .ev .info .time{font-size:30px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.1;margin-top:4px}
      .ev .btns{display:flex;gap:10px;margin-top:14px}
      .ev .btn{flex:1;padding:11px;border-radius:11px;font-size:13px;font-weight:700;cursor:pointer;
        display:flex;align-items:center;justify-content:center;gap:7px;transition:all .2s;user-select:none}
      .ev .btn.start{background:var(--ok);color:#fff}
      .ev .btn.start:hover{background:#0a9a58;box-shadow:0 0 14px rgba(18,183,106,.5)}
      .ev .btn.stop{background:var(--surface-2);color:var(--txt-2);border:1px solid var(--line-2)}
      .ev .btn.stop:hover{background:var(--bad-bg);color:var(--bad);border-color:var(--bad-line)}
      .ev .btn:active{transform:scale(.97)}

      .footer{text-align:center;font-size:11px;color:var(--dim);letter-spacing:1.4px;text-transform:uppercase;
        padding:8px 0 4px;font-weight:700}

      @media(max-width:900px){
        .hero .clock .t{font-size:28px}
        .avatar-stage{height:320px;max-width:380px}
        .avatar-stage::before{width:260px;height:260px}
        .cols-2{grid-template-columns:1fr}
        .cam{grid-template-columns:1fr}
        .people{grid-template-columns:1fr}
        .forecast{grid-template-columns:repeat(5,1fr);gap:6px}
        .fc{padding:8px 4px}
        .weather .icon{font-size:48px}
        .weather .cur{font-size:34px}
      }
      @media(max-width:640px){
        .avatar-stage{height:260px;max-width:300px}
        .avatar-stage::before{width:200px;height:200px}
        .ziggy-devices{grid-template-columns:1fr 1fr}
        .panel{padding:15px}
        .rooms{grid-template-columns:1fr}
        .actions{grid-template-columns:1fr 1fr}
      }
    </style>
    <div class="wrap">
      <div class="hero">
        <div class="logo"><svg class="ico" viewBox="0 0 24 24"><path d="M3 12l9-8 9 8M5 10v10h5v-6h4v6h5V10"/></svg></div>
        <div><h1>ZIGGY HOME</h1><div class="sub">Hamburg · Innenstadt</div></div>
        <div class="clock">
          <div class="t" id="clock">--:--:--</div>
          <div class="d" id="date"></div>
          <div class="live"><span class="pulse"></span> ALLES BEREIT</div>
        </div>
      </div>

      <div class="cols">
        <div class="panel">
          <h2><svg class="ico" viewBox="0 0 24 24"><path d="M6 19a4 4 0 0 1-.8-7.9A5.5 5.5 0 0 1 16 10a4.5 4.5 0 0 1 2.5 9z"/></svg> Wetter <span class="sub-action">Hamburg</span></h2>
          <div id="weatherBox">Lade Wetter …</div>
        </div>

        <div class="panel">
          <h2><svg class="ico" viewBox="0 0 24 24"><path d="M4 5h16v14H4zM8 9h8M8 13h8M8 17h5"/></svg> Nachrichten <span class="sub-action">Tagesschau</span></h2>
          <div class="news" id="newsBox"><div class="empty-news">Lade Nachrichten …</div></div>
        </div>
      </div>

      <div class="panel">
        <h2><svg class="ico" viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6"/></svg> Zuhause</h2>
        <div class="people" id="peopleBox"></div>
        <div class="badges" id="badgesBox"></div>
      </div>

      <div class="rooms" id="roomsBox"></div>

      <div class="panel">
        <h2><svg class="ico" viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6z"/></svg> Schnellaktionen</h2>
        <div class="actions" id="actionsBox"></div>
      </div>

      <div class="panel">
        <h2><svg class="ico" viewBox="0 0 24 24"><path d="M4 8h12v8H4zM16 10l4-2v8l-4-2z"/></svg> Kamera Steuerung <span class="sub-action" id="camEntity"></span></h2>
        <div class="cam">
          <div class="feed" id="camFeed"></div>
          <div class="controls" id="camControls"></div>
        </div>
      </div>

      <div class="ziggy-panel">
        <div class="avatar-stage">
          <ziggy-avatar-card id="ziggyAvatar"></ziggy-avatar-card>
        </div>
        <div class="ziggy-devices" id="ziggyDevices"></div>
      </div>

      <div class="cols-2">
        <div class="panel">
          <h2><svg class="ico" viewBox="0 0 24 24"><path d="M4 20V10h16v10M4 10l2-6h12l2 6M12 4v6M8 14h8"/></svg> Nächste Geburtstage 🎂 <span class="sub-action">5 nächste</span></h2>
          <div class="bday" id="bdayBox"></div>
        </div>

        <div class="panel">
          <h2><svg class="ico" viewBox="0 0 24 24"><path d="M4 20V10h16v10M8 10V6a4 4 0 0 1 8 0v4M12 14v3"/></svg> Ladevorgang Auto</h2>
          <div class="ev">
            <div class="big-ic" id="evIcon">⚡</div>
            <div class="info">
              <div class="lab" id="evLab">Ladezustand</div>
              <div class="time" id="evTime">–</div>
            </div>
          </div>
          <div class="ev" style="margin-top:14px">
            <div class="btns" style="flex:1">
              <div class="btn start" data-ev="start">▶ Ladevorgang starten (3,5 h)</div>
              <div class="btn stop" data-ev="stop">■ Timer abbrechen</div>
            </div>
          </div>
        </div>
      </div>

      <div class="footer">Ziggy · Home Assistant · Lokal · Hamburg</div>
    </div>`;

    const q = s => this.shadowRoot.querySelector(s);
    this._el = {
      clock: q('#clock'), date: q('#date'),
      weatherBox: q('#weatherBox'), newsBox: q('#newsBox'),
      peopleBox: q('#peopleBox'), badgesBox: q('#badgesBox'),
      roomsBox: q('#roomsBox'), actionsBox: q('#actionsBox'),
      camEntity: q('#camEntity'), camFeed: q('#camFeed'), camControls: q('#camControls'),
      ziggyDevices: q('#ziggyDevices'), ziggyAvatar: q('#ziggyAvatar'),
      bdayBox: q('#bdayBox'),
      evIcon: q('#evIcon'), evLab: q('#evLab'), evTime: q('#evTime'),
    };

    if (this._el.ziggyAvatar) {
      try { this._el.ziggyAvatar.setConfig({ reactions: [] }); } catch(e){}
    }

    this._tickClock();
    this._clockTimer = setInterval(() => this._tickClock(), 1000);
  }

  _tickClock() {
    const d = new Date();
    const t = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dt = d.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
    if (this._el?.clock) this._el.clock.textContent = t;
    if (this._el?.date) this._el.date.textContent = dt;
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._el) return;
    if (this._el.ziggyAvatar) this._el.ziggyAvatar.hass = hass;
    this._renderAll();
  }

  // ═══════════ Helper ═══════════
  _state(id) { return this._hass?.states?.[id]?.state; }
  _attr(id, a) { return this._hass?.states?.[id]?.attributes?.[a]; }
  _name(id) { return this._attr(id, 'friendly_name') || id; }
  _call(domain, service, data) { this._hass.callService(domain, service, data); }
  _isAvailable(id) {
    const s = this._state(id);
    return s !== undefined && !['unavailable', 'unknown'].includes(s);
  }
  _toggleSwitch(entity) {
    const s = this._state(entity);
    this._call('switch', s === 'on' ? 'turn_off' : 'turn_on', { entity_id: entity });
  }
  _toggleLight(entity) {
    const s = this._state(entity);
    this._call('light', s === 'on' ? 'turn_off' : 'turn_on', { entity_id: entity });
  }
  _toggleInputBoolean(entity) {
    const s = this._state(entity);
    this._call('input_boolean', s === 'on' ? 'turn_off' : 'turn_on', { entity_id: entity });
  }

  // ═══════════ Rendern ═══════════
  _renderAll() {
    this._renderWeather();
    this._renderNews();
    this._renderPeople();
    this._renderBadges();
    this._renderRooms();
    this._renderActions();
    this._renderCamera();
    this._renderZiggy();
    this._renderBirthdays();
    this._renderAutoTimer();
  }

  // ═══════════ Wetter mit TAGESVORSCHAU ═══════════
  _renderWeather() {
    const el = this._el.weatherBox;
    const entity = this._ENT.weather;
    if (!this._isAvailable(entity)) {
      el.innerHTML = `<div style="color:var(--dim);font-size:13px;padding:16px;text-align:center">Wetter nicht verfügbar</div>`;
      return;
    }
    const s = this._hass.states[entity];
    const a = s.attributes;
    const condIcon = {
      'sunny': '☀️', 'clear-night': '🌙', 'partlycloudy': '⛅', 'cloudy': '☁️',
      'rainy': '🌧', 'snowy': '❄️', 'snowy-rainy': '🌨', 'fog': '🌫',
      'windy': '💨', 'windy-variant': '💨', 'lightning': '⛈', 'lightning-rainy': '⛈',
      'pouring': '🌧', 'hail': '🌨', 'exceptional': '⚠️'
    };
    const icon = condIcon[a.condition] || '🌤';
    const temp = a.temperature !== undefined ? Number(a.temperature).toFixed(1) : '–';
    // Forecast: HA liefert Array mit datetime, temperature, templow, condition
    const fc = a.forecast || [];
    let forecastHtml = '';
    if (fc.length) {
      forecastHtml = `<div class="forecast">` + fc.slice(0, 5).map(f => {
        const d = new Date(f.datetime);
        const day = d.toLocaleDateString('de-DE', { weekday: 'short' });
        const ic = condIcon[f.condition] || '🌤';
        return `<div class="fc">
          <div class="day">${day}</div>
          <div class="ic">${ic}</div>
          <div class="hi">${Math.round(f.temperature)}°</div>
          <div class="lo">${Math.round(f.templow)}°</div>
        </div>`;
      }).join('') + `</div>`;
    } else {
      forecastHtml = `<div style="margin-top:14px;text-align:center;font-size:12px;color:var(--dim)">Keine Vorschau verfügbar</div>`;
    }
    const hi = fc[0]?.temperature !== undefined ? Math.round(fc[0].temperature) + '°' : '–';
    const lo = fc[0]?.templow !== undefined ? Math.round(fc[0].templow) + '°' : '–';
    const wind = a.wind_speed ?? '–';
    const hum = a.humidity ?? '–';
    el.innerHTML = `
      <div class="weather">
        <div class="icon">${icon}</div>
        <div>
          <div class="cur">${temp}°</div>
          <div class="cond">${a.condition ?? ''}</div>
        </div>
        <div class="extra">
          <div class="row"><span>Höchst</span><b>${hi}</b></div>
          <div class="row"><span>Tiefst</span><b>${lo}</b></div>
          <div class="row"><span>Wind</span><b>${wind} km/h</b></div>
          <div class="row"><span>Feuchte</span><b>${hum} %</b></div>
        </div>
      </div>${forecastHtml}
    `;
  }

  _renderNews() {
    const el = this._el.newsBox;
    const entity = this._ENT.news;
    if (!this._isAvailable(entity)) {
      el.innerHTML = `<div class="empty-news">Keine Nachrichten verfügbar</div>`;
      return;
    }
    const entries = this._attr(entity, 'entries') || [];
    if (!entries.length) {
      el.innerHTML = `<div class="empty-news">Keine Nachrichten verfügbar</div>`;
      return;
    }
    el.innerHTML = entries.slice(0, 3).map(a =>
      `<div class="item">${(a.title || '').replace(/</g,'&lt;').slice(0, 140)}</div>`
    ).join('');
  }

  // ═══════════ PERSONEN (Name aus HA friendly_name, Option C) ═══════════
  _renderPeople() {
    this._el.peopleBox.innerHTML = this._ENT.persons.map(p => {
      if (!this._isAvailable(p.entity)) return '';
      const home = this._state(p.entity) === 'on';
      const steps = this._state(p.steps);
      const name = this._name(p.entity) || p.name; // HA-Name, Fallback
      return `<div class="person ${home ? 'home' : ''}">
        <div class="avatar">${p.emoji}</div>
        <div>
          <div class="pn">${name}</div>
          <div class="ps"><span class="dot"></span> ${home ? 'Zuhause' : 'Abwesend'}</div>
          ${steps !== undefined && this._isAvailable(p.steps) ? `<div class="steps">${steps} Schritte heute</div>` : ''}
        </div>
      </div>`;
    }).join('');
  }

  _renderBadges() {
    const el = this._el.badgesBox;
    const bes = this._state(this._ENT.besuch) === 'on';
    const url = this._state(this._ENT.urlaub) === 'on';
    const besAvailable = this._isAvailable(this._ENT.besuch);
    const urlAvailable = this._isAvailable(this._ENT.urlaub);
    let html = '';
    if (besAvailable) {
      html += `<span class="badge ${bes ? 'on' : 'off'}" data-entity="${this._ENT.besuch}">👥 ${this._name(this._ENT.besuch)} · ${bes ? 'an' : 'aus'}</span>`;
    }
    if (urlAvailable) {
      html += `<span class="badge ${url ? 'on' : 'off'}" data-entity="${this._ENT.urlaub}">🏖 ${this._name(this._ENT.urlaub)} · ${url ? 'an' : 'aus'}</span>`;
    }
    el.innerHTML = html;
    el.querySelectorAll('.badge').forEach(b => {
      b.addEventListener('click', () => this._toggleInputBoolean(b.dataset.entity));
    });
  }

  // ═══════════ RÄUME ═══════════
  _renderRooms() {
    const el = this._el.roomsBox;
    el.innerHTML = this._ENT.rooms.map((room, ri) => {
      const devs = room.devices.map(d => this._renderRoomDevice(d)).join('');
      const anyOn = room.devices.some(d =>
        ['switch','light'].includes(d.type) && this._state(d.entity) === 'on'
      );
      // Wenn keine sichtbaren Geräte, Raum weglassen
      if (!devs.trim()) return '';
      return `<div class="room ${anyOn ? 'active' : ''}" data-room-idx="${ri}">
        <div class="head">
          <div class="ic">${room.icon}</div>
          <div class="name">${room.name}</div>
        </div>
        <div class="rows">${devs}</div>
      </div>`;
    }).join('');

    el.querySelectorAll('.r[data-toggle-entity]').forEach(r => {
      r.addEventListener('click', () => {
        const entity = r.dataset.toggleEntity;
        const type = r.dataset.type;
        if (type === 'light') this._toggleLight(entity);
        else if (type === 'switch') this._toggleSwitch(entity);
      });
    });
  }

  _renderRoomDevice(d) {
    // ─── Unavailable/Unknown ausblenden ───
    if (!this._isAvailable(d.entity)) return '';
    const s = this._state(d.entity);
    const isToggle = ['switch','light'].includes(d.type);
    const isOn = s === 'on';
    // ─── Off-Entitäten ausblenden (nur switch/light) ───
    if (isToggle && !isOn) return '';

    // Name aus HA friendly_name, Fallback auf hartcodierten Namen (Option C)
    const name = this._name(d.entity) || d.name;

    let val = '';
    if (d.type === 'sensor') {
      const num = Number(s);
      const prec = d.precision ?? 1;
      val = isFinite(num) ? `${num.toFixed(prec)}${d.unit ? ' ' + d.unit : ''}` : s;
    } else if (d.type === 'media') {
      val = s === 'playing' ? 'spielt' : s === 'paused' ? 'pausiert' : s === 'off' ? 'aus' : s;
    } else if (d.type === 'binary') {
      val = isOn ? 'aktiv' : 'frei';
    } else {
      val = isOn ? 'an' : 'aus';
    }
    const cls = [ 'r', d.type, isOn && isToggle ? 'on' : '' ].filter(Boolean).join(' ');
    const attr = isToggle ? `data-toggle-entity="${d.entity}" data-type="${d.type}"` : '';
    return `<div class="${cls}" ${attr} data-icon="${d.icon}" data-entity="${d.entity}">
      <span class="ic">${d.icon}</span>
      <span class="lbl">${name}</span>
      <span class="val">${val}</span>
    </div>`;
  }

  _renderActions() {
    this._el.actionsBox.innerHTML = this._ENT.actions.map((a, i) => {
      // Bei automation: nur anzeigen wenn Entität verfügbar
      if (a.type === 'automation' && a.entity && !this._isAvailable(a.entity)) return '';
      return `<div class="action" data-action-idx="${i}">
        <div class="ic">${a.icon}</div>
        <div class="txt"><div class="n">${a.name}</div><div class="a">${a.sub}</div></div>
      </div>`;
    }).join('');

    this._el.actionsBox.querySelectorAll('.action').forEach(el => {
      el.addEventListener('click', () => {
        const a = this._ENT.actions[+el.dataset.actionIdx];
        if (a.type === 'automation') {
          this._call('automation', 'trigger', { entity_id: a.entity, skip_condition: true });
        } else if (a.type === 'tts') {
          this._call('tts', 'speak', {
            media_player_entity_id: this._ENT.ttsMediaPlayers,
            message: a.message,
            cache: false,
            language: 'de-DE',
            options: { voice: 'de-DE-Neural2-H' }
          });
        } else if (a.type === 'assist') {
          const fire = new Event('show-dialog', { bubbles: true, composed: true });
          fire.detail = { dialogTag: 'ha-voice-command-dialog', dialogImport: 'voice-command-dialog',
            dialogParams: { pipeline_id: a.pipeline_id, start_listening: false } };
          window.dispatchEvent(fire);
        }
        this._flash(el);
      });
    });
  }

  _renderCamera() {
    const el = this._el;
    const entity = this._ENT.camera;
    if (!this._isAvailable(entity)) {
      el.camEntity.textContent = '';
      el.camFeed.innerHTML = `<div class="offline">📷</div>`;
      el.camControls.innerHTML = '';
      return;
    }
    el.camEntity.textContent = this._name(entity) || entity;
    // Live-Feed
    const url = `/api/camera_proxy/${entity}?token=${this._attr(entity, 'access_token') || ''}`;
    el.camFeed.innerHTML = `<img src="${url}" alt="Kamera">`;
    // Slider
    const pan = parseFloat(this._state(this._ENT.cameraPan)) || 0;
    const tilt = parseFloat(this._state(this._ENT.cameraTilt)) || 0;
    const panMin = parseFloat(this._attr(this._ENT.cameraPan, 'min') ?? -180);
    const panMax = parseFloat(this._attr(this._ENT.cameraPan, 'max') ?? 180);
    const tiltMin = parseFloat(this._attr(this._ENT.cameraTilt, 'min') ?? -45);
    const tiltMax = parseFloat(this._attr(this._ENT.cameraTilt, 'max') ?? 45);
    const panPct = ((pan - panMin) / (panMax - panMin)) * 100;
    const tiltPct = ((tilt - tiltMin) / (tiltMax - tiltMin)) * 100;
    el.camControls.innerHTML = `
      <div class="slider">
        <label>Pan <span class="v" id="panVal">${pan}°</span></label>
        <div class="track" data-track data-entity="${this._ENT.cameraPan}" data-min="${panMin}" data-max="${panMax}">
          <div class="fill" style="width:${panPct}%"></div>
          <div class="thumb" style="left:${panPct}%"></div>
        </div>
      </div>
      <div class="slider">
        <label>Tilt <span class="v" id="tiltVal">${tilt}°</span></label>
        <div class="track" data-track data-entity="${this._ENT.cameraTilt}" data-min="${tiltMin}" data-max="${tiltMax}">
          <div class="fill" style="width:${tiltPct}%"></div>
          <div class="thumb" style="left:${tiltPct}%"></div>
        </div>
      </div>
      <div class="home-btn" id="camHome">
        <svg class="ico" viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M12 2l9 7v11h-6v-6h-6v6H3V9z"/></svg> Home-Position
      </div>
    `;
    // Slider-Events
    el.camControls.querySelectorAll('[data-track]').forEach(track => {
      const fill = track.querySelector('.fill');
      const thumb = track.querySelector('.thumb');
      const entity = track.dataset.entity;
      const min = parseFloat(track.dataset.min);
      const max = parseFloat(track.dataset.max);
      let active = false;
      const setVal = e => {
        const r = track.getBoundingClientRect();
        let pct = ((e.clientX ?? e.touches[0].clientX) - r.left) / r.width * 100;
        pct = Math.max(0, Math.min(100, pct));
        fill.style.width = pct + '%';
        thumb.style.left = pct + '%';
        const val = min + (max - min) * (pct / 100);
        const lbl = el.camControls.querySelector(entity === this._ENT.cameraPan ? '#panVal' : '#tiltVal');
        if (lbl) lbl.textContent = Math.round(val) + '°';
      };
      const end = e => {
        if (!active) return;
        active = false;
        const r = track.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, ((e.clientX ?? e.changedTouches?.[0]?.clientX ?? r.left) - r.left) / r.width));
        const val = min + (max - min) * pct;
        this._call('input_number', 'set_value', { entity_id: entity, value: val });
      };
      track.addEventListener('mousedown', e => { active = true; setVal(e); });
      track.addEventListener('touchstart', e => { active = true; setVal(e); e.preventDefault(); }, { passive: false });
      window.addEventListener('mousemove', e => { if (active) setVal(e); });
      window.addEventListener('touchmove', e => { if (active) setVal(e); }, { passive: true });
      window.addEventListener('mouseup', end);
      window.addEventListener('touchend', end);
    });
    // Home-Button
    const homeBtn = el.camControls.querySelector('#camHome');
    if (homeBtn) {
      homeBtn.addEventListener('click', () => {
        this._call('script', 'turn_on', { entity_id: this._ENT.cameraHomeScript });
        this._flash(homeBtn);
      });
    }
  }

  // ═══════════ ZIGGY GERÄTE ═══════════
  _renderZiggy() {
    this._el.ziggyDevices.innerHTML = this._ENT.ziggyDevices.map(d => {
      // ─── Unavailable/off ausblenden ───
      if (!this._isAvailable(d.entity)) return '';
      const s = this._state(d.entity);
      const isSwitch = d.type === 'switch';
      const isOn = isSwitch && s === 'on';
      if (isSwitch && !isOn) return '';

      const name = this._name(d.entity) || d.name;
      const status = isSwitch ? 'an'
        : (s === 'playing' ? 'spielt' : s === 'paused' ? 'pausiert' : s === 'off' ? 'aus' : s);
      return `<div class="zdev ${isOn ? 'on' : ''}" data-entity="${d.entity}" data-type="${d.type}">
        <div class="ic">${d.icon}</div>
        <div class="txt"><div class="n">${name}</div><div class="s">${status}</div></div>
        <div class="dot"></div>
      </div>`;
    }).join('');
    this._el.ziggyDevices.querySelectorAll('.zdev').forEach(el => {
      el.addEventListener('click', () => {
        const entity = el.dataset.entity;
        const type = el.dataset.type;
        if (type === 'switch') this._toggleSwitch(entity);
      });
    });
  }

  // ═══════════ GEBURTSTAGE ═══════════
  _renderBirthdays() {
    const el = this._el.bdayBox;
    const all = Object.entries(this._hass?.states || {})
      .filter(([id, s]) => id.startsWith(this._ENT.anniversaryPrefix)
        && !['unavailable', 'unknown'].includes(s.state))
      .map(([id, s]) => ({
        id, name: s.attributes.friendly_name || id,
        days: Number(s.state),
        years: s.attributes.years_at_anniversary
      }))
      .filter(b => isFinite(b.days))
      .sort((a, b) => a.days - b.days)
      .slice(0, 5);
    if (!all.length) {
      el.innerHTML = `<div class="empty-bday">Keine Geburtstage gefunden</div>`;
      return;
    }
    el.innerHTML = all.map(b => `
      <div class="row">
        <div class="ic">🎂</div>
        <div class="n">${b.name}</div>
        <div class="d">${b.days} Tage<small>wird ${b.years ?? '?'}</small></div>
      </div>
    `).join('');
  }

  // ═══════════ AUTO TIMER ═══════════
  _renderAutoTimer() {
    const el = this._el;
    const entity = this._ENT.autoTimer;
    if (!this._isAvailable(entity)) {
      el.evTime.textContent = '–';
      el.evLab.textContent = 'Timer nicht verfügbar';
      el.evIcon.textContent = '⚡';
      el.evIcon.classList.remove('charging');
      return;
    }
    const s = this._state(entity);
    if (s === 'active') {
      const finish = this._attr(entity, 'finishes_at');
      if (finish) {
        const left = Math.max(0, Math.floor((new Date(finish) - Date.now()) / 1000));
        const h = Math.floor(left / 3600), m = Math.floor((left % 3600) / 60);
        el.evTime.textContent = `${h}:${String(m).padStart(2,'0')}`;
        el.evLab.textContent = 'Verbleibende Zeit';
        el.evIcon.textContent = '⚡';
        el.evIcon.classList.add('charging');
      }
    } else {
      el.evTime.textContent = '–:–';
      el.evLab.textContent = 'Inaktiv';
      el.evIcon.textContent = '⏸';
      el.evIcon.classList.remove('charging');
    }
  }

  _flash(el) {
    el.style.transition = 'transform .15s';
    el.style.transform = 'scale(.95)';
    setTimeout(() => { el.style.transform = ''; }, 150);
  }

  connectedCallback() {
    this._tickClock();
    if (!this._wired) {
      this._wired = true;
      this.shadowRoot.addEventListener('click', e => {
        const btn = e.target.closest('[data-ev]');
        if (btn) {
          if (btn.dataset.ev === 'start') {
            this._call('timer', 'start', { entity_id: this._ENT.autoTimer, duration: '03:30:00' });
          } else {
            this._call('timer', 'cancel', { entity_id: this._ENT.autoTimer });
          }
        }
      });
    }
  }

  disconnectedCallback() {
    clearInterval(this._clockTimer);
  }

  getCardSize() { return 30; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
  static getStubConfig() { return {}; }
}

if (!customElements.get('ziggy-home-card')) customElements.define('ziggy-home-card', ZiggyHomeCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ziggy-home-card', name: 'Ziggy Home', description: 'Helles Home-Dashboard mit echten Entitäten – Räume, Personen, Aktionen, Kamera, Geburtstage, Auto-Timer' });