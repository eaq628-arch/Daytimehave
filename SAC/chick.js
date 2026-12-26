/* 首页：锁开着、鸡块探头 → 钥匙飞进锁孔转两圈锁上，鸡块缩回，钥匙拔出；点锁可以再打开 */
(function () {
  var lock = document.querySelector('.hero .lock'), hero = document.querySelector('.hero');
  if (!lock || !hero) return;
  var L = (document.documentElement.lang || 'zh').slice(0, 2);
  var say = { zh: '密码也别设成 123456', it: 'E la password non metterla 123456!', en: "And don't make your password 123456!" }[L] || '123456?';
  var NS = 'http://www.w3.org/2000/svg';
  lock.querySelectorAll('path').forEach(function (p) { p.classList.add('sh'); });
  var defs = document.createElementNS(NS, 'defs');
  defs.innerHTML = '<clipPath id="chick-clip"><rect x="0" y="0" width="900" height="506"/></clipPath>';
  var g = document.createElementNS(NS, 'g');
  g.setAttribute('clip-path', 'url(#chick-clip)');
  g.innerHTML =
    '<g class="chick"><g transform="translate(450 452)">' +
      '<ellipse cx="-74" cy="14" rx="20" ry="30" transform="rotate(25 -74 14)" fill="#F6CE62"/>' +
      '<ellipse cx="74" cy="14" rx="20" ry="30" transform="rotate(-25 74 14)" fill="#F6CE62"/>' +
      '<ellipse cx="0" cy="0" rx="80" ry="74" fill="#FFE38A"/>' +
      '<ellipse cx="0" cy="34" rx="56" ry="34" fill="#FFF0B8" opacity=".8"/>' +
      '<g class="eyes"><circle cx="-26" cy="-12" r="8" fill="#2A2A2A"/><circle cx="26" cy="-12" r="8" fill="#2A2A2A"/>' +
      '<circle cx="-23" cy="-15" r="2.6" fill="#fff"/><circle cx="29" cy="-15" r="2.6" fill="#fff"/></g>' +
      '<path d="M-11 4 L0 -3 L11 4 L0 15 Z" fill="#FF9A3C"/><path d="M-11 4 L11 4" stroke="#E07B22" stroke-width="2"/>' +
      '<ellipse cx="-46" cy="10" rx="12" ry="7" fill="#FF48B0" opacity=".35"/><ellipse cx="46" cy="10" rx="12" ry="7" fill="#FF48B0" opacity=".35"/>' +
    '</g></g>';
  lock.insertBefore(defs, lock.firstChild);
  lock.insertBefore(g, lock.querySelector('g'));
  var bub = document.createElement('div');
  bub.className = 'chick-say'; bub.setAttribute('role', 'status'); bub.textContent = say;
  hero.appendChild(bub);

  function place() {
    var h = hero.getBoundingClientRect(), r = lock.getBoundingClientRect();
    var sx = r.width / 508, sy = r.height / 800;
    bub.style.right = (h.right - (r.left + (430 - 196) * sx)) + 'px';
    bub.style.bottom = (h.bottom - (r.top + (360 - 120) * sy)) + 'px';
  }
  // 钥匙：画在锁孔中心 (450,660)，前视图里转钥匙就是绕锁孔平面旋转
  var key = document.createElementNS(NS, 'g');
  key.setAttribute('class', 'key');
  key.setAttribute('opacity', '0');
  // 钥匙横着插在锁孔里：尖端在锁孔中心，柄朝右。转钥匙 = 绕自身横轴翻转（scaleY 按 cos 变化）
  var shapes = '<rect x="-6" y="-13" width="140" height="26" rx="3"/><rect x="124" y="-30" width="22" height="60" rx="6"/><circle cx="208" cy="0" r="64"/>';
  key.innerHTML =
    '<g transform="translate(7 7)" style="fill:var(--pink)">' + shapes + '</g>' +
    '<g style="fill:var(--paper);stroke:var(--blue)" stroke-width="7" stroke-linejoin="round">' + shapes + '</g>' +
    '<circle cx="222" cy="0" r="20" style="fill:var(--pink);stroke:var(--blue)" stroke-width="5"/>';
  var keyWrap = document.createElementNS(NS, 'g');
  keyWrap.setAttribute('transform', 'translate(450 660) scale(.72)'); keyWrap.setAttribute('class', 'keywrap');
  keyWrap.appendChild(key);
  lock.appendChild(keyWrap);

  var open = false, busy = false;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show() { open = true; hero.classList.add('egg'); place(); lock.classList.add('open'); setTimeout(function () { if (open) bub.classList.add('show'); }, 450); }
  function hide() { open = false; lock.classList.remove('open'); bub.classList.remove('show'); setTimeout(function () { if (!open) hero.classList.remove('egg'); }, 450); }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function out(t) { return 1 - Math.pow(1 - t, 3); }
  // 时间轴（毫秒）：从右边滑进锁孔 0–650，停顿，在孔里转两圈 800–2400（第二圈时锁上、小鸡缩回），到底回拧一下 2400–2650，拔出 2800–3350
  function lockWithKey() {
    if (busy) return;
    if (still) { hide(); return; }
    busy = true;
    var t0 = null, closed = false;
    function set(x, sy, op) {
      key.setAttribute('transform', 'translate(' + x + ' 0) scale(1 ' + sy + ')');
      key.setAttribute('opacity', op);
    }
    function frame(now) {
      if (t0 === null) t0 = now;
      var t = now - t0, p;
      if (t < 650) { p = out(t / 650); set(240 * (1 - p), 1, Math.min(1, t / 200)); }
      else if (t < 800) set(0, 1, 1);
      else if (t < 2400) {
        p = ease((t - 800) / 1600); set(0, Math.cos(p * 4 * Math.PI), 1);
        if (!closed && p > .6) { closed = true; hide(); }
      }
      else if (t < 2650) { p = (t - 2400) / 250; set(0, Math.cos(.35 * Math.sin(p * Math.PI)), 1); }
      else if (t < 2800) set(0, 1, 1);
      else if (t < 3350) { p = out((t - 2800) / 550); set(220 * p, 1, 1 - p); }
      else { set(0, 1, 0); busy = false; return; }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  // 在开头停留超过 4 秒：钥匙又插回锁孔，鸡块从锁下面跳出来叼走钥匙，带着页面往下滑
  var thief = document.createElementNS(NS, 'g');
  thief.setAttribute('class', 'thief');
  thief.setAttribute('opacity', '0');
  var art = lock.querySelector('.chick > g').cloneNode(true);
  art.removeAttribute('transform');
  thief.appendChild(art);
  keyWrap.appendChild(thief);
  // 从打开页面算起 4 秒（钥匙还没锁完就等锁完）还停在开头就偷；中途往下滑过就取消
  var stolen = still, idle = null;
  if (!still) idle = setTimeout(function tryNow() { if (busy) { idle = setTimeout(tryNow, 300); return; } steal(); }, 4000);
  addEventListener('scroll', function () {
    if (!stolen && scrollY > innerHeight * 0.3) { clearTimeout(idle); stolen = true; }
  }, { passive: true });
  function steal() {
    if (stolen || busy || scrollY > innerHeight * 0.3) return;
    stolen = true; busy = true;
    if (open) hide();
    hero.classList.add('egg');
    var t0 = null, scrolled = false;
    function k(x, y, op) { key.setAttribute('transform', 'translate(' + x + ' ' + y + ')'); key.setAttribute('opacity', op); }
    function c(x, y, sx, sy, rot, op) { thief.setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + sx + ' ' + sy + ')'); thief.setAttribute('opacity', op); }
    // 0–600 钥匙滑回锁孔；600–1150 鸡块从右下跳到钥匙柄上；1150–1350 咬住；1350–1650 叼着往外拔；1650–2700 带着钥匙往下溜，页面跟着下滑
    function frame(now) {
      if (t0 === null) t0 = now;
      var t = now - t0, p;
      if (t < 600) { p = out(t / 600); k(240 * (1 - p), 0, Math.min(1, t / 200)); c(300, 420, 1, 1, 0, 0); }
      else if (t < 1150) { p = (t - 600) / 550; k(0, 0, 1); c(300 - 85 * p, 420 - 360 * p - 220 * Math.sin(p * Math.PI), 1, 1, -12 * Math.sin(p * Math.PI), Math.min(1, p * 4)); }
      else if (t < 1350) { p = (t - 1150) / 200; k(0, 0, 1); c(215, 60, 1 + .12 * Math.sin(p * Math.PI), 1 - .12 * Math.sin(p * Math.PI), 0, 1); }
      else if (t < 1650) { p = out((t - 1350) / 300); k(50 * p, 0, 1); c(215 + 50 * p, 60, 1, 1, 8 * p, 1); }
      else if (t < 2700) {
        p = (t - 1650) / 1050; var y = 1400 * p * p, wob = 10 * Math.sin(p * 18);
        k(50, y, 1); c(265, 60 + y, 1, 1, 8 + wob, 1);
        if (!scrolled && p > .25) { scrolled = true; var to = document.querySelector('.index'); if (to) to.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      }
      else { k(0, 0, 0); c(300, 420, 1, 1, 0, 0); hero.classList.remove('egg'); busy = false; return; }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  lock.addEventListener('click', function () { if (busy) return; open ? lockWithKey() : show(); });
  if (!still) { show(); setTimeout(lockWithKey, 1600); }
  addEventListener('resize', function () { if (open) place(); });
})();
