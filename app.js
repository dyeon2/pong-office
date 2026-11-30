/* ============================================================
   퐁이 오피스 · app.js
   도연 님의 리뷰 · 임신축하박스 · 설문 · 앱테크 현황 + 움직이는 캐릭터
   ============================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.random() * (b - a);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------- 캐릭터 그림 ---------------- */
const ART = {
  pong: `<svg viewBox="0 0 44 44" aria-hidden="true">
    <path d="M22 6c8.6 0 14.5 7 14.5 17.2C36.5 35 30.6 42 22 42S7.5 35 7.5 23.2C7.5 13 13.4 6 22 6z" fill="#A8D95C" stroke="#7FB53F" stroke-width="1.6"/>
    <path d="M22 6c-5.4 0-9.9 2.8-12.3 7.4 3.6-2.6 7.8-3.9 12.3-3.9 4.6 0 8.7 1.3 12.3 3.9C31.9 8.8 27.4 6 22 6z" fill="#C9EDA0" opacity=".85"/>
    <ellipse cx="16.6" cy="23.6" rx="2.3" ry="2.9" fill="#3B3A33"/>
    <ellipse cx="27.4" cy="23.6" rx="2.3" ry="2.9" fill="#3B3A33"/>
    <circle cx="17.4" cy="22.6" r=".85" fill="#fff"/><circle cx="28.2" cy="22.6" r=".85" fill="#fff"/>
    <path d="M19.6 28.2c1 1.5 3.8 1.5 4.8 0" stroke="#3B3A33" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="12.6" cy="27.6" rx="2.1" ry="1.4" fill="#F6A9A0" opacity=".7"/>
    <ellipse cx="31.4" cy="27.6" rx="2.1" ry="1.4" fill="#F6A9A0" opacity=".7"/>
    <path d="M23 7.2c1.2-4.4 5.2-6.2 8-4.6-.9 3.9-4.6 5.9-8 4.6z" fill="#8FC43A"/>
    <path d="M23 7.6c-1-2.6.2-4.8 2-5.4" stroke="#7FB53F" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  </svg>`,
  bear: `<svg viewBox="0 0 44 44" aria-hidden="true">
    <circle cx="12" cy="14" r="5.4" fill="#C98E5E" stroke="#A9713F" stroke-width="1.3"/>
    <circle cx="32" cy="14" r="5.4" fill="#C98E5E" stroke="#A9713F" stroke-width="1.3"/>
    <circle cx="12" cy="14.2" r="2.7" fill="#EBC196"/>
    <circle cx="32" cy="14.2" r="2.7" fill="#EBC196"/>
    <ellipse cx="22" cy="26.6" rx="12" ry="12" fill="#DBA671" stroke="#B87F4A" stroke-width="1.5"/>
    <ellipse cx="22" cy="30.4" rx="7" ry="5.6" fill="#F7E4CC"/>
    <ellipse cx="17.4" cy="24" rx="1.9" ry="2.3" fill="#3B3A33"/>
    <ellipse cx="26.6" cy="24" rx="1.9" ry="2.3" fill="#3B3A33"/>
    <circle cx="18" cy="23.2" r=".7" fill="#fff"/><circle cx="27.2" cy="23.2" r=".7" fill="#fff"/>
    <ellipse cx="22" cy="28.4" rx="1.9" ry="1.4" fill="#4A3B2E"/>
    <path d="M21 30.4c.4.7 1 .9 1.4.9s1-.2 1.4-.9" stroke="#C9A275" stroke-width="1" fill="none" stroke-linecap="round"/>
    <ellipse cx="12.8" cy="28.8" rx="2.2" ry="1.5" fill="#F4A9A0" opacity=".55"/>
    <ellipse cx="31.2" cy="28.8" rx="2.2" ry="1.5" fill="#F4A9A0" opacity=".55"/>
  </svg>`,
  rabbit: `<svg viewBox="0 0 44 44" aria-hidden="true">
    <ellipse cx="16.6" cy="11.6" rx="3.2" ry="8.6" fill="#FFFBF7" stroke="#E6D5CA" stroke-width="1.3" transform="rotate(-8 16.6 11.6)"/>
    <ellipse cx="27.4" cy="11.6" rx="3.2" ry="8.6" fill="#FFFBF7" stroke="#E6D5CA" stroke-width="1.3" transform="rotate(8 27.4 11.6)"/>
    <ellipse cx="16.8" cy="12" rx="1.5" ry="5.4" fill="#F8C6C6" transform="rotate(-8 16.8 12)"/>
    <ellipse cx="27.2" cy="12" rx="1.5" ry="5.4" fill="#F8C6C6" transform="rotate(8 27.2 12)"/>
    <ellipse cx="22" cy="27" rx="11.2" ry="11.6" fill="#FFFBF7" stroke="#E6D5CA" stroke-width="1.5"/>
    <ellipse cx="17.4" cy="25" rx="1.9" ry="2.4" fill="#3B3A33"/>
    <ellipse cx="26.6" cy="25" rx="1.9" ry="2.4" fill="#3B3A33"/>
    <circle cx="18" cy="24.1" r=".7" fill="#fff"/><circle cx="27.2" cy="24.1" r=".7" fill="#fff"/>
    <path d="M21.2 28.2h1.6l-.8 1.1z" fill="#F08C8C"/>
    <path d="M20.4 29.6c.5.7 1 .9 1.6.9s1.1-.2 1.6-.9" stroke="#D9C4B8" stroke-width="1" fill="none" stroke-linecap="round"/>
    <ellipse cx="13" cy="29.4" rx="1.9" ry="1.2" fill="#F8C6C6" opacity=".6"/>
    <ellipse cx="31" cy="29.4" rx="1.9" ry="1.2" fill="#F8C6C6" opacity=".6"/>
  </svg>`,
  sheep: `<svg viewBox="0 0 44 44" aria-hidden="true">
    <g fill="#FFFDF8">
      <circle cx="13.6" cy="20" r="6.2"/><circle cx="30.4" cy="20" r="6.2"/>
      <circle cx="16.8" cy="14.4" r="6"/><circle cx="27.2" cy="14.4" r="6"/>
      <circle cx="22" cy="12.8" r="5.6"/>
      <circle cx="15.4" cy="30.6" r="6"/><circle cx="28.6" cy="30.6" r="6"/>
      <circle cx="22" cy="33" r="5.6"/>
    </g>
    <ellipse cx="11.6" cy="26.6" rx="2.7" ry="1.9" fill="#F4E4D8" transform="rotate(-18 11.6 26.6)"/>
    <ellipse cx="32.4" cy="26.6" rx="2.7" ry="1.9" fill="#F4E4D8" transform="rotate(18 32.4 26.6)"/>
    <ellipse cx="22" cy="26.4" rx="8.2" ry="8.6" fill="#F7E2D6" stroke="#DCC4B6" stroke-width="1.3"/>
    <ellipse cx="19" cy="25" rx="1.6" ry="2.1" fill="#3B3A33"/>
    <ellipse cx="25" cy="25" rx="1.6" ry="2.1" fill="#3B3A33"/>
    <circle cx="19.5" cy="24.3" r=".6" fill="#fff"/><circle cx="25.5" cy="24.3" r=".6" fill="#fff"/>
    <path d="M21.2 27.8h1.6l-.8 1z" fill="#E9A9A0"/>
    <path d="M20.4 29.2c.5.6 1 .8 1.6.8s1.1-.2 1.6-.8" stroke="#D9B7A8" stroke-width="1" fill="none" stroke-linecap="round"/>
    <ellipse cx="16.6" cy="27.8" rx="1.5" ry="1" fill="#F8C0B6" opacity=".65"/>
    <ellipse cx="27.4" cy="27.8" rx="1.5" ry="1" fill="#F8C0B6" opacity=".65"/>
  </svg>`,
};

