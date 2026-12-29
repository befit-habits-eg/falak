/* فلك — محرّك الحساب الفلكي. يعتمد على مكتبة astronomy-engine (MIT) لحساب مواضع الكواكب. */
(function (root) {
  'use strict';
  var A = root.Astronomy;
  var D2R = Math.PI / 180, R2D = 180 / Math.PI;

  var BODIES = [
    { key: 'Sun', name: 'الشمس', glyph: '☉', id: 0 },
    { key: 'Moon', name: 'القمر', glyph: '☽', id: 1 },
    { key: 'Mercury', name: 'عطارد', glyph: '☿', id: 2 },
    { key: 'Venus', name: 'الزهرة', glyph: '♀', id: 3 },
    { key: 'Mars', name: 'المريخ', glyph: '♂', id: 4 },
    { key: 'Jupiter', name: 'المشتري', glyph: '♃', id: 5 },
    { key: 'Saturn', name: 'زحل', glyph: '♄', id: 6 },
    { key: 'Uranus', name: 'أورانوس', glyph: '♅', id: 7 },
    { key: 'Neptune', name: 'نبتون', glyph: '♆', id: 8 },
    { key: 'Pluto', name: 'بلوتو', glyph: '♇', id: 9 },
    { key: 'Chiron', name: 'كيرون', glyph: '⚷', id: 10 },
    { key: 'NorthNode', name: 'العقدة الشمالية', glyph: '☊', id: 11 }
  ];

  // عناصر مدار كيرون من قاعدة بيانات JPL Small-Body (2060 Chiron، حل رقم 171، حقبة 2461200.5)
  var CHIRON = { a: 13.64597936638133, e: 0.3824171374703196, i: 6.94959060447848,
    om: 209.2011323125998, w: 339.6529896907077, M0: 151.975605480683,
    epoch: 2457916.5, n: 0.019552262 };

  function norm360(x) { x = x % 360; return x < 0 ? x + 360 : x; }
  function norm180(x) { x = norm360(x); return x > 180 ? x - 360 : x; }

  function julianDay(date) { return A.MakeTime(date).tt + 2451545.0; }

  /* ---------- المناطق الزمنية ---------- */
  var tzFmtCache = {};
  function tzOffsetMinutes(date, tz) {
    var f = tzFmtCache[tz];
    if (!f) {
      f = tzFmtCache[tz] = new Intl.DateTimeFormat('en-US', {
        timeZone: tz, hour12: false, year: 'numeric', month: '2-digit',
        day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
    }
    var p = {};
    f.formatToParts(date).forEach(function (x) { p[x.type] = x.value; });
    var h = parseInt(p.hour, 10); if (h === 24) h = 0;
    var asUTC = Date.UTC(parseInt(p.year, 10), parseInt(p.month, 10) - 1, parseInt(p.day, 10), h, parseInt(p.minute, 10), parseInt(p.second, 10));
    return (asUTC - date.getTime()) / 60000;
  }
  // يحوّل وقتًا محليًا (ساعة الحائط) في منطقة زمنية إلى لحظة UTC
  function zonedToUTC(y, mo, d, h, mi, tz) {
    var target = Date.UTC(y, mo - 1, d, h, mi, 0);
    var guess = target;
    for (var k = 0; k < 3; k++) {
      var off = tzOffsetMinutes(new Date(guess), tz);
      var next = target - off * 60000;
      if (next === guess) break;
      guess = next;
    }
    return new Date(guess);
  }
  function tzSupported(tz) { try { tzOffsetMinutes(new Date(), tz); return true; } catch (e) { return false; } }

  /* ---------- مواضع الكواكب ---------- */
  function eclLon(v) { return norm360(A.Ecliptic(v).elon); }

  function chironLon(time) {
    var c = CHIRON;
    var jd = julianDay(new Date(time.toISOString()));
    var M = (c.M0 + c.n * (jd - c.epoch)) * D2R;
    var e = c.e, E = M;
    for (var k = 0; k < 12; k++) { E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); }
    var xv = c.a * (Math.cos(E) - e), yv = c.a * Math.sqrt(1 - e * e) * Math.sin(E);
    var r = Math.sqrt(xv * xv + yv * yv), v = Math.atan2(yv, xv);
    var w = c.w * D2R, om = c.om * D2R, inc = c.i * D2R;
    var u = v + w;
    var xh = r * (Math.cos(om) * Math.cos(u) - Math.sin(om) * Math.sin(u) * Math.cos(inc));
    var yh = r * (Math.sin(om) * Math.cos(u) + Math.cos(om) * Math.sin(u) * Math.cos(inc));
    var zh = r * (Math.sin(u) * Math.sin(inc));
    // إحداثيات كيرون الشمسية (مسير الشمس J2000) ثم طرح الأرض
    var earth = A.HelioVector('Earth', time); // J2000 مسير الشمس
    var gx = xh - earth.x, gy = yh - earth.y, gz = zh - earth.z;
    var eq = A.RotateVector(A.Rotation_ECL_EQJ(), new A.Vector(gx, gy, gz, A.MakeTime(time)));
    return norm360(A.Ecliptic(eq).elon);
  }

  function bodyLongitude(key, time) {
    if (key === 'Sun') return norm360(A.SunPosition(time).elon);
    if (key === 'Moon') return eclLon(A.GeoMoon(time));
    if (key === 'Chiron') return chironLon(time);
    if (key === 'NorthNode') return trueNode(time);
    return eclLon(A.GeoVector(A.Body[key], time, true));
  }

  // العقدة الحقيقية: من متجه العزم المداري للقمر (موضع وسرعة)
  function trueNode(time) {
    var h = 1 / 24;
    var rot = A.Rotation_EQJ_ECT(A.MakeTime(time));
    var p1 = A.RotateVector(rot, A.GeoMoon(new Date(time.getTime() - h * 3600000)));
    var p2 = A.RotateVector(rot, A.GeoMoon(new Date(time.getTime() + h * 3600000)));
    var r = { x: p2.x, y: p2.y, z: p2.z };
    var v = { x: (p2.x - p1.x) / (2 * h * 3600), y: (p2.y - p1.y) / (2 * h * 3600), z: (p2.z - p1.z) / (2 * h * 3600) };
    var hx = r.y * v.z - r.z * v.y, hy = r.z * v.x - r.x * v.z;
    var nxx = -hy, nyy = hx; // k × h  حيث k=(0,0,1)
    return norm360(Math.atan2(nyy, nxx) * R2D);
  }

  function speedOf(key, time) {
    var t1 = new Date(time.getTime() - 12 * 3600000), t2 = new Date(time.getTime() + 12 * 3600000);
    return norm180(bodyLongitude(key, t2) - bodyLongitude(key, t1));
  }

  /* ---------- الزوايا والبيوت ---------- */
  function angles(date, lat, lon) {
    var ramc = norm360(A.SiderealTime(date) * 15 + lon);
    var eps = A.e_tilt(A.MakeTime(date)).tobl;
    var d = { ramc: ramc, obl: eps };
    d.mc = norm360(Math.atan2(Math.sin(ramc * D2R), Math.cos(ramc * D2R) * Math.cos(eps * D2R)) * R2D);
    d.asc = norm360(Math.atan2(Math.cos(ramc * D2R),
      -(Math.sin(ramc * D2R) * Math.cos(eps * D2R) + Math.tan(lat * D2R) * Math.sin(eps * D2R))) * R2D);
    return d;
  }

  function placidusCusps(ramc, lat, obl) {
    var eps = obl * D2R, phi = lat * D2R, ramcR = ramc * D2R;
    function raOf(lam) { return Math.atan2(Math.sin(lam) * Math.cos(eps), Math.cos(lam)); }
    function decOf(lam) { return Math.asin(Math.sin(eps) * Math.sin(lam)); }
    function sdOf(lam) {
      var x = -Math.tan(phi) * Math.tan(decOf(lam));
      return (x <= -1 || x >= 1) ? null : Math.acos(x);
    }
    var mcR = Math.atan2(Math.sin(ramcR), Math.cos(ramcR) * Math.cos(eps));
    var ascR = Math.atan2(Math.cos(ramcR),
      -(Math.sin(ramcR) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps)));
    while (ascR < mcR) ascR += 2 * Math.PI;
    function solve(from, to, targetFn) {
      var h0 = ramcR - raOf(from);
      h0 = ((h0 + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      function H(lam) {
        var h = ramcR - raOf(lam), d = h - h0;
        d -= 2 * Math.PI * Math.round(d / (2 * Math.PI));
        return h0 + d;
      }
      var lo = from, hi = to;
      for (var k = 0; k < 60; k++) {
        var mid = (lo + hi) / 2, sd = sdOf(mid);
        if (sd === null) return null;
        if (H(mid) - targetFn(sd) > 0) lo = mid; else hi = mid;
      }
      return norm360((lo + hi) / 2 * R2D);
    }
    var c11 = solve(mcR, ascR, function (sd) { return -sd / 3; });
    var c12 = solve(mcR, ascR, function (sd) { return -2 * sd / 3; });
    var c2 = solve(ascR, mcR + Math.PI, function (sd) { return -(sd + (Math.PI - sd) / 3); });
    var c3 = solve(ascR, mcR + Math.PI, function (sd) { return -(sd + 2 * (Math.PI - sd) / 3); });
    if (c11 === null || c12 === null || c2 === null || c3 === null) return null;
    return { c11: c11, c12: c12, c2: c2, c3: c3 };
  }

  // داخل الدايرة القطبية (|خط العرض| ≥ 66.56°) بيوت بلاسيدوس مش معرّفة رياضيًا.
  var POLAR_LAT = 66.56;
  function houses(date, lat, lon, system) {
    var a = angles(date, lat, lon);
    var mc = a.mc, asc = a.asc;
    var requested = system || 'placidus';
    function equalFromAsc(reason) {
      var cs = [];
      for (var k = 0; k < 12; k++) cs.push(norm360(asc + k * 30));
      return {
        cusps: cs, asc: asc, mc: mc, ramc: a.ramc, obl: a.obl,
        system: 'equal', requested: 'placidus', exact: false, approximate: true, approxReason: reason
      };
    }
    if (system === 'whole') {
      var start = Math.floor(asc / 30) * 30;
      var cusps = [];
      for (var i = 0; i < 12; i++) cusps.push(norm360(start + i * 30));
      return { cusps: cusps, asc: asc, mc: mc, ramc: a.ramc, obl: a.obl, system: 'whole', requested: 'whole', exact: true, approximate: false };
    }
    var polar = Math.abs(lat) >= POLAR_LAT;
    var p = placidusCusps(a.ramc, lat, a.obl);
    if (!p) return equalFromAsc('polar');
    var cusps = [asc, p.c2, p.c3, norm360(mc + 180), norm360(p.c11 + 180), norm360(p.c12 + 180),
      norm360(asc + 180), norm360(p.c2 + 180), norm360(p.c3 + 180), mc, p.c11, p.c12];
    // تحقق من إن الحل متماسك: كل بيت له حجم موجب ومعقول
    var ok = true;
    for (var t = 0; t < 12; t++) {
      var sz = norm360(cusps[(t + 1) % 12] - cusps[t]);
      if (!(sz > 0.01 && sz < 179.9)) { ok = false; break; }
    }
    if (!ok) return equalFromAsc('degenerate');
    return {
      cusps: cusps, asc: asc, mc: mc, ramc: a.ramc, obl: a.obl,
      system: 'placidus', requested: 'placidus', exact: !polar, approximate: polar, approxReason: polar ? 'polar' : null
    };
  }

  function houseOf(lon, cusps) {
    for (var i = 0; i < 12; i++) {
      var a = cusps[i], b = cusps[(i + 1) % 12];
      var span = norm360(b - a), off = norm360(lon - a);
      if (off < span || span === 0) return i + 1;
    }
    return 12;
  }

  /* ---------- الزوايا بين الكواكب ---------- */
  var ASPECTS = [
    { key: 'conjunction', angle: 0, orb: 8, glyph: '☌' },
    { key: 'opposition', angle: 180, orb: 8, glyph: '☍' },
    { key: 'trine', angle: 120, orb: 7, glyph: '△' },
    { key: 'square', angle: 90, orb: 7, glyph: '□' },
    { key: 'sextile', angle: 60, orb: 5, glyph: '⚹' },
    { key: 'quincunx', angle: 150, orb: 3, glyph: '⚻' },
    { key: 'semisextile', angle: 30, orb: 2, glyph: '⚺' },
    { key: 'semisquare', angle: 45, orb: 2, glyph: '∠' },
    { key: 'sesquiquadrate', angle: 135, orb: 2, glyph: '⚼' }
  ];
  var MAJOR = ['conjunction', 'opposition', 'trine', 'square', 'sextile'];

  function aspectBetween(l1, l2, orbScale) {
    var sep = Math.abs(norm180(l1 - l2));
    for (var i = 0; i < ASPECTS.length; i++) {
      var a = ASPECTS[i];
      var orb = a.orb * (orbScale || 1);
      var diff = Math.abs(sep - a.angle);
      if (diff <= orb) return { key: a.key, angle: a.angle, orb: +diff.toFixed(2), exact: diff < 1, glyph: a.glyph };
    }
    return null;
  }

  function aspectsWithin(points, orbScale) {
    var out = [];
    for (var i = 0; i < points.length; i++) {
      for (var j = i + 1; j < points.length; j++) {
        var a = aspectBetween(points[i].lon, points[j].lon, orbScale);
        if (a) out.push({ a: points[i].key, b: points[j].key, aspect: a.key, orb: a.orb, angle: a.angle });
      }
    }
    out.sort(function (x, y) { return x.orb - y.orb; });
    return out;
  }

  function crossAspects(setA, setB, orbScale) {
    var out = [];
    for (var i = 0; i < setA.length; i++) {
      for (var j = 0; j < setB.length; j++) {
        if (setA[i].key === setB[j].key) continue;
        var a = aspectBetween(setA[i].lon, setB[j].lon, orbScale);
        if (a) out.push({ a: setA[i].key, b: setB[j].key, aspect: a.key, orb: a.orb, angle: a.angle });
      }
    }
    out.sort(function (x, y) { return x.orb - y.orb; });
    return out;
  }

  /* ---------- المرصد: ظواهر فلكية محسوبة ---------- */
  function moonQuarters(from, count) {
    var out = [];
    var q = A.SearchMoonQuarter(from);
    for (var i = 0; i < (count || 4); i++) {
      out.push({ date: q.time.date, quarter: q.quarter }); // 0=new,1=first,2=full,3=last
      q = A.NextMoonQuarter(q);
    }
    return out;
  }

  function nextSeasons(from, count) {
    var year = from.getFullYear(), out = [];
    for (var y = year; y <= year + 1; y++) {
      var s = A.Seasons(y);
      [['mar_equinox', 'equinox'], ['jun_solstice', 'solstice'], ['sep_equinox', 'equinox'], ['dec_solstice', 'solstice']].forEach(function (pair) {
        var t = s[pair[0]];
        if (t && t.date > from) out.push({ date: t.date, kind: pair[1], key: pair[0] });
      });
    }
    out.sort(function (a, b) { return a.date - b.date; });
    return out.slice(0, count || 4);
  }

  // فترات التراجع: لكل كوكب، بداية/نهاية التراجع خلال نافذة أيام
  function retroWindows(from, days) {
    var keys = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Chiron'];
    var out = [];
    keys.forEach(function (k) {
      var prev = null, prevT = null, cur = null;
      for (var d = 0; d <= days; d += 1) {
        var t = new Date(from.getTime() + d * 86400000);
        var sp = speedOf(k, t);
        var retro = sp < 0;
        if (prev !== null && retro !== prev) {
          var when = new Date(t.getTime() - 43200000);
          if (retro) cur = { body: k, start: when };
          else if (cur) { cur.end = when; out.push(cur); cur = null; }
        }
        prev = retro; prevT = t;
      }
      if (cur) { cur.end = null; out.push(cur); }
    });
    out.sort(function (a, b) { return a.start - b.start; });
    return out;
  }

  function currentRetro(date) {
    var keys = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Chiron'];
    return keys.filter(function (k) { return speedOf(k, date) < 0; });
  }

  // اقترانات بين الكواكب (أقل من أورب معيّن) خلال نافذة أيام
  function conjunctions(from, days, orb) {
    orb = orb || 3;
    var keys = ['Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
    var out = [];
    for (var i = 0; i < keys.length; i++) {
      for (var j = i + 1; j < keys.length; j++) {
        var best = null;
        for (var d = 0; d <= days; d += 1) {
          var t = new Date(from.getTime() + d * 86400000);
          var sep = Math.abs(norm180(bodyLongitude(keys[i], t) - bodyLongitude(keys[j], t)));
          if (sep < orb && (!best || sep < best.sep)) best = { sep: sep, date: t, a: keys[i], b: keys[j] };
        }
        if (best) out.push({ a: best.a, b: best.b, date: best.date, orb: +best.sep.toFixed(2) });
      }
    }
    out.sort(function (a, b) { return a.date - b.date; });
    return out;
  }

  function eclipses(from, count) {
    var out = [], t = from;
    for (var i = 0; i < (count || 2); i++) {
      var le = A.SearchLunarEclipse(t);
      out.push({ kind: 'lunar', date: le.peak.date, type: le.kind, obscuration: le.obscuration });
      t = new Date(le.peak.date.getTime() + 10 * 86400000);
    }
    var t2 = from;
    for (var j = 0; j < (count || 2); j++) {
      var se = A.SearchGlobalSolarEclipse(t2);
      out.push({ kind: 'solar', date: se.peak.date, type: se.kind, latitude: se.latitude, longitude: se.longitude });
      t2 = new Date(se.peak.date.getTime() + 10 * 86400000);
    }
    out.sort(function (a, b) { return a.date - b.date; });
    return out;
  }

  // تغيّرات السماء خلال آخر ٢٤ ساعة
  function skyChanges(date) {
    var prev = new Date(date.getTime() - 86400000);
    var out = { ingress: [], retroStart: [], retroEnd: [], exact: [], from: prev, to: date };
    BODIES.forEach(function (b) {
      if (b.key === 'NorthNode' || b.key === 'Moon') return;
      var l1 = bodyLongitude(b.key, prev), l2 = bodyLongitude(b.key, date);
      var s1 = Math.floor(l1 / 30), s2 = Math.floor(l2 / 30);
      if (s1 !== s2) out.ingress.push({ body: b.key, from: s1, to: s2 });
      var sp1 = speedOf(b.key, prev), sp2 = speedOf(b.key, date);
      if (sp1 >= 0 && sp2 < 0) out.retroStart.push(b.key);
      if (sp1 < 0 && sp2 >= 0) out.retroEnd.push(b.key);
    });
    var keys = ['Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
    var pts = keys.map(function (k) { return { key: k, lon: bodyLongitude(k, date) }; });
    for (var i = 0; i < pts.length; i++) {
      for (var j = i + 1; j < pts.length; j++) {
        var a = aspectBetween(pts[i].lon, pts[j].lon, 1);
        if (a && a.orb <= 0.6) out.exact.push({ a: pts[i].key, b: pts[j].key, aspect: a.key, orb: a.orb });
      }
    }
    var ph1 = moonPhase(bodyLongitude('Sun', prev), bodyLongitude('Moon', prev));
    var ph2 = moonPhase(bodyLongitude('Sun', date), bodyLongitude('Moon', date));
    if (ph1.index !== ph2.index) out.phaseChange = ph2;
    return out;
  }

  /* ---------- الخريطة ---------- */
  function computeBodies(date) {
    var out = [];
    for (var i = 0; i < BODIES.length; i++) {
      var b = BODIES[i];
      var lon = bodyLongitude(b.key, date);
      var sp = speedOf(b.key, date);
      if (b.key === 'NorthNode') sp = speedOf('NorthNode', date);
      out.push({
        key: b.key, name: b.name, glyph: b.glyph, lon: lon,
        sign: Math.floor(lon / 30), deg: lon % 30,
        speed: +sp.toFixed(4), retro: sp < 0
      });
    }
    return out;
  }

  function chart(input) {
    var utc;
    if (input.utcISO) utc = new Date(input.utcISO);
    else utc = zonedToUTC(input.year, input.month, input.day, input.hour, input.minute, input.tz);
    var bodies = computeBodies(utc);
    var h = houses(utc, input.lat, input.lon, input.system || 'placidus');
    bodies.forEach(function (b) { b.house = houseOf(b.lon, h.cusps); });
    var aspects = aspectsWithin(bodies, 1);
    var sun = bodies[0].lon, moon = bodies[1].lon;
    return {
      utc: utc, jd: julianDay(utc), input: input, bodies: bodies, houses: h,
      asc: h.asc, mc: h.mc, aspects: aspects,
      moonPhase: moonPhase(sun, moon), unknownTime: !!input.unknownTime
    };
  }

  function moonPhase(sunLon, moonLon) {
    var phase = norm360(moonLon - sunLon);
    var names = ['محاق', 'هلال متزايد', 'تربيع أول', 'أحدب متزايد', 'بدر', 'أحدب متناقص', 'تربيع أخير', 'هلال متناقص'];
    var idx = Math.floor((phase + 22.5) / 45) % 8;
    return { angle: phase, index: idx, name: names[idx], illum: +((1 - Math.cos(phase * D2R)) / 2 * 100).toFixed(0) };
  }

  /* ---------- العبور (الترانزيت) ---------- */
  function transits(natalChart, date) {
    var trans = computeBodies(date);
    var natalPoints = natalChart.bodies.concat([
      { key: 'Asc', name: 'الطالع', glyph: 'AC', lon: natalChart.asc },
      { key: 'MC', name: 'وسط السماء', glyph: 'MC', lon: natalChart.mc }
    ]);
    var list = [];
    trans.forEach(function (t) {
      natalPoints.forEach(function (n) {
        var a = aspectBetween(t.lon, n.lon, 1);
        if (a) list.push({ transiting: t.key, natal: n.key, aspect: a.key, orb: a.orb, angle: a.angle, transSign: t.sign, natalSign: n.sign, transLon: t.lon, natalLon: n.lon });
      });
    });
    list.sort(function (x, y) { return x.orb - y.orb; });
    return { date: date, bodies: trans, aspects: list };
  }

  // الزوايا الدقيقة بين الكواكب العابرة وخريطة الميلاد خلال نافذة أيام
  function upcomingTransits(natalChart, from, days, opts) {
    opts = opts || {};
    var bodies = opts.bodies || BODIES.map(function (b) { return b.key; });
    var step = opts.step || 1;
    var targets = opts.targets || natalChart.bodies.map(function (b) { return { key: b.key, lon: b.lon }; })
      .concat([{ key: 'Asc', lon: natalChart.asc }, { key: 'MC', lon: natalChart.mc }]);
    var majors = ASPECTS.filter(function (a) { return MAJOR.indexOf(a.key) >= 0; });
    var out = [];
    bodies.forEach(function (bk) {
      var prevLon = null, prevT = null;
      for (var d = 0; d <= days; d += step) {
        var t = new Date(from.getTime() + d * 86400000);
        var lon = bodyLongitude(bk, t);
        if (prevLon !== null) {
          targets.forEach(function (n) {
            majors.forEach(function (asp) {
              var d1 = Math.abs(norm180(prevLon - n.lon)) - asp.angle;
              var d2 = Math.abs(norm180(lon - n.lon)) - asp.angle;
              if (Math.abs(d1) <= 4 && Math.abs(d2) <= 4 && d1 * d2 <= 0 && Math.abs(d1 - d2) > 1e-9) {
                var frac = Math.abs(d1) / (Math.abs(d1) + Math.abs(d2));
                out.push({
                  body: bk, natal: n.key, aspect: asp.key, angle: asp.angle,
                  date: new Date(prevT.getTime() + frac * (t.getTime() - prevT.getTime()))
                });
              }
            });
          });
        }
        prevLon = lon; prevT = t;
      }
    });
    out.sort(function (x, y) { return x.date - y.date; });
    var seen = {}, res = [];
    out.forEach(function (o) {
      if (o.date < from) return;
      var k = o.body + o.natal + o.aspect + o.date.toISOString().slice(0, 10);
      if (seen[k]) return;
      seen[k] = 1; res.push(o);
    });
    return res;
  }

  /* ---------- السينستري والكومبوزيت ---------- */
  function synastry(chartA, chartB) {
    var ptsA = chartA.bodies.concat([{ key: 'Asc', name: 'الطالع', lon: chartA.asc }, { key: 'MC', name: 'وسط السماء', lon: chartA.mc }]);
    var ptsB = chartB.bodies.concat([{ key: 'Asc', name: 'الطالع', lon: chartB.asc }, { key: 'MC', name: 'وسط السماء', lon: chartB.mc }]);
    var cross = crossAspects(ptsA, ptsB, 1);
    var score = 0, weights = { conjunction: 1, opposition: 0.7, trine: 0.9, square: 0.6, sextile: 0.5, quincunx: 0.2, semisextile: 0.15, semisquare: 0.2, sesquiquadrate: 0.2 };
    cross.forEach(function (c) {
      var closeness = Math.max(0, 1 - c.orb / 8);
      var harm = (c.aspect === 'square' || c.aspect === 'opposition' || c.aspect === 'quincunx' || c.aspect === 'semisquare' || c.aspect === 'sesquiquadrate') ? -1 : 1;
      score += harm * (weights[c.aspect] || 0.2) * closeness * 3;
    });
    return { aspects: cross, score: Math.max(-10, Math.min(10, +score.toFixed(1))) };
  }

  var ASPECT_W = { conjunction: 1, trine: 0.95, sextile: 0.7, opposition: 0.6, square: 0.5, quincunx: 0.25, semisextile: 0.2, semisquare: 0.25, sesquiquadrate: 0.25 };
  var HARMONY = { conjunction: 0.9, trine: 1, sextile: 0.85, opposition: 0.4, square: 0.3, quincunx: 0.2, semisextile: 0.3, semisquare: 0.2, sesquiquadrate: 0.2 };
  var PLANET_W = { Sun: 1.4, Moon: 1.4, Venus: 1.3, Mars: 1.2, Mercury: 0.9, Jupiter: 0.8, Saturn: 0.95, Pluto: 0.8, Uranus: 0.6, Neptune: 0.6, Chiron: 0.5, NorthNode: 0.7, Asc: 1.1, MC: 0.6 };

  function scoreGroup(aspects, filterFn) {
    var pos = 0, neg = 0, used = [];
    aspects.forEach(function (s) {
      if (filterFn && !filterFn(s)) return;
      var closeness = Math.max(0, 1 - s.orb / 8);
      var w = (PLANET_W[s.a] || 0.5) * (PLANET_W[s.b] || 0.5) * (ASPECT_W[s.aspect] || 0.3) * closeness;
      pos += w * HARMONY[s.aspect];
      neg += w * (1 - HARMONY[s.aspect]);
      used.push({ aspect: s, weight: +w.toFixed(2) });
    });
    var total = pos + neg;
    var pct = total === 0 ? 50 : Math.round(50 + 45 * (pos - neg) / total);
    pct = Math.max(15, Math.min(95, pct));
    used.sort(function (x, y) { return y.weight - x.weight; });
    return { percent: pct, count: used.length, top: used.slice(0, 4) };
  }

  function synastryScore(chartA, chartB) {
    var syn = synastry(chartA, chartB);
    var list = syn.aspects;
    var cats = [
      { key: 'emotional', planets: ['Moon', 'Venus', 'Neptune', 'Asc'] },
      { key: 'passion', planets: ['Mars', 'Venus', 'Pluto'] },
      { key: 'mind', planets: ['Mercury', 'Moon', 'Jupiter'] },
      { key: 'stability', planets: ['Saturn', 'Jupiter', 'Sun', 'NorthNode'] },
      { key: 'friction', planets: ['Mars', 'Saturn', 'Pluto', 'Uranus'], hardOnly: true }
    ];
    var out = { overall: scoreGroup(list, null), categories: [] };
    cats.forEach(function (c) {
      var f = function (s) {
        var inSet = c.planets.indexOf(s.a) >= 0 || c.planets.indexOf(s.b) >= 0;
        if (!inSet) return false;
        if (c.hardOnly) return ['square', 'opposition', 'quincunx', 'semisquare', 'sesquiquadrate'].indexOf(s.aspect) >= 0;
        return true;
      };
      var g = scoreGroup(list, f);
      g.key = c.key;
      out.categories.push(g);
    });
    out.aspects = list;
    out.score = syn.score;
    return out;
  }

  function composite(chartA, chartB) {
    function mid(a, b) {
      var diff = norm180(b - a);
      return norm360(a + diff / 2);
    }
    var bodies = chartA.bodies.map(function (b, i) {
      var other = chartB.bodies[i];
      var lon = mid(b.lon, other.lon);
      return { key: b.key, name: b.name, glyph: b.glyph, lon: lon, sign: Math.floor(lon / 30), deg: lon % 30 };
    });
    var asc = mid(chartA.asc, chartB.asc), mc = mid(chartA.mc, chartB.mc);
    var h = { cusps: [], asc: asc, mc: mc };
    var start = Math.floor(asc / 30) * 30;
    for (var i = 0; i < 12; i++) h.cusps.push(norm360(start + i * 30));
    bodies.forEach(function (b) { b.house = houseOf(b.lon, h.cusps); });
    return { bodies: bodies, asc: asc, mc: mc, houses: h, aspects: aspectsWithin(bodies, 1) };
  }

  root.FalakEngine = {
    BODIES: BODIES, ASPECTS: ASPECTS, MAJOR: MAJOR,
    chart: chart, transits: transits, upcomingTransits: upcomingTransits,
    synastry: synastry, synastryScore: synastryScore, composite: composite, houses: houses, angles: angles,
    bodyLongitude: bodyLongitude, computeBodies: computeBodies, moonPhase: moonPhase,
    zonedToUTC: zonedToUTC, tzOffsetMinutes: tzOffsetMinutes, tzSupported: tzSupported,
    norm360: norm360, norm180: norm180, aspectBetween: aspectBetween, houseOf: houseOf,
    julianDay: julianDay, skyChanges: skyChanges, moonQuarters: moonQuarters, nextSeasons: nextSeasons, retroWindows: retroWindows, currentRetro: currentRetro, conjunctions: conjunctions, eclipses: eclipses, speedOf: speedOf
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.FalakEngine;
})(typeof window !== 'undefined' ? window : globalThis);
