/* Ziggy Status Card - helles, professionelles Status Center fuer Tablet
   Enthaelt: Systemstatus, CPU/RAM, Disk/Netz, Laufzeit, Docker, Zigbee,
   Anwesenheit (Menschen-Icons), Energie (kWh/Stunde), Ereignisse. */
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
  const filled = fill ? `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="currentColor">${ZS_ICONS[n]}</svg>` : '';
  if (filled) return filled;
  return `<svg class="ico ${cls}" viewBox="0 0 24 24"><path d="${ZS_ICONS[n] ?? ZS_ICONS.check}"/></svg>`;
};

class ZiggyStatusCard extends HTMLElement {
  setConfig(config) {
    this._config = config || {};
    // Optional: Energie-Sensor (kWh total) fuer das Balkendiagramm
    this._energySensor = config.energy_sensor || 'sensor.system_monitor_energie_gesamt';
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this._build();
  }

  _build() {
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
      :host{display:block;--bg:#eef3f9;--surface:#fff;--surface-2:#f7fafd;
        --line:#dce5f0;--line-2:#e8eef6;--txt:#1a2b3c;--txt-2:#4a5b6e;--dim:#7b8a9c;
        --accent:#2b7fff;--accent-2:#6c5ce7;
        --ok:#12b76a;--ok-bg:#e6f7ef;--ok-line:#b9ead1;
        --warn:#f59e0b;--warn-bg:#fff4e2;--warn-line:#f6dfb8;
        --bad:#ef4444;--bad-bg:#feecec;--bad-line:#f6c9c9;
        --radius:18px;--shadow:0 1px 2px rgba(20,40,70,.04),0 6px 20px rgba(20,40,70,.06);
        --shadow-hover:0 2px 4px rgba(20,40,70,.06),0 12px 32px rgba(20,40,70,.10);
        font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--txt)}
      *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
      .wrap{max-width:1360px;margin:0 auto;display:flex;flex-direction:column;gap:18px}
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