/* ---------------- 팀 · 방 ---------------- */
const TEAMS = {
  office: { name: '퐁이',       room: 'meeting', chars: ['pong'],   desc: '회의실 · 총괄' },
  review: { name: '리뷰팀',     room: 'work',    chars: ['bear'],   desc: '작업실 · 곰돌이' },
  gift:   { name: '축하박스팀', room: 'work',    chars: ['rabbit'], desc: '작업실 · 토끼' },
  survey: { name: '설문·앱테크팀', short: '설문팀', room: 'lounge', chars: ['sheep'], desc: '휴게실 · 양' },
};

const ROOMS = {
  meeting: { label: '회의실', icon: '🗣️', pill: [50, 15], spots: [[44, 40], [44, 52], [44, 64], [62, 40], [62, 52], [62, 64], [49, 75], [45, 71], [40, 58]] },
  work:    { label: '작업실', icon: '💻', pill: [19, 21], spots: [[20, 44], [26, 50], [20, 60], [27, 60]] },
  lounge:  { label: '휴게실', icon: '☕', pill: [27, 66], spots: [[32, 76], [36, 79], [44, 74], [47, 78]] },
  sleep:   { label: '수면실', icon: '🛏️', pill: [84, 23], spots: [[83, 62], [88, 60], [85, 47], [90, 52]] },
};
const ROOM_TEAMS = { meeting: ['office'], work: ['review', 'gift'], lounge: ['survey'], sleep: [] };

/* ---------------- 캐릭터 ---------------- */
const CHARS = [
  { id: 'pong',   name: '퐁이',   team: 'office', home: 'meeting', spot: [49, 75], lines: ['회의 시작할까?', '다들 모여~', '리뷰 잔여 0건!', '연두야 안녕', '오늘도 화이팅!'] },
  { id: 'bear',   name: '곰돌이', team: 'review', home: 'work',    spot: [20, 44], lines: ['쿠팡 1,728건!', '리뷰 쓰는 중', '잔여 0건이야!', '꿀 한 숟갈~'] },
  { id: 'rabbit', name: '토끼',   team: 'gift',   home: 'work',    spot: [26, 50], lines: ['무료만 신청!', '12/1 10시!', '깡총깡총', '박스 왔다!'] },
  { id: 'sheep',  name: '양',     team: 'survey', home: 'lounge',  spot: [36, 79], lines: ['메에~', '출석 완료!', '누적 850원!', '포인트 줍줍'] },
];
const HUB = [50, 78];

