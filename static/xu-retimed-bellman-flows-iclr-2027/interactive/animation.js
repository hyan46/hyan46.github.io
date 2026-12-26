/* FlowCritics Comparison: ReBF vs PCBF vs Value Flows over training.
   Needs data/*.js loaded first (each sets window.EP_DATA[env]). No external libraries. */
(function(){
  var ENVS = ['bernoulli','solitaire','discrete_mc','ogbench_maze'];
  var NAMES = {bernoulli:'Bernoulli', solitaire:'Solitaire', discrete_mc:'Discrete MC', ogbench_maze:'OGBench teleport maze'};
  var DATA = {};
  // data/*.js files set window.EP_DATA[env]; an inline <script type=application/json id=ep-ENV> also works
  ENVS.forEach(function(e){ var el = document.getElementById('ep-' + e); if (el) DATA[e] = JSON.parse(el.textContent); else if (window.EP_DATA && window.EP_DATA[e]) DATA[e] = window.EP_DATA[e]; });
  ENVS = ENVS.filter(function(e){ return DATA[e]; });
  // Packed dense data (schema rebf-flow-epochs-packed/1): decode base64 uint16/uint8 arrays into the nested arrays below.
  function b64u8(s){ var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function u16(s){ var u = b64u8(s), dv = new DataView(u.buffer), o = new Array(u.length / 2); for (var i = 0; i < o.length; i++) o[i] = dv.getUint16(2 * i, true); return o; }
  function shape3(flat, F, A, B, f){ var out = []; for (var x = 0; x < F; x++){ var m = []; for (var y = 0; y < A; y++){ var r = new Array(B); for (var z = 0; z < B; z++) r[z] = f(flat[(x * A + y) * B + z]); m.push(r); } out.push(m); } return out; }
  ENVS.forEach(function(e){
    var D = DATA[e]; if (!/packed/.test(D.schema || '')) return;
    D.packed = true; D.video = {field_vlim: D.field_vlim};
    var F = D.steps.length, T = D.readout.path_t.length, N = D.readout.n_path;
    D.arms.forEach(function(a){ Object.keys(D.arms_data[a].states).forEach(function(sid){
      var S = D.arms_data[a].states[sid], G = D.grids[sid], Tg = G.t.length, Zg = G.z.length, nb = D.states.filter(function(x){ return String(x.id) === sid; })[0].bins.n;
      var lo = S.paths_lo, sc = (S.paths_hi - S.paths_lo) / 65535, vl = D.field_vlim;
      S.paths = shape3(u16(S.paths_q), F, T, N, function(q){ return lo + q * sc; });
      S.field = shape3(Array.from(b64u8(S.field_q)), F, Tg, Zg, function(q){ return (q / 255 * 2 - 1) * vl; });
      var h = u16(S.hist_q); S.hist = []; for (var k = 0; k < F; k++) S.hist.push(h.slice(k * nb, (k + 1) * nb));
      S.w1_published = S.w1; delete S.paths_q; delete S.field_q; delete S.hist_q;
    }); });
  });
  // Keyframes: the saved grid merges two log grids, so it has near-duplicate pairs (e.g. 193 and 200, 987 and 1000)
  // between which the paths only wobble with SGD noise. Keep a clean log-spaced subset (each kept step >= 1.25x the
  // previous; first and last always kept). Nothing is resampled: every kept frame is a saved checkpoint.
  ENVS.forEach(function(e){
    var D = DATA[e], keep = [0];
    if (D.packed || D.kind === 'maze') return;   // dense grid: every saved checkpoint is a keyframe
    for (var k = 1; k < D.steps.length - 1; k++) if (D.steps[k] >= 1.25 * Math.max(D.steps[keep[keep.length - 1]], 80)) keep.push(k);
    keep.push(D.steps.length - 1);
    var pick = function(L){ return keep.map(function(k){ return L[k]; }); };
    D.steps = pick(D.steps);
    D.arms.forEach(function(a){ var A = D.arms_data[a]; Object.keys(A.states).forEach(function(s){ var S = A.states[s];
      ['paths','field','hist','outside','mean','sd','w1','w1_published'].forEach(function(f){ if (S[f]) S[f] = pick(S[f]); }); }); });
  });
  var st = {env: ENVS[0], state: null, k: 0, playing: false};
  var $ = function(id){ return document.getElementById(id); };
  function css(v){ return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
  function hex2rgb(h){ h = h.replace('#',''); if (h.length === 3) h = h.split('').map(function(c){return c+c;}).join(''); var n = parseInt(h,16); return [n>>16&255, n>>8&255, n&255]; }
  function mix(a,b,f){ return [a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f, a[2]+(b[2]-a[2])*f]; }
  function lerp(a,b,f){ return a + (b - a) * f; }
  function fmtInt(n){ return n.toLocaleString('en-US'); }
  function fmtW(v){ return v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v.toFixed(3); }

  // ---------- controls ----------
  ENVS.forEach(function(e){
    var b = document.createElement('button'); b.type = 'button'; b.textContent = NAMES[e]; b.id = 'env-' + e;
    b.addEventListener('click', function(){ setEnv(e); }); $('envs').appendChild(b);
  });
  function setEnv(e){
    st.env = e; var D = DATA[e];
    ENVS.forEach(function(x){ $('env-' + x).setAttribute('aria-pressed', x === e ? 'true' : 'false'); });
    if (D.kind === 'maze'){ setMaze(D); return; }
    leaveMaze();
    $('states').innerHTML = '';
    $('statewrap').hidden = D.states.length < 2;
    st.state = String(D.states[D.states.length > 1 ? 1 : 0].id);
    D.states.forEach(function(s){
      var b = document.createElement('button'); b.type = 'button'; b.textContent = s.label; b.id = 'st-' + s.id;
      b.addEventListener('click', function(){ st.state = String(s.id); markStates(); draw(); }); $('states').appendChild(b);
    });
    markStates();
    $('ck').max = D.steps.length - 1;
    if (st.k > D.steps.length - 1) st.k = D.steps.length - 1;
    buildPanels(); draw();
  }
  function markStates(){ DATA[st.env].states.forEach(function(s){ var b = $('st-' + s.id); if (b) b.setAttribute('aria-pressed', String(s.id) === st.state ? 'true' : 'false'); }); }

  var cvs = {};
  // Panel heading, always two lines so every panel's plot starts at the same height:
  // line 1 = method, line 2 = detail (config, or mean/std) with the metric on the right.
  function head(name, detail, id, metric){
    return '<div class="ph"><b>' + name + '</b><div class="ph2"><i>' + detail + '</i><span id="' + id + '">' + metric + '</span></div></div>';
  }
  function buildPanels(){
    var D = DATA[st.env], P = $('panels'); P.innerHTML = ''; cvs = {};
    D.arms.forEach(function(a){
      var d = document.createElement('div'); d.className = 'panel'; d.style.setProperty('--c', D.colors[a]);
      d.innerHTML = head(D.arm_labels[a].replace(/ \(.*\)$/, ''), (D.arm_labels[a].match(/\((.*)\)$/) || ['', ''])[1], 'w-' + a, '');
      var c = document.createElement('canvas'); c.setAttribute('data-h', '230'); c.setAttribute('data-h-stacked', '175'); c.setAttribute('role','img');
      c.setAttribute('aria-label', D.arm_labels[a] + ': flow paths over the velocity field with the endpoint histogram');
      d.appendChild(c); P.appendChild(d); cvs[a] = c;
    });
  }

  // ---------- drawing ----------
  // CSS height comes from data-h (never from the canvas buffer, which is scaled by devicePixelRatio: reading it back
  // made the canvas grow every frame on high-DPI screens). Panels are shorter when stacked in one column.
  function fit(c){
    var r = window.devicePixelRatio || 1, w = c.clientWidth;
    var h = parseInt(c.getAttribute('data-h'), 10);
    if (c.hasAttribute('data-aspect')) h = Math.round(w * parseFloat(c.getAttribute('data-aspect')));
    if (c.hasAttribute('data-h-stacked') && w > 520) h = parseInt(c.getAttribute('data-h-stacked'), 10);
    c.style.height = h + 'px';
    if (c.width !== Math.round(w * r)) c.width = Math.round(w * r);
    if (c.height !== Math.round(h * r)) c.height = Math.round(h * r);
    var g = c.getContext('2d'); g.setTransform(r,0,0,r,0,0); return {g:g, w:w, h:h};
  }
  // Catmull-Rom across checkpoints: C1-smooth motion through every saved checkpoint (no kinks at checkpoints)
  function cr(a, b, c, d, f){ var f2 = f * f, f3 = f2 * f; return 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f2 + (3 * b - a - 3 * c + d) * f3); }
  function crArr(A, B, C, Dd, f){ return B.map(function(row, i){ return Array.isArray(row) ? crArr(A[i], row, C[i], Dd[i], f) : cr(A[i], row, C[i], Dd[i], f); }); }
  function interp(L, k){
    var n = L.length - 1, k0 = Math.min(Math.floor(k), n), f = k - k0;
    if (f < 1e-6 || k0 >= n) return L[k0];
    return crArr(L[Math.max(k0 - 1, 0)], L[k0], L[k0 + 1], L[Math.min(k0 + 2, n)], f);
  }
  function interpLog(L, k){
    var n = L.length - 1, k0 = Math.min(Math.floor(k), n), f = k - k0, g = function(i){ return Math.log10(Math.max(L[Math.max(0, Math.min(n, i))], 1e-9)); };
    if (f < 1e-6 || k0 >= n) return L[k0];
    return Math.pow(10, cr(g(k0 - 1), g(k0), g(k0 + 1), g(k0 + 2), f));
  }

  function drawPanel(a){
    var D = DATA[st.env], S = D.arms_data[a].states[st.state], s = D.states.filter(function(x){ return String(x.id) === st.state; })[0];
    var G = D.grids[st.state], k0 = Math.floor(st.k), k1 = Math.min(k0 + 1, D.steps.length - 1), f = st.k - k0;
    var paths = interp(S.paths, st.k), field = interp(S.field, st.k);
    var hist = interp(S.hist, st.k).map(function(c){ return Math.max(0, c); });
    var C = fit(cvs[a]), g = C.g, W = C.w, H = C.h;
    var ink = css('--ink'), muted = css('--muted'), rule = css('--rule');
    var L = 36, R = 64, T = 6, B = 26, pw = W - L - R, ph = H - T - B;
    var zlo = Math.min(G.z[0], s.bins.lo), zhi = Math.max(G.z[G.z.length - 1], s.bins.hi);
    var X = function(t){ return L + t * pw; }, Y = function(z){ return T + (1 - (z - zlo) / (zhi - zlo)) * ph; };
    g.clearRect(0, 0, W, H);
    // field heatmap on an offscreen canvas (t across, z up)
    var nt = G.t.length, nz = G.z.length, off = document.createElement('canvas'); off.width = nt; off.height = nz;
    var og = off.getContext('2d'), img = og.createImageData(nt, nz), vl = D.video.field_vlim;
    var cn = hex2rgb(css('--neg')), cp = hex2rgb(css('--pos')), c0 = hex2rgb(css('--panel'));
    for (var i = 0; i < nt; i++) for (var j = 0; j < nz; j++){
      var v = Math.max(-1, Math.min(1, field[i][j] / vl)), col = v < 0 ? mix(c0, cn, -v) : mix(c0, cp, v), p = ((nz - 1 - j) * nt + i) * 4;
      img.data[p] = col[0]; img.data[p+1] = col[1]; img.data[p+2] = col[2]; img.data[p+3] = 255;
    }
    og.putImageData(img, 0, 0);
    g.imageSmoothingEnabled = true;
    g.drawImage(off, X(G.t[0]), Y(G.z[nz - 1]), X(G.t[nt - 1]) - X(G.t[0]), Y(G.z[0]) - Y(G.z[nz - 1]));
    // paths
    var tt = D.readout.path_t;
    g.strokeStyle = D.colors[a]; g.globalAlpha = .55; g.lineWidth = 1;
    for (var n = 0; n < paths[0].length; n++){
      g.beginPath();
      for (var q = 0; q < tt.length; q++){ var x = X(tt[q]), y = Y(paths[q][n]); if (q) g.lineTo(x, y); else g.moveTo(x, y); }
      g.stroke();
    }
    g.globalAlpha = 1;
    // frame + axes
    g.strokeStyle = rule; g.strokeRect(L, T, pw, ph);
    g.fillStyle = muted; g.font = '11px ' + css('--mono'); g.textAlign = 'right'; g.textBaseline = 'middle';
    niceTicks(zlo, zhi, 5).forEach(function(z){ g.fillText(z, L - 4, Y(z)); });
    g.textAlign = 'center'; g.textBaseline = 'top';
    [0, .5, 1].forEach(function(t){ g.fillText(t, X(t), T + ph + 4); });
    g.fillText('flow time t', L + pw / 2, T + ph + 13);
    // sideways histogram (model filled, reference outline)
    var hx = L + pw + 6, hw = R - 10, nb = s.bins.n, bw = (s.bins.hi - s.bins.lo) / nb, ref = s.ref.hist;
    var mp = hist.map(function(c){ return c / D.readout.n_hist; }), mx = Math.max.apply(null, mp.concat(ref)) || 1;
    g.fillStyle = D.colors[a]; g.globalAlpha = .6;
    for (var b = 0; b < nb; b++){ var y0 = Y(s.bins.lo + (b + 1) * bw), y1 = Y(s.bins.lo + b * bw); g.fillRect(hx, y0, mp[b] / mx * hw, Math.max(1, y1 - y0)); }
    g.globalAlpha = 1; g.strokeStyle = css('--refline'); g.lineWidth = 1.2; g.beginPath();
    for (b = 0; b < nb; b++){ var ya = Y(s.bins.lo + b * bw), yb = Y(s.bins.lo + (b + 1) * bw), xr = hx + ref[b] / mx * hw; if (b) g.lineTo(xr, ya); else g.moveTo(hx, ya); g.lineTo(xr, yb); }
    g.lineTo(hx, Y(s.bins.hi)); g.stroke();
    g.fillStyle = muted; g.textAlign = 'center'; g.fillText('t = 1', hx + hw / 2, T + ph + 4);
    var w = interpLog(S.w1_published, st.k);
    $('w-' + a).textContent = 'W₁ ' + fmtW(w);
  }
  function niceTicks(lo, hi, n){
    var span = hi - lo, step = Math.pow(10, Math.floor(Math.log10(span / n))), err = span / n / step;
    step *= err >= 7.5 ? 10 : err >= 3 ? 5 : err >= 1.5 ? 2 : 1;
    var out = []; for (var v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(+v.toFixed(6)); return out;
  }

  function drawStrip(){
    var D = DATA[st.env], c = $('w1c'), C = fit(c), g = C.g, W = C.w, H = C.h;
    var ink = css('--ink'), muted = css('--muted'), rule = css('--rule');
    var L = 46, R = 12, T = 8, B = 28, pw = W - L - R, ph = H - T - B;
    var lx = function(s){ return Math.log10(1 + s); }, xmax = lx(D.steps[D.steps.length - 1]);
    var X = function(s){ return L + lx(s) / xmax * pw; };
    var all = []; D.arms.forEach(function(a){ all = all.concat(D.arms_data[a].states[st.state].w1_published); });
    var ylo = Math.log10(Math.min.apply(null, all) * .8), yhi = Math.log10(Math.max.apply(null, all) * 1.25);
    var Y = function(v){ return T + (1 - (Math.log10(v) - ylo) / (yhi - ylo)) * ph; };
    g.clearRect(0, 0, W, H);
    g.strokeStyle = rule; g.lineWidth = 1; g.fillStyle = muted; g.font = '11px ' + css('--mono');
    g.textAlign = 'right'; g.textBaseline = 'middle';
    for (var e = Math.ceil(ylo); e <= Math.floor(yhi); e++){ var y = Y(Math.pow(10, e)); g.beginPath(); g.moveTo(L, y); g.lineTo(L + pw, y); g.stroke(); g.fillText(Math.pow(10, e) >= 1 ? Math.pow(10, e) : Math.pow(10, e).toPrecision(1), L - 4, y); }
    g.textAlign = 'center'; g.textBaseline = 'top';
    [0, 100, 1000, 10000, D.steps[D.steps.length - 1]].forEach(function(s){ g.fillText(s >= 1000 ? (s / 1000) + 'k' : s, X(s), T + ph + 4); });
    g.fillText('training step', L + pw / 2, T + ph + 15);
    var k0 = Math.floor(st.k), k1 = Math.min(k0 + 1, D.steps.length - 1), f = st.k - k0;
    var sx = Math.pow(10, lerp(lx(D.steps[k0]), lx(D.steps[k1]), f)) - 1;
    g.strokeStyle = ink; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(X(sx), T); g.lineTo(X(sx), T + ph); g.stroke(); g.setLineDash([]);
    D.arms.forEach(function(a){
      var w = D.arms_data[a].states[st.state].w1_published;
      g.strokeStyle = D.colors[a]; g.lineWidth = 2; g.beginPath();
      D.steps.forEach(function(s, i){ var x = X(s), y = Y(w[i]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke();
      g.fillStyle = D.colors[a]; g.beginPath(); g.arc(X(sx), Y(interpLog(w, st.k)), 4, 0, 7); g.fill();
    });
  }

  function draw(){
    if (DATA[st.env].kind === 'maze'){ drawMaze(); return; }
    var D = DATA[st.env], k0 = Math.floor(st.k), k1 = Math.min(k0 + 1, D.steps.length - 1), f = st.k - k0;
    D.arms.forEach(drawPanel); drawStrip();
    var step = f > 0 ? 'between ' + fmtInt(D.steps[k0]) + ' and ' + fmtInt(D.steps[k1]) : fmtInt(D.steps[k0]);
    $('stepout').textContent = 'step ' + step + ' / ' + fmtInt(D.final_step);
    $('ck').value = st.k;
  }


  // ---------- OGBench teleport maze: mean / std colour maps over training ----------
  var VIRIDIS = ['#440154','#482878','#3e4989','#31688e','#26828e','#1f9e89','#35b779','#6ece58','#b5de2b','#fde725'];
  var MAGMA = ['#000004','#1c1044','#4f127b','#812581','#b5367a','#e55064','#fb8761','#fec287','#fcfdbf'];
  function lut(stops){ var c = stops.map(hex2rgb), out = []; for (var i = 0; i < 256; i++){ var x = i / 255 * (c.length - 1), k = Math.min(Math.floor(x), c.length - 2); out.push(mix(c[k], c[k + 1], x - k)); } return out; }
  var LUT = {mean: lut(VIRIDIS), sd: lut(MAGMA)};
  var mazeBits = null, savedLab = null;
  function decodeMaze(D){
    if (D._dec) return;
    var dq = function(s){ return Array.from(b64u8(s)); };
    D._ref = {mean: dq(D.ref.mean_q), sd: dq(D.ref.sd_q)};
    D.arms.forEach(function(a){ var A = D.arms_data[a]; A._mean = A.mean_q.map(dq); A._sd = A.sd_q.map(dq); });
    D._dec = true;
  }
  function leaveMaze(){
    var lg = document.querySelector('.legend'); if (lg) lg.hidden = false;
    if (savedLab !== null) document.querySelector('.strip .lab').textContent = savedLab;
    $('panels').style.gridTemplateColumns = '';
  }
  function setMaze(D){
    decodeMaze(D);
    $('statewrap').hidden = true; $('states').innerHTML = ''; st.state = 'maze';
    var lab = document.querySelector('.strip .lab'); if (savedLab === null) savedLab = lab.textContent;
    lab.textContent = 'W₁ to the Monte Carlo reference, averaged over the 2,880 maze points, vs training step (log y; marker = current checkpoint)';
    var lg = document.querySelector('.legend'); if (lg) lg.hidden = true;
    $('ck').max = D.steps.length - 1; if (st.k > D.steps.length - 1) st.k = D.steps.length - 1;
    var P = $('panels'); P.innerHTML = ''; P.style.gridTemplateColumns = window.innerWidth < 760 ? 'repeat(2,minmax(0,1fr))' : 'repeat(4,minmax(0,1fr))'; cvs = {};
    // two rows in one view: mean of the return (top) and its standard deviation (bottom); columns = reference + critics
    ['mean', 'sd'].forEach(function(which){
      ['ref'].concat(D.arms).forEach(function(a){
        var d = document.createElement('div'); d.className = 'panel'; d.style.setProperty('--c', D.colors[a] || '#555');
        var name = a === 'ref' ? 'MC reference' : D.arm_labels[a].replace(/ \(.*\)$/, '');
        d.innerHTML = head(name, which === 'sd' ? 'std' : 'mean', 'w-' + a + '-' + which, a === 'ref' ? D.ref.n + ' draws/pt' : '');
        var c = document.createElement('canvas'); c.setAttribute('data-h', '170'); c.setAttribute('data-aspect', '0.72'); c.setAttribute('role', 'img');
        c.setAttribute('aria-label', name + ': map of the return ' + (which === 'sd' ? 'standard deviation' : 'mean') + ' over the maze');
        d.appendChild(c); P.appendChild(d); cvs[a + '-' + which] = c;
      });
    });
    draw();
  }
  function crVec(L, k){
    var n = L.length - 1, k0 = Math.min(Math.floor(k), n), f = k - k0;
    if (f < 1e-6 || k0 >= n) return L[k0];
    var A = L[Math.max(k0 - 1, 0)], B = L[k0], C = L[k0 + 1], E = L[Math.min(k0 + 2, n)], o = new Array(B.length);
    for (var i = 0; i < B.length; i++) o[i] = Math.max(0, Math.min(255, cr(A[i], B[i], C[i], E[i], f)));
    return o;
  }
  function drawMap(c, vals, which, D){
    var Cf = fit(c), g = Cf.g, W = Cf.w, H = Cf.h, R = D.raster, lay = D.layout, ink = css('--ink');
    if (W < 80) return;   // not laid out yet
    var cbw = 54, mw = W - cbw, sc = Math.min(mw / R.W, (H - 4) / R.H), ox = (mw - R.W * sc) / 2, oy = (H - R.H * sc) / 2;
    g.clearRect(0, 0, W, H);
    var off = document.createElement('canvas'); off.width = R.W; off.height = R.H;
    var og = off.getContext('2d'), img = og.createImageData(R.W, R.H), wall = hex2rgb(css('--rule')), L = LUT[which];
    for (var p = 0; p < img.data.length; p += 4){ img.data[p] = wall[0]; img.data[p + 1] = wall[1]; img.data[p + 2] = wall[2]; img.data[p + 3] = 255; }
    for (var k = 0; k < vals.length; k++){
      var col = L[Math.round(vals[k])], q = ((R.H - 1 - R.ri[k]) * R.W + R.rj[k]) * 4;
      img.data[q] = col[0]; img.data[q + 1] = col[1]; img.data[q + 2] = col[2];
    }
    og.putImageData(img, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(off, ox, oy, R.W * sc, R.H * sc);
    var cx = function(j){ return ox + (j * R.sub + R.sub / 2) * sc; }, cy = function(i){ return oy + (R.H - i * R.sub - R.sub / 2) * sc; }, rr = R.sub * sc * 0.42;
    g.lineWidth = 1.6; g.strokeStyle = '#d53f8c';
    lay.in_portals.forEach(function(ij){ g.beginPath(); g.arc(cx(ij[1]), cy(ij[0]), rr, 0, 7); g.stroke(); });
    Object.keys(lay.out_portals).forEach(function(k){ var ij = lay.out_portals[k]; g.strokeStyle = k === 'trap' ? '#e53e3e' : '#d53f8c'; g.setLineDash([3, 2]); g.strokeRect(cx(ij[1]) - rr, cy(ij[0]) - rr, 2 * rr, 2 * rr); g.setLineDash([]); });
    g.fillStyle = '#fde047'; g.strokeStyle = '#111'; g.lineWidth = 1; star(g, cx(lay.goal_ij[1]), cy(lay.goal_ij[0]), rr * 0.9); 
    g.font = '600 10px ' + css('--mono'); g.textAlign = 'center'; g.textBaseline = 'middle';
    D.points.forEach(function(pt){ var x = cx(pt.ij[1]), y = cy(pt.ij[0]); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.strokeStyle = '#111'; g.stroke(); g.fillStyle = '#111'; g.fillText(pt.marker, x, y + 0.5); });
    // colour bar
    var lim = D.limits[which], bx = mw + 12, by = oy + 4, bh = R.H * sc - 8;
    for (var t = 0; t < bh; t++){ var cc = L[Math.round((1 - t / bh) * 255)]; g.fillStyle = 'rgb(' + cc.map(Math.round).join(',') + ')'; g.fillRect(bx, by + t, 10, 1.2); }
    g.fillStyle = css('--muted'); g.font = '10px ' + css('--mono'); g.textAlign = 'left';
    g.fillText(Math.round(lim[1]), bx + 13, by + 4); g.fillText(Math.round(lim[0]), bx + 13, by + bh - 2);
  }
  function star(g, x, y, r){ g.beginPath(); for (var i = 0; i < 10; i++){ var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.closePath(); g.fill(); g.stroke(); }
  function drawMaze(){
    var D = DATA[st.env], k = st.k;
    ['mean', 'sd'].forEach(function(which){
      drawMap(cvs['ref-' + which], D._ref[which], which, D);
      D.arms.forEach(function(a){
        var A = D.arms_data[a]; drawMap(cvs[a + '-' + which], crVec(which === 'sd' ? A._sd : A._mean, k), which, D);
        var s0 = A.summary[Math.floor(k)], s1 = A.summary[Math.min(Math.floor(k) + 1, A.summary.length - 1)], f = k - Math.floor(k);
        var v = function(key){ return lerp(s0[key], s1[key], f); };
        $('w-' + a + '-' + which).textContent = which === 'sd' ? 'ratio ' + v('sd_ratio').toFixed(2) : 'W₁ ' + v('W1').toFixed(1);
      });
    });
    drawMazeStrip(D);
    var k0 = Math.floor(k), k1 = Math.min(k0 + 1, D.steps.length - 1), f = k - k0;
    $('stepout').textContent = 'step ' + (f > 0 ? 'between ' + fmtInt(D.steps[k0]) + ' and ' + fmtInt(D.steps[k1]) : fmtInt(D.steps[k0])) + ' / ' + fmtInt(D.final_step);
    $('ck').value = k;
  }
  function drawMazeStrip(D){
    var c = $('w1c'), C = fit(c), g = C.g, W = C.w, H = C.h, muted = css('--muted'), rule = css('--rule'), ink = css('--ink');
    var L = 46, R = 12, T = 8, B = 28, pw = W - L - R, ph = H - T - B, xmax = D.final_step;
    var X = function(s){ return L + s / xmax * pw; }, all = [];
    D.arms.forEach(function(a){ D.arms_data[a].summary.forEach(function(s){ all.push(s.W1); }); });
    var ylo = Math.log10(Math.min.apply(null, all) * 0.8), yhi = Math.log10(Math.max.apply(null, all) * 1.25), Y = function(v){ return T + (1 - (Math.log10(v) - ylo) / (yhi - ylo)) * ph; };
    g.clearRect(0, 0, W, H); g.strokeStyle = rule; g.lineWidth = 1; g.fillStyle = muted; g.font = '11px ' + css('--mono');
    g.textAlign = 'right'; g.textBaseline = 'middle';
    [10, 20, 50, 100, 200].forEach(function(v){ if (Math.log10(v) < ylo || Math.log10(v) > yhi) return; var y = Y(v); g.beginPath(); g.moveTo(L, y); g.lineTo(L + pw, y); g.stroke(); g.fillText(v, L - 4, y); });
    g.textAlign = 'center'; g.textBaseline = 'top';
    [0, 250000, 500000, 750000, 1000000].forEach(function(s){ g.fillText(s ? (s / 1e6) + 'M' : 0, X(s), T + ph + 4); });
    var sx = lerp(D.steps[Math.floor(st.k)], D.steps[Math.min(Math.floor(st.k) + 1, D.steps.length - 1)], st.k - Math.floor(st.k));
    g.strokeStyle = ink; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(X(sx), T); g.lineTo(X(sx), T + ph); g.stroke(); g.setLineDash([]);
    D.arms.forEach(function(a){
      var S = D.arms_data[a].summary; g.strokeStyle = D.colors[a]; g.lineWidth = 2; g.beginPath();
      S.forEach(function(s, i){ var x = X(D.steps[i]), y = Y(s.W1); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke();
      var k0 = Math.floor(st.k), k1 = Math.min(k0 + 1, S.length - 1); g.fillStyle = D.colors[a]; g.beginPath(); g.arc(X(sx), Y(lerp(S[k0].W1, S[k1].W1, st.k - k0)), 4, 0, 7); g.fill();
    });
  }

  // ---------- play ----------
  // Playback pacing: each checkpoint gap gets screen time in proportion to how far the paths move across it
  // (summed over critics, ^0.6 so quiet late gaps still show), so the run from noise to convergence plays at an
  // even visual speed instead of flashing through the early, fast-changing checkpoints.
  var raf = null, last = 0, DURATION = 18, pace = null;
  // Playback speed: 0.25x to 4x on a log scale; 1x plays the whole run in DURATION seconds.
  var SPEEDS = [0.25, 0.4, 0.6, 1, 1.5, 2, 2.5, 3, 4], SPEED = 1;
  $('speed').addEventListener('input', function(){ SPEED = SPEEDS[+this.value]; $('speedout').textContent = SPEED + '×'; });
  function buildPace(){
    if (DATA[st.env].kind === 'maze'){ var cu = [], m = DATA[st.env].steps.length - 1; for (var z = 0; z <= m; z++) cu.push(z / m); pace = {env: st.env, state: st.state, cum: cu}; return; }
    var D = DATA[st.env], n = D.steps.length - 1, w = [], tot = 0;
    for (var k = 0; k < n; k++){
      var d = 0;
      D.arms.forEach(function(a){
        var P = D.arms_data[a].states[st.state].paths, A = P[k], B = P[k + 1], s = 0, c = 0;
        for (var q = 0; q < A.length; q++) for (var i = 0; i < A[q].length; i++){ s += Math.abs(B[q][i] - A[q][i]); c++; }
        d += s / c;
      });
      w.push(Math.pow(d + 1e-3, 0.6)); tot += w[k];
    }
    var cum = [0]; w.forEach(function(x){ cum.push(cum[cum.length - 1] + x / tot); });
    pace = {env: st.env, state: st.state, cum: cum};
  }
  function kOfU(u){
    var c = pace.cum, k = 0; while (k < c.length - 2 && c[k + 1] < u) k++;
    return k + Math.min(1, Math.max(0, (u - c[k]) / Math.max(c[k + 1] - c[k], 1e-9)));
  }
  function uOfK(k){ var c = pace.cum, k0 = Math.min(Math.floor(k), c.length - 2); return c[k0] + (c[k0 + 1] - c[k0]) * (k - k0); }
  function tick(ts){
    if (!st.playing) return;
    if (!pace || pace.env !== st.env || pace.state !== st.state) buildPace();
    if (last) { st.u = Math.min(1, st.u + (ts - last) / 1000 / DURATION * SPEED); st.k = kOfU(st.u); }
    last = ts;
    if (st.u >= 1){ st.k = DATA[st.env].steps.length - 1; draw(); stop(); return; }
    draw(); raf = requestAnimationFrame(tick);
  }
  function stop(){ st.playing = false; last = 0; $('play').textContent = 'Play'; if (raf) cancelAnimationFrame(raf); }
  $('play').addEventListener('click', function(){
    if (st.playing) { stop(); return; }
    if (st.k >= DATA[st.env].steps.length - 1) st.k = 0;
    buildPace(); st.u = st.k > 0 ? uOfK(st.k) : -0.05;   // short hold on the untrained field before it moves
    st.playing = true; $('play').textContent = 'Pause'; raf = requestAnimationFrame(tick);
  });
  $('ck').addEventListener('input', function(){ stop(); st.k = parseFloat(this.value); draw(); });
  window.addEventListener('resize', draw);
  if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  new MutationObserver(draw).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});

  st.k = DATA[ENVS[0]].steps.length - 1;
  setEnv(ENVS[0]);
})();
