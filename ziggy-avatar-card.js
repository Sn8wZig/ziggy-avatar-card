/* Ziggy Avatar Card - lokal, ohne externe Abhaengigkeiten */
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

  // Schwebend unten links, unterhalb eines mittig platzierten Buttons, ohne Rahmen und Schatten
  _applyFloat(f) {
    const top = f.top === undefined ? null : String(f.top);
    const width = Number(f.width ?? 240), left = Number(f.left ?? 8), bottom = Number(f.bottom ?? 0);
    const ratio = 338 / 452;
    this.shadowRoot.querySelector('svg').setAttribute('viewBox', '44 38 338 452'); // Leerraum abschneiden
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

  // Grosse Darstellung mit Sprechblase, z. B. fuer ein Vollbild-Popup
  _applyBubble(text) {
    const card = this.shadowRoot.querySelector('.wrap'), svg = card.querySelector('svg');
    svg.setAttribute('viewBox', '44 38 338 452'); // Leerraum abschneiden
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

  // Verhindert, dass sich die Seite hoch- oder runterziehen laesst (nicht im Bearbeitungsmodus und nicht in Dialogen)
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
    // Sprachausgabe (TTS) auf einem Player = sprechen, alles andere = Musik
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
    return from < to ? now >= from && now < to : now >= from || now < to; // auch ueber Mitternacht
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
    const w = k ? Math.sin(Math.PI * (now - k.start) / k.dur) : 0; // weich ein und aus, 0..1..0
    el.lids.forEach((l, i) => {
      let v = this._lid;
      if (q === 'wink' && i === 1) v = Math.max(v, Math.min(w * 1.8, 1));
      if (q === 'grin') v = Math.max(v, w * 0.55);
      if (q === 'skeptic' && i === 0) v = Math.max(v, w * 0.55);
      if (e === 'idle' && this._isTired()) v = Math.max(v, 0.3);
      if (q === 'yawn') v = Math.max(v, Math.min(w * 1.3, 1));
      if (q === 'startle') v = 0;
      if (q === 'wake') { // verschlafen: langsam oeffnen, zweimal blinzeln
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
    // [Hoehe, Neigung]: positive Neigung senkt die Innenseite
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

  // Drehung in 3D: Front dreht weg, links erscheint die Seitenwand mit LED-Ring
  _drawTurn(bob, dt, now, e, k) {
    const el = this._el;
    const forced = this._state(this._config.ring) === 'on';
    const wanted = forced || (k?.type === 'turn' && e === 'idle' && now < k.start + k.dur - 0.9);
    if (wanted && !this._turnStart) this._turnStart = now;
    // gefederte Bewegung mit leichtem Nachschwingen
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

    // Seitenwand perspektivisch: u = Tiefe (0 vorne, 1 hinten), nach hinten niedriger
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

    // Boot-Effekt in Regenbogenfarben: immer eine LED mehr, voll kurz aufblitzen, von vorn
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
    this._next = this._quirk.start + this._quirk.dur + 5; // nicht vom Leerlauf unterbrechen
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

customElements.define('ziggy-avatar-card', ZiggyAvatarCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ziggy-avatar-card', name: 'Ziggy Avatar', description: 'Animierter Avatar mit Reaktionen' });

/* ---------- Ziggy Music Card: Raum-Gruppen, Player und Bibliothek fuers Tablet ---------- */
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

    // Suche öffnen / schließen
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
    // Debounced live search (nach 400 ms)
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
      // Home Assistant media_player/search_media
      const msg = {
        type: 'media_player/search_media',
        entity_id: this._entity(),
        search_query: query,
      };
      // Optional: aktuellen Browse-Pfad als Kontext mitschicken (manche Integrationen unterstützen das)
      const here = this._path[this._path.length - 1];
      if (here) {
        msg.media_content_id = here.media_content_id;
        msg.media_content_type = here.media_content_type;
      }
      const result = await this._hass.callWS(msg);
      if (req !== this._req) return;
      // Ergebnis kann result, result.result oder children enthalten
      const items = result?.result ?? result?.children ?? result?.items ?? (Array.isArray(result) ? result : []);
      this._searchResults = items;
      this._showSearchResults(items);
    } catch (err) {
      if (req === this._req) {
        // Fallback: manche Integrationen unterstützen search_media nicht → Fehlermeldung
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
    if (this._searching) return; // während der Suche nicht überschreiben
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
      if (req !== this._req) return; // veraltete Antwort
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
        // Aus der Suche heraus: bei expandierbaren Items in den normalen Browse-Modus wechseln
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