/* ---------------- 현황 데이터 ---------------- */
const STATUS_LABEL = { doing: '실행중', wait: '예약대기', plan: '일정', done: '완료', memo: '메모' };

const DATA = {
  updated: '2026-11-30 21:20',
  items: [
    { id: 'r1', team: 'review', cat: 'review', status: 'done', date: '2026-11-30', day: '11/30 (월) · 오늘', time: '21:05',
      title: '쿠팡 리뷰 1,728건 · 잔여 0건', body: '마지막 3건까지 등록 끝냈어. 이제 쿠팡은 잔여 0건이야. 별점 5점 · 50자 이상으로 정리했어.',
      tags: ['쿠팡', '누적 1,728건', '잔여 0건'] },
    { id: 's1', team: 'office', cat: 'schedule', status: 'doing', date: '2026-11-30', day: '11/30 (월) · 오늘', time: '21:00',
      title: '연두 27주차 · 예정일까지 D-88', body: '오늘로 임신 27주차야. 28주는 12/4에 시작하고 예정일은 2027-02-26. 몸 컨디션은 어때?',
      tags: ['임신 27주차', 'D-88', '연두'] },
    { id: 'r2', team: 'review', cat: 'review', status: 'done', date: '2026-11-30', day: '11/30 (월) · 오늘', time: '19:40',
      title: '다이소몰 오늘 12건 완료', body: '매장 구매분 12건 등록 완료. 다이소몰 누적은 195건이야.',
      tags: ['다이소몰', '오늘 12건', '누적 195건'] },
    { id: 'r3', team: 'review', cat: 'review', status: 'wait', date: '2026-11-30', day: '11/30 (월) · 오늘', time: '17:20',
      title: '올리브영 4건 완료 · 400P 정산 대기', body: '올리브영 누적 10건 중 오늘 4건 등록 완료. 400포인트는 정산 대기 중이라 들어오면 알려줄게.',
      tags: ['올리브영', '누적 10건', '400P 정산 대기'] },
    { id: 'q1', team: 'survey', cat: 'survey', status: 'done', date: '2026-11-30', day: '11/30 (월) · 오늘', time: '16:30',
      title: '공공 설문·투표 18곳 응모 완료', body: '1차 5건 + 2차 8건 + 3차(중앙응급의료센터·서울온·긍정양육·국가유산진흥원·국립해양박물관)까지 접수 완료했어.',
      tags: ['1차 5건', '2차 8건', '3차 5곳'] },
    { id: 's2', team: 'office', cat: 'schedule', status: 'done', date: '2026-11-30', day: '11/30 (월) · 오늘', time: '11:30',
      title: '이은정 님 치과 스케일링 완료', body: '11/30 스케일링 일정 완료로 정리했어. 다음 약속 생기면 알려줘.',
      tags: ['이은정 님', '치과', '완료'] },
    { id: 'a2', team: 'survey', cat: 'apptech', status: 'doing', date: '2026-11-30', day: '11/30 (월) · 오늘', time: '10:00',
      title: '네이버페이 포인트 줍기', body: '월·수·금 10:00에 돌고 있어. 지금 잔액은 32원.',
      tags: ['네이버페이', '월·수·금 10:00', '잔액 32원'] },
    { id: 'a1', team: 'survey', cat: 'apptech', status: 'doing', date: '2026-11-30', day: '11/30 (월) · 오늘', time: '09:06',
      title: '맘큐 데일리퍼즐 누적 850원', body: '매일 09:05 출석 중이야. 오늘도 +250원 적립해서 누적 850원! 내일은 5회차라 +600원 보너스가 붙어.',
      tags: ['맘큐', '누적 850원', '내일 5회차 +600원'] },
    { id: 's3', team: 'office', cat: 'schedule', status: 'wait', date: '2026-11-30', day: '11/30 (월) · 오늘', time: '06:12',
      title: '매일 06:12 아침 브리핑', body: '내일도 06:12에 대구 날씨 · 현황 · 산책 코스로 브리핑할게.',
      tags: ['매일 06:12', '아침 브리핑'] },

    { id: 'g1', team: 'gift', cat: 'gift', status: 'wait', date: '2026-12-01', day: '12/1 (화)', time: '10:00',
      title: '페넬로페 · 르소메 신청', body: '오전 10시에 두 곳 신청 예약해뒀어. 무료 확인했고 주소는 동화타운 108동 108호로 넣을게.',
      tags: ['페넬로페', '르소메', '12/1 10:00'] },
    { id: 'g2', team: 'gift', cat: 'gift', status: 'wait', date: '2026-12-01', day: '12/1 (화)', time: '14:00',
      title: '더블하트 발표 확인', body: '오후 2시에 발표자 확인하고 당첨되면 바로 알려줄게.',
      tags: ['더블하트', '발표 확인', '12/1 14:00'] },
    { id: 'g3', team: 'gift', cat: 'gift', status: 'wait', date: '2026-12-02', day: '12/2 (수)', time: '09:00',
      title: '킨도 · 위틀스토어 확인', body: '두 사이트 신청 상태를 다시 확인할 예정이야.',
      tags: ['킨도', '위틀스토어'] },
    { id: 'q2', team: 'survey', cat: 'survey', status: 'wait', date: '2026-12-03', day: '12/3 (목)', time: '10:00',
      title: '속초시 · 긍정양육 응모', body: '두 곳 새로 열려서 응모 예약해뒀어.',
      tags: ['속초시', '긍정양육'] },
    { id: 'p1', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-03', day: '12/3 (목)', time: '11:00',
      title: '속눈썹', body: '목요일 11시 속눈썹 일정. 30분 전에 미리 알려줄게.',
      tags: ['속눈썹', '12/3 11:00'] },
    { id: 'p2', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-04', day: '12/4 (금)', time: '12:30',
      title: '로즈마리 산부인과 진료', body: '28주 시작일이야. 12:30 로즈마리 진료 — 정기 검진이라 같이 챙길게.',
      tags: ['로즈마리', '산부인과', '28주 시작'] },
    { id: 'p4', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-05', day: '12/5 (토)', time: '종일',
      title: '베이비페어', body: '베이비페어 가는 날. 필요한 것 리스트 미리 정리해둘게.',
      tags: ['베이비페어', '12/5'] },
    { id: 'p5', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-07', day: '12/7 (월)', time: '미정',
      title: '은정 님 치과', body: '은정 님 치과 일정. 시간 정해지면 알려줘.',
      tags: ['은정 님', '치과', '시간 미정'] },
    { id: 'p6', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-13', day: '12/13 (일)', time: '종일',
      title: '혜지 님 결혼식', body: '혜지 님 결혼식. 하루 전에 준비물 챙겨서 알려줄게.',
      tags: ['혜지 님', '결혼식'] },
    { id: 'p7', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-14', day: '12/14 (월)', time: '종일',
      title: '렌즈 교체', body: '렌즈 교체하는 날로 잡아둘게.',
      tags: ['렌즈 교체', '12/14'] },
    { id: 'g4', team: 'gift', cat: 'gift', status: 'wait', date: '2026-12-08', day: '12/8 (화)', time: '10:00',
      title: '베베쿡 발표 확인', body: '베베쿡 핑크박스 발표일. 결과 나오면 알려줄게.',
      tags: ['베베쿡', '12/8 발표'] },
    { id: 'q3', team: 'survey', cat: 'survey', status: 'wait', date: '2026-12-18', day: '12/18 (금)', time: '10:00',
      title: '경기도 이벤트 발표 확인', body: '경기도 설문 발표일. 결과 확인해서 알려줄게.',
      tags: ['경기도', '발표 확인'] },
    { id: 'g5', team: 'gift', cat: 'gift', status: 'wait', date: '2027-01-15', day: '1/15 (금)', time: '10:00',
      title: 'HiPP 선물 확인', body: 'HiPP 베이비클럽 선물 배송 상태를 1/15에 확인할게.',
      tags: ['HiPP', '1/15'] },
  ],
};