      .energy-wrap{display:flex;flex-direction:column;gap:12px}
      .energy-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
      .energy-head .total{font-size:26px;font-weight:800;font-variant-numeric:tabular-nums;letter-spacing:-.3px}
      .energy-head .total small{font-size:13px;font-weight:700;color:var(--txt-2);margin-left:3px}
      .energy-head .today{font-size:12px;color:var(--dim);font-weight:700;text-transform:uppercase;letter-spacing:.8px}
      .chart{height:170px;border-radius:14px;overflow:hidden;position:relative;
        background:linear-gradient(180deg,#f7fbff,#fafcff);border:1px solid var(--line-2);padding:12px 14px 26px}
      .chart .bars{position:absolute;left:14px;right:14px;top:12px;bottom:26px;
        display:grid;grid-template-columns:repeat(24,1fr);gap:2px;align-items:end}
      .chart .bar{position:relative;border-radius:4px 4px 2px 2px;
        background:linear-gradient(180deg,#2b7fff,#6c5ce7);transition:height .6s cubic-bezier(.3,1.2,.5,1);min-height:3px}
      .chart .bar.peak{background:linear-gradient(180deg,#f59e0b,#f97316)}
      .chart .bar.future{background:#e6eef7}
      .chart .bar:hover{filter:brightness(1.12)}
      .chart .bar:hover::after{content:attr(data-v);position:absolute;bottom:100%;left:50%;
        transform:translate(-50%,-4px);background:#1a2b3c;color:#fff;font-size:10.5px;font-weight:700;
        padding:3px 7px;border-radius:6px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.2)}
      .chart .x-axis{position:absolute;left:14px;right:14px;bottom:6px;height:16px;
        display:grid;grid-template-columns:repeat(24,1fr);gap:2px;font-size:9.5px;color:var(--dim);
        font-weight:700;font-variant-numeric:tabular-nums}
      .chart .x-axis span{text-align:center;white-space:nowrap}
      .chart .x-axis span:nth-child(odd){visibility:hidden}
      .chart .y-grid{position:absolute;left:14px;right:14px;top:12px;bottom:26px;pointer-events:none}
      .chart .y-grid i{position:absolute;left:0;right:0;height:1px;background:#e6eef7}
      .chart .y-grid i:nth-child(1){top:0}
      .chart .y-grid i:nth-child(2){top:33%}
      .chart .y-grid i:nth-child(3){top:66%}
      .chart .y-grid i:nth-child(4){bottom:0}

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

      .footer{text-align:center;font-size:11.5px;color:var(--dim);letter-spacing:1.4px;text-transform:uppercase;padding:8px 0 4px;font-weight:700}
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

      <div class="cols">
        <div class="panel"><h2>${zsIcon('people')} Anwesenheit</h2><div class="people" id="people"></div></div>
        <div class="panel"><h2>${zsIcon('bolt')} Energieverbrauch</h2>
          <div class="energy-wrap">
            <div class="energy-head"><div class="total" id="energyTotal">–<small>kWh</small></div>
              <div class="today">Heute · 24 h</div></div>
            <div class="chart">
              <div class="y-grid"><i></i><i></i><i></i><i></i></div>
              <div class="bars" id="bars"></div>
              <div class="x-axis" id="xaxis"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="panel"><h2>${zsIcon('history')} Ereignisse</h2><div class="events" id="events"></div></div>
      <div class="footer">Ziggy · Systemüberwachung · Lokal · Raspberry Pi 5</div>
    </div>`;

    const q = s => this.shadowRoot.querySelector(s);
    this._el = {
      clock: q('#clock'), date: q('#date'), overall: q('#overall'), overallTitle: q('#overallTitle'),
      overallText: q('#overallText'), overallPills: q('#overallPills'),
      ringBar: q('#ringBar'), ringIcon: q('#ringIcon'),
      cpuMetrics: q('#cpuMetrics'), diskMetrics: q('#diskMetrics'), runtimeMetrics: q('#runtimeMetrics'),
      lastError: q('#lastError'), docker: q('#docker'), batt: q('#batt'), people: q('#people'),
      events: q('#events'), energyTotal: q('#energyTotal'), bars: q('#bars'), xaxis: q('#xaxis'),
    };
    this._tickClock();
    this._clockTimer = setInterval(() => this._tickClock(), 1000);
    this._buildEnergyChart();
  }

  _buildEnergyChart() {
    // X-Achse: 24 Stundenlabels (nur gerade sichtbar)
    this._el.xaxis.innerHTML = [...Array(24)].map((_, i) =>
      `<span>${String(i).padStart(2, '0')}</span>`).join('');
    // Platzhalter-Balken (werden bei echten Daten ueberschrieben)
    this._el.bars.innerHTML = [...Array(24)].map(() => `<div class="bar future" style="height:3px"></div>`).join('');
  }

  _renderEnergy() {
    const s = this._hass?.states?.[this._energySensor];
    const a = s?.attributes ?? {};
    // HA statistics: 'hourly' array mit {start, change} oder daily total
    // Fallback: wenn keine Stundenwerte, aktuellen Tagesverbrauch als Gesamt anzeigen
    const hours = a.hourly ?? a.hourly_energy ?? null;
    const totalKwh = a.total_today ?? (isFinite(Number(s?.state)) ? Number(s.state) : null);
    const nowHour = new Date().getHours();

    this._el.energyTotal.innerHTML = totalKwh !== null
      ? `${totalKwh.toFixed(1)}<small>kWh</small>` : `–<small>kWh</small>`;

    let data;
    if (Array.isArray(hours) && hours.length) {
      // [{start: '...T00:00:00', change: 0.42}, ...] → 24 Werte
      data = Array(24).fill(0);
      for (const h of hours) {
        const d = new Date(h.start ?? h.hour);
        const idx = d.getHours();
        if (idx >= 0 && idx < 24) data[idx] = Number(h.change ?? h.value ?? 0);
      }
    } else {
      // Fallback: keine Stundenwerte → alle Balken leer
      data = Array(24).fill(0);
    }
    const max = Math.max(...data, 0.0001);

    this._el.bars.innerHTML = data.map((v, i) => {
      const isFuture = i > nowHour;
      const cls = isFuture ? 'future' : (v >= max * 0.9 ? 'peak' : '');
      const h = isFuture ? 3 : Math.max(3, (v / max) * 100);
      return `<div class="bar ${cls}" style="height:${h}%" data-v="${v.toFixed(2)} kWh · ${String(i).padStart(2, '0')}:00"></div>`;
    }).join('');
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
    for (const [label, id] of this._docker) {
      const s = this._state(id);
      if (s === 'off') problems.push(`Docker gestoppt: ${label}`);
      else if (s !== 'on') problems.push(`Docker-Status unbekannt: ${label}`);
    }
    for (const id of this._sys) {
      const s = this._state(id);
      if (['unknown', 'unavailable', 'none', ''].includes(s) || s === undefined) problems.push(`${this._name(id)}: nicht erreichbar`);
    }
    const cpu = this._num('sensor.system_monitor_prozessortemperatur');
    if (cpu !== null && cpu >= 80) problems.push(`CPU-Temperatur kritisch: ${cpu} °C`);
    else if (cpu !== null && cpu >= 70) problems.push(`CPU-Temperatur erhöht: ${cpu} °C`);
    for (const [name, bat] of this._batt) {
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
        if (this._state(e) === 'unavailable') problems.push(`${this._name(e)}: nicht erreichbar`);
      }
    }
    return problems;
  }

  _renderAll() {
    this._renderOverall(); this._renderCpu(); this._renderDiskNet(); this._renderRuntime();
    this._renderDocker(); this._renderBatt(); this._renderPeople();
    this._renderEnergy(); this._renderEvents();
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
    // Pills: schnelle Uebersicht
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
    const start = this._num('sensor.system_monitor_betriebszeit');
    let runtime = '–';
    if (start) {
      const sek = Math.max(0, Math.floor(Date.now() / 1000 - start));
      const w = Math.floor(sek / 604800), d = Math.floor((sek % 604800) / 86400);
      const h = Math.floor((sek % 86400) / 3600), m = Math.floor((sek % 3600) / 60);
      runtime = `${w} W · ${d} T · ${h} Std · ${m} Min`;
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