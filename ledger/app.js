/* 퐁이 가계부 — 도연 님의 폰에만 저장되는 살림 기록장 */
(function () {
  'use strict';

  var STORE_KEY = 'pong-ledger-v1';

  var CATS = {
    expense: [
      { id: 'food',   emoji: '🍽️', name: '식비·간식',      color: '#EF7A62' },
      { id: 'cafe',   emoji: '☕',  name: '카페·배달',      color: '#E9A93A' },
      { id: 'baby',   emoji: '👶',  name: '연두·출산준비',  color: '#6FC3D8' },
      { id: 'pet',    emoji: '🐾',  name: '소금·후추·설탕', color: '#9B8BE0' },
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

  var CAT_ALIASES = {
    pet: ['김설탕', '댕냥이']   // 이름을 바꾸기 전에 내보내 둔 기록·링크도 같은 분류로 받아들인다
  };

  var PAYS = [
    { id: 'card', name: '카드' },
    { id: 'cash', name: '현금' },
    { id: 'bank', name: '계좌이체' },
    { id: 'point', name: '포인트' }
  ];

  var ASSET_TYPES = [
    { id: 'checking', name: '입출금', emoji: '🏦', color: '#5FB3E8' },
    { id: 'saving',   name: '예적금', emoji: '🏛️', color: '#38A9E5' },
    { id: 'invest',   name: '투자',   emoji: '📈', color: '#7BC96F' },
    { id: 'etc',      name: '기타',   emoji: '💼', color: '#B7C7D3' }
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

  /* 자산 분류 — 이름(한글)과 id 둘 다 받아 준다 */
  function assetTypeOf(v) {
    var s = String(v == null ? '' : v).trim();
    for (var i = 0; i < ASSET_TYPES.length; i++) {
      if (ASSET_TYPES[i].id === s || ASSET_TYPES[i].name === s) return ASSET_TYPES[i];
    }
    if (/예금|적금|저축|saving|deposit/i.test(s)) return ASSET_TYPES[1];
    if (/투자|주식|펀드|코인|invest|stock/i.test(s)) return ASSET_TYPES[2];
    if (/입출금|보통예금|checking|bank|계좌|통장/i.test(s)) return ASSET_TYPES[0];
    return ASSET_TYPES[3];
  }

  /* "11,033원" 같은 문자열도 숫자로 */
  function numOf(v) {
    if (typeof v === 'number') return isFinite(v) ? Math.round(v) : NaN;
    var s = String(v == null ? '' : v).replace(/[^0-9.\-]/g, '');
    if (!s || s === '-' || s === '.' || s === '-.') return NaN;
    var n = Number(s);
    return isFinite(n) ? Math.round(n) : NaN;
  }

  function newId(prefix) {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function normalizeAssets(raw) {
    if (!Array.isArray(raw)) return [];
    var out = [];
    raw.forEach(function (a) {
      if (!a || typeof a !== 'object') return;
      var name = String(a.name != null ? a.name : (a.title != null ? a.title : a.label) || '').trim().slice(0, 24);
      if (!name) return;
      var amount = numOf(a.amount != null ? a.amount : a.balance);
      if (!isFinite(amount)) amount = 0;
      out.push({
        id: a.id ? String(a.id) : newId('a'),
        name: name,
        type: assetTypeOf(a.type != null ? a.type : a.kind).id,
        amount: amount,
        memo: String(a.memo == null ? '' : a.memo).slice(0, 40),
        createdAt: Number(a.createdAt) || Date.now()
      });
    });
    return out;
  }

  /* ---------- 저장소 ---------- */
  function loadData() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return { v: 2, entries: [], budgets: {}, assets: [] };
      var d = JSON.parse(raw);
      return {
        v: 2,
        entries: Array.isArray(d && d.entries) ? d.entries : [],
        budgets: d && d.budgets && typeof d.budgets === 'object' ? d.budgets : {},
        assets: normalizeAssets(d && d.assets)
      };
    } catch (e) {
      return { v: 2, entries: [], budgets: {}, assets: [] };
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
    editId: null,
    assetOpen: false,
    assetId: null,
    assetType: 'checking'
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
    var locked = !$('#editSheet').hidden || !$('#assetSheet').hidden || !$('#modal').hidden;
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
  function openSheetEl(sel) {
    var s = $(sel);
    s.hidden = false;
    requestAnimationFrame(function () { s.classList.add('on'); });
    syncLock();
  }
  function closeSheetEl(sel) {
    var s = $(sel);
    s.classList.remove('on');
    setTimeout(function () {
      if (!s.classList.contains('on')) { s.hidden = true; syncLock(); }
    }, 260);
  }
  function openSheet() { openSheetEl('#editSheet'); }
  function closeSheet() { closeSheetEl('#editSheet'); }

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

  /* ---------- 내 자산 ---------- */
  function assetTotal() {
    return state.data.assets.reduce(function (s, a) { return s + (Number(a.amount) || 0); }, 0);
  }

  function findAsset(id) {
    for (var i = 0; i < state.data.assets.length; i++) {
      if (state.data.assets[i].id === id) return state.data.assets[i];
    }
    return null;
  }

  function paintAssetOpen() {
    var open = !!state.assetOpen;
    $('#assetCard').classList.toggle('open', open);
    $('#assetBody').hidden = !open;
    $('#assetToggle').setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function renderAssets() {
    var order = ASSET_TYPES.map(function (t) { return t.id; });
    var list = state.data.assets.slice().sort(function (a, b) {
      return order.indexOf(a.type) - order.indexOf(b.type);
    });
    var total = assetTotal();
    var totalEl = $('#assetTotal');
    totalEl.textContent = won(total);
    totalEl.classList.toggle('neg', total < 0);

    var sub = $('#assetSub');
    if (!list.length) {
      sub.textContent = '계좌를 추가하면 총 자산이 보여요';
    } else {
      var by = {};
      list.forEach(function (a) { by[a.type] = (by[a.type] || 0) + (Number(a.amount) || 0); });
      var parts = ASSET_TYPES.filter(function (t) { return by[t.id] != null; }).map(function (t) {
        return t.name + ' ' + won(by[t.id]);
      });
      sub.textContent = list.length + '개 · ' + parts.join(' · ');
    }

    $('#assetList').innerHTML = list.length
      ? list.map(function (a) {
          var t = assetTypeOf(a.type);
          return '<button class="arow" type="button" data-asset="' + esc(a.id) + '">' +
            '<span class="aemo" aria-hidden="true">' + t.emoji + '</span>' +
            '<span class="amid">' +
              '<span class="anm">' + esc(a.name) + '</span>' +
              '<span class="asub">' + esc(t.name + (a.memo ? ' · ' + a.memo : '')) + '</span>' +
            '</span>' +
            '<span class="aamt' + (Number(a.amount) < 0 ? ' neg' : '') + '">' + won(a.amount) + '</span>' +
          '</button>';
        }).join('')
      : '<div class="aempty">아직 등록한 계좌가 없어요</div>';

    paintAssetOpen();
  }

  /* ---------- 자산 추가·수정 시트 ---------- */
  function paintAssetType() {
    $$('#assetTypeSeg button[data-atype]').forEach(function (b) {
      var on = b.dataset.atype === state.assetType;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function openAssetSheet(id) {
    var a = id ? findAsset(id) : null;
    state.assetId = a ? a.id : null;
    state.assetType = a ? a.type : 'checking';
    $('#assetSheetTitle').textContent = a ? '자산 수정' : '자산 추가';
    $('#aName').value = a ? a.name : '';
    $('#aAmount').value = a ? Number(a.amount || 0).toLocaleString('ko-KR') : '';
    $('#aMemo').value = a ? (a.memo || '') : '';
    $('#btnAssetDelete').hidden = !a;
    paintAssetType();
    openSheetEl('#assetSheet');
  }

  function closeAssetSheet() { closeSheetEl('#assetSheet'); }

  function saveAsset() {
    var name = $('#aName').value.trim().slice(0, 24);
    var amount = numOf($('#aAmount').value);
    var memo = $('#aMemo').value.trim().slice(0, 40);
    if (!name) { toast('자산 이름을 적어 주세요'); $('#aName').focus(); return; }
    if (!isFinite(amount)) { toast('금액을 적어 주세요'); $('#aAmount').focus(); return; }

    if (state.assetId) {
      var hit = false;
      state.data.assets = state.data.assets.map(function (a) {
        if (a.id !== state.assetId) return a;
        hit = true;
        return { id: a.id, name: name, type: state.assetType, amount: amount, memo: memo, createdAt: a.createdAt };
      });
      if (!hit) return;
    } else {
      state.data.assets.push({
        id: newId('a'),
        name: name,
        type: state.assetType,
        amount: amount,
        memo: memo,
        createdAt: Date.now()
      });
    }
    saveData();
    state.assetOpen = true;
    closeAssetSheet();
    renderAssets();
    renderSettings();
    toast(state.assetId ? '자산을 수정했어요' : '자산을 추가했어요 💼');
  }

  function removeAsset(id) {
    state.data.assets = state.data.assets.filter(function (a) { return a.id !== id; });
    saveData();
    renderAssets();
    renderSettings();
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
    $('#verLine').innerHTML = '퐁이 가계부 v1.1 · 기록 <b>' + state.data.entries.length + '</b>건 · 자산 <b>' +
      state.data.assets.length + '</b>개';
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
    if (!state.data.entries.length && !state.data.assets.length) { toast('백업할 기록이 아직 없어요'); return; }
    var payload = {
      app: 'pong-ledger',
      version: 2,
      exportedAt: new Date().toISOString(),
      budgets: state.data.budgets,
      assets: state.data.assets,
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
        createdAt: Number(e.createdAt) || Date.now(),
        srcKey: e.srcKey ? String(e.srcKey) : undefined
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
      var assets = parsed ? normalizeAssets(parsed.assets || (parsed.data && parsed.data.assets)) : [];
      if (!parsed || (!entries.length && !assets.length)) { toast('백업 파일에서 기록을 찾지 못했어요'); return; }
      var budgets = (parsed.budgets && typeof parsed.budgets === 'object') ? parsed.budgets
        : (parsed.data && parsed.data.budgets && typeof parsed.data.budgets === 'object' ? parsed.data.budgets : {});

      /* 자산만 들어 있는 파일이면 '백업으로 바꾸기'(=지출·예산 삭제)를 내밀지 않는다 */
      var assetOnly = entries.length === 0 && assets.length > 0;
      chooseModal(
        '<h3>백업 파일을 찾았어요</h3>' +
        (assetOnly
          ? '<p class="modal-msg">자산 <b>' + assets.length + '개</b>를 찾았어요.<br>' +
              '기존 지출·예산 기록은 그대로 두고 자산만 맞출까요?</p>'
          : '<p class="modal-msg">기록 <b>' + entries.length + '건</b> · 자산 <b>' + assets.length + '개</b> · 예산 ' +
              Object.keys(budgets).length + '개월<br>어떻게 할까요?</p>') +
        '<div class="modal-btns col">' +
          (assetOnly
            ? '<button class="primary" type="button" data-ans="merge">자산 업데이트하기</button>'
            : '<button class="primary" type="button" data-ans="merge">지금 기록에 더하기</button>' +
              '<button class="ghost" type="button" data-ans="replace">백업으로 바꾸기</button>') +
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
          var r = mergeAssets(assets);
          saveData();
          renderAll();
          if (r.added || r.updated) state.assetOpen = true;
          toast(assetOnly
            ? ((r.added || r.updated) ? '자산 ' + (r.added + r.updated) + '개를 맞췄어요' : '바뀐 자산이 없어요')
            : added + '건을 더했어요' + (r.added || r.updated ? ' · 자산 ' + (r.added + r.updated) + '개 반영' : ''));
        } else {
          state.data.entries = entries;
          state.data.budgets = {};
          Object.keys(budgets).forEach(function (k) {
            state.data.budgets[k] = Number(budgets[k]) || 0;
          });
          state.data.assets = assets;
          saveData();
          renderAll();
          toast('백업으로 되돌렸어요');
        }
      });
    };
    reader.onerror = function () { toast('파일을 읽지 못했어요'); };
    reader.readAsText(file);
  }

  /* 같은 이름의 자산은 금액을 새로 맞추고, 없으면 더한다 */
  function mergeAssets(list) {
    var res = { added: 0, updated: 0 };
    list.forEach(function (a) {
      var hit = null;
      for (var i = 0; i < state.data.assets.length; i++) {
        if (state.data.assets[i].name === a.name) { hit = state.data.assets[i]; break; }
      }
      if (hit) {
        hit.amount = a.amount;
        hit.type = a.type;
        if (a.memo) hit.memo = a.memo;
        res.updated++;
      } else {
        state.data.assets.push({
          id: newId('a'), name: a.name, type: a.type, amount: a.amount, memo: a.memo, createdAt: Date.now()
        });
        res.added++;
      }
    });
    return res;
  }

  /* ---------- 링크로 가져오기 (#import=) ---------- */
  function b64urlToText(str) {
    var s = String(str || '').replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
    while (s.length % 4) s += '=';
    var bin = atob(s);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    if (window.TextDecoder) return new TextDecoder('utf-8').decode(bytes);
    var pct = '';
    for (var j = 0; j < bytes.length; j++) pct += '%' + ('0' + bytes[j].toString(16)).slice(-2);
    return decodeURIComponent(pct);
  }

  function catIdFromLabel(type, label) {
    var list = CATS[type] || CATS.expense;
    var s = String(label == null ? '' : label).trim();
    if (!s) return '';
    var i, k;
    for (i = 0; i < list.length; i++) if (list[i].id === s || list[i].name === s) return list[i].id;
    for (i = 0; i < list.length; i++) {
      var parts = list[i].name.split('·');
      var alias = CAT_ALIASES[list[i].id] || [];
      for (k = 0; k < alias.length; k++) parts.push(alias[k]);
      for (k = 0; k < parts.length; k++) {
        var p = parts[k].trim();
        if (p && (s.indexOf(p) >= 0 || p.indexOf(s) >= 0)) return list[i].id;
      }
    }
    return '';
  }

  function payIdFromLabel(label) {
    var s = String(label == null ? '' : label).trim();
    if (!s) return 'card';
    for (var i = 0; i < PAYS.length; i++) if (PAYS[i].id === s || PAYS[i].name === s) return PAYS[i].id;
    if (/현금|cash/i.test(s)) return 'cash';
    if (/이체|계좌|bank|transfer/i.test(s)) return 'bank';
    if (/포인트|point/i.test(s)) return 'point';
    return 'card';
  }

  function entryFromPayload(t) {
    if (!t || typeof t !== 'object') return null;
    var kind = String(t.kind != null ? t.kind : t.type).toLowerCase() === 'income' ? 'income' : 'expense';
    var date = String(t.date == null ? '' : t.date).trim();
    var dm = date.match(/^(\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})$/);
    if (dm) date = dm[1] + '-' + pad2(Number(dm[2])) + '-' + pad2(Number(dm[3]));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
    var amount = numOf(t.amount != null ? t.amount : t.price);
    if (!isFinite(amount) || amount <= 0) return null;
    var cat = catIdFromLabel(kind, t.category != null ? t.category : t.cat);
    if (!cat) cat = kind === 'income' ? 'etc_in' : 'etc';
    var pay = payIdFromLabel(t.method != null ? t.method : t.pay);
    return {
      type: kind,
      amount: amount,
      cat: cat,
      pay: pay,
      date: date,
      memo: String(t.memo != null ? t.memo : (t.title == null ? '' : t.title)).slice(0, 40),
      createdAt: Date.now()
    };
  }

  function entryKey(e) {
    return [e.type, e.date, e.amount, e.cat, e.pay, String(e.memo || '').trim()].join('|');
  }

  /* 카카오톡 같은 앱 안 브라우저는 저장 공간이 따로라서 미리 알려 준다 */
  function inAppBrowser() {
    var ua = navigator.userAgent || '';
    return /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(ua);
  }

  function clearImportHash() {
    try { history.replaceState(null, '', location.pathname + location.search); }
    catch (e) { location.hash = ''; }
  }

  function handleImportHash() {
    var h = location.hash || '';
    if (h.indexOf('#import=') !== 0) return false;
    var raw = h.slice(8);
    clearImportHash();

    var payload = null;
    try { payload = JSON.parse(b64urlToText(decodeURIComponent(raw))); } catch (e) { payload = null; }
    if (!payload || typeof payload !== 'object') {
      toast('링크를 읽지 못했어요. 다시 받아 주세요');
      return true;
    }

    var newAssets = normalizeAssets(payload.assets);
    var newEntries = (Array.isArray(payload.transactions) ? payload.transactions : [])
      .map(entryFromPayload).filter(Boolean);

    if (!newAssets.length && !newEntries.length) {
      toast('가져올 자산·기록이 없어요');
      return true;
    }

    var bits = [];
    if (newAssets.length) bits.push('자산 <b>' + newAssets.length + '건</b>');
    if (newEntries.length) bits.push('기록 <b>' + newEntries.length + '건</b>');

    chooseModal(
      '<h3>가계부로 가져올까요?</h3>' +
      '<p class="modal-msg">' + bits.join(' · ') + '이 도착했어요.<br>' +
        '같은 이름의 자산은 금액을 새로 맞추고, 이미 들어 있는 기록은 또 넣지 않아요.' +
        (inAppBrowser() ? '<br><br><b>카톡 안 브라우저는 저장 공간이 따로예요.</b> 오른쪽 위 ⋯ → <b>Safari로 열기</b>로 열어 주세요.' : '') +
      '</p>' +
      '<div class="modal-btns">' +
        '<button class="ghost" type="button" data-ans="0">취소</button>' +
        '<button class="primary" type="button" data-ans="1">추가하기</button>' +
      '</div>'
    ).then(function (ans) {
      if (ans !== '1') return;

      var assetRes = mergeAssets(newAssets);

      var pool = {};
      state.data.entries.forEach(function (e) {
        if (e.srcKey) pool[e.srcKey] = (pool[e.srcKey] || 0) + 1;
      });
      var added = 0, newest = '';
      newEntries.forEach(function (e) {
        var k = entryKey(e);
        if (pool[k] > 0) { pool[k]--; return; }
        state.data.entries.push({
          id: uid(), type: e.type, amount: e.amount, cat: e.cat, pay: e.pay,
          date: e.date, memo: e.memo, createdAt: Date.now(), srcKey: k
        });
        added++;
        if (!newest || e.date > newest) newest = e.date;
      });

      saveData();
      if (assetRes.added || assetRes.updated) state.assetOpen = true;
      if (newest && newest.slice(0, 7) !== state.ym) { state.ym = newest.slice(0, 7); state.selDate = null; }

      renderAll();
      go('home');

      var msg = [];
      if (newAssets.length) msg.push('자산 ' + newAssets.length + '건');
      if (added) msg.push('기록 ' + added + '건');
      toast(msg.join(' · ') + ' 가져왔어요 🌱');
    });
    return true;
  }

  /* ---------- 전체 다시 그리기 ---------- */
  function renderAll() {
    renderSummary();
    renderAssets();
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

  /* ---------- 자산 UI ---------- */
  $('#assetToggle').addEventListener('click', function () {
    state.assetOpen = !state.assetOpen;
    paintAssetOpen();
  });

  $('#btnAssetAdd').addEventListener('click', function () { openAssetSheet(null); });

  $('#assetList').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-asset]');
    if (!b) return;
    openAssetSheet(b.dataset.asset);
  });

  $('#assetTypeSeg').addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-atype]');
    if (!b) return;
    state.assetType = b.dataset.atype;
    paintAssetType();
  });

  $('#aAmount').addEventListener('input', function (ev) {
    var digits = ev.target.value.replace(/[^\d\-]/g, '');
    var neg = digits.charAt(0) === '-';
    digits = digits.replace(/-/g, '').slice(0, 12);
    ev.target.value = digits ? (neg ? '-' : '') + Number(digits).toLocaleString('ko-KR') : (neg ? '-' : '');
  });

  $('#assetForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    saveAsset();
  });

  $('#assetSheet').addEventListener('click', function (ev) {
    if (ev.target.closest('[data-close]')) closeAssetSheet();
  });

  $('#btnAssetDelete').addEventListener('click', function () {
    var id = state.assetId;
    if (!id) return;
    var a = findAsset(id);
    closeAssetSheet();
    ask('이 자산을 지울까요?', (a ? '<b>' + esc(a.name) + '</b> · ' + won(a.amount) : '') + '<br>지운 자산은 되돌릴 수 없어요.', '지우기', true)
      .then(function (ok) {
        if (!ok) return;
        removeAsset(id);
        toast('자산을 지웠어요');
      });
  });

  $('#jsonFile').addEventListener('change', function (ev) {
    var f = ev.target.files && ev.target.files[0];
    ev.target.value = '';
    if (f) importJsonFile(f);
  });

  $('#btnJsonRestore').addEventListener('click', function () { $('#jsonFile').click(); });

  $('#btnReset').addEventListener('click', function () {
    ask('모든 기록을 지울까요?', '기록 <b>' + state.data.entries.length + '건</b>, 자산 <b>' + state.data.assets.length +
      '</b>개, 예산이 모두 사라져요.<br>되돌릴 수 없으니 먼저 JSON 백업을 받아 두세요.', '모두 지우기', true)
      .then(function (ok) {
        if (!ok) return;
        state.data = { v: 2, entries: [], budgets: {}, assets: [] };
        saveData();
        state.ym = todayStr().slice(0, 7);
        state.selDate = null;
        state.filterCat = '';
        state.keyword = '';
        state.assetOpen = true;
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
    else if (!$('#assetSheet').hidden) closeAssetSheet();
    else if (!$('#editSheet').hidden) closeSheet();
  });

  /* ---------- 시작 ---------- */
  state.assetOpen = !state.data.assets.length;
  renderFilterOptions();
  renderAll();
  go('home');
  handleImportHash();
  window.addEventListener('hashchange', handleImportHash);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(function () {});
    });
  }
})();