const CATS = [
  { k: 'all', l: '전체' }, { k: 'review', l: '리뷰' }, { k: 'gift', l: '임신축하박스' },
  { k: 'survey', l: '설문·퀴즈' }, { k: 'apptech', l: '앱테크' }, { k: 'schedule', l: '일정·임신' },
];
const STATUSES = [
  { k: 'all', l: '전체' }, { k: 'doing', l: '진행중' }, { k: 'wait', l: '예약대기' },
  { k: 'plan', l: '일정' }, { k: 'done', l: '완료' },
];
const DATES = [
  { k: 'all', l: '전체' }, { k: '2026-11-30', l: '오늘' }, { k: '2026-12-01', l: '12/1' },
  { k: '2026-12-02', l: '12/2' }, { k: '2026-12-03', l: '12/3' }, { k: '2026-12-04', l: '12/4' },
  { k: '2026-12-05', l: '12/5' }, { k: '2026-12-07', l: '12/7' }, { k: '2026-12-08', l: '12/8' },
  { k: '2026-12-13', l: '12/13' }, { k: '2026-12-14', l: '12/14' }, { k: '2026-12-18', l: '12/18' },
  { k: '2027-01-15', l: '1/15' },
];

const state = { cat: 'all', status: 'all', date: 'all', teams: null, hot: null };

/* ---------------- 메모 ---------------- */
const MEMO_KEY = 'pongOffice.memos.v1';
let memos = [];
try { memos = JSON.parse(localStorage.getItem(MEMO_KEY) || '[]') || []; } catch (e) { memos = []; }
const saveMemos = () => { try { localStorage.setItem(MEMO_KEY, JSON.stringify(memos.slice(0, 40))); } catch (e) {} };

/* ---------------- 작은 도우미 ---------------- */
let toastT;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 1900);
}
function nowLabel() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function counts() {
  const c = { doing: 0, wait: 0, plan: 0, done: 0 };
  DATA.items.forEach((i) => { if (c[i.status] !== undefined) c[i.status] += 1; });
  return c;
}
const teamItems = (t) => DATA.items.filter((i) => i.team === t);

