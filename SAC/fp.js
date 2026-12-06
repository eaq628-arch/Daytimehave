/* 现场演示：浏览器指纹。只在本机计算，不发送任何数据。 */
(function () {
  var box = document.getElementById('fp');
  if (!box) return;
  var L = (document.documentElement.lang || 'zh').slice(0, 2);
  var T = {
    zh: {
      dev: '设备', br: '浏览器', scr: '屏幕', win: '窗口', lang: '语言', tz: '时区', time: '你那边现在是',
      cpu: '处理器', mem: '内存', gpu: '显卡', bat: '电量', net: '网络', touch: '触屏', dark: '深色模式', fonts: '装了哪些字体',
      blocked: '读不到（浏览器挡住了）', cores: ' 核', gb: '约 {n} GB', charging: '充电中', notCharging: '没在充电',
      touchY: '支持，最多 {n} 个手指', touchN: '不支持', on: '开', off: '关', fontsN: '认出 {n} 种：', none: '一种都没认出来',
      again: '再点一次', wechat: '微信内置浏览器', xhs: '小红书内置浏览器', ig: 'Instagram 内置浏览器', douyin: '抖音内置浏览器'
    },
    it: {
      dev: 'Dispositivo', br: 'Browser', scr: 'Schermo', win: 'Finestra', lang: 'Lingua', tz: 'Fuso orario', time: 'Da te adesso sono le',
      cpu: 'Processore', mem: 'Memoria', gpu: 'Scheda video', bat: 'Batteria', net: 'Rete', touch: 'Touch', dark: 'Tema scuro', fonts: 'Font installati',
      blocked: 'non leggibile (bloccato dal browser)', cores: ' core', gb: 'circa {n} GB', charging: 'in carica', notCharging: 'non in carica',
      touchY: 'sì, fino a {n} dita', touchN: 'no', on: 'attivo', off: 'disattivo', fontsN: 'ne ho riconosciuti {n}: ', none: 'nessuno riconosciuto',
      again: 'Riprova', wechat: 'browser interno di WeChat', xhs: 'browser interno di Xiaohongshu', ig: 'browser interno di Instagram', douyin: 'browser interno di Douyin'
    },
    en: {
      dev: 'Device', br: 'Browser', scr: 'Screen', win: 'Window', lang: 'Language', tz: 'Time zone', time: 'Your local time',
      cpu: 'Processor', mem: 'Memory', gpu: 'Graphics', bat: 'Battery', net: 'Network', touch: 'Touch', dark: 'Dark mode', fonts: 'Installed fonts',
      blocked: 'unreadable (blocked by your browser)', cores: ' cores', gb: 'about {n} GB', charging: 'charging', notCharging: 'not charging',
      touchY: 'yes, up to {n} fingers', touchN: 'no', on: 'on', off: 'off', fontsN: 'found {n}: ', none: 'none found',
      again: 'Run again', wechat: 'WeChat in-app browser', xhs: 'Xiaohongshu in-app browser', ig: 'Instagram in-app browser', douyin: 'Douyin in-app browser'
    }
  }[L] || null;
  if (!T) return;
  var locale = { zh: 'zh-CN', it: 'it-IT', en: 'en-GB' }[L];
  var ua = navigator.userAgent;

  function f(s, n) { return s.replace('{n}', n); }

  function device() {
    var m;
    if ((m = ua.match(/iPhone OS (\d+)_(\d+)/))) return 'iPhone · iOS ' + m[1] + '.' + m[2];
    if ((m = ua.match(/iPad.*OS (\d+)_(\d+)/))) return 'iPad · iPadOS ' + m[1] + '.' + m[2];
    if (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) return 'iPad';
    if ((m = ua.match(/Android ([\d.]+);\s*([^;)]+)/))) return 'Android ' + m[1] + (m[2] && m[2] !== 'K' ? ' · ' + m[2].trim() : '');
    if (/Android/.test(ua)) return 'Android';
    if ((m = ua.match(/Mac OS X (\d+)[_.](\d+)/))) return 'Mac · macOS';
    if (/Windows/.test(ua)) return 'Windows';
    if (/CrOS/.test(ua)) return 'Chromebook';
    if (/Linux/.test(ua)) return 'Linux';
    return null;
  }

  function browser() {
    var app = /MicroMessenger/i.test(ua) ? T.wechat : /xhsdiscover/i.test(ua) ? T.xhs : /Instagram/.test(ua) ? T.ig : /aweme|BytedanceWebview/i.test(ua) ? T.douyin : null;
    var list = [[/EdgA?\/([\d]+)/, 'Edge'], [/OPR\/([\d]+)/, 'Opera'], [/SamsungBrowser\/([\d]+)/, 'Samsung Internet'], [/FxiOS\/([\d]+)/, 'Firefox'], [/Firefox\/([\d]+)/, 'Firefox'], [/CriOS\/([\d]+)/, 'Chrome'], [/Chrome\/([\d]+)/, 'Chrome'], [/Version\/([\d.]+).*Safari/, 'Safari']];
    for (var i = 0; i < list.length; i++) {
      var m = ua.match(list[i][0]);
      if (m) return (app ? app + ' · ' : '') + list[i][1] + ' ' + m[1];
    }
    return app;
  }

  function gpu() {
    try {
      var c = document.createElement('canvas'), g = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (!g) return null;
      var e = g.getExtension('WEBGL_debug_renderer_info');
      var r = e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER);
      return String(r).replace(/^ANGLE \((.*)\)$/, '$1').replace(/, (?:Direct3D|OpenGL|Metal|Vulkan).*$/, '').replace(/\s*\(0x[0-9A-F]+\)/i, '');
    } catch (err) { return null; }
  }

  function fonts() {
    var cand = ['Arial', 'Helvetica', 'Helvetica Neue', 'Times New Roman', 'Georgia', 'Verdana', 'Tahoma', 'Trebuchet MS', 'Courier New', 'Comic Sans MS', 'Impact', 'Palatino', 'Garamond', 'Futura', 'Gill Sans', 'Avenir', 'Optima', 'Didot', 'Baskerville', 'Menlo', 'Monaco', 'Consolas', 'Calibri', 'Cambria', 'Segoe UI', 'Lucida Grande', 'Roboto', 'Ubuntu', 'Papyrus', 'Marker Felt', 'Chalkboard SE', 'PingFang SC', 'Hiragino Sans GB', 'Songti SC', 'Kaiti SC', 'STHeiti', 'Microsoft YaHei', 'SimSun', 'SimHei', 'KaiTi', 'FangSong', 'MiSans', 'HarmonyOS Sans SC', 'Apple SD Gothic Neo', 'Hiragino Sans'];
    var c = document.createElement('canvas').getContext('2d'), s = 'mmmmmmmmmlli WWW 网络安全 ñ@#', base = ['monospace', 'serif', 'sans-serif'], w = {};
    base.forEach(function (b) { c.font = '72px ' + b; w[b] = c.measureText(s).width; });
    return cand.filter(function (n) {
      return base.some(function (b) { c.font = '72px "' + n + '",' + b; return c.measureText(s).width !== w[b]; });
    });
  }

  function canvasHash() {
    try {
      var cv = document.createElement('canvas'); cv.width = 240; cv.height = 60;
      var c = cv.getContext('2d');
      c.textBaseline = 'top'; c.font = '16px Arial'; c.fillStyle = '#FF48B0'; c.fillRect(100, 5, 80, 30);
      c.fillStyle = '#0078BF'; c.fillText('Cyber 网络安全 🐥 0.1', 4, 10);
      c.fillStyle = 'rgba(255,72,176,.6)'; c.font = '18px serif'; c.fillText('Cyber 网络安全 🐥 0.1', 8, 30);
      c.beginPath(); c.arc(200, 30, 20, 0, 5); c.stroke();
      return cv.toDataURL();
    } catch (err) { return ''; }
  }

  function hash(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    var hex = ((h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0')).toUpperCase();
    return hex.slice(0, 4) + '-' + hex.slice(4, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16);
  }

  function collect(done) {
    var rows = [], stable = [];
    function add(k, v, keep) { rows.push([T[k], v]); if (keep !== false) stable.push(k + ':' + v); }
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (err) {}
    add('dev', device() || T.blocked);
    add('br', browser() || T.blocked);
    add('scr', screen.width + ' × ' + screen.height + ' · ' + (window.devicePixelRatio || 1) + 'x');
    add('win', innerWidth + ' × ' + innerHeight, false);
    add('lang', (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]).join(', '));
    add('tz', tz || T.blocked);
    var now = new Date();
    add('time', now.toLocaleDateString(locale, { weekday: 'long' }) + ' ' + now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }), false);
    add('cpu', navigator.hardwareConcurrency ? navigator.hardwareConcurrency + T.cores : T.blocked);
    add('mem', navigator.deviceMemory ? f(T.gb, navigator.deviceMemory) : T.blocked);
    add('gpu', gpu() || T.blocked);
    var con = navigator.connection;
    add('net', con && con.effectiveType ? con.effectiveType.toUpperCase() + (con.downlink ? ' · ' + con.downlink + ' Mbps' : '') : T.blocked, false);
    add('touch', navigator.maxTouchPoints > 0 ? f(T.touchY, navigator.maxTouchPoints) : T.touchN);
    add('dark', matchMedia('(prefers-color-scheme: dark)').matches ? T.on : T.off);
    var fl = fonts();
    add('fonts', fl.length ? f(T.fontsN, fl.length) + fl.join(', ') : T.none);
    stable.push(canvasHash());
    var finish = function (b) {
      if (b) rows.splice(10, 0, [T.bat, Math.round(b.level * 100) + '% · ' + (b.charging ? T.charging : T.notCharging)]);
      else rows.splice(10, 0, [T.bat, T.blocked]);
      done(rows, hash(stable.join('|')));
    };
    if (navigator.getBattery) navigator.getBattery().then(finish, function () { finish(null); });
    else finish(null);
  }

  var btn = box.querySelector('.fp-go'), out = box.querySelector('.fp-out'), dl = box.querySelector('dl'), idEl = box.querySelector('.fp-id b');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  btn.addEventListener('click', function () {
    btn.disabled = true;
    collect(function (rows, id) {
      dl.innerHTML = '';
      out.hidden = false;
      idEl.textContent = '';
      rows.forEach(function (r, i) {
        var d = document.createElement('div');
        d.className = 'fp-row' + (r[1] === T.blocked ? ' fp-no' : '') + (r[0] === T.fonts ? ' fp-wide' : '');
        d.innerHTML = '<dt></dt><dd></dd>';
        d.firstChild.textContent = r[0]; d.lastChild.textContent = r[1];
        if (!still) d.style.animationDelay = (i * 70) + 'ms';
        dl.appendChild(d);
      });
      var hex = '0123456789ABCDEF', n = 0, steps = still ? 0 : 18, delay = still ? 0 : rows.length * 70;
      setTimeout(function tick() {
        if (n++ < steps) {
          idEl.textContent = id.replace(/[0-9A-F]/g, function () { return hex[Math.random() * 16 | 0]; });
          setTimeout(tick, 45);
        } else {
          idEl.textContent = id;
          btn.textContent = T.again;
          btn.disabled = false;
          btn.hidden = false;
        }
      }, delay);
    });
  });
  btn.hidden = true;
  var run = function () { if (!out.hidden || btn.disabled) return; btn.click(); };
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { io.disconnect(); setTimeout(run, 300); }
    }, { threshold: 0.35 });
    io.observe(box);
  } else run();
})();
