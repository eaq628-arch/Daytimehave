/* 彩蛋：连点首页的锁 5 下，锁打开，蹦出鸡块 */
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
  lock.insertBefore(g, defs.nextSibling);
  var bub = document.createElement('div');
  bub.className = 'chick-say'; bub.setAttribute('role', 'status'); bub.textContent = say;
  hero.appendChild(bub);

  function place() {
    var h = hero.getBoundingClientRect(), r = lock.getBoundingClientRect();
    var sx = r.width / 500, sy = r.height / 720;
    bub.style.right = (h.right - (r.left + (430 - 200) * sx)) + 'px';
    bub.style.bottom = (h.bottom - (r.top + (360 - 200) * sy)) + 'px';
  }
  var n = 0, t, open = false;
  lock.addEventListener('click', function () {
    clearTimeout(t); t = setTimeout(function () { n = 0; }, 1500);
    if (open) { open = false; n = 0; lock.classList.remove('open'); hero.classList.remove('egg'); bub.classList.remove('show'); return; }
    n++;
    lock.classList.remove('shake'); void lock.getBoundingClientRect(); lock.classList.add('shake');
    if (n >= 5) { n = 0; open = true; hero.classList.add('egg'); place(); lock.classList.add('open'); setTimeout(function () { bub.classList.add('show'); }, 450); }
  });
  addEventListener('resize', function () { if (open) place(); });
})();