/* ---------------- 헤더 / 요약 ---------------- */
function renderHeader() {
  $('#ava').innerHTML = ART.pong;
  const c = counts();
  $('#subLine').textContent = `${nowLabel().split(' ')[1]} 기준 · 실행 ${c.doing} · 대기 ${c.wait} · 일정 ${c.plan} · 완료 ${c.done}`;
}

/* ---------------- 유닛 목록 ---------------- */
function unitStatus(team) {
  const it = teamItems(team);
  const d = it.filter((i) => i.status === 'doing').length;
  const w = it.filter((i) => i.status === 'wait').length;
  if (d) return { s: 'doing', text: `실행 ${d}` };
  if (w) return { s: 'wait', text: `대기 ${w}` };
  return { s: 'done', text: '완료' };
}
function renderUnits() {
  const keys = ['office', 'review', 'gift', 'survey'];
  $('#units').innerHTML = keys.map((k) => {
    const t = TEAMS[k];
    const st = unitStatus(k);
    const on = state.teams && state.teams.length === 1 && state.teams[0] === k ? ' is-on' : '';
    return `<button class="unit${on}" data-team="${k}" role="listitem">
      <span class="u-top"><span class="dot ${st.s}"></span><span class="u-ava">${ART[t.chars[0]]}</span><b>${t.short || t.name}</b></span>
      <span class="u-room">${t.desc}</span>
      <span class="u-stat ${st.s}">${st.text}</span>
    </button>`;
  }).join('');
}
function renderOfficeCounts() {
  const c = counts();
  $('#officeCounts').innerHTML =
    `<span class="c-doing">실행 <b>${c.doing}</b></span>` +
    `<span class="c-wait">대기 <b>${c.wait}</b></span>` +
    `<span class="c-plan">일정 <b>${c.plan}</b></span>` +
    `<span class="c-done">완료 <b>${c.done}</b></span>`;
}

/* ---------------- 지도 ---------------- */
let CH = [];
let gathering = false;
let gatherT = null;

function buildMap() {
  $('#rooms').innerHTML = Object.entries(ROOMS).map(([k, r]) =>
    `<button class="room" data-room="${k}" style="left:${r.pill[0]}%;top:${r.pill[1]}%">${r.icon} ${r.label} <b>0</b></button>`
  ).join('');

  const box = $('#chars');
  box.innerHTML = '';
  CH = CHARS.map((c, i) => {
    const el = document.createElement('div');
    el.className = 'ch';
    el.dataset.id = c.id;
    el.style.left = c.spot[0] + '%';
    el.style.top = c.spot[1] + '%';
    el.style.zIndex = Math.round(c.spot[1] * 10);
    el.innerHTML = `<div class="bub"></div><div class="body">${ART[c.id]}</div><div class="sh"></div>`;
    box.appendChild(el);
    const o = {
      ...c, el, room: c.home,
      bodyEl: el.querySelector('.body'),
      bubEl: el.querySelector('.bub'),
      busy: false, x: c.spot[0], y: c.spot[1],
    };
    o.bodyEl.style.animationDelay = (i * 0.31).toFixed(2) + 's';
    o.bodyEl.style.animationDuration = (2.3 + (i % 3) * 0.28).toFixed(2) + 's';
    el.addEventListener('click', (ev) => { ev.stopPropagation(); poke(o); });
    return o;
  });
  updateRoomCounts();
}

function updateRoomCounts() {
  $$('.room').forEach((btn) => {
    const r = btn.dataset.room;
    const n = CH.filter((c) => c.room === r).length;
    btn.querySelector('b').textContent = n;
  });
}

function place(c, x, y, ms) {
  c.el.style.transitionDuration = ms + 'ms';
  c.el.style.left = x + '%';
  c.el.style.top = y + '%';
  c.el.style.zIndex = Math.round(y * 10);
  c.x = x; c.y = y;
  c.el.classList.add('walk');
  clearTimeout(c.wt);
  c.wt = setTimeout(() => c.el.classList.remove('walk'), ms);
}

async function walkTo(c, room, spot) {
  if (c.busy) return;
  c.busy = true;
  if (c.room !== room) {
    place(c, HUB[0] + rnd(-3, 3), HUB[1] + rnd(-2, 1), 720);
    await sleep(740);
    place(c, spot[0], spot[1], 980);
    await sleep(1000);
    c.room = room;
  } else {
    place(c, spot[0], spot[1], 1050);
    await sleep(1080);
  }
  c.busy = false;
  updateRoomCounts();
}

function say(c, text, ms = 2200) {
  if (!c.bubEl) return;
  c.bubEl.textContent = text;
  c.bubEl.classList.add('show');
  clearTimeout(c.bt);
  c.bt = setTimeout(() => c.bubEl.classList.remove('show'), ms);
}

function freeSpot(room, avoid) {
  const spots = ROOMS[room].spots.filter((s) => !avoid || s[0] !== avoid[0] || s[1] !== avoid[1]);
  return pick(spots.length ? spots : ROOMS[room].spots);
}

/* 산책 · 잡담 루프 */
setInterval(() => {
  if (document.hidden || gathering) return;
  const idle = CH.filter((c) => !c.busy);
  if (!idle.length) return;
  const c = pick(idle);
  if (Math.random() < 0.34) { say(c, pick(c.lines)); return; }
  walkTo(c, c.room, freeSpot(c.room, [c.x, c.y]));
}, 2700);

