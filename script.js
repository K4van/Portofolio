(function () {
  var cmd = document.getElementById('heroCmd');
  var nameEl = document.getElementById('heroName');
  var sub = document.getElementById('heroSub');
  var learn = document.getElementById('heroLearn');
  var rotor = document.getElementById('heroRotor');
  if (!cmd || !nameEl || !sub || !learn || !rotor) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var words = ['AI', 'Data Science', 'Back-End Development'];
  var els = [cmd, nameEl, sub, learn, rotor];
  var texts = els.map(function (e) { return e.textContent; });

  if (reduce) {
    rotor.textContent = words.join(', ');
    return;
  }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function setCaret(target) {
    els.forEach(function (e) { e.classList.remove('caret'); });
    if (target) target.classList.add('caret');
  }

  async function type(el, text, speed) {
    setCaret(el);
    for (var i = 1; i <= text.length; i++) {
      el.textContent = text.slice(0, i);
      await sleep(speed);
    }
  }

  async function erase(el, speed) {
    var t = el.textContent;
    for (var i = t.length - 1; i >= 0; i--) {
      el.textContent = t.slice(0, i);
      await sleep(speed);
    }
  }

  async function run() {
    els.forEach(function (e) { e.textContent = ''; });

    await type(cmd, texts[0], 70);
    await sleep(250);
    await type(nameEl, texts[1], 55);
    await sleep(150);
    await type(sub, texts[2], 16);
    await sleep(200);
    await type(learn, texts[3], 40);

    var i = 0;
    while (true) {
      await type(rotor, words[i], 85);
      await sleep(1500);
      await erase(rotor, 45);
      await sleep(250);
      i = (i + 1) % words.length;
    }
  }

  run();
})();

(function () {
  var p = document.querySelector('.hero-photo');
  if (p) p.addEventListener('contextmenu', function (e) { e.preventDefault(); });
})();