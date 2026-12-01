/* 퐁이 출산 준비 노트 — 체크·메모·가격은 이 폰(localStorage)에만 저장 */
(function () {
  'use strict';

  var LS_KEY = 'pong-checklist-v1';

  /* ---------------- 기본 데이터 ---------------- */

  var GROUPS = [
    { id: 'own',  label: '보유 완료',        sub: '이미 갖고 있어요',                    chip: '🎀 보유 완료' },
    { id: 'now',  label: '지금~12월 초',      sub: '큰 용품 · 베이비페어 비교용 기준가',   chip: '🛒 지금~12월초' },
    { id: 'mid',  label: '12월 중순~출산 전', sub: '축하박스 발표 보고 중복은 빼고',       chip: '📦 12월중순~출산전' },
    { id: 'late', label: '겨울 끝~1월 중순',  sub: '의류 · 산모 병원 가방',               chip: '🧺 겨울~1월' }
  ];

  var STOCK = [
    /* --- 보유 완료 --- */
    { id: 'so1', g: 'own', name: '기저귀 갈이대', ref: '보유', est: 0, done: true,
      tip: '11/28에 "이것만 있다"고 했던 바로 그 품목이에요' },
    { id: 'so2', g: 'own', name: '온습도계', ref: '보유', est: 0, done: true,
      tip: '브루마 미니 온습도계' },
    { id: 'so3', g: 'own', name: '튼살크림', ref: '보유', est: 0, done: true,
      tip: '프라젠트라 벨리크림 Plus 50g' },

    /* --- 지금~12월 초 --- */
    { id: 'sn1', g: 'now', name: '아기침대', ref: '9.5만~23.7만원', est: 94900,
      tip: '매트리스·방수요 2장 포함 / 헬로디노 94,900 · 리안 드림콧 237,150' },
    { id: 'sn2', g: 'now', name: '신생아 카시트', ref: '27.8만~37.6만원', est: 278100,
      tip: '퇴원 때부터 필수 / 순성 아크 회전형 278,100 · 폴레드 360 376,200' },
    { id: 'sn3', g: 'now', name: '절충형 유모차', ref: '36.4만~47.8만원', est: 363800,
      tip: '리안 네스트 363,800 · 리안 솔로 2025 478,000' },
    { id: 'sn4', g: 'now', name: '젖병소독기', ref: '14.7만~23.7만원', est: 147000,
      tip: '해님 미니 UV 147,000 · 해님 4세대 플러스 237,000' },
    { id: 'sn5', g: 'now', name: '분유포트', ref: '가격 미정', est: 0,
      tip: '분유 먹일 때 40~70도 바로 — 베이비페어에서 실물 온도 조절 확인' },
    { id: 'sn6', g: 'now', name: '갈이대 방수패드 · 이동식 트롤리', ref: '가격 미정', est: 0,
      tip: '갈이대 있는 자리 옆에 두면 기저귀·물티슈가 한 번에 손에 닿아요' },

    /* --- 12월 중순~출산 전 --- */
    { id: 'sm1', g: 'mid', name: '젖병 · 젖꼭지 · 쪽쪽이 · 수유패드 · 유아세제', ref: '가격 미정', est: 0,
      tip: '12월 축하박스 당첨 결과 보고 중복은 빼기! (더블하트 더블박스 구성품과 겹칠 수 있어요)' },
    { id: 'sm2', g: 'mid', name: '가제손수건 20매', ref: '0.7만~1.1만원', est: 6700,
      tip: '아바드 20매 11,800 · 오즈맘 10p 6,700' },
    { id: 'sm3', g: 'mid', name: '신생아 손톱가위', ref: '0.6만~1.3만원', est: 6500,
      tip: '마더케이 6,500 · 4종 세트 13,050' },
    { id: 'sm4', g: 'mid', name: '체온계 (브라운)', ref: '7.9만~10.1만원', est: 78900,
      tip: 'IRT6030 78,900 · IRT6525KO 101,370' },
    { id: 'sm5', g: 'mid', name: '아기 욕조', ref: '0.8만~1.7만원', est: 7560,
      tip: '센스2030 7,560 · 리틀클라우드 17,360' },

    /* --- 겨울 끝~1월 중순 --- */
    { id: 'sl1', g: 'late', name: '배냇저고리 · 내복 · 속싸개 · 겉싸개', ref: '가격 미정', est: 0,
      tip: '2월 출산이라 겉싸개는 두꺼운 겨울용으로' },
    { id: 'sl2', g: 'late', name: '산모패드 · 수유브라', ref: '가격 미정', est: 0,
      tip: '병원 가방 싸기 전에 미리 준비' },
    { id: 'sl3', g: 'late', name: '산모 병원 가방', ref: '가격 미정', est: 0,
      tip: '1월 중순쯤 미리 싸 두면 마음이 편해요' }
  ];

  var BENEFITS = [
    { id: 'bp1', s: 'pregnant', name: '국민행복카드 임신·출산 진료비 바우처', amount: '100만 원',
      sum: '임신 1회당 100만 원 · 예정일 +2년까지 진료·약제비',
      where: '카드사 앱(국민·신한·삼성 등) 또는 보건소',
      need: '신분증 · 임신확인서(산모수첩)',
      tip: '병원에서 바로 쓸 수 있는 카드예요. 다태아는 금액이 더 커요.' },
    { id: 'bp2', s: 'pregnant', name: '대구 임산부 택시 「해피맘콜」', amount: '월 최대 3만 원',
      sum: '택시비 70% 캐시백 · 월 최대 3만 원 대구로페이',
      where: '대구로 앱 / 해피맘콜 가입',
      need: '등본 · 임신확인서 · 대구로페이',
      tip: '아이폰은 연동결제 또는 실물카드로 받아요. 병원 갈 때마다 쓰면 금방 채워져요.' },
    { id: 'bp3', s: 'pregnant', name: '철분제 무료 지원 (북구·강북보건지소)', amount: '무료',
      sum: '임신 16주~분만 전까지 철분제 무료',
      where: '북구보건소 · 강북보건지소 / 정부24 「맘편한 임신」',
      need: '신분증 · 산모수첩',
      tip: '보건소에 직접 가기 어려우면 정부24 「맘편한 임신」으로 택배 신청도 돼요.' },
    { id: 'bp4', s: 'pregnant', name: '맘편한 코레일 · SRT 할인', amount: '40% 할인',
      sum: '임산부 + 동반 1인 일반실 40% 할인 · KTX 특실 무료 업그레이드',
      where: '정부24 「맘편한 임신」 통합 신청',
      need: '신분증 · 임신확인서',
      tip: '한 번 신청해 두면 분만 전까지 쓸 수 있어요.' },
    { id: 'bp5', s: 'pregnant', name: '북구 임산부 친환경 농산물 꾸러미', amount: '꾸러미 지원',
      sum: '친환경 농산물 꾸러미 (모집 공고 시)',
      where: '북구청 홈페이지 공고 → 신청',
      need: '공고문에 따라 달라요',
      tip: '모집은 보통 정해진 기간에만 열려요. 공고가 뜨면 바로 알려 줄게요.' },

    { id: 'ba1', s: 'after', name: '첫만남이용권', amount: '200만 원',
      sum: '첫째 200만 원 · 둘째부터 300만 원 (국민행복카드 바우처)',
      where: '동 주민센터 · 복지로',
      need: '출생신고 후 신분증',
      tip: '출생일부터 1년 안에 써야 해요. 연두가 첫째라 200만 원이에요.' },
    { id: 'ba2', s: 'after', name: '부모급여', amount: '월 100만 원',
      sum: '0세 월 100만 원 · 1세 월 50만 원',
      where: '복지로 · 동 주민센터',
      need: '신분증 · 통장 사본',
      tip: '출생일부터 60일 안에 신청하면 출생일부터 소급돼요. 어린이집 이용 시 보육료로 전환.' },
    { id: 'ba3', s: 'after', name: '아동수당', amount: '월 10만 원',
      sum: '월 10만 원 (출생 후 60일 이내 신청)',
      where: '복지로 · 동 주민센터',
      need: '신분증 · 통장 사본',
      tip: '부모급여와 따로 신청해야 해요. 한 번에 같이 넣으면 편해요.' },
    { id: 'ba4', s: 'after', name: '대구시 출생축하금 (북구)', amount: '둘째 100만 원',
      sum: '첫째 없음 · 둘째 100만 원 · 셋째부터 200만 원',
      where: '동 주민센터 (북구청 확인)',
      need: '신분증 · 출생증명서 · 통장 사본',
      tip: '북구는 첫째 지급이 없어요. 연두는 첫째라 이번엔 해당 없음 — 대신 첫만남이용권 200만 원!' },
    { id: 'ba5', s: 'after', name: '산모·신생아 건강관리 (산후도우미)', amount: '소득 기준 충족 시',
      sum: '소득 기준(중위 150% 이하 등) 충족 시 산후도우미 파견',
      where: '복지로 · 보건소',
      need: '신분증 · 출생증명서 · 건강보험료 납부확인서',
      tip: '예정일 40일 전(1월 중순)부터 신청할 수 있어요. 미리 소득 기준 확인해 두면 좋아요.' }
  ];

  var STAGES = [
    { id: 'pregnant', label: '임신 중 챙길 것', sub: '지금~출산 전', chip: '🤰 임신 중' },
    { id: 'after',    label: '출산 후 챙길 것', sub: '출생신고 즈음 신청', chip: '🍼 출산 후' }
  ];

  /* ---------------- 상태 ---------------- */

  var blank = { v: 1, tab: 'stock', s: {}, b: {}, cS: [], cB: [] };
  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return JSON.parse(JSON.stringify(blank));
      var d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return JSON.parse(JSON.stringify(blank));
      return {
        v: 1,
        tab: d.tab === 'benefit' ? 'benefit' : 'stock',
        s: d.s && typeof d.s === 'object' ? d.s : {},
        b: d.b && typeof d.b === 'object' ? d.b : {},
        cS: Array.isArray(d.cS) ? d.cS : [],
        cB: Array.isArray(d.cB) ? d.cB : []
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(blank));
    }
  }

  var saveTimer = null;
  function save() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
    }, 120);
  }

  /* ---------------- 유틸 ---------------- */

  function $(id) { return document.getElementById(id); }

  function won(n) {
    if (!n) return '0원';
    return Number(n).toLocaleString('ko-KR') + '원';
  }

  function digits(v) { return (v || '').replace(/[^0-9]/g, ''); }

  function stockAll() {
    var list = STOCK.concat(state.cS.map(function (c) {
      return { id: c.id, g: c.g, name: c.name, ref: c.ref || '가격 미정', est: c.est || 0, tip: c.tip || '', custom: true };
    }));
    return list.map(function (it) {
      var o = state.s[it.id] || {};
      return {
        id: it.id, g: it.g, name: it.name, ref: it.ref, est: it.est, tip: it.tip,
        custom: !!it.custom,
        done: typeof o.done === 'boolean' ? o.done : !!it.done,
        price: o.price || '',
        memo: o.memo || ''
      };
    });
  }

  function benefitAll() {
    var list = BENEFITS.concat(state.cB.map(function (c) {
      return { id: c.id, s: c.s, name: c.name, amount: c.amount || '', sum: c.sum || '', where: '', need: '', tip: '', custom: true };
    }));
    return list.map(function (it) {
      var o = state.b[it.id] || {};
      return {
        id: it.id, s: it.s, name: it.name, amount: it.amount, sum: it.sum,
        where: it.where, need: it.need, tip: it.tip, custom: !!it.custom,
        done: !!o.done, memo: o.memo || ''
      };
    });
  }

  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.classList.remove('on'); }, 1900);
  }

  /* ---------------- 탭 ---------------- */

  var curTab = state.tab;
  var filters = { stock: 'all', benefit: 'all' };
  var openRow = { stock: null, benefit: null };

  function setTab(tab, skipHash) {
    curTab = tab;
    state.tab = tab; save();
    var isStock = tab === 'stock';
    $('view-stock').hidden = !isStock;
    $('view-benefit').hidden = isStock;
    $('view-stock').classList.toggle('is-on', isStock);
    $('view-benefit').classList.toggle('is-on', !isStock);
    var btns = document.querySelectorAll('.tab');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-tab') === tab;
      btns[i].classList.toggle('is-on', on);
      btns[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    if (!skipHash) {
      try { history.replaceState(null, '', '#' + tab); } catch (e) {}
    }
    window.scrollTo(0, 0);
  }

  /* ---------------- 탭 1 렌더 ---------------- */

  function renderStockChips() {
    var items = stockAll();
    var left = items.filter(function (i) { return !i.done; }).length;
    var html = '';
    html += chip('all', '전체 ' + items.length, filters.stock === 'all');
    GROUPS.forEach(function (g) {
      html += chip('g:' + g.id, g.chip, filters.stock === 'g:' + g.id);
    });
    html += chip('todo', '🔥 미구매만 ' + left, filters.stock === 'todo');
    $('stockChips').innerHTML = html;
  }

  function chip(key, label, on) {
    return '<button type="button" class="chip' + (on ? ' is-on' : '') + '" data-f="' + key + '">' + label + '</button>';
  }

  function matchFilter(f, groupId, done) {
    if (f === 'all') return true;
    if (f === 'todo') return !done;
    if (f.indexOf('g:') === 0) return groupId === f.slice(2);
    return true;
  }

  function renderStock() {
    var items = stockAll();
    var f = filters.stock;
    var html = '';
    GROUPS.forEach(function (g) {
      var rows = items.filter(function (i) { return i.g === g.id && matchFilter(f, i.g, i.done); });
      if (!rows.length) return;
      var doneN = rows.filter(function (i) { return i.done; }).length;
      html += '<section class="grp">'
        + '<div class="grp-head"><div class="grp-t"><h2>' + g.label + '</h2>'
        + '<span class="grp-sub">' + g.sub + '</span></div>'
        + '<span class="grp-n">' + doneN + '/' + rows.length + '</span></div>'
        + '<div class="grp-body">' + rows.map(stockRow).join('') + '</div></section>';
    });
    if (!html) html = '<p class="empty">여기엔 아직 없어요 · 다른 시기를 눌러 보세요</p>';
    $('stockList').innerHTML = html;
    renderStockProg();
    renderStockChips();
  }

  function stockRow(it) {
    var open = openRow.stock === it.id;
    var priceLine = it.price ? '내 가격 ' + won(digits(it.price)) : (it.ref || '가격 미정');
    return '<div class="row' + (it.done ? ' done' : '') + (open ? ' open' : '') + '" data-id="' + it.id + '" data-ref="' + esc(it.ref || '가격 미정') + '">'
      + '<div class="row-main">'
      + '<button type="button" class="cbox" data-act="toggle" aria-pressed="' + (it.done ? 'true' : 'false') + '" aria-label="' + esc(it.name) + ' 준비 완료 표시"><span>✓</span></button>'
      + '<button type="button" class="row-txt" data-act="open">'
      + '<span class="row-name">' + esc(it.name) + '</span>'
      + '<span class="row-meta"><i class="tag">' + esc(priceLine) + '</i>'
      + (it.tip ? '<em class="row-tip">' + esc(it.tip) + '</em>' : '')
      + '</span>'
      + '</button>'
      + '<span class="chev" data-act="open" aria-hidden="true">' + (open ? '⌃' : '⌄') + '</span>'
      + '</div>'
      + '<div class="row-more"' + (open ? '' : ' hidden') + '>'
      + '<label class="mini"><span>실제 가격</span><input type="text" inputmode="numeric" data-act="price" value="' + esc(it.price) + '" placeholder="예) 278100"></label>'
      + '<label class="mini wide"><span>메모</span><input type="text" data-act="memo" maxlength="120" value="' + esc(it.memo) + '" placeholder="어디서 살지 · 색 · 사이즈"></label>'
      + (it.custom ? '<button type="button" class="del" data-act="del">이 품목 지우기</button>' : '')
      + '</div></div>';
  }

  function renderStockProg() {
    var items = stockAll();
    var done = items.filter(function (i) { return i.done; }).length;
    var total = items.length;
    var pct = total ? Math.round(done / total * 100) : 0;
    var cost = 0;
    items.forEach(function (i) {
      if (i.done) return;
      cost += Number(digits(i.price)) || Number(i.est) || 0;
    });
    $('stockPct').textContent = pct + '%';
    $('stockDoneNum').textContent = done + ' / ' + total;
    $('stockLeftNum').textContent = (total - done) + '개';
    $('stockCost').textContent = won(cost);
    $('stockBarFill').style.width = pct + '%';
    $('stockBar').setAttribute('aria-valuenow', String(pct));
  }

  /* ---------------- 탭 2 렌더 ---------------- */

  function renderBenefitChips() {
    var items = benefitAll();
    var html = chip('all', '전체 ' + items.length, filters.benefit === 'all');
    STAGES.forEach(function (g) {
      html += chip('s:' + g.id, g.chip, filters.benefit === 's:' + g.id);
    });
    html += chip('todo', '🔥 남은 것 ' + items.filter(function (i) { return !i.done; }).length, filters.benefit === 'todo');
    $('benefitChips').innerHTML = html;
  }

  function renderBenefit() {
    var items = benefitAll();
    var f = filters.benefit;
    var html = '';
    STAGES.forEach(function (g) {
      var rows = items.filter(function (i) {
        if (i.s !== g.id) return false;
        if (f === 'all') return true;
        if (f === 'todo') return !i.done;
        if (f.indexOf('s:') === 0) return f.slice(2) === g.id;
        return true;
      });
      if (!rows.length) return;
      var doneN = rows.filter(function (i) { return i.done; }).length;
      html += '<section class="grp">'
        + '<div class="grp-head"><div class="grp-t"><h2>' + g.label + '</h2>'
        + '<span class="grp-sub">' + g.sub + '</span></div>'
        + '<span class="grp-n">' + doneN + '/' + rows.length + '</span></div>'
        + '<div class="grp-body">' + rows.map(benefitRow).join('') + '</div></section>';
    });
    if (!html) html = '<p class="empty">여기엔 아직 없어요 · 다른 단계를 눌러 보세요</p>';
    $('benefitList').innerHTML = html;
    renderBenefitProg();
    renderBenefitChips();
  }

  function benefitRow(it) {
    var open = openRow.benefit === it.id;
    var rows = '';
    if (it.sum) rows += detail('지원 내용', it.sum);
    if (it.where) rows += detail('신청처', it.where);
    if (it.need) rows += detail('필요 서류', it.need);
    if (it.tip) rows += '<p class="dtip">💡 ' + esc(it.tip) + '</p>';
    return '<div class="row' + (it.done ? ' done' : '') + (open ? ' open' : '') + ' prize" data-id="' + it.id + '">'
      + '<div class="row-main">'
      + '<button type="button" class="cbox" data-act="toggle" aria-pressed="' + (it.done ? 'true' : 'false') + '" aria-label="' + esc(it.name) + ' 신청 완료 표시"><span>✓</span></button>'
      + '<button type="button" class="row-txt" data-act="open">'
      + '<span class="row-name">' + esc(it.name) + '</span>'
      + '<span class="row-meta"><i class="tag money">' + esc(it.amount || '금액 미정') + '</i>'
      + (it.sum ? '<em class="row-tip">' + esc(it.sum) + '</em>' : '')
      + '</span>'
      + '</button>'
      + '<span class="chev" data-act="open" aria-hidden="true">' + (open ? '⌃' : '⌄') + '</span>'
      + '</div>'
      + '<div class="row-more"' + (open ? '' : ' hidden') + '>'
      + rows
      + '<label class="mini wide"><span>메모</span><input type="text" data-act="bmemo" maxlength="120" value="' + esc(it.memo) + '" placeholder="신청일 · 받은 날 · 문의처"></label>'
      + (it.custom ? '<button type="button" class="del" data-act="del">이 혜택 지우기</button>' : '')
      + '</div></div>';
  }

  function detail(lb, v) {
    return '<div class="dline"><span class="dlb">' + lb + '</span><span class="dval">' + esc(v) + '</span></div>';
  }

  function renderBenefitProg() {
    var items = benefitAll();
    var done = items.filter(function (i) { return i.done; }).length;
    var total = items.length;
    var pct = total ? Math.round(done / total * 100) : 0;
    $('benefitPct').textContent = pct + '%';
    $('benefitDoneNum').textContent = done + ' / ' + total;
    $('benefitLeftNum').textContent = (total - done) + '개';
    var next = items.filter(function (i) { return !i.done; })[0];
    $('benefitLeft').textContent = next ? next.amount || '확인' : '다 챙겼어요 🎉';
    $('benefitBarFill').style.width = pct + '%';
    $('benefitBar').setAttribute('aria-valuenow', String(pct));
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ---------------- 이벤트 ---------------- */

  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); });
  });

  $('stockChips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    filters.stock = b.getAttribute('data-f');
    renderStock();
  });

  $('benefitChips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    filters.benefit = b.getAttribute('data-f');
    renderBenefit();
  });

  $('stockList').addEventListener('click', function (e) {
    var row = e.target.closest('.row');
    if (!row) return;
    var id = row.getAttribute('data-id');
    var act = e.target.closest('[data-act]');
    var a = act ? act.getAttribute('data-act') : null;

    if (a === 'toggle') {
      var cur = stockAll().filter(function (i) { return i.id === id; })[0];
      state.s[id] = state.s[id] || {};
      state.s[id].done = !cur.done;
      save(); renderStock(); updateSub();
      return;
    }
    if (a === 'open') {
      openRow.stock = openRow.stock === id ? null : id;
      renderStock();
      return;
    }
    if (a === 'del') {
      state.cS = state.cS.filter(function (c) { return c.id !== id; });
      delete state.s[id];
      save(); renderStock(); updateSub();
      toast('품목을 지웠어요');
    }
  });

  $('stockList').addEventListener('input', function (e) {
    var el = e.target;
    var act = el.getAttribute('data-act');
    if (act !== 'price' && act !== 'memo') return;
    var row = el.closest('.row');
    var id = row.getAttribute('data-id');
    state.s[id] = state.s[id] || {};
    if (act === 'price') {
      var d = digits(el.value);
      state.s[id].price = d;
      if (d && el.value !== d) el.value = d;
      var tagEl = row.querySelector('.tag');
      if (tagEl) tagEl.textContent = d ? '내 가격 ' + won(Number(d)) : (row.getAttribute('data-ref') || '가격 미정');
    } else {
      state.s[id].memo = el.value;
    }
    save();
    renderStockProg();
  });

  $('benefitList').addEventListener('click', function (e) {
    var row = e.target.closest('.row');
    if (!row) return;
    var id = row.getAttribute('data-id');
    var act = e.target.closest('[data-act]');
    var a = act ? act.getAttribute('data-act') : null;

    if (a === 'toggle') {
      state.b[id] = state.b[id] || {};
      state.b[id].done = !state.b[id].done;
      save(); renderBenefit();
      if (state.b[id].done) toast('챙겼어요 ✓');
      return;
    }
    if (a === 'open') {
      openRow.benefit = openRow.benefit === id ? null : id;
      renderBenefit();
      return;
    }
    if (a === 'del') {
      state.cB = state.cB.filter(function (c) { return c.id !== id; });
      delete state.b[id];
      save(); renderBenefit();
      toast('혜택을 지웠어요');
    }
  });

  $('benefitList').addEventListener('input', function (e) {
    var el = e.target;
    if (el.getAttribute('data-act') !== 'bmemo') return;
    var id = el.closest('.row').getAttribute('data-id');
    state.b[id] = state.b[id] || {};
    state.b[id].memo = el.value;
    save();
  });

  /* --- 품목 · 혜택 추가 --- */

  (function fillGroupSelect() {
    $('addGroup').innerHTML = GROUPS.map(function (g) {
      return '<option value="' + g.id + '"' + (g.id === 'now' ? ' selected' : '') + '>' + g.label + '</option>';
    }).join('');
  })();

  function showForm(which, on) {
    var f = which === 'stock' ? $('stockForm') : $('benefitForm');
    var b = which === 'stock' ? $('btnAddStock') : $('btnAddBenefit');
    f.hidden = !on;
    b.hidden = on;
    if (on) {
      var inp = which === 'stock' ? $('addName') : $('addBName');
      setTimeout(function () {
        f.scrollIntoView({ block: 'center', behavior: 'smooth' });
        inp.focus({ preventScroll: true });
      }, 80);
    }
  }

  $('btnAddStock').addEventListener('click', function () { showForm('stock', true); });
  $('btnAddCancel').addEventListener('click', function () {
    $('stockForm').reset(); showForm('stock', false);
  });
  $('btnAddBenefit').addEventListener('click', function () { showForm('benefit', true); });
  $('btnAddBCancel').addEventListener('click', function () {
    $('benefitForm').reset(); showForm('benefit', false);
  });

  $('stockForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('addName').value.trim();
    if (!name) { toast('품목 이름을 적어 주세요'); $('addName').focus(); return; }
    var price = digits($('addPrice').value);
    state.cS.push({
      id: 'c' + Date.now().toString(36),
      g: $('addGroup').value,
      name: name,
      ref: price ? '내 기준가' : '가격 미정',
      est: price ? Number(price) : 0
    });
    save();
    $('stockForm').reset();
    showForm('stock', false);
    filters.stock = 'all';
    openRow.stock = null;
    renderStock();
    toast('"' + name + '" 추가했어요');
  });

  $('benefitForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('addBName').value.trim();
    if (!name) { toast('혜택 이름을 적어 주세요'); $('addBName').focus(); return; }
    var amount = $('addBAmount').value.trim();
    state.cB.push({
      id: 'd' + Date.now().toString(36),
      s: $('addBStage').value,
      name: name,
      amount: amount || ''
    });
    save();
    $('benefitForm').reset();
    showForm('benefit', false);
    filters.benefit = 'all';
    openRow.benefit = null;
    renderBenefit();
    toast('"' + name + '" 추가했어요');
  });

  /* --- 초기화 --- */

  $('btnReset').addEventListener('click', function () {
    var ok = window.confirm('체크·메모·가격을 모두 처음 상태로 되돌릴까요?\n(추가한 품목도 지워져요)');
    if (!ok) return;
    var tab = curTab;
    state = JSON.parse(JSON.stringify(blank));
    state.tab = tab;
    save();
    filters = { stock: 'all', benefit: 'all' };
    openRow = { stock: null, benefit: null };
    renderStock();
    renderBenefit();
    updateSub();
    toast('처음 상태로 되돌렸어요');
  });

  /* ---------------- 부가 ---------------- */

  function updateSub() {
    var items = stockAll();
    var done = items.filter(function (i) { return i.done; }).length;
    $('subLine').textContent = '연두 준비 ' + done + '/' + items.length + ' · 대구 북구 · 예정일 2027-02-26';
  }

  /* ---------------- 시작 ---------------- */

  renderStock();
  renderBenefit();
  updateSub();

  var hash = (location.hash || '').replace('#', '');
  setTab(hash === 'benefit' ? 'benefit' : 'stock', true);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