/* 가끔 다른 방으로 이동 */
setInterval(() => {
  if (document.hidden || gathering) return;
  const idle = CH.filter((c) => !c.busy);
  if (!idle.length) return;
  const c = pick(idle);
  const others = Object.keys(ROOMS).filter((r) => r !== c.room);
  const room = Math.random() < 0.45 ? 'meeting' : pick(others);
  const spot = freeSpot(room);
  say(c, pick(['저기 갔다 올게!', '잠깐 다녀올게', '따라와~']));
  walkTo(c, room, spot);
}, 11000);

/* 회의 소집 */
function gather() {
  gathering = true;
  $('#map').classList.add('gathering');
  const seats = ROOMS.meeting.spots.slice(0, 6);
  const order = CH.slice().sort(() => Math.random() - 0.5);
  order.forEach((c, i) => {
    c.busy = false;
    walkTo(c, 'meeting', seats[i % seats.length]);
    if (i < 3) setTimeout(() => say(c, pick(['네!', '출석!', '옹?', '왔어요']), 1500), 900 + i * 420);
  });
  say(CH[0], '회의 시작!', 2600);
  toast('회의실로 다 모였어 🗣️');
  clearTimeout(gatherT);
  gatherT = setTimeout(() => {
    gathering = false;
    $('#map').classList.remove('gathering');
    say(CH[0], '해산~ 수고했어!');
    disperse();
  }, 15000);
}

function disperse() {
  CH.forEach((c, i) => {
    setTimeout(() => { c.busy = false; walkTo(c, c.home, freeSpot(c.home)); }, i * 220);
  });
  $$('.room').forEach((b) => b.classList.remove('is-on'));
}

/* 방 · 캐릭터 탭 */
function focusRoom(room) {
  if (room === 'meeting') {
    $$('.room').forEach((b) => b.classList.toggle('is-on', b.dataset.room === 'meeting'));
    setTeams(null);
    gather();
    return;
  }
  gathering = false;
  clearTimeout(gatherT);
  $('#map').classList.remove('gathering');
  $$('.room').forEach((b) => b.classList.toggle('is-on', b.dataset.room === room));
  const teams = ROOM_TEAMS[room] || [];
  setTeams(teams);
  if (!teams.length) {
    const c = pick(CH);
    c.busy = false;
    walkTo(c, room, freeSpot(room));
    setTimeout(() => say(c, 'Zzz…', 2800), 1000);
    toast(`${ROOMS[room].label} · 낮잠 타임 💤`);
    return;
  }
  CH.forEach((c, i) => {
    if (teams.includes(c.team)) {
      setTimeout(() => { c.busy = false; walkTo(c, room, freeSpot(room)); }, i * 140);
      setTimeout(() => say(c, pick(c.lines)), 900 + i * 140);
    }
  });
  toast(`${ROOMS[room].label} · ${teams.map((t) => TEAMS[t].name).join(', ')}`);
}

