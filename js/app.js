(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const GOOGLE_SCRIPT = 'https://script.google.com/macros/s/AKfycbxOwgLpE_wQ4gLxHBfXfVsWdPzD9qu_su3BJvM89XWh_IwFkbdFqchZB3vQDRVArmVvSg/exec';
  const ENDPOINT = location.hostname.endsWith('localhost') ? '/api/leads' : GOOGLE_SCRIPT;
  const fine = () => matchMedia('(pointer:fine)').matches;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flash = (el) => {
    el.classList.remove('is-called');
    void el.offsetWidth;
    el.classList.add('is-called');
  };

  const SK = {
    naves: {
      name: 'Навес',
      ask: 'Размер',
      sizes: ['На одну машину', 'На две машины', 'Над крыльцом или входом'],
      any: 'Другой размер, нужен замер',
      t: ['M120 290V150', 'M440 290V150', 'M90 150H470', 'M90 150L280 92L470 150'],
      s: ['M150 150V132', 'M215 150V112', 'M280 150V92', 'M345 150V112', 'M410 150V132', 'M150 132L215 150', 'M215 112L280 150', 'M280 150L345 112', 'M345 150L410 132'],
      a: [120, 440], b: 92,
    },
    besedka: {
      name: 'Беседка',
      ask: 'Размер',
      sizes: ['3 × 3 м', '3 × 4 м', '4 × 6 м'],
      any: 'Другой размер, пока не знаю',
      t: ['M150 290V150', 'M410 290V150', 'M116 150H444', 'M116 150L280 76L444 150', 'M140 290H420'],
      s: ['M280 76V58', 'M150 236H236', 'M324 236H410', 'M236 236V290', 'M324 236V290', 'M172 236V290', 'M194 236V290', 'M216 236V290', 'M344 236V290', 'M366 236V290', 'M388 236V290'],
      a: [150, 410], b: 76,
    },
    garazh: {
      name: 'Гараж',
      ask: 'Размер',
      sizes: ['На одну машину', 'На две машины', 'Хозблок, сарай'],
      any: 'Другой размер, нужен замер',
      t: ['M130 290V134', 'M430 290V114', 'M108 136L452 112', 'M130 290H430'],
      s: ['M184 290V174H376V290', 'M280 174V290', 'M194 282L270 184', 'M366 282L290 184'],
      a: [130, 430], b: 112,
    },
    zabor: {
      name: 'Забор, ворота',
      ask: 'Что нужно',
      sizes: ['Забор до 30 м', 'Забор длиннее 30 м', 'Только ворота или калитка'],
      any: 'Нужен замер',
      t: ['M70 290V130', 'M210 290V130', 'M350 290V130', 'M490 290V130'],
      s: ['M70 164H210', 'M70 262H210', 'M350 164H490', 'M350 262H490', 'M98 150V276', 'M126 150V276', 'M154 150V276', 'M182 150V276', 'M378 150V276', 'M406 150V276', 'M434 150V276', 'M462 150V276', 'M222 152H338V280H222Z', 'M222 280L338 152'],
      a: [70, 490], b: 130, bx: 524,
    },
    estakada: {
      name: 'Эстакада',
      ask: 'Назначение',
      sizes: ['Для легковой', 'Для грузовой', 'Погрузочная'],
      any: 'Расскажу по телефону',
      t: ['M50 290L160 180H400L510 290', 'M160 180V290', 'M240 180V290', 'M320 180V290', 'M400 180V290'],
      s: ['M160 290L240 180', 'M240 290L320 180', 'M320 290L400 180', 'M105 290V235', 'M455 290V235', 'M172 180V162', 'M388 180V162'],
      a: [50, 510], b: 180, bx: 530,
    },
    pandus: {
      name: 'Пандус',
      ask: 'Куда',
      sizes: ['К крыльцу дома', 'К подъезду, магазину', 'Для техники, склада'],
      any: 'Расскажу по телефону',
      t: ['M70 290L390 190H470', 'M390 190V290', 'M470 190V290', 'M110 207L350 132H470'],
      s: ['M110 277V207', 'M190 252V182', 'M270 227V157', 'M350 202V132', 'M430 190V132', 'M470 190V132', 'M110 242L350 167H470'],
      w: ['M488 290V60'],
      a: [70, 470], b: 190, bx: 524,
    },
    lestnica: {
      name: 'Лестница',
      ask: 'Что нужно',
      sizes: ['Крыльцо', 'Лестница на второй этаж', 'Перила, ограждение'],
      any: 'Расскажу по телефону',
      t: ['M120 290V262H168V234H216V206H264V178H312V150H440', 'M440 150V290', 'M120 182L312 70H440'],
      s: ['M120 262V182', 'M216 206V126', 'M312 150V70', 'M376 150V70', 'M440 150V70', 'M144 290L312 178', 'M312 150V290'],
      w: ['M460 290V40'],
      a: [120, 440], b: 150, bx: 500,
    },
    mangal: {
      name: 'Мангал',
      ask: 'Что нужно',
      sizes: ['Мангал', 'Мангальная зона', 'Печь под казан'],
      any: 'Расскажу по телефону',
      t: ['M170 176H390V220H170Z', 'M186 220L166 290', 'M374 220L394 290', 'M130 84Q280 22 430 84'],
      s: ['M170 176V82', 'M390 176V82', 'M176 258H384', 'M390 190H452', 'M170 190H132', 'M206 198h.1', 'M243 198h.1', 'M280 198h.1', 'M317 198h.1', 'M354 198h.1'],
      a: [170, 390], b: 53,
    },
    drugoe: {
      name: 'Другое',
      ask: 'Что нужно',
      sizes: ['Каркас, ферма', 'Решётки, двери', 'Мебель из металла', 'Мелкая сварка, ремонт'],
      any: 'Расскажу по телефону',
      t: ['M140 290V140H360V290', 'M140 290H360'],
      s: ['M210 240V90H430V240', 'M140 140L210 90', 'M360 140L430 90', 'M360 290L430 240', 'M140 290L360 140'],
      a: [140, 360], b: 90, bx: 478,
    },
  };

  const sketchMarkup = (key, label) => {
    const k = SK[key];
    let i = 0;
    const path = (cls) => (d) => `<path class="${cls}" d="${d}" pathLength="1" style="--i:${i++}"/>`;
    const [a0, a1] = k.a;
    const x = k.bx || 512;
    const mid = Math.round((k.b + 290) / 2);
    return [
      '<path class="sk-g" d="M24 290H536"/>',
      ...(k.w || []).map((d) => `<path class="sk-g" d="${d}"/>`),
      ...k.t.map(path('sk-t')),
      ...k.s.map(path('sk-s')),
      `<path class="sk-d" d="M${a0} 310V330M${a1} 310V330M${a0} 320H${a1}M${a0 - 6} 326l12-12M${a1 - 6} 326l12-12"/>`,
      `<path class="sk-d" d="M${x - 10} ${k.b}H${x + 10}M${x - 10} 290H${x + 10}M${x} ${k.b}V290M${x - 6} ${k.b + 6}l12-12M${x - 6} 296l12-12"/>`,
      `<text class="sk-dt" x="${(a0 + a1) / 2}" y="351" text-anchor="middle">${label}</text>`,
      `<text class="sk-dt" transform="translate(${x + 24} ${mid}) rotate(-90)" text-anchor="middle">по месту</text>`,
    ].join('');
  };
  const iconMarkup = (key) => {
    const k = SK[key];
    return `<svg viewBox="40 40 480 260" aria-hidden="true">${k.t.map((d) => `<path d="${d}"/>`).join('')}${k.s.map((d) => `<path class="pk-s" d="${d}"/>`).join('')}</svg>`;
  };

  const digits = (v) => {
    let d = v.replace(/\D/g, '');
    if (d.startsWith('8')) d = '7' + d.slice(1);
    else if (d && !d.startsWith('7')) d = '7' + d;
    if (d.length > 11 && /^7[78](9|3822)/.test(d)) d = '7' + d.slice(2);
    return d.slice(0, 11);
  };
  const pretty = (d) => {
    if (!d) return '';
    let s = '+7';
    if (d.length > 1) s += ' ' + d.slice(1, 4);
    if (d.length > 4) s += ' ' + d.slice(4, 7);
    if (d.length > 7) s += '-' + d.slice(7, 9);
    if (d.length > 9) s += '-' + d.slice(9, 11);
    return s;
  };
  const errOf = (input) => document.getElementById(input.getAttribute('aria-describedby'));
  const unprefix = (v) => {
    const m = v.match(/^(\d+)\s*\+7(.*)$/);
    return m ? '+7' + m[2] + m[1] : v;
  };
  const bindPhone = (input) => {
    const toEnd = () => {
      requestAnimationFrame(() => { if (input.value === '+7 ') input.setSelectionRange(3, 3); });
    };
    input.addEventListener('input', () => {
      input.value = pretty(digits(unprefix(input.value)));
      input.removeAttribute('aria-invalid');
      const err = errOf(input);
      if (err) err.textContent = '';
    });
    input.addEventListener('focus', () => { if (!input.value) input.value = '+7 '; toEnd(); });
    input.addEventListener('click', toEnd);
    input.addEventListener('blur', () => { if (digits(input.value).length <= 1) input.value = ''; });
  };
  const checkPhone = (input) => {
    const d = digits(input.value);
    if (d.length === 11) return d;
    input.setAttribute('aria-invalid', 'true');
    const err = errOf(input);
    if (err) err.textContent = d.length <= 1 ? 'Впишите телефон, чтобы мы могли перезвонить' : 'В номере не хватает цифр: нужно 11';
    input.focus();
    return null;
  };
  const send = async (data) => {
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      // text/plain: с application/json браузер сначала шлёт OPTIONS, на который Google Script не отвечает
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ project: 'viktor', ...data }),
    });
    if (!r.ok) throw new Error('http ' + r.status);
    const j = await r.json();
    if (!j.ok) throw new Error('rejected');
  };
  const busy = (btn, on) => {
    btn.disabled = on;
    if (on) { btn.dataset.label = btn.textContent; btn.textContent = 'Отправляем…'; }
    else if (btn.dataset.label) btn.textContent = btn.dataset.label;
  };

  const weld = $('#weld');
  if (weld && !calm) {
    const bead = $('.bead', weld);
    const head = weld.closest('.hero__head');
    let busyWeld = false;
    const strike = () => {
      if (busyWeld) return;
      busyWeld = true;
      const cv = document.createElement('canvas');
      cv.className = 'sparks';
      const box = head.getBoundingClientRect();
      const r = bead.getBoundingClientRect();
      const pad = 60;
      const padL = Math.min(pad, Math.max(0, box.left));
      const padR = Math.min(pad, Math.max(0, document.documentElement.clientWidth - box.right));
      const wide = box.width + padL + padR;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = wide * dpr;
      cv.height = (r.height + 260) * dpr;
      cv.style.cssText = `left:${-padL}px;top:${r.top - box.top - pad}px;width:${wide}px;height:${r.height + 260}px`;
      head.append(cv);
      const g = cv.getContext('2d');
      g.scale(dpr, dpr);
      const x = r.left - box.left + r.width / 2 + padL;
      const START = 380;
      const RUN = 950;
      const k = r.height / 90;
      const parts = [];
      let t0 = null;
      let last = 0;
      weld.classList.add('is-weld');
      const finish = () => {
        cv.remove();
        weld.classList.remove('is-weld');
        busyWeld = false;
      };
      const guard = setTimeout(finish, 3200);
      const frame = (now) => {
        if (t0 === null) { t0 = now; last = now; }
        const t = now - t0;
        const dt = Math.min(now - last, 40) / 16.7;
        last = now;
        g.clearRect(0, 0, cv.width, cv.height);
        const run = (t - START) / RUN;
        if (run >= 0 && run <= 1) {
          const y = pad + r.height * run;
          for (let i = 0; i < 4; i++) {
            const a = Math.random() * Math.PI * 2;
            const v = (2 + Math.random() * 6.5) * k;
            parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2 * k, life: 1, fade: 0.018 + Math.random() * 0.03, w: 1 + Math.random() * 1.8 });
          }
          const rad = (22 + Math.random() * 12) * k;
          const glow = g.createRadialGradient(x, y, 0, x, y, rad);
          glow.addColorStop(0, '#fff');
          glow.addColorStop(0.28, 'rgba(255,255,255,.95)');
          glow.addColorStop(0.5, 'rgba(111,218,250,.55)');
          glow.addColorStop(1, 'rgba(13,141,195,0)');
          g.fillStyle = glow;
          g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
        }
        g.lineCap = 'round';
        for (let i = parts.length - 1; i >= 0; i--) {
          const p = parts[i];
          const px = p.x;
          const py = p.y;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 0.24 * k * dt;
          p.vx *= 0.985;
          p.life -= p.fade * dt;
          if (p.life <= 0) { parts.splice(i, 1); continue; }
          g.strokeStyle = p.life > 0.72 ? '#FFB020' : p.life > 0.4 ? '#F2640C' : '#D9480F';
          g.globalAlpha = Math.min(1, p.life * 1.6);
          g.lineWidth = p.w * Math.max(0.7, k);
          g.beginPath();
          g.moveTo(px - p.vx * 1.2, py - p.vy * 1.2);
          g.lineTo(p.x, p.y);
          g.stroke();
        }
        g.globalAlpha = 1;
        if (run < 1 || parts.length) requestAnimationFrame(frame);
        else { clearTimeout(guard); finish(); }
      };
      requestAnimationFrame(frame);
    };
    const first = () => { if (scrollY < innerHeight / 2 && !document.hidden) strike(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(first);
    else first();
    weld.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') strike(); });
    weld.addEventListener('click', strike);
  }

  const calc = $('#calc');
  let pickKind = () => {};
  let liked = null;
  if (calc) {
    const svg = $('#sketch');
    const sheet = $('.sheet', calc);
    const form = $('.calc__form', calc);
    const done = $('#calc-done');
    const sizeBox = $('#calc-size');
    const sizes = $('#calc-sizes');
    const tel = $('#calc-tel');
    const fail = $('.fail', calc);
    const stType = $('#st-type');
    const stSize = $('#st-size');
    const radios = $$('input[name=service]', calc);
    const state = { key: null, size: null };
    const details = () => ({
      [state.key ? SK[state.key].ask : 'Размер']: state.sizeLabel,
      'Понравилась работа': liked,
      'Форма': 'Эскиз и расчёт',
    });
    let timer = null;

    const paint = (animate) => {
      const key = state.key || 'naves';
      svg.innerHTML = sketchMarkup(key, state.size || 'размер');
      stType.textContent = state.key ? SK[key].name : 'выберите вид';
      stSize.textContent = state.size || 'по замеру';
      clearTimeout(timer);
      svg.classList.remove('is-draw');
      if (animate && !calm) {
        void svg.getBoundingClientRect();
        svg.classList.add('is-draw');
        timer = setTimeout(() => svg.classList.remove('is-draw'), 1200);
      }
    };
    const setSize = (label, btn, isAny) => {
      state.size = isAny ? null : label;
      state.sizeLabel = label;
      $$('.chip', sizes).forEach((c) => c.classList.toggle('is-on', c === btn));
      const text = $('.sk-dt', svg);
      if (text) text.textContent = isAny ? 'по замеру' : label;
      stSize.textContent = isAny ? 'по замеру' : label;
    };
    pickKind = (key) => {
      const k = SK[key];
      if (!k) return;
      state.key = key;
      state.size = null;
      state.sizeLabel = null;
      radios.forEach((r) => {
        r.checked = r.dataset.key === key;
        r.closest('.pick').classList.toggle('is-on', r.checked);
      });
      sizes.textContent = '';
      [...k.sizes, k.any].forEach((label, n) => {
        const isAny = n === k.sizes.length;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip' + (isAny ? ' chip--any' : '');
        b.textContent = label;
        b.addEventListener('click', () => setSize(label, b, isAny));
        sizes.append(b);
      });
      sizeBox.hidden = false;
      $('#calc-tel-n').textContent = '3';
      paint(true);
    };

    $$('.pick__i', calc).forEach((el) => { el.innerHTML = iconMarkup(el.dataset.icon); });
    radios.forEach((r) => r.addEventListener('change', () => pickKind(r.dataset.key)));
    const pre = radios.find((r) => r.checked);
    if (pre) pickKind(pre.dataset.key);
    else paint(false);
    bindPhone(tel);

    calc.addEventListener('submit', async (e) => {
      e.preventDefault();
      const phone = checkPhone(tel);
      if (!phone) return;
      const btn = $('button[type=submit]', calc);
      const service = state.key ? SK[state.key].name : '';
      fail.hidden = true;
      busy(btn, true);
      try {
        await send({ phone: pretty(phone), name: '', service, extra: details(), company: $('[name=company]', calc).value });
        liked = null;
        $('[data-phone]', done).textContent = pretty(phone);
        form.hidden = true;
        done.hidden = false;
        sheet.classList.add('is-sent');
        $('h3', done).focus({ preventScroll: true });
      } catch (err) {
        fail.hidden = false;
      } finally {
        busy(btn, false);
      }
    });
    $('#calc-again').addEventListener('click', () => {
      done.hidden = true;
      form.hidden = false;
      sheet.classList.remove('is-sent');
      tel.value = '';
      tel.focus({ preventScroll: true });
    });
  }

  const toForm = (key) => {
    const sec = $('#zayavka');
    if (!sec || !calc) return false;
    const done = $('#calc-done');
    if (!done.hidden) $('#calc-again').click();
    if (key) pickKind(key);
    sec.scrollIntoView({ block: 'start' });
    const tel = $('#calc-tel');
    if (fine()) {
      const over = tel.getBoundingClientRect().bottom + 36 - innerHeight;
      if (over > 0) scrollBy(0, over);
      tel.focus({ preventScroll: true });
    }
    flash(calc);
    history.replaceState(null, '', '#zayavka');
    return true;
  };
  $$('[data-ask]').forEach((a) => a.addEventListener('click', (e) => { if (toForm()) e.preventDefault(); }));
  $$('[data-calc]').forEach((a) => a.addEventListener('click', (e) => {
    liked = a.closest('#raboty') ? a.textContent.trim() : null;
    if (toForm(a.dataset.calc)) e.preventDefault();
  }));

  const cb = $('#callback');
  if (cb) {
    const tel = $('#cb-tel');
    const fail = $('.fail', cb);
    bindPhone(tel);
    cb.addEventListener('submit', async (e) => {
      e.preventDefault();
      const phone = checkPhone(tel);
      if (!phone) return;
      const btn = $('button[type=submit]', cb);
      fail.hidden = true;
      busy(btn, true);
      try {
        await send({ phone: pretty(phone), name: '', service: '', extra: { 'Форма': 'Жду звонка' }, company: $('[name=company]', cb).value });
        cb.innerHTML = '<div class="done"><h3 tabindex="-1">Заявка у нас</h3><p>Виктор или Сергей перезвонит на <b class="num"></b>.</p></div>';
        $('b', cb).textContent = pretty(phone);
        $('h3', cb).focus({ preventScroll: true });
      } catch (err) {
        fail.hidden = false;
        busy(btn, false);
      }
    });
  }

  const works = $('#raboty');
  let openTab = () => {};
  if (works) {
    const tabs = $$('.tab', works);
    const shelves = $$('.shelf', works);
    openTab = (key) => {
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === key)));
      shelves.forEach((s) => s.classList.toggle('is-on', s.dataset.shelf === key));
      const strip = $('.shelf.is-on .strip', works);
      if (strip) strip.scrollLeft = 0;
    };
    works.classList.add('works--js');
    openTab(tabs[0].dataset.tab);
    tabs.forEach((t) => t.addEventListener('click', () => openTab(t.dataset.tab)));
    $$('a[data-tab]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      openTab(a.dataset.tab);
      works.scrollIntoView({ block: 'start' });
      history.replaceState(null, '', '#raboty');
    }));
  }

  const lb = $('#lb');
  const shots = $$('.shot');
  if (lb && shots.length && typeof lb.showModal === 'function') {
    const img = $('.lb__img', lb);
    const cap = $('.lb__cap', lb);
    let set = [];
    let at = 0;
    const show = (i) => {
      at = (i + set.length) % set.length;
      const s = set[at];
      const text = $('figcaption', s.closest('.card')).textContent;
      img.src = s.dataset.full;
      img.alt = text;
      cap.textContent = `${text}. ${at + 1} из ${set.length}`;
    };
    shots.forEach((s) => s.addEventListener('click', () => {
      set = $$('.shot', s.closest('.strip'));
      show(set.indexOf(s));
      lb.showModal();
    }));
    $('.lb__x', lb).addEventListener('click', () => lb.close());
    $('.lb__p', lb).addEventListener('click', () => show(at - 1));
    $('.lb__n', lb).addEventListener('click', () => show(at + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
    lb.addEventListener('close', () => { img.removeAttribute('src'); if (set[at]) set[at].focus({ preventScroll: true }); });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 48) show(at + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  const top = $('.top');
  if (top) {
    const stick = () => top.classList.toggle('is-stuck', top.getBoundingClientRect().top <= 0 && scrollY > 4);
    addEventListener('scroll', stick, { passive: true });
    addEventListener('resize', stick);
    stick();
  }

  const bar = $('#bar');
  if (bar && 'IntersectionObserver' in window) {
    const flags = new Map();
    const update = () => {
      const past = flags.get('cta') === false && scrollY > 200;
      bar.classList.toggle('is-on', past && !flags.get('calc') && !flags.get('cb'));
    };
    const watch = (el, key, opts) => {
      if (!el) return;
      new IntersectionObserver((e) => { flags.set(key, e[0].isIntersecting); update(); }, opts).observe(el);
    };
    watch($('#hero-cta'), 'cta', { threshold: 0 });
    watch($('#calc'), 'calc', { threshold: 0.12 });
    watch($('#callback'), 'cb', { threshold: 0.2 });
  }
})();
