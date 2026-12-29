/* فلك — واجهة التطبيق */
(function () {
  'use strict';
  var E = window.FalakEngine;
  var CITIES = window.FALAK_CITIES;
  var APP = { lang: 'ar', chart: null, chartB: null, tab: 'chart', showAll: false };
  var LS = {
    get: function (k) { try { return JSON.parse(localStorage.getItem('falak.' + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('falak.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  function L() { return window.FALAK_TEXT[APP.lang]; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function signName(i) { return L().signs[((i % 12) + 12) % 12].name; }
  function signGlyph(i) { return L().signs[((i % 12) + 12) % 12].glyph; }
  function planetName(key) { var p = L().planets[key]; return p ? p.name : key; }
  function planetGlyph(key) { var p = L().planets[key]; return p ? p.glyph : ''; }
  function aspectName(k) { var a = L().aspects[k]; return a ? a.name : k; }
  function aspectGlyph(k) { var a = L().aspects[k]; return a ? a.glyph : ''; }
  function houseName(n) { return L().houses[(n - 1 + 12) % 12].name; }
  function phaseName(phase) { var ph = L().phases[phase.index]; return ph ? ph.name : phase.name; }
  function phaseLine(phase) { var ph = L().phases[phase.index]; return ph ? ph.line : ''; }
  function dms(x) {
    x = ((x % 360) + 360) % 360;
    var d = Math.floor(x), m = Math.round((x - d) * 60);
    if (m === 60) { m = 0; d = (d + 1) % 360; }
    return d + '°' + (m < 10 ? '0' : '') + m + '′';
  }
  function posText(lon) { return dms(lon % 30) + ' ' + signName(Math.floor(lon / 30)); }
  function pairText(a, b) {
    var order = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Chiron', 'NorthNode'];
    var ia = order.indexOf(a), ib = order.indexOf(b);
    if (ia < 0 || ib < 0) return null;
    var key = ia <= ib ? a + '|' + b : b + '|' + a;
    var p = L().pairs[key];
    return p || null;
  }
  function tzList() {
    var seen = {}, out = [];
    CITIES.forEach(function (c) { if (!seen[c[4]]) { seen[c[4]] = 1; out.push(c[4]); } });
    ['UTC', 'Africa/Cairo', 'Asia/Baghdad', 'Asia/Riyadh', 'Asia/Dubai', 'Europe/London', 'Europe/Paris', 'America/New_York'].forEach(function (z) { if (!seen[z]) { seen[z] = 1; out.push(z); } });
    return out.sort();
  }
  function cityOptions(q) {
    q = (q || '').trim().toLowerCase();
    var list = CITIES;
    if (q) {
      list = CITIES.filter(function (c) { return c[0].indexOf(q) >= 0 || c[1].toLowerCase().indexOf(q) >= 0 || (c[5] && c[5].indexOf(q) >= 0); });
    }
    return list.slice(0, 40);
  }

  function buildInputFromForm(form) {
    var date = form.date.value, time = form.time.value || '12:00';
    if (!date) return null;
    var dp = date.split('-'), tp = time.split(':');
    var unknown = !!form.unknown.checked;
    if (unknown) { tp = ['12', '00']; }
    var inp = {
      year: +dp[0], month: +dp[1], day: +dp[2],
      hour: +tp[0], minute: +tp[1],
      lat: parseFloat(form.lat.value), lon: parseFloat(form.lon.value),
      tz: form.tz.value || 'Africa/Cairo',
      system: form.system ? form.system.value : 'placidus',
      unknownTime: unknown,
      name: form.name ? (form.name.value || '') : '',
      place: form.placeLabel ? form.placeLabel.value : ''
    };
    if (isNaN(inp.lat) || isNaN(inp.lon)) return null;
    var ov = form.offset ? form.offset.value.trim() : '';
    if (ov !== '' && !isNaN(parseFloat(ov))) {
      var ms = Date.UTC(inp.year, inp.month - 1, inp.day, inp.hour, inp.minute) - parseFloat(ov) * 3600000;
      inp.utcISO = new Date(ms).toISOString();
    }
    return inp;
  }

  function chartSummaryHtml(chart, title) {
    var sun = chart.bodies[0], moon = chart.bodies[1];
    return '<div class="card summary">' +
      '<div class="summary-head"><span class="card-title">' + esc(title) + '</span>' +
      (chart.unknownTime ? '<span class="badge">' + esc(L().ui.unknownBadge) + '</span>' : '') + '</div>' +
      '<div class="summary-grid">' +
      '<div><span class="lbl">' + esc(L().ui.sun) + '</span><b>' + esc(posText(sun.lon)) + '</b></div>' +
      '<div><span class="lbl">' + esc(L().ui.moon) + '</span><b>' + esc(posText(moon.lon)) + '</b></div>' +
      '<div><span class="lbl">' + esc(L().ui.asc) + '</span><b>' + esc(posText(chart.asc)) + '</b></div>' +
      '<div><span class="lbl">' + esc(L().ui.mc) + '</span><b>' + esc(posText(chart.mc)) + '</b></div>' +
      '</div></div>';
  }

  /* ---------- العجلة ---------- */
  function wheelSVG(chart, opts) {
    opts = opts || {};
    var S = 620, c = S / 2;
    var R = { outer: 296, zodiac: 254, inner: 246, planet: 214, aspect: 150, cusp: 246 };
    var asc = chart.asc;
    function pt(lon, r) {
      var a = (180 - (lon - asc)) * Math.PI / 180;
      return [c + r * Math.cos(a), c - r * Math.sin(a)];
    }
    function line(lon, r1, r2, cls, extra) {
      var p1 = pt(lon, r1), p2 = pt(lon, r2);
      return '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" class="' + cls + '"' + (extra || '') + '/>';
    }
    var s = '<svg viewBox="0 0 ' + S + ' ' + S + '" class="wheel" role="img" aria-label="' + esc(opts.label || 'chart wheel') + '">';
    s += '<defs><radialGradient id="skyGrad" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0%" stop-color="#241a4a"/><stop offset="70%" stop-color="#141033"/><stop offset="100%" stop-color="#0a0820"/>' +
      '</radialGradient><radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0%" stop-color="rgba(232,195,122,.18)"/><stop offset="100%" stop-color="rgba(232,195,122,0)"/>' +
      '</radialGradient></defs>';
    s += '<circle cx="' + c + '" cy="' + c + '" r="' + R.outer + '" fill="url(#skyGrad)" stroke="rgba(232,195,122,.45)" stroke-width="1.2"/>';
    s += '<circle cx="' + c + '" cy="' + c + '" r="' + R.zodiac + '" fill="none" stroke="rgba(232,195,122,.35)" stroke-width="1"/>';
    s += '<circle cx="' + c + '" cy="' + c + '" r="' + R.inner + '" fill="none" stroke="rgba(232,195,122,.2)" stroke-width="1"/>';
    s += '<circle cx="' + c + '" cy="' + c + '" r="' + R.aspect + '" fill="url(#coreGrad)" stroke="rgba(232,195,122,.15)"/>';
    // الأبراج
    var elements = ['#ff9d6b', '#9ee493', '#8fd3ff', '#a99cff'];
    for (var i = 0; i < 12; i++) {
      var start = i * 30, end = start + 30;
      s += line(start, R.inner, R.outer, 'zline');
      var mid = start + 15, p = pt(mid, (R.outer + R.zodiac) / 2 + 4);
      var elIdx = Math.floor(i / 3) % 4;
      s += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 7).toFixed(1) + '" class="zglyph" fill="' + elements[(i % 4)] + '" opacity="0.55" text-anchor="middle">' + L().signs[i].glyph + '</text>';
      s += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 6).toFixed(1) + '" class="zglyph" fill="#f6dca8" opacity="0.9" text-anchor="middle">' + L().signs[i].glyph + '</text>';
      for (var d = 0; d < 30; d += 5) {
        s += line(start + d, R.zodiac, R.zodiac - (d % 10 === 0 ? 9 : 5), 'tick');
      }
    }
    // البيوت
    chart.houses.cusps.forEach(function (cusp, idx) {
      var major = idx === 0 || idx === 3 || idx === 6 || idx === 9;
      s += line(cusp, R.aspect, R.inner, major ? 'cusp major' : 'cusp');
      var next = chart.houses.cusps[(idx + 1) % 12];
      var span = E.norm360(next - cusp);
      var mid = cusp + span / 2;
      var hp = pt(mid, R.aspect + 16);
      s += '<text x="' + hp[0].toFixed(1) + '" y="' + (hp[1] + 4).toFixed(1) + '" class="hnum" text-anchor="middle">' + (idx + 1) + '</text>';
    });
    // زوايا العجلة
    var ascP = pt(asc, R.zodiac - 26), mcP = pt(chart.mc, R.zodiac - 26);
    s += line(asc, R.inner, R.outer + 6, 'angline');
    s += line(chart.mc, R.inner, R.outer + 6, 'angline');
    function angPlate(p, txt) {
      return '<rect x="' + (p[0] - 15).toFixed(1) + '" y="' + (p[1] - 9).toFixed(1) + '" width="30" height="17" rx="8" fill="rgba(10,8,30,.92)" stroke="rgba(232,195,122,.55)"/>' +
        '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 4).toFixed(1) + '" class="anglabel" text-anchor="middle">' + txt + '</text>';
    }
    s += angPlate(ascP, 'AC') + angPlate(mcP, 'MC');
    // الزوايا (خطوط)
    var aspectColor = { conjunction: '#e8c37a', opposition: '#ff7b7b', square: '#ff9d6b', trine: '#7fd4ff', sextile: '#8ef0c8', quincunx: 'rgba(200,190,255,.35)', semisextile: 'rgba(200,190,255,.25)', semisquare: 'rgba(255,157,107,.3)', sesquiquadrate: 'rgba(255,123,123,.3)' };
    chart.aspects.forEach(function (a) {
      var A = chart.bodies.find(function (b) { return b.key === a.a; });
      var B = chart.bodies.find(function (b) { return b.key === a.b; });
      if (!A || !B) return;
      var p1 = pt(A.lon, R.aspect), p2 = pt(B.lon, R.aspect);
      var major = E.MAJOR.indexOf(a.aspect) >= 0;
      s += '<line x1="' + p1[0].toFixed(1) + '" y1="' + p1[1].toFixed(1) + '" x2="' + p2[0].toFixed(1) + '" y2="' + p2[1].toFixed(1) + '" stroke="' + aspectColor[a.aspect] + '" stroke-width="' + (major ? 1.3 : 0.7) + '" opacity="' + (major ? 0.85 : 0.45) + '"/>';
    });
    // الكواكب مع تفادي التزاحم
    var pts = chart.bodies.slice().sort(function (a, b) { return E.norm360(a.lon - asc) - E.norm360(b.lon - asc); });
    var lastAngle = null, ring = 0;
    pts.forEach(function (b) {
      var ang = E.norm360(b.lon - asc);
      if (lastAngle !== null && Math.abs(ang - lastAngle) < 7) { ring = (ring + 1) % 3; } else { ring = 0; }
      lastAngle = ang;
      var r = R.planet - ring * 26;
      var p = pt(b.lon, r);
      var lp = pt(b.lon, R.inner - 6);
      s += '<line x1="' + lp[0].toFixed(1) + '" y1="' + lp[1].toFixed(1) + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" class="plead"/>';
      s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="13" class="pdot"/>';
      s += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 5).toFixed(1) + '" class="pglyph" text-anchor="middle">' + esc(b.glyph) + '</text>';
      var dpt = pt(b.lon, r - 20);
      s += '<text x="' + dpt[0].toFixed(1) + '" y="' + (dpt[1] + 3).toFixed(1) + '" class="pdeg" text-anchor="middle">' + Math.floor(b.lon % 30) + '°' + (b.retro ? ' ℞' : '') + '</text>';
    });
    s += '</svg>';
    return s;
  }


  /* ---------- القراءة والتفسير ---------- */
  function chartReading(chart) {
    var l = L(), out = [];
    var sun = chart.bodies[0], moon = chart.bodies[1];
    var ascSign = Math.floor(chart.asc / 30);
    out.push({
      title: l.ui.asc + ' — ' + signName(ascSign),
      text: l.signs[ascSign].name + ': ' + l.signs[ascSign].key + '. ' + (l.planets.Asc.role) + '.'
    });
    chart.bodies.forEach(function (b) {
      out.push({ title: planetName(b.key) + ' — ' + signName(b.sign), text: l.planetInSign[b.key][b.sign] });
    });
    chart.bodies.forEach(function (b) {
      out.push({
        title: planetName(b.key) + ' — ' + houseName(b.house),
        text: l.houses[b.house - 1].name + ': ' + l.houses[b.house - 1].field + '. ' + (l.planetInHouse[b.key] || '')
      });
    });
    chart.aspects.slice(0, 14).forEach(function (a) {
      var pt = pairText(a.a, a.b);
      out.push({
        title: planetName(a.a) + ' ' + aspectGlyph(a.aspect) + ' ' + planetName(a.b) + ' · ' + aspectName(a.aspect) + ' · ' + a.orb + '°',
        text: (pt ? pt + ' ' : '') + l.aspects[a.aspect].flavor
      });
    });
    return out;
  }

  function planetsTableHtml(chart) {
    var l = L();
    var rows = chart.bodies.map(function (b) {
      return '<tr><td class="glyph">' + esc(b.glyph) + '</td><td>' + esc(planetName(b.key)) +
        '</td><td>' + esc(posText(b.lon)) + '</td><td class="num">' + esc(houseName(b.house)) +
        '</td><td class="num">' + (b.retro ? '℞' : '') + '</td></tr>';
    }).join('');
    return '<div class="card"><div class="card-title">' + esc(l.ui.planets) + '</div>' +
      '<table class="tbl"><thead><tr><th></th><th>' + esc(l.ui.planet) + '</th><th>' + esc(l.ui.sign) +
      '</th><th>' + esc(l.ui.house) + '</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function housesTableHtml(chart) {
    var l = L();
    var rows = chart.houses.cusps.map(function (c, i) {
      return '<tr><td class="num">' + (i + 1) + '</td><td>' + esc(posText(c)) + '</td><td class="muted">' + esc(l.houses[i].field) + '</td></tr>';
    }).join('');
    var h = chart.houses;
    var note = '';
    if (h.approximate) {
      note = '<p class="muted small" style="margin:8px 0 0">' + esc(h.approxReason === 'polar' ? l.ui.houseApproxPolar : l.ui.houseApproxNum) + '</p>';
    }
    return '<div class="card"><div class="card-title">' + esc(l.ui.housesTitle) + (h.exact ? '' : ' · ' + esc(l.ui.approx)) +
      (h.approximate ? ' · ' + esc(l.ui.equalFromAsc) : '') +
      '</div>' + note + '<table class="tbl"><thead><tr><th>#</th><th>' + esc(l.ui.houseCusp) + '</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function aspectsTableHtml(aspects, limit, explain) {
    var l = L();
    if (!aspects.length) return '<p class="muted">' + esc(l.ui.emptyList) + '</p>';
    var rows = aspects.slice(0, limit || 40).map(function (a) {
      var color = { conjunction: 'gold', opposition: 'red', square: 'orange', trine: 'blue', sextile: 'teal' }[a.aspect] || 'muted';
      var extra = '';
      if (explain) {
        var pt = pairText(a.a, a.b);
        var txt = (pt ? pt + ' ' : '') + (l.aspects[a.aspect] ? l.aspects[a.aspect].flavor : '');
        extra = '<tr class="expl"><td colspan="4">' + esc(txt) + '</td></tr>';
      }
      return '<tr><td>' + esc(planetName(a.a)) + '</td><td class="asp ' + color + '">' + esc(aspectGlyph(a.aspect)) + ' ' + esc(aspectName(a.aspect)) +
        '</td><td>' + esc(planetName(a.b)) + '</td><td class="num">' + a.orb + '°</td></tr>' + extra;
    }).join('');
    return '<table class="tbl"><thead><tr><th></th><th>' + esc(l.ui.aspects) + '</th><th></th><th>' + esc(l.ui.orb) + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  function readingHtml(blocks, openFirst) {
    return '<div class="acc">' + blocks.map(function (b, i) {
      return '<details' + (i === 0 && openFirst ? ' open' : '') + '><summary>' + esc(b.title) + '</summary><p>' + esc(b.text) + '</p></details>';
    }).join('') + '</div>';
  }

  /* ---------- شاشة الخريطة ---------- */
  function formHtml(prefix, values) {
    var l = L();
    values = values || {};
    var curTz = values.tz || 'Africa/Cairo';
    var tzs = tzList().map(function (z) {
      return '<option value="' + esc(z) + '"' + (curTz === z ? ' selected' : '') + '>' + esc(z) + '</option>';
    }).join('');
    var cities = cityOptions('').map(function (c) {
      return '<button type="button" class="city-item" data-lat="' + c[2] + '" data-lon="' + c[3] + '" data-tz="' + c[4] + '" data-name="' + esc(c[0]) + '">' +
        esc(APP.lang === 'en' ? c[1] : c[0]) + ' <span class="muted">' + esc(APP.lang === 'en' ? '' : c[5]) + '</span></button>';
    }).join('');
    return '<form class="card form" id="' + prefix + 'Form" autocomplete="off">' +
      '<div class="row"><label>' + esc(l.ui.name) + '<input name="name" type="text" value="' + esc(values.name || '') + '" placeholder="' + esc(l.ui.name) + '"></label></div>' +
      '<div class="row two"><label>' + esc(l.ui.birthDate) + '<input name="date" type="date" required value="' + esc(values.date || '') + '"></label>' +
      '<label>' + esc(l.ui.birthTime) + '<input name="time" type="time" value="' + esc(values.time || '') + '"></label></div>' +
      '<label class="check"><input name="unknown" type="checkbox"' + (values.unknown ? ' checked' : '') + '> ' + esc(l.ui.unknownTime) + '</label>' +
      '<p class="hint">' + esc(l.ui.unknownTimeHint) + '</p>' +
      '<div class="row"><label>' + esc(l.ui.place) + '<input name="citySearch" type="search" placeholder="' + esc(l.ui.searchCity) + '"></label>' +
      '<div class="city-list" id="' + prefix + 'Cities">' + cities + '</div></div>' +
      '<div class="row two"><label>' + esc(l.ui.lat) + '<input name="lat" type="number" step="0.0001" value="' + esc(values.lat != null ? values.lat : 30.0444) + '" required></label>' +
      '<label>' + esc(l.ui.lon) + '<input name="lon" type="number" step="0.0001" value="' + esc(values.lon != null ? values.lon : 31.2357) + '" required></label></div>' +
      '<div class="row two"><label>' + esc(l.ui.tz) + '<select name="tz">' + tzs + '</select></label>' +
      '<label>' + esc(l.ui.houseSystem) + '<select name="system"><option value="placidus">' + esc(l.ui.placidus) + '</option><option value="whole">' + esc(l.ui.whole) + '</option></select></label></div>' +
      '<p class="hint">' + esc(l.ui.dstAuto) + '</p>' +
      '<div class="row"><label>' + esc(l.ui.offsetOverride) + '<input name="offset" type="number" step="0.5" placeholder="auto"></label></div>' +
      '<button class="btn primary" type="submit">' + esc(l.ui.calc) + '</button>' +
      '</form>';
  }

  function chartScreen() {
    var l = L();
    var chart = APP.chart;
    if (!chart) {
      return '<h2 class="screen-title">' + esc(l.ui.chartTitle) + '</h2><p class="muted">' + esc(l.ui.noChart) + '</p>' + formHtml('chart');
    }
    var blocks = chartReading(chart);
    return chartSummaryHtml(chart, (chart.input.name || l.ui.chartTitle)) +
      '<div class="card wheel-card">' + wheelSVG(chart, { label: l.ui.chartTitle }) + '</div>' +
      planetsTableHtml(chart) + housesTableHtml(chart) +
      '<div class="card"><div class="card-title">' + esc(l.ui.aspects) + ' <span class="muted small">' + esc(l.ui.aspectsHint) + '</span></div>' + aspectsTableHtml(chart.aspects, 24) + '</div>' +
      '<div class="card"><div class="card-title">' + esc(l.ui.report) + '</div>' + readingHtml(blocks, true) + '</div>' +
      '<button class="btn ghost" id="editChart" type="button">' + esc(l.ui.recalc) + '</button>';
  }

  window.FalakApp = window.FalakApp || {};
  window.FalakApp.chartReading = chartReading;
  window.FalakApp.formHtml = formHtml;
  window.FalakApp.aspectsTableHtml = aspectsTableHtml;
  window.FalakApp.readingHtml = readingHtml;
  window.FalakApp.planetsTableHtml = planetsTableHtml;
  window.FalakApp.housesTableHtml = housesTableHtml;
  window.FalakApp.chartScreen = chartScreen;
  window.FalakApp.pairText = pairText;
  window.FalakApp.posText = posText;
  window.FalakApp.signName = signName;
  window.FalakApp.planetName = planetName;
  window.FalakApp.houseName = houseName;
  window.FalakApp.dms = dms;

  /* ---------- شاشة النهاردة ---------- */
  function todayScreen() {
    var l = L();
    if (!APP.chart) {
      return '<h2 class="screen-title">' + esc(l.ui.todayTitle) + '</h2><p class="muted">' + esc(l.ui.noChart) + '</p>';
    }
    var now = new Date();
    var t = E.transits(APP.chart, now);
    var moon = t.bodies[1];
    var phase = E.moonPhase(t.bodies[0].lon, moon.lon);
    var moonAspects = t.aspects.filter(function (a) { return a.transiting === 'Moon'; }).slice(0, 8);
    var otherAspects = t.aspects.filter(function (a) { return a.transiting !== 'Moon'; }).slice(0, 12);
    var upcoming = E.upcomingTransits(APP.chart, now, 60);
    var moonHouse = E.houseOf(moon.lon, APP.chart.houses.cusps);
    var dm = dailyMessage(APP.chart);
    var html = '<h2 class="screen-title">' + esc(l.ui.todayTitle) + '</h2>' + cosmosCard() +
      '<div class="card daily"><div class="card-title">' + esc(l.ui.dailyTitle) + '</div>' +
      dm.lines.map(function (x) { return '<p class="daily-line">' + esc(x) + '</p>'; }).join('') +
      '<p class="daily-line moonline">' + esc(dm.moonLine) + '</p>' +
      '<p class="daily-close">' + esc(dm.close) + '</p>' +
      '<p class="note">' + esc(l.ui.dailyNote) + '</p></div>';
    html += '<div class="card moon-card"><div class="card-title">' + esc(l.ui.moonToday) + '</div>' +
      '<div class="moon-line"><span class="big">☽</span><b>' + esc(l.ui.moonIn + ' ' + signName(moon.sign)) + '</b>' +
      '<span class="muted">' + esc(posText(moon.lon)) + ' · ' + esc(l.ui.moonHouse + ' ' + moonHouse) + '</span></div>' +
      '<div class="moon-line"><span class="pill">' + esc(phaseName(phase)) + '</span><span class="muted">' + phase.illum + '% · ' + esc(phaseLine(phase)) + '</span></div>' +
      (moonAspects.length ? '<div class="mini-list">' + moonAspects.map(function (a) {
        return '<span class="chip">' + esc(planetGlyph(a.transiting)) + ' ' + esc(aspectGlyph(a.aspect)) + ' ' + esc(planetName(a.natal)) + ' <i>' + a.orb + '°</i></span>';
      }).join('') + '</div>' : '') +
      '</div>';
    html += '<div class="card"><div class="card-title">' + esc(l.ui.transitsTitle) + '</div>' + aspectsTableHtml(otherAspects.map(function (a) {
      return { a: a.transiting, b: a.natal, aspect: a.aspect, orb: a.orb };
    }), 14) + '</div>';
    // الزوايا القادمة مجمعة بالشهر
    var groups = {};
    upcoming.forEach(function (u) {
      var k = u.date.getFullYear() + '-' + (u.date.getMonth() + 1);
      (groups[k] = groups[k] || []).push(u);
    });
    var upHtml = Object.keys(groups).sort().map(function (k) {
      var d = new Date(+k.split('-')[0], +k.split('-')[1] - 1, 1);
      var label = d.toLocaleDateString(APP.lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'long', year: 'numeric' });
      var rows = groups[k].slice(0, 14).map(function (u) {
        var day = u.date.toLocaleDateString(APP.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short' });
        return '<li><span class="date">' + esc(day) + '</span>' + esc(planetName(u.body)) + ' ' + esc(aspectGlyph(u.aspect)) + ' ' + esc(planetName(u.natal)) + ' <span class="muted">(' + esc(aspectName(u.aspect)) + ')</span></li>';
      }).join('');
      return '<div class="month-block"><h4>' + esc(label) + '</h4><ul class="ev">' + rows + '</ul></div>';
    }).join('');
    html += '<div class="card"><div class="card-title">' + esc(l.ui.upcoming) + '</div>' + (upHtml || '<p class="muted">' + esc(l.ui.emptyList) + '</p>') + '</div>';
    return html;
  }



  /* ---------- مرآتي: رسالة اليوم ---------- */
  function dailyMessage(chart) {
    var l = L(), now = new Date();
    var t = E.transits(chart, now);
    var weights = { Jupiter: 1.4, Saturn: 1.3, Pluto: 1.2, Venus: 1.2, Mars: 1.1, Neptune: 1.0, Uranus: 0.9, Sun: 0.9, NorthNode: 0.85, Mercury: 0.8, Chiron: 0.7 };
    var scored = t.aspects.filter(function (a) { return a.transiting !== 'Moon'; }).map(function (a) {
      var w = (weights[a.transiting] || 0.5) * Math.max(0, 1 - a.orb / 8);
      return { a: a, w: w };
    }).sort(function (x, y) { return y.w - x.w; });
    var picked = [], seen = {};
    scored.forEach(function (s) {
      if (seen[s.a.transiting] || picked.length >= 3) return;
      seen[s.a.transiting] = 1;
      picked.push(s.a);
    });
    var dayIdx = Math.floor(now.getTime() / 86400000);
    var hardAspects = ['square', 'opposition', 'quincunx', 'semisquare', 'sesquiquadrate'];
    var lines = picked.map(function (a, i) {
      var family = hardAspects.indexOf(a.aspect) >= 0 ? 'hard' : 'easy';
      var bank = (l.daily[family] || {})[a.transiting] || (l.daily.easy.Sun);
      var variants = bank || [];
      var txt = variants[(dayIdx + i) % variants.length] || '';
      var target = (l.possessive || {})[a.natal] || planetName(a.natal);
      return txt.replace('{t}', target);
    });
    var moon = t.bodies[1];
    var moonHouse = E.houseOf(moon.lon, chart.houses.cusps);
    var phase = E.moonPhase(t.bodies[0].lon, moon.lon);
    var moonLine = (APP.lang === 'ar'
      ? 'القمر النهاردة في ' + signName(moon.sign) + '، وبيعدّي بيتك ' + moonHouse + ' — ' + l.houses[moonHouse - 1].field + '. وطوره ' + phaseName(phase) + '.'
      : 'The Moon is in ' + signName(moon.sign) + ', crossing your house ' + moonHouse + ' — ' + l.houses[moonHouse - 1].field + '. Phase: ' + phaseName(phase) + '.');
    var close = l.daily.close[dayIdx % l.daily.close.length];
    return { lines: lines, moonLine: moonLine, close: close };
  }


  /* ---------- الكون النهاردة ---------- */
  function cosmosCard() {
    var l = L(), now = new Date();
    var sc = E.skyChanges(now);
    var rows = [];
    sc.ingress.forEach(function (i) { rows.push('<li><span class="who">' + esc(l.ui.ingress) + '</span>' + esc(planetName(i.body)) + ' → ' + esc(signName(i.to)) + '</li>'); });
    sc.retroStart.forEach(function (b) { rows.push('<li><span class="who">' + esc(l.ui.retroStart) + '</span>' + esc(planetName(b)) + '</li>'); });
    sc.retroEnd.forEach(function (b) { rows.push('<li><span class="who">' + esc(l.ui.retroEnd) + '</span>' + esc(planetName(b)) + '</li>'); });
    sc.exact.forEach(function (x) { rows.push('<li><span class="who">' + esc(l.ui.exactToday) + '</span>' + esc(planetName(x.a)) + ' ' + esc(aspectGlyph(x.aspect)) + ' ' + esc(planetName(x.b)) + ' <span class="muted">' + x.orb + '°</span></li>'); });
    if (sc.phaseChange) rows.push('<li><span class="who">' + esc(l.ui.phaseChange) + '</span>' + esc(phaseName(sc.phaseChange)) + '</li>');
    var html = '<div class="card cosmos"><div class="card-title">' + esc(l.ui.cosmosTitle) + '</div>' +
      '<p class="muted small">' + esc(l.ui.cosmosNote) + '</p>' +
      (rows.length ? '<ul class="ev">' + rows.slice(0, 8).join('') + '</ul>' : '<p class="muted">' + esc(l.ui.noSkyChange) + '</p>');

    // قراءة قصيرة + نصايح من ترانزيت خريطتها
    if (APP.chart) {
      var t = E.transits(APP.chart, now);
      function topFor(keys) {
        return t.aspects.filter(function (a) { return keys.indexOf(a.natal) >= 0 && a.transiting !== 'Moon'; })
          .sort(function (x, y) { return x.orb - y.orb; })[0];
      }
      var heart = topFor(['Venus', 'Moon', 'Asc']);
      var work = topFor(['MC', 'Saturn', 'Mars', 'Sun']);
      var rest = topFor(['Moon', 'Neptune', 'Asc']);
      var readRows = [];
      if (heart) readRows.push('<li><span class="who">' + esc(l.ui.heart) + '</span>' + esc(pairText(heart.transiting, heart.natal) || '') + '</li>');
      if (work) readRows.push('<li><span class="who">' + esc(l.ui.work) + '</span>' + esc(pairText(work.transiting, work.natal) || '') + '</li>');
      if (rest) readRows.push('<li><span class="who">' + esc(l.ui.rest) + '</span>' + esc(pairText(rest.transiting, rest.natal) || '') + '</li>');
      if (readRows.length) html += '<div class="card-title sub2">' + esc(l.ui.shortRead) + '</div><ul class="ev">' + readRows.join('') + '</ul>';

      var weights = { Jupiter: 1.4, Saturn: 1.3, Pluto: 1.2, Venus: 1.2, Mars: 1.1, Neptune: 1.0, Uranus: 0.9, Sun: 0.9, NorthNode: 0.85, Mercury: 0.8, Chiron: 0.7 };
      var ranked = t.aspects.filter(function (a) { return a.transiting !== 'Moon'; })
        .map(function (a) { return { a: a, w: (weights[a.transiting] || 0.5) * Math.max(0, 1 - a.orb / 8) }; })
        .sort(function (x, y) { return y.w - x.w; });
      var seen = {}, tips = [];
      ranked.forEach(function (s) {
        if (tips.length >= 3 || seen[s.a.transiting]) return;
        seen[s.a.transiting] = 1;
        var tip = (l.tips || {})[s.a.transiting];
        if (tip) tips.push(tip);
      });
      if (tips.length) {
        html += '<div class="card-title sub2">' + esc(l.ui.tipsTitle) + '</div>' +
          '<ul class="ev tips">' + tips.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<p class="note">' + esc(l.ui.tipsNote) + '</p>';
      }
    }
    return html + '</div>';
  }

  /* ---------- شاشة المرصد ---------- */
  function obsScreen() {
    var l = L(), now = new Date();
    function fmt(d) { return d.toLocaleDateString(APP.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
    function fmtTime(d) { return d.toLocaleTimeString(APP.lang === 'ar' ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' }); }
    var html = '<h2 class="screen-title">' + esc(l.ui.obsTitle) + '</h2>' +
      '<div class="card"><p class="muted small">' + esc(l.ui.obsNote) + '</p></div>';

    var quarters = E.moonQuarters(now, 4);
    html += '<div class="card"><div class="card-title">' + esc(l.ui.moonQuarters) + '</div><ul class="ev">' +
      quarters.map(function (q) {
        return '<li><span class="date">' + esc(fmt(q.date)) + '</span><span class="who">' + esc(l.ui.quarterNames[q.quarter]) + '</span>' +
          '<span class="muted">' + esc(fmtTime(q.date)) + '</span></li>';
      }).join('') + '</ul></div>';

    var seasons = E.nextSeasons(now, 4);
    html += '<div class="card"><div class="card-title">' + esc(l.ui.seasons) + '</div><ul class="ev">' +
      seasons.map(function (s) {
        return '<li><span class="date">' + esc(fmt(s.date)) + '</span>' + esc(l.ui.seasonNames[s.key] || s.key) + '</li>';
      }).join('') + '</ul></div>';

    var retroNow = E.currentRetro(now);
    var wins = E.retroWindows(now, 210);
    html += '<div class="card"><div class="card-title">' + esc(l.ui.retroTitle) + '</div>' +
      '<div class="moon-line"><span class="pill">' + esc(l.ui.retroNow) + '</span>' +
      (retroNow.length ? '<b>' + retroNow.map(planetName).join(' · ') + '</b>' : '<span class="muted">' + esc(l.ui.retroNone) + '</span>') + '</div>' +
      '<div class="card-title sub2">' + esc(l.ui.retroNext) + '</div><ul class="ev">' +
      wins.slice(0, 8).map(function (w) {
        return '<li><span class="date">' + esc(fmt(w.start)) + '</span>' + esc(planetName(w.body)) +
          ' <span class="muted">' + (w.end ? '→ ' + esc(fmt(w.end)) : (w.start <= now ? esc(l.ui.nowRunning) : '')) + '</span></li>';
      }).join('') + '</ul></div>';

    var conj = E.conjunctions(now, 90, 3);
    html += '<div class="card"><div class="card-title">' + esc(l.ui.conjTitle) + ' <span class="muted small">' + esc(l.ui.conjHint) + '</span></div>' +
      (conj.length ? '<ul class="ev">' + conj.slice(0, 10).map(function (c) {
        return '<li><span class="date">' + esc(fmt(c.date)) + '</span>' + esc(planetName(c.a)) + ' ☌ ' + esc(planetName(c.b)) +
          ' <span class="muted">' + c.orb + '°</span></li>';
      }).join('') + '</ul>' : '<p class="muted">' + esc(l.ui.emptyList) + '</p>') + '</div>';

    var ecl = E.eclipses(now, 2);
    html += '<div class="card"><div class="card-title">' + esc(l.ui.eclipseTitle) + '</div><ul class="ev">' +
      ecl.map(function (e) {
        return '<li><span class="date">' + esc(fmt(e.date)) + '</span>' + esc(l.ui.eclipseKinds[e.kind]) + ' ' +
          esc(l.ui.eclipseTypes[e.type] || e.type) + '</li>';
      }).join('') + '</ul></div>';
    return html;
  }

  /* ---------- شاشة التوافق ---------- */
  function synReading(a, b, syn, comp, relType, concern) {
    var l = L(), out = [];
    var aSun = a.bodies[0], aMoon = a.bodies[1], bSun = b.bodies[0], bMoon = b.bodies[1];
    out.push({
      title: l.ui.synScore + ': ' + syn.score,
      text: (APP.lang === 'ar'
        ? 'شمسك في ' + signName(aSun.sign) + ' وقمرك في ' + signName(aMoon.sign) + '، وهو شمسه في ' + signName(bSun.sign) + ' وقمره في ' + signName(bMoon.sign) + '. '
        : 'Your Sun in ' + signName(aSun.sign) + ' and Moon in ' + signName(aMoon.sign) + '; his Sun in ' + signName(bSun.sign) + ' and Moon in ' + signName(bMoon.sign) + '. ') +
      (APP.lang === 'ar' ? 'المؤشر ده مجرد قراءة أولى للانسجام، والزوايا اللي تحت هي الحكاية الحقيقية.' : 'This index is only a first glance; the aspects below are the real story.')
    });
    var priority = ['Sun', 'Moon', 'Venus', 'Mars', 'Saturn', 'Pluto', 'Jupiter', 'NorthNode', 'Mercury', 'Uranus', 'Neptune', 'Chiron'];
    var scored = syn.aspects.slice().sort(function (x, y) {
      var px = Math.min(priority.indexOf(x.a), priority.indexOf(x.b)), py = Math.min(priority.indexOf(y.a), priority.indexOf(y.b));
      return (px - py) || (x.orb - y.orb);
    });
    var seen = {}, picked = [];
    scored.forEach(function (s) {
      var k = s.a + '|' + s.b;
      if (seen[k] || picked.length >= 6) return;
      seen[k] = 1; picked.push(s);
    });
    picked.forEach(function (s) {
      var pt = pairText(s.a, s.b);
      out.push({
        title: planetName(s.a) + ' ' + aspectGlyph(s.aspect) + ' ' + planetName(s.b) + ' · ' + aspectName(s.aspect) + ' · ' + s.orb + '°',
        text: (pt ? pt + ' ' : '') + l.aspects[s.aspect].flavor
      });
    });
    var compSun = comp.bodies[0];
    out.push({
      title: l.ui.composite + ' — ' + signName(compSun.sign),
      text: l.planetInSign.Sun[compSun.sign] + ' ' + (l.houses[compSun.house - 1].name + ': ' + l.houses[compSun.house - 1].field + '.')
    });
    if (concern) {
      var filters = {
        0: ['Sun', 'Moon', 'Venus', 'Mars'],
        1: ['Moon', 'Venus', 'Pluto', 'Neptune'],
        2: ['Saturn', 'Jupiter', 'NorthNode', 'Sun'],
        3: ['Mars', 'Saturn', 'Pluto', 'Uranus'],
        4: ['Sun', 'Moon', 'Venus', 'Saturn']
      }[concern] || [];
      var related = syn.aspects.filter(function (s) { return filters.indexOf(s.a) >= 0 || filters.indexOf(s.b) >= 0; }).slice(0, 4);
      if (related.length) {
        out.push({
          title: l.ui.concern + ': ' + l.relation.concerns[concern],
          text: related.map(function (s) {
            var pt = pairText(s.a, s.b);
            return planetName(s.a) + ' ' + aspectGlyph(s.aspect) + ' ' + planetName(s.b) + ': ' + (pt || '') + ' ' + l.aspects[s.aspect].flavor;
          }).join(' ')
        });
      }
    }
    out.push({
      title: APP.lang === 'ar' ? 'خلاصة' : 'In short',
      text: APP.lang === 'ar'
        ? 'الفلك بيوصف طبيعة العلاقة ونقاط القوة والاحتكاك، ومش بيقرر مصير. اللي بيبني العلاقة هو الكلام الصادق والحدود الواضحة.'
        : 'Astrology describes the texture of a relationship, its strengths and friction. It does not decide the outcome; honest words and clear boundaries do.'
    });
    return out;
  }


  /* ---------- النسبة والقصص والتوقع ---------- */
  function pickScenarios(syn) {
    var w = {};
    function add(k, v) { w[k] = (w[k] || 0) + v; }
    syn.aspects.forEach(function (s) {
      var has = function (p) { return s.a === p || s.b === p; };
      var close = Math.max(0, 1 - s.orb / 8);
      var hard = ['square', 'opposition', 'quincunx', 'semisquare', 'sesquiquadrate'].indexOf(s.aspect) >= 0;
      if (has('Venus') && has('Saturn')) add('venus_saturn', close * (hard ? 1.1 : 0.8));
      if (has('Venus') && has('Mars')) add('venus_mars', close * 1.2);
      if (has('Neptune') && (has('Venus') || has('Moon') || has('Sun'))) add('neptune', close);
      if (has('Uranus')) add('uranus', close * 0.8);
      if (has('NorthNode') && (has('Sun') || has('Moon') || has('Venus'))) add('node', close * 1.1);
      if (has('Pluto')) add('pluto', close * 0.9);
      if (has('Moon') && (has('Sun') || has('Venus'))) add('moon', close * 1.0);
    });
    return Object.keys(w).sort(function (a, b) { return w[b] - w[a]; }).slice(0, 3).map(function (k) {
      var found = L().scenarios.filter(function (x) { return x.key === k; })[0];
      return { title: found.title, text: found.text };
    });
  }

  function scenarios() { return pickScenarios(E.synastry(APP.chart, APP.chartB)); }

  function keyTargets(chart) {
    return [
      { key: 'Sun', lon: chart.bodies[0].lon }, { key: 'Moon', lon: chart.bodies[1].lon },
      { key: 'Venus', lon: chart.bodies[3].lon }, { key: 'Mars', lon: chart.bodies[4].lon },
      { key: 'Saturn', lon: chart.bodies[6].lon }, { key: 'NorthNode', lon: chart.bodies[11].lon },
      { key: 'Asc', lon: chart.asc }, { key: 'MC', lon: chart.mc }
    ];
  }

  function forecastCard() {
    var l = L(), now = new Date();
    var slow = ['Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Chiron', 'NorthNode', 'Mars'];
    var A = E.upcomingTransits(APP.chart, now, 365, { step: 2, bodies: slow, targets: keyTargets(APP.chart) })
      .map(function (x) { x.who = 'A'; return x; });
    var B = E.upcomingTransits(APP.chartB, now, 365, { step: 2, bodies: slow, targets: keyTargets(APP.chartB) })
      .map(function (x) { x.who = 'B'; return x; });
    var all = A.concat(B).sort(function (x, y) { return x.date - y.date; });
    var groups = {};
    all.forEach(function (u) {
      var k = u.date.getFullYear() + '-' + (u.date.getMonth() + 1);
      (groups[k] = groups[k] || []).push(u);
    });
    var html = '<div class="card"><div class="card-title">' + esc(l.ui.forecast) + '</div>' +
      '<p class="muted small">' + esc(l.ui.forecastExplain) + '</p>';
    var keys = Object.keys(groups).sort();
    if (!keys.length) html += '<p class="muted">' + esc(l.ui.emptyList) + '</p>';
    keys.forEach(function (k) {
      var d = new Date(+k.split('-')[0], +k.split('-')[1] - 1, 1);
      var label = d.toLocaleDateString(APP.lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'long', year: 'numeric' });
      var rows = groups[k].slice(0, 7).map(function (u, idx) {
        var day = u.date.toLocaleDateString(APP.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short' });
        var who = u.who === 'A' ? l.ui.herChart : l.ui.hisChart;
        var pt = pairText(u.body, u.natal);
        return '<li><span class="date">' + esc(day) + '</span><span class="who">' + esc(who) + '</span>' +
          esc(planetName(u.body)) + ' ' + esc(aspectGlyph(u.aspect)) + ' ' + esc(planetName(u.natal)) +
          (pt ? ' <span class="muted">— ' + esc(pt) + '</span>' : '') + '</li>';
      }).join('');
      html += '<div class="month-block"><h4>' + esc(label) + '</h4><ul class="ev">' + rows + '</ul></div>';
    });
    html += '</div>';
    return html;
  }


  var FUTURE_THEME = { Jupiter: 'opening', Saturn: 'commitment', Uranus: 'change', Neptune: 'fog', Pluto: 'transform', NorthNode: 'newrole', Chiron: 'heal' };
  var PERSONAL = ['Sun', 'Moon', 'Venus', 'Mars', 'Asc', 'Saturn', 'NorthNode'];

  function futureStories() {
    var now = new Date(), l = L();
    var slow = ['Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Chiron', 'NorthNode'];
    var A = E.upcomingTransits(APP.chart, now, 730, { step: 3, bodies: slow, targets: keyTargets(APP.chart) });
    var B = E.upcomingTransits(APP.chartB, now, 730, { step: 3, bodies: slow, targets: keyTargets(APP.chartB) });
    A.forEach(function (x) { x.who = 'A'; });
    B.forEach(function (x) { x.who = 'B'; });
    var themes = {};
    A.concat(B).forEach(function (t) {
      if (PERSONAL.indexOf(t.natal) < 0) return;
      var k = FUTURE_THEME[t.body];
      if (!k) return;
      var th = themes[k] || (themes[k] = { key: k, score: 0, hits: [] });
      th.score += (t.natal === 'Sun' || t.natal === 'Moon' || t.natal === 'Venus') ? 1.5 : 1;
      th.hits.push(t);
    });
    var ranked = Object.keys(themes).map(function (k) { return themes[k]; })
      .sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
    return ranked.map(function (th) {
      var found = (l.futureStories || []).filter(function (x) { return x.key === th.key; })[0] || { title: th.key, text: '' };
      var hits = th.hits.sort(function (a, b) { return a.date - b.date; }).slice(0, 3);
      var stations = hits.map(function (t) {
        var d = t.date.toLocaleDateString(APP.lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'long', year: 'numeric' });
        return d + ' — ' + planetName(t.body) + ' ' + aspectGlyph(t.aspect) + ' ' + planetName(t.natal) +
          (t.who === 'A' ? '' : (APP.lang === 'ar' ? ' (خريطته)' : ' (their chart)'));
      }).join(' · ');
      return { title: found.title, text: found.text + ' ' + l.ui.stations + ': ' + stations + '.' };
    });
  }

  function synScreen() {
    var l = L();
    var html = '<h2 class="screen-title">' + esc(l.ui.synTitle) + '</h2>';
    if (!APP.chart) {
      return html + '<p class="muted">' + esc(l.ui.noChart) + '</p>';
    }
    html += '<div class="card"><div class="card-title">' + esc(l.ui.personA) + ' · ' + esc(APP.chart.input.name || l.ui.chartTitle) + '</div>' +
      '<p class="muted">' + esc(posText(APP.chart.bodies[0].lon)) + ' ☉ · ' + esc(posText(APP.chart.bodies[1].lon)) + ' ☽</p></div>';
    html += '<h3 class="sub">' + esc(l.ui.personB) + '</h3>' + formHtml('syn', APP.chartB ? {
      name: APP.chartB.input.name, date: '', lat: APP.chartB.input.lat, lon: APP.chartB.input.lon, tz: APP.chartB.input.tz
    } : {});
    var types = l.relation.types.map(function (t, i) { return '<option value="' + i + '">' + esc(t) + '</option>'; }).join('');
    var concerns = l.relation.concerns.map(function (t, i) { return '<option value="' + i + '">' + esc(t) + '</option>'; }).join('');
    html += '<div class="card form"><div class="row two"><label>' + esc(l.ui.relationType) + '<select id="relType">' + types + '</select></label>' +
      '<label>' + esc(l.ui.concern) + '<select id="relConcern">' + concerns + '</select></label></div></div>';
    if (APP.chartB) {
      html += '<div class="card"><p class="muted small">' + esc(l.ui.synIntro) + '</p></div>';
      var syn = E.synastry(APP.chart, APP.chartB);
      var comp = E.composite(APP.chart, APP.chartB);
      var relType = +(APP.relType || 0), concern = +(APP.concern || 0);
      var sc = E.synastryScore(APP.chart, APP.chartB);
      html += '<div class="card"><div class="card-title">' + esc(l.ui.scoreTitle) + '</div>' +
        '<div class="pct"><b>' + sc.overall.percent + '%</b><div class="score-bar"><span style="width:' + sc.overall.percent + '%"></span></div></div>' +
        '<p class="note">' + esc(l.ui.disclaimerScore) + '</p>' +
        '<div class="card-title sub2">' + esc(l.ui.scoreBreakdown) + '</div>' +
        '<p class="muted small">' + esc(l.ui.scoreWhyExplain) + '</p>' +
        '<div class="cats">' + sc.categories.map(function (c) {
          return '<div class="cat"><span class="cat-lbl">' + esc(l.scoreCats[c.key] || c.key) + '</span>' +
            '<div class="cat-bar"><span style="width:' + c.percent + '%"></span></div><b>' + c.percent + '%</b></div>' +
            '<div class="cat-note">' + esc((l.ui.catExplain || {})[c.key] || '') + '</div>';
        }).join('') + '</div>' +
        '<ul class="why">' + sc.overall.top.map(function (t) {
          var a = t.aspect;
          return '<li>' + esc(planetName(a.a)) + ' ' + esc(aspectGlyph(a.aspect)) + ' ' + esc(planetName(a.b)) +
            ' <span class="muted">(' + esc(aspectName(a.aspect)) + ' · ' + a.orb + '°)</span></li>';
        }).join('') + '</ul></div>';
      html += '<div class="card"><div class="card-title">' + esc(l.ui.crossAspects) + '</div>' +
        aspectsTableHtml(syn.aspects.slice(0, 12), 12, true) + '</div>';
      html += '<div class="card"><div class="card-title">' + esc(l.ui.composite) + '</div>' +
        '<p class="muted small">' + esc(l.ui.compositeHint) + ' ' + esc(l.ui.compositeExplain) + '</p>' +
        '<div class="moon-line"><span class="big">☉</span><b>' + esc(posText(comp.bodies[0].lon)) + '</b>' +
        '<span class="muted">☽ ' + esc(posText(comp.bodies[1].lon)) + ' · AC ' + esc(posText(comp.asc)) + '</span></div>' +
        aspectsTableHtml(comp.aspects.slice(0, 10), 10) + '</div>';
      html += forecastCard();
      html += '<div class="card"><div class="card-title">' + esc(l.ui.futureStories) + '</div>' +
        '<p class="note">' + esc(l.ui.disclaimerScenarios) + '</p>' +
        readingHtml(futureStories(), true) + '</div>';
      html += '<div class="card"><div class="card-title">' + esc(l.ui.scenarios) + '</div>' +
        '<p class="note">' + esc(l.ui.disclaimerScenarios) + '</p>' +
        readingHtml(scenarios(APP.chart, APP.chartB, syn), true) + '</div>';
      html += '<div class="card"><div class="card-title">' + esc(l.ui.report) + '</div>' +
        readingHtml(synReading(APP.chart, APP.chartB, syn, comp, relType, concern), true) + '</div>';
    }
    return html;
  }

  window.FalakApp.todayScreen = todayScreen;
  window.FalakApp.synScreen = synScreen;
  window.FalakApp.synReading = synReading;


  /* ---------- الناس في حياتي ---------- */
  function peopleList() {
    var raw = LS.get('people') || [];
    return raw.map(function (p) {
      try { p.chart = E.chart(p.input); } catch (e) { p.chart = null; }
      return p;
    });
  }
  function savePeople(list) {
    LS.set('people', list.map(function (p) { return { id: p.id, name: p.name, relation: p.relation, input: p.input }; }));
  }

  function personFormHtml(p) {
    var l = L();
    var rels = (l.ui.relations || []).map(function (r) {
      return '<option value="' + esc(r) + '"' + (p && p.relation === r ? ' selected' : '') + '>' + esc(r) + '</option>';
    }).join('');
    var vals = p ? p.input : {};
    return '<form class="card form" id="personForm" autocomplete="off">' +
      '<div class="row two"><label>' + esc(l.ui.personName) + '<input name="name" type="text" value="' + esc(p ? p.name : '') + '" required></label>' +
      '<label>' + esc(l.ui.relation) + '<select name="relation">' + rels + '</select></label></div>' +
      '<div class="row two"><label>' + esc(l.ui.birthDate) + '<input name="date" type="date" required value="' + esc(vals.year ? vals.year + '-' + pad(vals.month) + '-' + pad(vals.day) : '') + '"></label>' +
      '<label>' + esc(l.ui.birthTime) + '<input name="time" type="time" value="' + esc(vals.year ? pad(vals.hour) + ':' + pad(vals.minute) : '') + '"></label></div>' +
      '<label class="check"><input name="unknown" type="checkbox"' + (vals.unknownTime ? ' checked' : '') + '> ' + esc(l.ui.unknownTime) + '</label>' +
      '<div class="row"><label>' + esc(l.ui.place) + '<input name="citySearch" type="search" placeholder="' + esc(l.ui.searchCity) + '"></label>' +
      '<div class="city-list" id="personCities">' + cityOptions('').map(function (c) {
        return '<button type="button" class="city-item" data-lat="' + c[2] + '" data-lon="' + c[3] + '" data-tz="' + c[4] + '">' + esc(APP.lang === 'en' ? c[1] : c[0]) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="row two"><label>' + esc(l.ui.lat) + '<input name="lat" type="number" step="0.0001" value="' + esc(vals.lat != null ? vals.lat : 30.0444) + '" required></label>' +
      '<label>' + esc(l.ui.lon) + '<input name="lon" type="number" step="0.0001" value="' + esc(vals.lon != null ? vals.lon : 31.2357) + '" required></label></div>' +
      '<div class="row"><label>' + esc(l.ui.tz) + '<select name="tz">' + tzList().map(function (z) {
        return '<option value="' + esc(z) + '"' + ((vals.tz || 'Africa/Cairo') === z ? ' selected' : '') + '>' + esc(z) + '</option>';
      }).join('') + '</select></label></div>' +
      '<div class="row two"><button class="btn primary" type="submit">' + esc(l.ui.savePerson) + '</button>' +
      '<button class="btn ghost" type="button" id="cancelPerson">' + esc(l.ui.cancel) + '</button></div>' +
      '</form>';
  }

  function peopleScreen() {
    var l = L();
    if (!APP.chart) {
      return '<h2 class="screen-title">' + esc(l.ui.peopleTitle) + '</h2><p class="muted">' + esc(l.ui.needChartFirst) + '</p>';
    }
    var people = peopleList();
    if (APP.personEditing) {
      var editing = APP.personEditing === 'new' ? null : people.filter(function (p) { return p.id === APP.personEditing; })[0];
      return '<h2 class="screen-title">' + esc(editing ? l.ui.editPerson : l.ui.addPerson) + '</h2>' + personFormHtml(editing);
    }
    if (APP.personId) {
      var p = people.filter(function (x) { return x.id === APP.personId; })[0];
      if (p && p.chart) return personDetailHtml(p);
    }
    var html = '<h2 class="screen-title">' + esc(l.ui.peopleTitle) + '</h2>';
    if (!people.length) {
      html += '<div class="card"><p class="muted">' + esc(l.ui.peopleEmpty) + '</p></div>';
    } else {
      html += people.map(function (p) {
        var sun = p.chart ? posText(p.chart.bodies[0].lon) : '';
        var moon = p.chart ? posText(p.chart.bodies[1].lon) : '';
        var score = p.chart ? E.synastryScore(APP.chart, p.chart).overall.percent : null;
        return '<div class="card person-row"><div class="person-head"><b>' + esc(p.name) + '</b>' +
          '<span class="pill">' + esc(p.relation || '') + '</span>' +
          (score != null ? '<span class="pct-mini">' + score + '%</span>' : '') + '</div>' +
          '<div class="muted small">☉ ' + esc(sun) + ' · ☽ ' + esc(moon) + '</div>' +
          '<div class="person-actions">' +
          '<button class="btn tiny ghost" data-open="' + p.id + '">' + esc(l.ui.openPerson) + '</button>' +
          '<button class="btn tiny ghost" data-edit="' + p.id + '">' + esc(l.ui.editPerson) + '</button>' +
          '<button class="btn tiny ghost" data-del="' + p.id + '">' + esc(l.ui.deletePerson) + '</button>' +
          '</div></div>';
      }).join('');
    }
    html += '<button class="btn primary" id="addPerson" type="button">' + esc(l.ui.addPerson) + '</button>';
    return html;
  }

  function personDetailHtml(p) {
    var l = L(), c = p.chart, mine = APP.chart;
    var sc = E.synastryScore(mine, c);
    var now = new Date();
    var t = E.transits(c, now);
    var weights = { Jupiter: 1.4, Saturn: 1.3, Pluto: 1.2, Venus: 1.2, Mars: 1.1, Neptune: 1.0, Uranus: 0.9, Sun: 0.9, NorthNode: 0.85, Mercury: 0.8, Chiron: 0.7 };
    var top = t.aspects.filter(function (a) { return a.transiting !== 'Moon'; })
      .map(function (a) { return { a: a, w: (weights[a.transiting] || 0.5) * Math.max(0, 1 - a.orb / 8) }; })
      .sort(function (x, y) { return y.w - x.w; });
    var seen = {}, picked = [];
    top.forEach(function (s) { if (seen[s.a.transiting] || picked.length >= 3) return; seen[s.a.transiting] = 1; picked.push(s.a); });
    // تأثير على العلاقة: كوكب عابر بيلامس الاتنين
    var relHits = [];
    t.aspects.forEach(function (a) {
      if (relHits.length >= 3) return;
      var onMe = mine.bodies.filter(function (b) { return b.key === a.natal; })[0];
      if (!onMe) return;
      var same = E.aspectBetween(a.transLon, onMe.lon, 1);
      if (same && ['Sun', 'Moon', 'Venus', 'Mars', 'Asc'].indexOf(a.natal) >= 0) {
        var k = a.transiting + a.natal;
        if (relHits.filter(function (x) { return x.k === k; }).length) return;
        relHits.push({ k: k, text: planetName(a.transiting) + ' ' + aspectGlyph(a.aspect) + ' ' + planetName(a.natal) + ' عند الاتنين' });
      }
    });
    var html = '<h2 class="screen-title">' + esc(p.name) + ' · ' + esc(p.relation || '') + '</h2>' +
      '<div class="summary card"><div class="summary-grid">' +
      '<div><span class="lbl">' + esc(l.ui.sun) + '</span><b>' + esc(posText(c.bodies[0].lon)) + '</b></div>' +
      '<div><span class="lbl">' + esc(l.ui.moon) + '</span><b>' + esc(posText(c.bodies[1].lon)) + '</b></div>' +
      '<div><span class="lbl">' + esc(l.ui.asc) + '</span><b>' + esc(posText(c.asc)) + '</b></div>' +
      '<div><span class="lbl">' + esc(l.ui.scoreTitle) + '</span><b>' + sc.overall.percent + '%</b></div>' +
      '</div></div>' +
      '<div class="card wheel-card">' + wheelSVG(c, { label: l.ui.personChart }) + '</div>' +
      '<div class="card"><div class="card-title">' + esc(l.ui.personToday) + '</div>' +
      (picked.length ? '<ul class="ev">' + picked.map(function (a) {
        var pt = pairText(a.transiting, a.natal);
        return '<li><span class="who">' + esc(planetName(a.transiting)) + ' ' + esc(aspectGlyph(a.aspect)) + '</span>' +
          esc((l.possessive || {})[a.natal] || planetName(a.natal)) + ' <span class="muted">' + a.orb + '°' + (pt ? ' — ' + esc(pt) : '') + '</span></li>';
      }).join('') + '</ul>' : '<p class="muted">' + esc(l.ui.emptyList) + '</p>') + '</div>' +
      '<div class="card"><div class="card-title">' + esc(l.ui.personRelation) + '</div>' +
      (relHits.length ? '<ul class="ev">' + relHits.map(function (r) { return '<li>' + esc(r.text) + '</li>'; }).join('') + '</ul>' : '<p class="muted">' + esc(l.ui.emptyList) + '</p>') + '</div>' +
      '<div class="card"><div class="card-title">' + esc(l.ui.personSyn) + '</div>' +
      aspectsTableHtml(E.synastry(mine, c).aspects.slice(0, 8), 8, true) + '</div>' +
      '<button class="btn ghost" id="backPeople" type="button">' + esc(l.ui.backToList) + '</button>';
    return html;
  }

  /* ---------- شاشة المعاني ---------- */
  function learnScreen() {
    var l = L();
    var html = '<h2 class="screen-title">' + esc(l.ui.learnTitle) + '</h2><p class="muted">' + esc(l.ui.learnHint) + '</p>';
    html += '<div class="card"><div class="card-title">' + esc(l.ui.planets) + '</div><div class="acc">' +
      E.BODIES.map(function (b) {
        return '<details><summary>' + esc(b.glyph) + ' ' + esc(planetName(b.key)) + '</summary><p>' +
          esc((l.planets[b.key] || {}).role || '') + '</p></details>';
      }).join('') + '</div></div>';
    html += '<div class="card"><div class="card-title">' + esc(l.ui.sign) + '</div><div class="acc">' +
      l.signs.map(function (s, i) {
        return '<details><summary>' + esc(s.glyph) + ' ' + esc(s.name) + ' <span class="muted small">' + esc(s.element + ' · ' + s.mode) + '</span></summary>' +
          '<p>' + esc(s.key) + ' · ' + esc(s.ruler) + '</p><p>' + esc(l.planetInSign.Sun[i]) + '</p></details>';
      }).join('') + '</div></div>';
    html += '<div class="card"><div class="card-title">' + esc(l.ui.aspects) + '</div><div class="acc">' +
      E.ASPECTS.map(function (a) {
        var info = l.aspects[a.key];
        return '<details><summary>' + esc(info.glyph) + ' ' + esc(info.name) + ' <span class="muted small">' + a.angle + '°</span></summary><p>' + esc(info.flavor) + '</p></details>';
      }).join('') + '</div></div>';
    html += '<div class="card"><div class="card-title">' + esc(l.ui.housesTitle) + '</div><div class="acc">' +
      l.houses.map(function (h) { return '<details><summary>' + esc(h.name) + '</summary><p>' + esc(h.field) + '</p></details>'; }).join('') +
      '</div></div>';
    return html;
  }

  var THEMES = [
    { key: 'night', dot: 'linear-gradient(135deg,#241a52,#e8c37a)' },
    { key: 'sky', dot: 'linear-gradient(135deg,#0c3a5c,#7fd4ff)' },
    { key: 'gold', dot: 'linear-gradient(135deg,#2c2415,#d9a94e)' },
    { key: 'rose', dot: 'linear-gradient(135deg,#3a1730,#e8a0b8)' },
    { key: 'emerald', dot: 'linear-gradient(135deg,#0b3a2c,#7fe3b0)' },
    { key: 'day', dot: 'linear-gradient(135deg,#f2e9d8,#a9791f)' }
  ];
  function applyTheme(key) {
    APP.theme = key || 'night';
    document.documentElement.setAttribute('data-theme', APP.theme);
    LS.set('theme', APP.theme);
  }

  function aboutScreen() {
    var l = L();
    var themeBtns = THEMES.map(function (t) {
      return '<button type="button" class="theme-btn' + (APP.theme === t.key ? ' on' : '') + '" data-theme-key="' + t.key + '">' +
        '<span class="theme-dot" style="background:' + t.dot + '"></span>' + esc((l.ui.themeNames || {})[t.key] || t.key) + '</button>';
    }).join('');
    return '<h2 class="screen-title">' + esc(l.ui.aboutTitle) + '</h2>' +
      '<div class="card"><div class="card-title">' + esc(l.ui.theme) + '</div>' +
      '<p class="muted small">' + esc(l.ui.themeHint) + '</p><div class="theme-grid">' + themeBtns + '</div></div>' +
      '<div class="card"><div class="card-title">' + esc(l.ui.installTitle) + '</div><p class="muted small">' + esc(l.ui.installHint) + '</p>' +
      '<button class="btn primary" id="installBtn" type="button">' + esc(l.ui.install) + '</button></div>' +
      (APP.chart ? '<div class="card"><button class="btn ghost" id="resetChart" type="button">' + esc(l.ui.resetChart) + '</button></div>' : '') +
      '<div class="card"><p>' + esc(l.ui.disclaimer) + '</p></div>' +
      '<div class="card"><div class="card-title">' + esc(l.ui.credits) + '</div>' +
      '<p class="muted small">' + esc(l.ui.creditsDetail) + '</p></div>';
  }


  /* ---------- لوحة الإعدادات ---------- */
  function settingsBodyHtml() {
    var l = L();
    var themeBtns = THEMES.map(function (t) {
      return '<button type="button" class="theme-btn' + (APP.theme === t.key ? ' on' : '') + '" data-theme-key="' + t.key + '">' +
        '<span class="theme-dot" style="background:' + t.dot + '"></span>' + esc((l.ui.themeNames || {})[t.key] || t.key) + '</button>';
    }).join('');
    return '<div class="sheet-section"><div class="card-title">' + esc(l.ui.theme) + '</div><div class="theme-grid">' + themeBtns + '</div></div>' +
      '<div class="sheet-section"><div class="card-title">' + esc(l.ui.language) + '</div>' +
      '<button class="btn ghost wide" id="sheetLang" type="button">' + esc(l.ui.lang) + '</button></div>' +
      '<div class="sheet-section"><div class="card-title">' + esc(l.ui.installTitle) + '</div>' +
      '<button class="btn primary wide" id="sheetInstall" type="button">' + esc(l.ui.install) + '</button>' +
      '<p class="muted small">' + esc(l.ui.installHint) + '</p></div>' +
      (APP.chart ? '<div class="sheet-section"><button class="btn ghost wide" id="sheetReset" type="button">' + esc(l.ui.resetChart) + '</button></div>' : '');
  }
  function openSheet() {
    var bd = document.getElementById('sheetBackdrop');
    if (!bd) return;
    document.getElementById('sheetTitle').textContent = L().ui.settings;
    document.getElementById('sheetBody').innerHTML = settingsBodyHtml();
    bd.hidden = false;
    document.body.classList.add('sheet-open');
    wireSheet();
  }
  function closeSheet() {
    var bd = document.getElementById('sheetBackdrop');
    if (!bd) return;
    bd.hidden = true;
    document.body.classList.remove('sheet-open');
  }
  function wireSheet() {
    document.querySelectorAll('#sheetBody .theme-btn').forEach(function (b) {
      b.addEventListener('click', function () { applyTheme(b.dataset.themeKey); openSheet(); render(); });
    });
    var sl = document.getElementById('sheetLang');
    if (sl) sl.addEventListener('click', function () {
      APP.lang = APP.lang === 'ar' ? 'en' : 'ar'; LS.set('lang', APP.lang); openSheet(); render();
    });
    var si = document.getElementById('sheetInstall');
    if (si) si.addEventListener('click', function () {
      if (window.__installPrompt) { window.__installPrompt.prompt(); window.__installPrompt = null; }
      else alert(L().ui.installHint);
    });
    var sr = document.getElementById('sheetReset');
    if (sr) sr.addEventListener('click', function () {
      if (!confirm(L().ui.resetConfirm)) return;
      APP.chart = null; try { localStorage.removeItem('falak.chart'); } catch (e) {}
      closeSheet(); APP.tab = 'chart'; render();
    });
  }

  /* ---------- التوجيه ---------- */
  var SCREENS = { chart: chartScreen, today: todayScreen, people: peopleScreen, obs: obsScreen, syn: synScreen, learn: learnScreen, about: aboutScreen };
  function render() {
    var view = $('#view');
    if (!view) return;
    view.innerHTML = (SCREENS[APP.tab] || chartScreen)();
    document.documentElement.lang = APP.lang;
    document.documentElement.dir = L().dir;
    document.body.classList.toggle('en', APP.lang === 'en');
    document.querySelectorAll('.tab').forEach(function (b) {
      b.classList.toggle('active', b.dataset.tab === APP.tab);
    });
    var lb = $('#langBtn'); if (lb) lb.textContent = L().ui.lang;
    var labels = { chart: L().ui.navChart, today: L().ui.navToday, people: L().ui.navPeople, obs: L().ui.navObs, syn: L().ui.navSyn, learn: L().ui.navLearn, about: L().ui.navAbout };
    document.querySelectorAll('.tab').forEach(function (b) {
      var sp = b.querySelector('span');
      if (sp && labels[b.dataset.tab]) sp.textContent = labels[b.dataset.tab];
    });
    var tg = document.getElementById('tagline'); if (tg) tg.textContent = L().ui.tagline;
  }

  function wireCityList(form, listId) {
    var search = form.querySelector('[name=citySearch]');
    var list = document.getElementById(listId);
    if (!search || !list) return;
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      list.innerHTML = cityOptions(q).map(function (c) {
        return '<button type="button" class="city-item" data-lat="' + c[2] + '" data-lon="' + c[3] + '" data-tz="' + c[4] + '">' + esc(APP.lang === 'en' ? c[1] : c[0]) + ' <span class="muted">' + esc(APP.lang === 'en' ? '' : c[5]) + '</span></button>';
      }).join('');
    });
  }

  function wireForm(form, onDone) {
    var listId = form.id === 'synForm' ? 'synCities' : 'chartCities';
    wireCityList(form, listId);
    form.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.city-item');
      if (!btn) return;
      form.querySelector('[name=lat]').value = btn.dataset.lat;
      form.querySelector('[name=lon]').value = btn.dataset.lon;
      var tzs = form.querySelector('[name=tz]');
      if (tzs) {
        if (!Array.prototype.some.call(tzs.options, function (o) { return o.value === btn.dataset.tz; })) {
          var o = document.createElement('option'); o.value = btn.dataset.tz; o.textContent = btn.dataset.tz; tzs.appendChild(o);
        }
        tzs.value = btn.dataset.tz;
      }
      var cs = form.querySelector('[name=citySearch]'); if (cs) cs.value = btn.textContent.trim();
    });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var input = buildInputFromForm(form);
      if (!input) { alert(L().ui.birthDate); return; }
      onDone(input);
    });
  }

  function afterRender() {
    var chartForm = document.getElementById('chartForm');
    if (chartForm) {
      wireForm(chartForm, function (input) {
        try {
          var chart = E.chart(input);
          APP.chart = chart;
          LS.set('chart', serializeChart(chart));
          render();
        } catch (err) { alert('Error: ' + err.message); }
      });
    }
    var synForm = document.getElementById('synForm');
    if (synForm) {
      wireForm(synForm, function (input) {
        try {
          APP.chartB = E.chart(input);
          LS.set('chartB', serializeChart(APP.chartB));
          render();
        } catch (err) { alert('Error: ' + err.message); }
      });
    }
    var edit = document.getElementById('editChart');
    if (edit) edit.addEventListener('click', function () {
      var c = APP.chart;
      var vals = { name: c.input.name, lat: c.input.lat, lon: c.input.lon, tz: c.input.tz, unknown: c.input.unknownTime,
        date: c.input.year + '-' + pad(c.input.month) + '-' + pad(c.input.day), time: pad(c.input.hour) + ':' + pad(c.input.minute) };
      var view = $('#view');
      view.innerHTML = '<h2 class="screen-title">' + esc(L().ui.chartTitle) + '</h2>' + formHtml('chart', vals);
      afterRender();
    });
    var rt = document.getElementById('relType');
    var rc = document.getElementById('relConcern');
    if (rt) rt.addEventListener('change', function () { APP.relType = rt.value; render(); });
    if (rc) rc.addEventListener('change', function () { APP.concern = rc.value; render(); });
    document.querySelectorAll('.theme-btn').forEach(function (b) {
      b.addEventListener('click', function () { applyTheme(b.dataset.themeKey); render(); });
    });
    var pf = document.getElementById('personForm');
    if (pf) {
      wireCityList(pf, 'personCities');
      pf.addEventListener('click', function (ev) {
        var btn = ev.target.closest('.city-item'); if (!btn) return;
        pf.querySelector('[name=lat]').value = btn.dataset.lat;
        pf.querySelector('[name=lon]').value = btn.dataset.lon;
        var tzs = pf.querySelector('[name=tz]');
        if (tzs) {
          if (!Array.prototype.some.call(tzs.options, function (o) { return o.value === btn.dataset.tz; })) {
            var o = document.createElement('option'); o.value = btn.dataset.tz; o.textContent = btn.dataset.tz; tzs.appendChild(o);
          }
          tzs.value = btn.dataset.tz;
        }
      });
      pf.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var input = buildInputFromForm(pf);
        if (!input) return;
        var list = LS.get('people') || [];
        var rec = {
          id: (APP.personEditing && APP.personEditing !== 'new') ? APP.personEditing : 'p' + Date.now(),
          name: pf.querySelector('[name=name]').value || '', relation: pf.querySelector('[name=relation]').value || '',
          input: input
        };
        var idx = list.map(function (x) { return x.id; }).indexOf(rec.id);
        if (idx >= 0) list[idx] = rec; else list.push(rec);
        savePeople(list);
        APP.personEditing = null; APP.personId = rec.id;
        render();
      });
    }
    var cp = document.getElementById('cancelPerson');
    if (cp) cp.addEventListener('click', function () { APP.personEditing = null; render(); });
    var ap = document.getElementById('addPerson');
    if (ap) ap.addEventListener('click', function () { APP.personEditing = 'new'; APP.personId = null; render(); });
    var bp = document.getElementById('backPeople');
    if (bp) bp.addEventListener('click', function () { APP.personId = null; render(); });
    document.querySelectorAll('[data-open]').forEach(function (b) {
      b.addEventListener('click', function () { APP.personId = b.dataset.open; render(); });
    });
    document.querySelectorAll('[data-edit]').forEach(function (b) {
      b.addEventListener('click', function () { APP.personEditing = b.dataset.edit; APP.personId = null; render(); });
    });
    document.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!confirm(L().ui.deleteConfirm)) return;
        var list = (LS.get('people') || []).filter(function (x) { return x.id !== b.dataset.del; });
        savePeople(list);
        if (APP.personId === b.dataset.del) APP.personId = null;
        render();
      });
    });
    var rs = document.getElementById('resetChart');
    if (rs) rs.addEventListener('click', function () {
      if (!confirm(L().ui.resetConfirm)) return;
      APP.chart = null; try { localStorage.removeItem('falak.chart'); } catch (e) {}
      APP.tab = 'chart'; render();
    });
    var ib = document.getElementById('installBtn');
    if (ib) ib.addEventListener('click', function () {
      if (window.__installPrompt) { window.__installPrompt.prompt(); window.__installPrompt = null; }
      else alert(L().ui.installHint);
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function serializeChart(chart) {
    return { input: chart.input };
  }

  function init() {
    APP.lang = LS.get('lang') || 'ar';
    applyTheme(LS.get('theme') || 'night');
    var saved = LS.get('chart');
    if (saved && saved.input) {
      try { APP.chart = E.chart(saved.input); } catch (e) { APP.chart = null; }
    }
    var savedB = LS.get('chartB');
    if (savedB && savedB.input) {
      try { APP.chartB = E.chart(savedB.input); } catch (e) { APP.chartB = null; }
    }
    document.querySelectorAll('.tab').forEach(function (b) {
      b.addEventListener('click', function () { APP.tab = b.dataset.tab; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
    var sb = document.getElementById('settingsBtn');
    if (sb) sb.addEventListener('click', openSheet);
    var sc = document.getElementById('sheetClose');
    if (sc) sc.addEventListener('click', closeSheet);
    var bk = document.getElementById('sheetBackdrop');
    if (bk) bk.addEventListener('click', function (ev) { if (ev.target === bk) closeSheet(); });
    var lb = document.getElementById('langBtn');
    if (lb) lb.addEventListener('click', function () {
      APP.lang = APP.lang === 'ar' ? 'en' : 'ar';
      LS.set('lang', APP.lang);
      render(); afterRender();
    });
    var origRender = render;
    render = function () { origRender(); afterRender(); };
    render();
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); window.__installPrompt = e; });
  window.FalakApp = {
    APP: APP, wheelSVG: wheelSVG, buildInputFromForm: buildInputFromForm, chartSummaryHtml: chartSummaryHtml,
    chartReading: chartReading, formHtml: formHtml, aspectsTableHtml: aspectsTableHtml, readingHtml: readingHtml,
    planetsTableHtml: planetsTableHtml, housesTableHtml: housesTableHtml, chartScreen: chartScreen,
    todayScreen: todayScreen, dailyMessage: dailyMessage, cosmosCard: cosmosCard, peopleScreen: peopleScreen, obsScreen: obsScreen, synScreen: synScreen, synReading: synReading, pairText: pairText,
    posText: posText, signName: signName, planetName: planetName, houseName: houseName, dms: dms,
    applyTheme: applyTheme, openSheet: openSheet, closeSheet: closeSheet, render: function () { render(); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