function poke(c) {
  say(c, pick(c.lines), 2500);
  try {
    c.bodyEl.animate(
      [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-7px) scale(1.08)' }, { transform: 'translateY(0) scale(1)' }],
      { duration: 430, easing: 'cubic-bezier(.3,1.4,.5,1)' }
    );
  } catch (e) {}
  setTeams(teamItems(c.team).length ? [c.team] : null);
  const t = TEAMS[c.team];
  toast(`${c.name} · ${t.name} · ${t.desc}`);
  const el = $(`.item[data-team="${c.team}"]`);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function setTeams(teams) {
  const filt = (teams || []).filter((t) => t !== 'nap');
  state.teams = filt.length ? filt : null;
  if (state.teams) { state.cat = 'all'; state.status = 'all'; state.date = 'all'; }
  renderUnits();
  renderFilters();
  renderFeed();
}

/* ---------------- 필터 ---------------- */
function renderFilters() {
  const row = (label, list, cur, key, cls) => `
    <div class="frow"><span class="flabel">${label}</span>
      <div class="chips">${list.map((o) =>
        `<button class="chip ${cls}${cur === o.k ? ' is-on' : ''}" data-fkey="${key}" data-val="${o.k}">${o.l}</button>`).join('')}
      </div>
    </div>`;

  $('#filters').innerHTML =
    row('분류', CATS, state.cat, 'cat', '') +
    row('상태', STATUSES, state.status, 'status', 'sm') +
    row('날짜', DATES, state.date, 'date', 'sm');
}

/* ---------------- 피드 ---------------- */
function pass(it) {
  if (state.cat !== 'all' && it.cat !== state.cat) return false;
  if (state.status !== 'all' && it.status !== state.status) return false;
  if (state.date !== 'all' && it.date !== state.date) return false;
  if (state.teams && !state.teams.includes(it.team)) return false;
  return true;
}

function itemHTML(it) {
  const t = TEAMS[it.team] || TEAMS.office;
  return `<article class="item${state.hot === it.id ? ' is-hot' : ''}" data-team="${it.team}" data-id="${it.id}">
    <div class="who">${ART[t.chars[0]]}</div>
    <div>
      <div class="item-head"><b>${t.name}</b><span>${it.time}</span><span class="badge ${it.status}">${STATUS_LABEL[it.status]}</span></div>
      <div class="bubble-card">
        <h3>${esc(it.title)}</h3>
        <p>${esc(it.body)}</p>
        <div class="tags">${it.tags.map((x, i) => `<span class="tag${i === 0 ? ' mint' : ''}">${esc(x)}</span>`).join('')}</div>
      </div>
      <div class="item-foot"><button data-copy="${it.id}">↳ 문구 복사</button><button data-hot="${it.id}">손들기 🙋</button></div>
    </div>
  </article>`;
}

function memoHTML(m, i) {
  return `<article class="item" data-memo="${i}">
    <div class="who"><span class="me-dot">나</span></div>
    <div>
      <div class="item-head"><b>내 메모</b><span>${m.time}</span><span class="badge memo">메모</span></div>
      <div class="bubble-card"><p>${esc(m.text)}</p></div>
      <div class="item-foot"><button data-del="${i}">삭제</button></div>
    </div>
  </article>`;
}

function renderFeed() {
  const wrap = $('#feed');
  let html = '';

  if (state.teams) {
    html += `<div class="filter-note">${state.teams.map((t) => TEAMS[t].name).join(' · ')} 현황만 보고 있어
      <button class="tagx" id="clearTeams">전체 보기 ✕</button></div>`;
  }

  const showMemos = !state.teams && state.cat === 'all' && state.status === 'all' && state.date === 'all' && memos.length;
  if (showMemos) {
    html += `<div class="day">지금 · 내 메모</div>`;
    html += memos.map((m, i) => memoHTML(m, i)).join('');
  }

  const rows = DATA.items.filter(pass);
  if (!rows.length && !showMemos) {
    wrap.innerHTML = html + `<div class="empty">이 조건에 맞는 현황이 아직 없어 🌱</div>`;
    return;
  }

  let day = null;
  rows.forEach((it) => {
    if (it.day !== day) { day = it.day; html += `<div class="day">${day}</div>`; }
    html += itemHTML(it);
  });

  wrap.innerHTML = html;
}

function renderStatus() {
  const c = counts();
  $('#statusline').innerHTML = `
    <span class="live">실시간</span>
    <div class="nums">
      <span><em style="background:var(--mint)"></em>실행 <b>${c.doing}</b></span>
      <span><em style="background:var(--amber)"></em>대기 <b>${c.wait}</b></span>
      <span><em style="background:#E58F6B"></em>일정 <b>${c.plan}</b></span>
      <span><em style="background:var(--gray)"></em>완료 <b>${c.done}</b></span>
    </div>
    <button class="link-btn" id="btnRefresh2">새로고침</button>`;
}

function renderAll() {
  renderHeader(); renderOfficeCounts(); renderUnits(); renderStatus(); renderFilters(); renderFeed(); updateRoomCounts();
}

/* ---------------- 요약 시트 ---------------- */
function openSummary() {
  const c = counts();
  const next = DATA.items.filter((i) => i.status === 'wait').slice(0, 5);
  const done = DATA.items.filter((i) => i.status === 'done');
  $('#sheetCard').innerHTML = `
    <div class="sheet-head"><h2>오늘의 요약</h2><button class="sheet-close" id="closeSheet" aria-label="닫기">✕</button></div>
    <p class="sheet-sub">${nowLabel()} 기준 · 도연 님 비서실</p>
    <div class="sum-grid">
      <div class="sum-cell doing"><b>${c.doing}</b><span>진행중</span></div>
      <div class="sum-cell wait"><b>${c.wait}</b><span>예약대기</span></div>
      <div class="sum-cell plan"><b>${c.plan}</b><span>일정</span></div>
      <div class="sum-cell done"><b>${c.done}</b><span>완료</span></div>
    </div>
    <h3>다음 예약</h3>
    ${next.map((i) => `<div class="srow"><span class="when">${i.day.replace(' · 오늘', '')} ${i.time}</span><span class="what">${esc(i.title)}</span></div>`).join('')}
    <h3>오늘 마친 일</h3>
    ${done.map((i) => `<div class="srow when-done"><span class="when">${i.time}</span><span class="what">${esc(i.title)}</span></div>`).join('')}
  `;
  $('#sheet').classList.add('show');
}

/* ---------------- 프롬프트 복사 ---------------- */
function buildPrompt() {
  const c = counts();
  const next = DATA.items.filter((i) => i.status === 'wait')[0];
  const filt = state.teams ? ` (${state.teams.map((t) => TEAMS[t].name).join(', ')}만)` : '';
  return `퐁이, 퐁이 오피스 현황 정리해서 알려줘${filt}. 지금 실행중 ${c.doing}건 · 예약대기 ${c.wait}건 · 12월 일정 ${c.plan}건 · 완료 ${c.done}건이고, 다음은 ${next.day.replace(' · 오늘', '')} ${next.time} ${next.title}이야. 임신은 27주차(예정일 2027-02-26)고, 맘큐는 매일 09:05 출석 중이야.`;
}
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e2) { return false; }
  }
}

