/* 퐁이 가계부 — 도연 님의 폰에만 저장되는 살림 기록장 */
(function () {
  'use strict';

  var STORE_KEY = 'pong-ledger-v1';

  var CATS = {
    expense: [
      { id: 'food',   emoji: '🍽️', name: '식비·간식',      color: '#EF7A62' },
      { id: 'cafe',   emoji: '☕',  name: '카페·배달',      color: '#E9A93A' },
      { id: 'baby',   emoji: '👶',  name: '연두·출산준비',  color: '#6FC3D8' },
      { id: 'pet',    emoji: '🐾',  name: '김설탕·댕냥이',  color: '#9B8BE0' },
      { id: 'shop',   emoji: '🛒',  name: '생필품·쇼핑',    color: '#5FB3E8' },
      { id: 'trans',  emoji: '🚗',  name: '교통·주유',      color: '#7BC96F' },
      { id: 'beauty', emoji: '💄',  name: '뷰티·미용',      color: '#F08FB8' },
      { id: 'gift',   emoji: '🎁',  name: '경조사·선물',    color: '#C98FD8' },
      { id: 'fixed',  emoji: '🏠',  name: '고정비·공과금',  color: '#8AA6B8' },
      { id: 'etc',    emoji: '📦',  name: '기타',           color: '#B7C7D3' }
    ],
    income: [
      { id: 'salary', emoji: '💰', name: '월급·용돈',      color: '#38A9E5' },
      { id: 'apptech', emoji: '🎁', name: '앱테크·포인트',  color: '#7BD3C0' },
      { id: 'etc_in', emoji: '📦',  name: '기타 수입',     color: '#B7C7D3' }
    ]
  };

  var PAYS = [
    { id: 'card', name: '카드' },
    { id: 'cash', name: '현금' },
    { id: 'bank', name: '계좌이체' },
    { id: 'point', name: '포인트' }
  ];

  /* ---------- 작은 도구들 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function won(n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; }
  function compact(n) {
    n = Number(n || 0);
    if (n >= 10000) {
      var v = Math.round(n / 1000) / 10;
      return v.toLocaleString('ko-KR', { maximumFractionDigits: 1 }) + '만';
    }
    return n.toLocaleString('ko-KR');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function uid() {
    return 'e_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }
  function monthLabel(ym) {
    return Number(ym.slice(0, 4)) + '년 ' + Number(ym.slice(5, 7)) + '월';
  }
  function shiftMonth(ym, delta) {
    var p = ym.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1 + delta, 1);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1);
  }
  function shortDate(dateStr) {
    var p = dateStr.split('-');
    return Number(p[1]) + '/' + Number(p[2]);
  }
  function catOf(type, id) {
    var list = CATS[type] || CATS.expense;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return (CATS[type] || CATS.expense)[0];
  }
  function payName(id) {
    for (var i = 0; i < PAYS.length; i++) if (PAYS[i].id === id) return PAYS[i].name;
    return '카드';
  }

  /* ---------- 저장소 ---------- */
  function loadData() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return { v: 1, entries: [], budgets: {} };
      var d = JSON.parse(raw);
      return {
        v: 1,
        entries: Array.isArray(d && d.entries) ? d.entries : [],
        budgets: d && d.budgets && typeof d.budgets === 'object' ? d.budgets : {}
      };
    } catch (e) {
      return { v: 1, entries: [], budgets: {} };
    }
  }

  var state = {
    data: loadData(),
    view: 'home',
    ym: todayStr().slice(0, 7),
    selDate: null,
    keyword: '',
    filterCat: '',
    statType: 'expense',
    editId: null
  };

  function saveData() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state.data));
    } catch (e) {
      toast('저장 공간이 부족해요. 설정에서 백업 후 정리해 주세요.');
    }
  }

  function monthEntries(ym) {
    return state.data.entries.filter(function (e) { return e.date && e.date.slice(0, 7) === ym; });
  }
  function sumOf(list) {
    var s = { income: 0, expense: 0 };
    list.forEach(function (e) { s[e.type === 'income' ? 'income' : 'expense'] += Number(e.amount) || 0; });
    return s;
  }
  function sortedDesc(list) {
    return list.slice().sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }

  /* ---------- 토스트 ---------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2300);
  }

  /* ---------- 모달 ---------- */
  var modalResolve = null;
  function syncLock() {
    var locked = !$('#editSheet').hidden || !$('#modal').hidden;
    document.body.classList.toggle('lock', locked);
  }
  function openModal(html) {
    $('#modalCard').innerHTML = html;
    $('#modal').hidden = false;
    requestAnimationFrame(function () { $('#modal').classList.add('on'); });
    syncLock();
  }
  function finishModal(ans) {
    var r = modalResolve;
    modalResolve = null;
    var m = $('#modal');
    m.classList.remove('on');
    setTimeout(function () { if (!m.classList.contains('on')) m.hidden = true; syncLock(); }, 210);
    if (r) r(ans);
  }
  function chooseModal(html) {
    return new Promise(function (resolve) {
      modalResolve = resolve;
      openModal(html);
    });
  }
  $('#modal').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-ans]');
    if (!b) return;
    finishModal(b.dataset.ans);
  });

  function ask(title, message, okLabel, danger) {
    return chooseModal(
      '<h3>' + esc(title) + '</h3>' +
      '<p class="modal-msg">' + message + '</p>' +
      '<div class="modal-btns">' +
        '<button class="ghost" type="button" data-ans="0">취소</button>' +
        '<button class="' + (danger ? 'danger' : 'primary') + '" type="button" data-ans="1">' + esc(okLabel) + '</button>' +
      '</div>'
    ).then(function (a) { return a === '1'; });
  }

  /* ---------- 입력 폼 ---------- */
  function createEntryForm(root) {
    var el = {
      type: $('[data-f="type"]', root),
      amount: $('[data-f="amount"]', root),
      cats: $('[data-f="cats"]', root),
      pays: $('[data-f="pays"]', root),
      date: $('[data-f="date"]', root),
      memo: $('[data-f="memo"]', root),
      quick: $('[data-f="quickAmt"]', root),
      dateLbl: $('[data-f="dateLbl"]', root)
    };
    var type = 'expense';
    var cat = 'food';
    var pay = 'card';

    function paintType() {
      $$('button[data-type]', el.type).forEach(function (b) {
        var on = b.dataset.type === type;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      el.cats.classList.toggle('is-income', type === 'income');
    }
    function paintCats() {
      var list = CATS[type];
      if (!list.some(function (c) { return c.id === cat; })) cat = list[0].id;
      el.cats.innerHTML = list.map(function (c) {
        return '<button type="button" data-cat="' + c.id + '" class="' + (c.id === cat ? 'is-on' : '') +
          '" aria-pressed="' + (c.id === cat ? 'true' : 'false') + '">' +
          '<span class="emo" aria-hidden="true">' + c.emoji + '</span><span>' + esc(c.name) + '</span>' +
          '</button>';
      }).join('');
    }
    function paintPays() {
      el.pays.innerHTML = PAYS.map(function (p) {
        return '<button type="button" data-pay="' + p.id + '" class="' + (p.id === pay ? 'is-on' : '') +
          '" aria-pressed="' + (p.id === pay ? 'true' : 'false') + '">' + p.name + '</button>';
      }).join('');
    }
    function paintDateLbl() {
      if (!el.dateLbl) return;
      var v = el.date.value;
      if (!v) { el.dateLbl.textContent = '날짜'; return; }
      el.dateLbl.textContent = v === todayStr() ? '오늘' : shortDate(v);
    }
    function formatAmount() {
      var digits = el.amount.value.replace(/\D/g, '').slice(0, 12);
      el.amount.value = digits ? Number(digits).toLocaleString('ko-KR') : '';
    }

    el.type.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-type]');
      if (!b) return;
      type = b.dataset.type;
      paintType();
      paintCats();
    });
    el.cats.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-cat]');
      if (!b) return;
      cat = b.dataset.cat;
      paintCats();
    });
    el.pays.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-pay]');
      if (!b) return;
      pay = b.dataset.pay;
      paintPays();
    });
    el.amount.addEventListener('input', formatAmount);
    el.amount.addEventListener('focus', function () {
      setTimeout(function () { el.amount.setSelectionRange(el.amount.value.length, el.amount.value.length); }, 0);
    });
    el.quick.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-add]');
      if (!b) return;
      var add = Number(b.dataset.add);
      if (!add) { el.amount.value = ''; return; }
      var cur = Number(el.amount.value.replace(/\D/g, '')) || 0;
      el.amount.value = (cur + add).toLocaleString('ko-KR');
      el.amount.focus();
    });
    el.date.addEventListener('change', paintDateLbl);

    el.date.value = todayStr();
    paintType(); paintCats(); paintPays(); paintDateLbl();

    return {
      root: root,
      setType: function (t) { type = t; paintType(); paintCats(); },
      setDate: function (d) {
        if (!d) return;
        el.date.value = d;
        paintDateLbl();
      },
      setValues: function (entry) {
        type = entry.type;
        cat = entry.cat;
        pay = entry.pay || 'card';
        el.date.value = entry.date || todayStr();
        el.memo.value = entry.memo || '';
        el.amount.value = Number(entry.amount || 0).toLocaleString('ko-KR');
        paintType(); paintCats(); paintPays(); paintDateLbl();
      },
      values: function () {
        return {
          type: type,
          cat: cat,
          pay: pay,
          date: el.date.value,
          amount: Number(el.amount.value.replace(/\D/g, '')) || 0,
          memo: el.memo.value.trim()
        };
      },
      resetSoft: function () {
        el.amount.value = '';
        el.memo.value = '';
        paintDateLbl();
      },
      clear: function () {
        type = 'expense'; cat = 'food'; pay = 'card';
        el.amount.value = ''; el.memo.value = ''; el.date.value = todayStr();
        paintType(); paintCats(); paintPays(); paintDateLbl();
      },
      focusAmount: function () { el.amount.focus(); }
    };
  }

  var quickForm = createEntryForm($('#quickForm'));
  var sheetForm = createEntryForm($('#sheetForm'));

  /* ---------- 기록 추가 / 수정 / 삭제 ---------- */
  function addEntry(v) {
    if (!v.amount || v.amount <= 0) {
      toast('금액을 먼저 적어 주세요');
      quickForm.focusAmount();
      return false;
    }
    if (!v.date) { toast('날짜를 골라 주세요'); return false; }

    state.data.entries.push({
      id: uid(),
      type: v.type,
      amount: Math.round(v.amount),
      cat: v.cat,
      pay: v.pay,
      date: v.date,
      memo: v.memo,
      createdAt: Date.now()
    });
    saveData();

    var m = v.date.slice(0, 7);
    if (m !== state.ym) { state.ym = m; state.selDate = null; }
    else if (state.selDate && state.selDate !== v.date) state.selDate = null;

    quickForm.resetSoft();
    renderAll();
    toast((v.type === 'income' ? '수입 ' : '지출 ') + won(v.amount) + ' 기록했어요 🌱');
    return true;
  }

  function openEdit(id) {
    var entry = null;
    for (var i = 0; i < state.data.entries.length; i++) {
      if (state.data.entries[i].id === id) { entry = state.data.entries[i]; break; }
    }
    if (!entry) return;
    state.editId = id;
    sheetForm.setValues(entry);
    $('#sheetTitle').textContent = '기록 수정';
    openSheet();
  }

  function saveEdit(v) {
    if (!v.amount || v.amount <= 0) { toast('금액을 확인해 주세요'); return; }
    if (!v.date) { toast('날짜를 골라 주세요'); return; }
    var changed = false;
    state.data.entries = state.data.entries.map(function (e) {
      if (e.id !== state.editId) return e;
      changed = true;
      return {
        id: e.id,
        type: v.type,
        amount: Math.round(v.amount),
        cat: v.cat,
        pay: v.pay,
        date: v.date,
        memo: v.memo,
        createdAt: e.createdAt
      };
    });
    if (!changed) return;
    saveData();
    var m = v.date.slice(0, 7);
    if (m !== state.ym) { state.ym = m; state.selDate = null; }
    else if (state.selDate && state.selDate !== v.date) state.selDate = null;
    closeSheet();
    renderAll();
    toast('수정했어요');
  }

  function removeEntry(id) {
    state.data.entries = state.data.entries.filter(function (e) { return e.id !== id; });
    saveData();
    renderAll();
  }

  /* ---------- 시트 ---------- */
  function openSheet() {
    var s = $('#editSheet');
    s.hidden = false;
    requestAnimationFrame(function () { s.classList.add('on'); });
    syncLock();
  }
  function closeSheet() {
    var s = $('#editSheet');
    s.classList.remove('on');
    setTimeout(function () {
      if (!s.classList.contains('on')) { s.hidden = true; syncLock(); }
    }, 260);
  }

  /* ---------- 화면 이동 ---------- */
  function go(view) {
    state.view = view;
    $$('.view').forEach(function (v) {
      v.classList.toggle('is-on', v.dataset.view === view);
    });
    $$('.tb').forEach(function (b) {
      var on = b.dataset.go === view;
      b.classList.toggle('is-on', on);
      if (on) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    $('#monthbar').hidden = view === 'settings';
    window.scrollTo(0, 0);
    if (view === 'stats') renderStats();
    if (view === 'settings') renderSettings();
  }

  /* ---------- 월 요약 ---------- */
  function renderSummary() {
    var ym = state.ym;
    var list = monthEntries(ym);
    var s = sumOf(list);
    var bal = s.income - s.expense;

    $('#sumChip').textContent = Number(ym.slice(5, 7)) + '월';
    var balEl = $('#hBalance');
    balEl.textContent = won(bal);
    balEl.classList.toggle('neg', bal < 0);
    $('#hIncome').textContent = won(s.income);
    $('#hExpense').textContent = won(s.expense);

    var b = Number(state.data.budgets[ym] || 0);
    var box = $('#hBudget');
    if (!b) {
      box.innerHTML =
        '<div class="budget-empty"><span>이번 달 예산을 정해 볼까요?</span>' +
        '<button class="link" type="button" data-go="settings">예산 설정 ›</button></div>';
    } else {
      var pct = Math.round((s.expense / b) * 100);
      var cls = pct >= 100 ? 'is-over' : (pct >= 80 ? 'is-warn' : '');
      var left = b - s.expense;
      box.innerHTML =
        '<div class="budget-top"><span>월 예산 ' + won(b) + '</span><b class="' + cls + '">' + pct + '%</b></div>' +
        '<div class="bar ' + cls + '"><i style="width:' + Math.min(100, pct) + '%"></i></div>' +
        '<div class="budget-foot">' +
          (left >= 0 ? '남은 예산 <b>' + won(left) + '</b>' : '예산 초과 <b>' + won(-left) + '</b>') +
        '</div>';
    }
  }

  function rowHtml(e) {
    var c = catOf(e.type, e.cat);
    var sign = e.type === 'income' ? '+' : '-';
    var parts = [shortDate(e.date), payName(e.pay)];
    if (e.memo) parts.push(e.memo);
    return '<button class="row" type="button" data-id="' + e.id + '">' +
      '<span class="emo" aria-hidden="true">' + c.emoji + '</span>' +
      '<span class="mid">' +
        '<span class="nm">' + esc(c.name) + '</span>' +
        '<span class="sub">' + esc(parts.join(' · ')) + '</span>' +
      '</span>' +
      '<span class="amt ' + (e.type === 'income' ? 'in' : 'out') + '">' + sign + Number(e.amount).toLocaleString('ko-KR') + '원</span>' +
    '</button>';
  }

  function emptyHtml(title, sub, icon) {
    return '<div class="empty"><span class="e-ico" aria-hidden="true">' + (icon || '🌱') + '</span>' +
      '<b>' + esc(title) + '</b><span>' + esc(sub) + '</span></div>';
  }

  function renderRecent() {
    var list = sortedDesc(monthEntries(state.ym)).slice(0, 6);
    var box = $('#recentList');
    box.innerHTML = list.length
      ? list.map(rowHtml).join('')
      : emptyHtml('아직 기록이 없어요', '위에서 첫 지출을 적어 볼까요?');
  }

  /* ---------- 달력 ---------- */
  function renderCalendar() {
    var ym = state.ym;
    var p = ym.split('-').map(Number);
    var y = p[0], m = p[1];
    var firstDow = new Date(y, m - 1, 1).getDay();
    var days = new Date(y, m, 0).getDate();
    var today = todayStr();

    var agg = {};
    monthEntries(ym).forEach(function (e) {
      var a = agg[e.date] || (agg[e.date] = { in: 0, out: 0 });
      if (e.type === 'income') a.in += Number(e.amount) || 0;
      else a.out += Number(e.amount) || 0;
    });

    var html = '';
    for (var i = 0; i < firstDow; i++) html += '<span class="blank" aria-hidden="true"></span>';
    for (var d = 1; d <= days; d++) {
      var ds = ym + '-' + pad2(d);
      var a = agg[ds];
      var cls = 'calday';
      if (ds === today) cls += ' is-today';
      if (ds === state.selDate) cls += ' is-sel';
      html += '<button type="button" class="' + cls + '" data-date="' + ds + '" aria-label="' + m + '월 ' + d + '일">' +
        '<span class="d">' + d + '</span>' +
        (a && a.out ? '<span class="ex">-' + compact(a.out) + '</span>' : '') +
        (a && a.in ? '<span class="inc">+' + compact(a.in) + '</span>' : '') +
        '</button>';
    }
    $('#calGrid').innerHTML = html;

    var s = sumOf(monthEntries(ym));
    $('#calFoot').textContent = (s.income || s.expense)
      ? '지출 ' + compact(s.expense) + '원 · 수입 ' + compact(s.income) + '원'
      : '이번 달 기록이 없어요';
    $('#monthLabel').textContent = monthLabel(ym);
  }

  /* ---------- 내역 목록 ---------- */
  function renderFilterOptions() {
    var sel = $('#filterCat');
    var all = CATS.expense.concat(CATS.income);
    var current = state.filterCat;
    sel.innerHTML = '<option value="">전체 카테고리</option>' +
      all.map(function (c) { return '<option value="' + c.id + '">' + c.emoji + ' ' + esc(c.name) + '</option>'; }).join('');
    sel.value = current;
  }

  function renderEntryList() {
    var scope = state.selDate
      ? state.data.entries.filter(function (e) { return e.date === state.selDate; })
      : monthEntries(state.ym);

    var kw = state.keyword.trim().toLowerCase();
    if (kw) {
      scope = scope.filter(function (e) {
        var c = catOf(e.type, e.cat);
        return (e.memo || '').toLowerCase().indexOf(kw) >= 0 ||
          c.name.toLowerCase().indexOf(kw) >= 0 ||
          payName(e.pay).toLowerCase().indexOf(kw) >= 0;
      });
    }
    if (state.filterCat) {
      scope = scope.filter(function (e) { return e.cat === state.filterCat; });
    }

    var title;
    if (state.selDate) {
      var sp = state.selDate.split('-');
      title = Number(sp[1]) + '월 ' + Number(sp[2]) + '일 내역';
    } else {
      title = Number(state.ym.slice(5, 7)) + '월 전체 내역';
    }
    $('#listTitle').textContent = title + ' · ' + scope.length + '건';
    $('#clearDate').hidden = !state.selDate;

    var list = sortedDesc(scope);
    $('#entryList').innerHTML = list.length
      ? list.map(rowHtml).join('')
      : emptyHtml(
          state.selDate ? '이 날은 기록이 없어요' : '이 달에는 기록이 없어요',
          kw || state.filterCat ? '검색·필터를 바꿔 보세요' : '홈에서 바로 적을 수 있어요'
        );
  }

  /* ---------- 통계 ---------- */
  function renderStats() {
    var type = state.statType;
    var list = monthEntries(state.ym).filter(function (e) { return e.type === type; });
    var total = list.reduce(function (s, e) { return s + (Number(e.amount) || 0); }, 0);

    var byCat = {};
    list.forEach(function (e) { byCat[e.cat] = (byCat[e.cat] || 0) + Number(e.amount); });
    var rows = Object.keys(byCat).map(function (id) {
      return { cat: catOf(type, id), amount: byCat[id] };
    }).sort(function (a, b) { return b.amount - a.amount; });

    var label = type === 'income' ? '수입' : '지출';
    var ring = '';
    var acc = 0;
    rows.forEach(function (r) {
      var pct = total ? (r.amount / total) * 100 : 0;
      ring += '<circle cx="21" cy="21" r="15.9155" fill="none" stroke="' + r.cat.color +
        '" stroke-width="6" stroke-dasharray="' + pct + ' ' + (100 - pct) +
        '" stroke-dashoffset="' + (-acc) + '"></circle>';
      acc += pct;
    });
    if (!rows.length) {
      ring = '<circle cx="21" cy="21" r="15.9155" fill="none" class="donut-empty" stroke-width="6"></circle>';
    }

    $('#donutWrap').innerHTML =
      '<svg viewBox="0 0 42 42" role="img" aria-label="' + label + ' 카테고리 비율">' +
        '<g transform="rotate(-90 21 21)">' +
          '<circle cx="21" cy="21" r="15.9155" fill="none" stroke="#EEF6FC" stroke-width="6"></circle>' +
          ring +
        '</g>' +
      '</svg>' +
      '<div class="donut-center"><span>이번 달 ' + label + '</span><b>' + won(total) + '</b></div>';

    $('#rankTitle').textContent = label + ' 카테고리 순위';
    $('#rankList').innerHTML = rows.length
      ? rows.map(function (r) {
          var pct = total ? Math.round((r.amount / total) * 100) : 0;
          return '<div class="rank-row">' +
            '<span class="dot" style="background:' + r.cat.color + '" aria-hidden="true"></span>' +
            '<span class="rank-mid">' +
              '<span class="rank-top"><b>' + r.cat.emoji + ' ' + esc(r.cat.name) + '</b><span>' + pct + '%</span></span>' +
              '<span class="rank-bar"><i style="width:' + Math.max(3, pct) + '%;background:' + r.cat.color + '"></i></span>' +
            '</span>' +
            '<span class="rank-amt">' + won(r.amount) + '</span>' +
          '</div>';
        }).join('')
      : emptyHtml('아직 ' + label + '이 없어요', '기록을 적으면 여기에 모여요', '📊');

    $('#statNote').textContent = total
      ? '이번 달 ' + label + '을 카테고리별로 모아 봤어요.'
      : '이번 달 ' + label + ' 기록이 아직 없어요.';
  }

  /* ---------- 설정 ---------- */
  function renderSettings() {
    var b = Number(state.data.budgets[state.ym] || 0);
    $('#budgetInput').value = b ? b.toLocaleString('ko-KR') : '';
    $('#budgetHint').textContent = monthLabel(state.ym) + ' 예산';
    $('#verLine').innerHTML = '퐁이 가계부 v1.0 · 기록 <b>' + state.data.entries.length + '</b>건';
  }

  /* ---------- 내보내기 ---------- */
  function download(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function exportCsv() {
    var list = sortedDesc(state.data.entries).slice().reverse();
    if (!list.length) { toast('내보낼 기록이 아직 없어요'); return; }
    var head = ['날짜', '구분', '카테고리', '결제수단', '금액', '메모'];
    var rows = list.map(function (e) {
      return [e.date, e.type === 'income' ? '수입' : '지출', catOf(e.type, e.cat).name, payName(e.pay), e.amount, e.memo || ''];
    });
    var csv = '\ufeff' + [head].concat(rows).map(function (r) {
      return r.map(function (cell) {
        var s = String(cell == null ? '' : cell);
        return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(',');
    }).join('\r\n');
    download(new Blob([csv], { type: 'text/csv;charset=utf-8' }), '퐁이-가계부-' + todayStr() + '.csv');
    toast('CSV 파일을 내보냈어요 📄');
  }

  function exportJson() {
    if (!state.data.entries.length) { toast('백업할 기록이 아직 없어요'); return; }
    var payload = {
      app: 'pong-ledger',
      version: 1,
      exportedAt: new Date().toISOString(),
      budgets: state.data.budgets,
      entries: state.data.entries
    };
    download(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), 'pong-ledger-backup-' + todayStr() + '.json');
    toast('JSON 백업을 저장했어요 💾');
  }

  function normalizeEntries(raw) {
    if (!Array.isArray(raw)) return [];
    var ok = [];
    raw.forEach(function (e) {
      if (!e || typeof e !== 'object') return;
      var date = String(e.date || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
      var amount = Number(e.amount);
      if (!isFinite(amount) || amount <= 0) return;
      var type = e.type === 'income' ? 'income' : 'expense';
      var list = CATS[type];
      var cat = list.some(function (c) { return c.id === e.cat; }) ? e.cat : list[0].id;
      var pay = PAYS.some(function (p) { return p.id === e.pay; }) ? e.pay : 'card';
      ok.push({
        id: e.id ? String(e.id) : uid(),
        type: type,
        amount: Math.round(amount),
        cat: cat,
        pay: pay,
        date: date,
        memo: String(e.memo || '').slice(0, 60),
        createdAt: Number(e.createdAt) || Date.now()
      });
    });
    return ok;
  }

  function importJsonFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var parsed = null;
      try { parsed = JSON.parse(String(reader.result)); } catch (e) { parsed = null; }
      var entries = parsed ? normalizeEntries(parsed.entries || (parsed.data && parsed.data.entries)) : [];
      if (!parsed || !entries.length) { toast('백업 파일에서 기록을 찾지 못했어요'); return; }
      var budgets = (parsed.budgets && typeof parsed.budgets === 'object') ? parsed.budgets
        : (parsed.data && parsed.data.budgets && typeof parsed.data.budgets === 'object' ? parsed.data.budgets : {});

      chooseModal(
        '<h3>백업 파일을 찾았어요</h3>' +
        '<p class="modal-msg">기록 <b>' + entries.length + '건</b> · 예산 ' + Object.keys(budgets).length + '개월<br>어떻게 할까요?</p>' +
        '<div class="modal-btns col">' +
          '<button class="primary" type="button" data-ans="merge">지금 기록에 더하기</button>' +
          '<button class="ghost" type="button" data-ans="replace">백업으로 바꾸기</button>' +
          '<button class="link" type="button" data-ans="0">취소</button>' +
        '</div>'
      ).then(function (ans) {
        if (ans !== 'merge' && ans !== 'replace') return;
        if (ans === 'merge') {
          var have = {};
          state.data.entries.forEach(function (e) { have[e.id] = true; });
          var added = 0;
          entries.forEach(function (e) {
            if (have[e.id]) return;
            state.data.entries.push(e);
            added++;
          });
          Object.keys(budgets).forEach(function (k) {
            if (!state.data.budgets[k]) state.data.budgets[k] = Number(budgets[k]) || 0;
          });
          saveData();
          renderAll();
          toast(added + '건을 더했어요');
        } else {
          state.data.entries = entries;
          state.data.budgets = {};
          Object.keys(budgets).forEach(function (k) {
            state.data.budgets[k] = Number(budgets[k]) || 0;
          });
          saveData();
          renderAll();
          toast('백업으로 되돌렸어요');
        }
      });
    };
    reader.onerror = function () { toast('파일을 읽지 못했어요'); };
    reader.readAsText(file);
  }

  /* ---------- 전체 다시 그리기 ---------- */
  function renderAll() {
    renderSummary();
    renderRecent();
    renderCalendar();
    renderEntryList();
    renderStats();
    renderSettings();
    var todayCount = state.data.entries.filter(function (e) { return e.date === todayStr(); }).length;
    $('#subline').textContent = todayCount
      ? '오늘 ' + todayCount + '건 기록 · 폰에만 저장돼요'
      : '오늘도 알뜰하게 · 폰에만 저장돼요';
  }

  /* ---------- 이벤트 ---------- */
  document.addEventListener('click', function (ev) {
    var goBtn = ev.target.closest('[data-go]');
    if (goBtn) { go(goBtn.dataset.go); return; }
  });

  $$('.mbtn').forEach(function (b) {
    b.addEventListener('click', function () {
      state.ym = shiftMonth(state.ym, Number(b.dataset.step));
      state.selDate = null;
      var today = todayStr();
      quickForm.setDate(state.ym === today.slice(0, 7) ? today : state.ym + '-01');
      renderAll();
      if (state.view === 'stats') renderStats();
    });
  });

  $('#monthLabel').addEventListener('click', function () {
    state.ym = todayStr().slice(0, 7);
    state.selDate = null;
    quickForm.setDate(todayStr());
    renderAll();
    toast('이번 달로 왔어요');
  });

  $('#quickForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    addEntry(quickForm.values());
  });

  $('#sheetForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    saveEdit(sheetForm.values());
  });

  $('#editSheet').addEventListener('click', function (ev) {
    if (ev.target.closest('[data-close]')) closeSheet();
  });

  $('#sheetForm').addEventListener('click', function (ev) {
    if (ev.target.closest('[data-close]')) closeSheet();
  });

  $('#btnDelete').addEventListener('click', function () {
    var id = state.editId;
    if (!id) return;
    ask('이 기록을 지울까요?', '지운 기록은 되돌릴 수 없어요.', '지우기', true).then(function (ok) {
      if (!ok) return;
      closeSheet();
      removeEntry(id);
      toast('삭제했어요');
    });
  });

  $('#calGrid').addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-date]');
    if (!b) return;
    state.selDate = state.selDate === b.dataset.date ? null : b.dataset.date;
    renderCalendar();
    renderEntryList();
  });

  $('#btnToday').addEventListener('click', function () {
    state.ym = todayStr().slice(0, 7);
    state.selDate = todayStr();
    quickForm.setDate(todayStr());
    renderAll();
  });

  $('#clearDate').addEventListener('click', function () {
    state.selDate = null;
    renderCalendar();
    renderEntryList();
  });

  $('#searchInput').addEventListener('input', function (ev) {
    state.keyword = ev.target.value;
    renderEntryList();
  });

  $('#filterCat').addEventListener('change', function (ev) {
    state.filterCat = ev.target.value;
    renderEntryList();
  });

  document.addEventListener('click', function (ev) {
    var row = ev.target.closest('.row[data-id]');
    if (!row) return;
    openEdit(row.dataset.id);
  });

  $('#statSeg').addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-stype]');
    if (!b) return;
    state.statType = b.dataset.stype;
    $$('#statSeg button').forEach(function (x) {
      var on = x.dataset.stype === state.statType;
      x.classList.toggle('is-on', on);
      x.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    renderStats();
  });

  $('#budgetInput').addEventListener('input', function (ev) {
    var digits = ev.target.value.replace(/\D/g, '').slice(0, 12);
    ev.target.value = digits ? Number(digits).toLocaleString('ko-KR') : '';
  });

  $('#btnBudget').addEventListener('click', function () {
    var digits = $('#budgetInput').value.replace(/\D/g, '');
    var amount = Number(digits) || 0;
    if (amount > 0) state.data.budgets[state.ym] = amount;
    else delete state.data.budgets[state.ym];
    saveData();
    renderSummary();
    renderSettings();
    toast(amount > 0 ? monthLabel(state.ym) + ' 예산 ' + won(amount) + ' 저장했어요' : '예산을 지웠어요');
  });

  $('#btnCsv').addEventListener('click', exportCsv);
  $('#btnJson').addEventListener('click', exportJson);

  $('#jsonFile').addEventListener('change', function (ev) {
    var f = ev.target.files && ev.target.files[0];
    ev.target.value = '';
    if (f) importJsonFile(f);
  });

  $('#btnJsonRestore').addEventListener('click', function () { $('#jsonFile').click(); });

  $('#btnReset').addEventListener('click', function () {
    ask('모든 기록을 지울까요?', '기록 <b>' + state.data.entries.length + '건</b>과 예산이 모두 사라져요.<br>되돌릴 수 없으니 먼저 JSON 백업을 받아 두세요.', '모두 지우기', true)
      .then(function (ok) {
        if (!ok) return;
        state.data = { v: 1, entries: [], budgets: {} };
        saveData();
        state.ym = todayStr().slice(0, 7);
        state.selDate = null;
        state.filterCat = '';
        state.keyword = '';
        $('#searchInput').value = '';
        $('#filterCat').value = '';
        quickForm.clear();
        renderAll();
        toast('모두 지웠어요. 새로 시작해요 🌱');
      });
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    if (!$('#modal').hidden) finishModal('0');
    else if (!$('#editSheet').hidden) closeSheet();
  });

  /* ---------- 시작 ---------- */
  renderFilterOptions();
  renderAll();
  go('home');

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