/* ---------------- 메모 ---------------- */
function addMemo() {
  const input = $('#memo');
  const text = input.value.trim();
  if (!text) { input.focus(); return; }
  memos.unshift({ text, time: nowLabel().split(' ')[1] });
  saveMemos();
  input.value = '';
  renderFeed();
  toast('메모를 남겼어 📝');
  const first = $('#feed .item');
  if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ---------------- 이벤트 연결 ---------------- */
function bind() {
  $('#units').addEventListener('click', (e) => {
    const btn = e.target.closest('.unit');
    if (!btn) return;
    const team = btn.dataset.team;
    const t = TEAMS[team];
    setTeams([team]);
    $$('.room').forEach((b) => b.classList.toggle('is-on', b.dataset.room === t.room));
    CH.forEach((c, i) => {
      if (c.team === team) { setTimeout(() => { c.busy = false; walkTo(c, t.room, freeSpot(t.room)); }, i * 120); say(c, pick(c.lines), 2200); }
    });
    const el = $(`.item[data-team="${team}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  $('#rooms').addEventListener('click', (e) => {
    const btn = e.target.closest('.room');
    if (btn) focusRoom(btn.dataset.room);
  });

  $('#btnCall').addEventListener('click', (e) => { e.stopPropagation(); gather(); });

  $('#filters').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state[chip.dataset.fkey] = chip.dataset.val;
    state.teams = null;
    renderUnits(); renderFilters(); renderFeed();
  });

  $('#feed').addEventListener('click', async (e) => {
    const del = e.target.closest('[data-del]');
    if (del) {
      memos.splice(Number(del.dataset.del), 1); saveMemos(); renderFeed(); toast('메모를 지웠어'); return;
    }
    const copy = e.target.closest('[data-copy]');
    if (copy) {
      const it = DATA.items.find((i) => i.id === copy.dataset.copy);
      if (it) { (await copyText(`${it.day.replace(' · 오늘', '')} ${it.time} · ${it.title} — ${it.body}`)) ? toast('문구를 복사했어 ✂️') : toast('복사가 안 됐어'); }
      return;
    }
    const hot = e.target.closest('[data-hot]');
    if (hot) {
      state.hot = state.hot === hot.dataset.hot ? null : hot.dataset.hot;
      renderFeed();
      return;
    }
    const clr = e.target.closest('#clearTeams');
    if (clr) { setTeams(null); $$('.room').forEach((b) => b.classList.remove('is-on')); }
  });

  $('#filters').addEventListener('click', (e) => {
    if (e.target.closest('#clearTeams')) setTeams(null);
  });

  $('#btnRefresh').addEventListener('click', refresh);
  document.addEventListener('click', (e) => { if (e.target.closest('#btnRefresh2')) refresh(e); });

  $('#btnSummary').addEventListener('click', openSummary);
  $('#sheet').addEventListener('click', (e) => {
    if (e.target.id === 'sheet' || e.target.closest('#closeSheet')) $('#sheet').classList.remove('show');
  });

  $('#btnCollapse').addEventListener('click', () => {
    const card = $('#office');
    card.classList.toggle('is-collapsed');
    const on = !card.classList.contains('is-collapsed');
    $('#btnCollapse').textContent = on ? '접기' : '펼치기';
    $('#btnCollapse').setAttribute('aria-expanded', String(on));
  });

  $('#btnPrompt').addEventListener('click', async () => {
    const ok = await copyText(buildPrompt());
    toast(ok ? '프롬프트를 복사했어 ✂️' : '복사가 안 됐어');
  });

  $('#btnSend').addEventListener('click', addMemo);
  $('#memo').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addMemo(); } });

  $$('.tab').forEach((tab) => tab.addEventListener('click', () => {
    setTab(tab.dataset.go);
    const el = tab.dataset.go === 'office' ? $('#office') : $('#feed');
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));

  $$('.bnav').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.go === 'office') {
      setTab('office');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setTab('feed');
      state.cat = 'gift'; state.teams = null; state.status = 'all'; state.date = 'all';
      renderFilters(); renderFeed();
      $('#feed').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }));

  /* 캐릭터를 탭하면 한 번 인사 */
  setTimeout(() => say(CH[0], '어서 와!', 2200), 1200);
  setTimeout(() => { if (!document.hidden && !gathering) gather(); }, 3000);
}

function setTab(which) {
  $$('.tab').forEach((t) => {
    const on = t.dataset.go === which;
    t.classList.toggle('is-on', on);
    t.setAttribute('aria-selected', String(on));
  });
  $$('.bnav').forEach((b) => b.classList.toggle('is-on', b.dataset.go === (which === 'feed' ? 'gift' : 'office')));
}

function refresh(e) {
  if (e) e.preventDefault();
  DATA.updated = new Date().toISOString();
  renderAll();
  const c = counts();
  toast(`최신 현황 · 실행 ${c.doing} · 대기 ${c.wait} · 완료 ${c.done}`);
  say(pick(CH), '새로고침 완료!');
  if (navigator.vibrate) navigator.vibrate(8);
}

/* ---------------- 시작 ---------------- */
function init() {
  renderAll();
  buildMap();
  bind();

  /* PWA: 서비스 워커 */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}

document.addEventListener('DOMContentLoaded', init);
