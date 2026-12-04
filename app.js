/* ============================================================
   퐁이 오피스 · app.js
   도연 님의 리뷰 · 임신축하박스 · 설문 · 앱테크 현황
   3D 클레이 오피스 · 5개 파트 핀 · 미니 캐릭터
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
    <ellipse cx="17.9" cy="6.6" rx="3.7" ry="1.95" fill="#A9CB60" transform="rotate(-36 17.9 6.6)"/>
    <ellipse cx="26.1" cy="6.3" rx="3.7" ry="1.95" fill="#97BD4D" transform="rotate(32 26.1 6.3)"/>
    <path d="M22 9.6V7.2" stroke="#7FA83A" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M22 9.2c8.7 0 14.4 7.1 14.4 17.2C36.4 35.8 30.3 42 22 42S7.6 35.8 7.6 26.4C7.6 16.3 13.3 9.2 22 9.2z" fill="#AADDEA" stroke="#83C8D9" stroke-width="1.3"/>
    <path d="M22 9.2c-5.5 0-9.9 3.1-12.1 8 3.4-2.5 7.3-3.8 12.1-3.8 4.6 0 8.6 1.3 12 3.8-2.2-4.9-6.5-8-12-8z" fill="#CDF0F7" opacity=".9"/>
    <ellipse cx="22" cy="30.2" rx="6.9" ry="5.2" fill="#FEFCF7"/>
    <ellipse cx="16.3" cy="23.2" rx="2.45" ry="2.85" fill="#2E2C28"/>
    <ellipse cx="27.7" cy="23.2" rx="2.45" ry="2.85" fill="#2E2C28"/>
    <circle cx="17.2" cy="22.1" r=".95" fill="#fff"/>
    <circle cx="28.6" cy="22.1" r=".95" fill="#fff"/>
    <circle cx="15.6" cy="24.5" r=".5" fill="#fff" opacity=".75"/>
    <circle cx="27" cy="24.5" r=".5" fill="#fff" opacity=".75"/>
    <path d="M20.4 29.2c.55 1.05 1.15 1.5 1.6 1.5s1.05-.45 1.6-1.5" stroke="#4B4640" stroke-width="1.15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="12.1" cy="28.6" rx="2.3" ry="1.55" fill="#F5A49B" opacity=".8"/>
    <ellipse cx="31.9" cy="28.6" rx="2.3" ry="1.55" fill="#F5A49B" opacity=".8"/>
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

/* ---------------- 5개 파트 (지도 핀) ---------------- */
const PARTS = {
  review:   { icon: '📝', label: '리뷰 대행',     sub: '쿠팡 · 다이소 · 올리브영',          cats: ['review'],           char: 'bear',   pin: [17, 27], lines: ['리뷰 쓰는 중!', '쿠팡 잔여 0건!', '다이소도 끝냈어'] },
  gift:     { icon: '🎁', label: '임신축하박스',  sub: '킨도·베베쿡 12/8 확인',             cats: ['gift'],             char: 'rabbit', pin: [83, 25], lines: ['무료만 신청!', '킨도 확인!', '베베쿡 12/8!'] },
  survey:   { icon: '📋', label: '설문·앱테크',   sub: '12월 설문 +12건 · 맘큐 850원',      cats: ['survey', 'apptech'], char: 'sheep',  pin: [15, 76], lines: ['출석 완료!', '포인트 줍줍', '메에~'] },
  schedule: { icon: '📅', label: '12월 일정',     sub: '베이비페어 · 은정 치과 · 결혼식',      cats: ['schedule'],     char: 'pong',   pin: [82, 68], lines: ['12/5 베이비페어!', '12/7 은정 치과!', '일정 챙길게'] },
  office:   { icon: '🏠', label: '회의실·생활',   sub: '전체 회의 · 연두 28주 0일',          cats: null,                 char: 'pong',   pin: [50, 90], lines: ['다들 모여~', '회의 시작!', '택배 2건 확인 중!'] },
};
const CHAR_NAME = { pong: '퐁이', bear: '곰돌이', rabbit: '토끼', sheep: '양' };
/* 배경 그림 속 캐릭터 위치 (스포트라이트) */
const CHAR_AT = { bear: [37, 40], rabbit: [64, 41], pong: [26, 58], sheep: [68, 60] };

/* ---------------- 움직이는 미니 캐릭터 ---------------- */
const ZONES = {
  left:  [[9, 84], [14, 89], [20, 93], [26, 90], [30, 86]],
  right: [[70, 86], [74, 90], [80, 93], [86, 89], [88, 84]],
  mid:   [[38, 96], [46, 97], [54, 97], [62, 96], [33, 93], [67, 93]],
};
const HUB = [50, 95];

const WALKERS = [
  { id: 'pong',   part: 'office',   zone: 'right', spot: [74, 90] },
  { id: 'bear',   part: 'review',   zone: 'left',  spot: [14, 89] },
  { id: 'rabbit', part: 'gift',     zone: 'right', spot: [86, 89] },
  { id: 'sheep',  part: 'survey',   zone: 'left',  spot: [26, 90] },
];

/* ---------------- 현황 데이터 ---------------- */
const STATUS_LABEL = { doing: '실행중', wait: '예약대기', plan: '일정', done: '완료', memo: '메모' };
const TEAM = {
  office: { name: '퐁이',        char: 'pong' },
  review: { name: '리뷰팀',      char: 'bear' },
  gift:   { name: '축하박스팀',  char: 'rabbit' },
  survey: { name: '설문·앱테크팀', char: 'sheep' },
};

const DATA = {
  updated: '2026-12-04 16:45',
  items: [
    { id: 's4', team: 'office', cat: 'schedule', status: 'wait', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '16:37',
      title: '🏥 연두 입체초음파 12/18(금) 10:30으로 재예약',
      body: '오늘 12:30 로즈마리병원 입체초음파는 연두가 뒤돌아 있어 얼굴이 안 나와서 두 번 다 못 찍었어. 병원에서 바로 다시 잡아서 12/18(금) 10:30으로 예약했고, 예약 시간 20분 전(10:10)까지 원무데스크에 도착 확인이 필요해. 12월 일정에도 넣어 뒀어.',
      tags: ['입체초음파 재예약', '12/18(금) 10:30', '10:10 원무데스크'] },
    { id: 'd9', team: 'office', cat: 'delivery', status: 'doing', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '16:26',
      title: '📦 에바비바 아기립밤 배송 보류로 변경 · 판매자 재확인 중',
      body: '판매자(베스트 셀러)가 12/4 16:26 카카오톡으로 다시 연락해서, 새벽 2시 25분에 보낸 "배송사고로 주문 취소·환불" 안내가 오안내일 수 있다며 내부에서 다시 확인 중이라고 해. 그래서 올 택배 상태를 취소·환불이 아니라 배송 보류로 바꿔 뒀어. 확인 결과에 따라 배송이 다시 진행되거나 환불 접수로 넘어가 — 답이 오면 바로 알려줄게. 그때까지 자동 추적은 잠시 멈춰 둘게.',
      tags: ['에바비바 배송 보류', '판매자 재확인 중', '환불 접수 대기'] },
    { id: 'r4', team: 'review', cat: 'review', status: 'done', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '14:24',
      title: '🛒 쿠팡 구매 리뷰 6건 완료 · 누적 1,734건 · 랭킹 29,659점',
      body: '새로 쓸 수 있던 6건 다 썼어 — 어썸풀 배색 티셔츠, 피지 섬유탈취제 코튼향, 뉴트맘스 칼마디, 삼진제약 임산부 오메가3, 라노아 아기 물티슈 10개, 소프리나 미용티슈 6개야. 전부 별점 5점에 공백 포함 181~215자 실사용 구어체로 적었고, 작성 가능은 6건에서 0건이 됐어. 누적은 1,728→1,734건, 랭킹 점수는 28,813→29,659점(+846)으로 올랐어(등수는 158,479등 그대로). 배송 중인 ROYALBELLE 여성 플리스 이너 티셔츠는 12/15 도착 예정이라 오면 리뷰로 챙길게.',
      tags: ['쿠팡', '누적 1,734건', '랭킹 29,659점'] },
    { id: 'r5', team: 'review', cat: 'review', status: 'done', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '14:24',
      title: '🛍️ 다이소 매장 구매 리뷰 9건 완료 · 누적 204건',
      body: '매장 구매 탭에 쌓여 있던 9건 전부 등록했어 — 그릇 커버, 변기용 크린리더, 아이브로우 흑갈색, 머지 립앤치크 04 라벤더플럼, 탈취제 코튼·라벤더, 글라스락 원형 320ml, 타포린백 아이보리, 논슬립 바지걸이 2개입이야. 별점 5점에 117~134자 구어체로 적었고 작성 가능은 0건이 됐어. 누적은 195→204건, 적립 예정은 90P(건당 10P)로 검수 후 들어와. 잔액은 다이소몰 597P · 다이소 99P 그대로야.',
      tags: ['다이소몰', '누적 204건', '검수 후 90P'] },
    { id: 'd8', team: 'office', cat: 'delivery', status: 'done', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '13:55',
      title: '📦 올 택배에 탱글 프로틴파스타 3입 추가 · 롯데택배 319278140182',
      body: '11/27 톡딜에서 주문한 삼양식품 프로틴파스타 큰컵 탱글 3입(갈릭쉬림프·바질토마토·머쉬룸크림·갈릭오일)을 올 택배에 넣었어. 롯데택배 319278140182 송장이 등록돼 있고 지금은 발송준비 단계야 — 톡딜 화면은 "상품이 택배사로 이동 중입니다."로 나오는데 롯데택배 조회에는 13:55 기준 아직 집하 스캔이 없어. 집하·배송출발·배송완료로 바뀌면 바로 알려줄게. 받는 곳은 대구 북구 관음동이야.',
      tags: ['탱글 프로틴파스타 3입', '롯데택배 319278140182', '발송준비 · 집하 전'] },
    { id: 'h5', team: 'office', cat: 'tool', status: 'done', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '13:01',
      title: '📒 가계부 자산 최신화 · 케이뱅크 4개 계좌',
      body: '됴니콩은 빼고 4개 계좌만 오늘 13:00 기준으로 가계부에 넣었어 — 모임 · 연두해요, 급할 때 쓸 여윳돈, 내맘대로 이자받는 정기예금, 주거래우대자유적금이야. 모임통장에서 9만 원이 빠져나간 것도 반영했어. 금액은 공개 저장소에 올리지 않고 이 기기에만 저장했으니까, 가계부 앱에서 파일 불러오기로 넣으면 돼.',
      tags: ['가계부', '케이뱅크 4계좌', '됴니콩 제외'] },
    { id: 'p2', team: 'office', cat: 'schedule', status: 'done', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '12:30',
      title: '🏥 로즈마리병원 · 연두 입체초음파 (지난 일정)',
      body: '오늘 12:30 예약은 연두가 뒤돌아 있어 두 번 다 실패해서 지난 일정으로 정리했어. 병원에서 다시 잡아 12/18(금) 10:30으로 재예약했고, 모임통장에서 9만 원이 결제된 것도 확인했어. 다음 큰 일정은 내일(12/5) 베이비&키즈페어야.',
      tags: ['로즈마리', '입체초음파', '연두 뒤돌아 있어 12/18 재예약'] },
    { id: 'a4', team: 'survey', cat: 'apptech', status: 'done', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '10:30',
      title: '💚 네이버페이 포인트 줍기 미완료 · 원격 브라우저 보안 차단',
      body: '10시 클릭 미션에 들어가려는데 네이버가 "이 환경에서는 로그인할 수 없어요"로 원격 브라우저 자체를 막아 버렸어. 아이디·비밀번호도 QR 로그인도 마지막 단계에서 막혀서 오늘 적립은 못 했어. 일시적인 차단인지 내일 10:00에 다시 확인해 볼게 — 폰 네이버페이 앱에서 바로 보이면 거기서 먼저 챙겨도 돼.',
      tags: ['네이버페이', '로그인 차단', '내일 10:00 재확인'] },
    { id: 'm4', team: 'survey', cat: 'apptech', status: 'done', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '09:10',
      title: '🎁 맘큐 데일리퍼즐 12월 4일차 +50원 · 총 1,700원',
      body: '아침 9시 10분에 4일차 출석체크 끝냈어. 기본 50원이 들어와서 12월 누적은 850원, 11월까지 합친 총 누적은 1,700원이야. 포인트 유효기간이 30일이라 11월에 모은 850원은 12월 말 전에 쓰면 돼.',
      tags: ['맘큐', '+50원', '12월 850원'] },
    { id: 'd7', team: 'office', cat: 'delivery', status: 'done', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '08:35',
      title: '🧴 에바비바 립앤칙밤(18g) 최저가 조사 완료 · 11번가 해외 15,220원',
      body: '배송비 포함 실제 구매 가능한 곳만 추려 봤어. 가장 싼 건 11번가 해외직구 15,220원(12/10 발송 · 12/16 이내 도착)이야. G마켓 해외직구는 쿠폰 적용 16,870원인데 12/8 출발이라 4일 안에 받을 확률 99%로 더 빨라. 2개 같이 사면 G마켓 2개 세트 29,810원(개당 14,905원)이 제일 싸고, 11번가 국내발송은 45,500원이야. 쿠팡 로켓배송·아이허브에는 품목이 없었어.',
      tags: ['에바비바 18g', '11번가 15,220원', 'G마켓 2개 29,810원'] },
    { id: 'd6', team: 'office', cat: 'delivery', status: 'done', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '08:22',
      title: '📦 에바비바 아기립밤 배송사고 취소 안내 → 배송 보류로 정정',
      body: '판매자 베스트 셀러가 오늘 새벽 2시 25분 카카오톡으로 "배송 과정에서 발생한 사고로 상품 배송이 정상적으로 진행되지 못해 주문 취소 및 환불 처리한다"고 안내했어. 주문번호 C261129UCUKM1 · CJ대한통운 301258543473 추적은 여기서 끝나는 줄 알았는데, 16:26에 그 안내가 오안내일 수 있다며 다시 확인 중이라고 해 — 주문은 취소·환불이 아니라 배송 보류로 바뀌었어. 결제 금액은 환불 여부가 정해지는 대로 결제한 수단으로 돌아오는지 확인해서 알려줄게.',
      tags: ['에바비바 배송사고', '→ 배송 보류로 정정', '판매자 재확인 중'] },
    { id: 's1', team: 'office', cat: 'schedule', status: 'doing', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '08:22',
      title: '🌱 연두 28주 0일 · 예정일까지 D-84', body: '오늘부터 임신 28주가 시작됐어. 12:30 로즈마리병원 입체초음파는 연두가 뒤돌아 있어 두 번 다 못 찍고 12/18(금) 10:30으로 재예약했어. 다음은 내일 베이비&키즈페어야. 예정일은 2027-02-26이야.',
      tags: ['임신 28주 0일', 'D-84', '내일 베이비페어'] },
    { id: 'b3', team: 'office', cat: 'schedule', status: 'done', date: '2026-12-04', day: '12/4 (금) · 오늘', time: '06:18',
      title: '☕ 금요일 아침 브리핑 · 읍내동 히어앤나우',
      body: '관음동 오늘 4~14°C로 대체로 맑고 비 소식은 0%야. 미세먼지는 태전동 05시 기준 PM10 34·PM2.5 16으로 보통. 산책 코스는 읍내동 히어앤나우(차로 4분 · 1.0km · 1층 매장)로 잡았어. 오늘 12:30 로즈마리병원 입체초음파가 있고, 내일부터는 비 예보가 이어져.',
      tags: ['06:18 브리핑', '히어앤나우 · 읍내동', '관음동 4~14°'] },
    { id: 'd5', team: 'office', cat: 'delivery', status: 'done', date: '2026-12-03', day: '12/3 (목)', time: '18:34',
      title: '🧴 에바비바 아기립밤 배송 추적 · 아직 통관 전',
      body: 'CJ대한통운 301258543473은 18:34 자동 조회에서도 국내 스캔이 아직 안 찍혔어. 해외 직구라 통관 전이면 국내 조회가 비어 있는 게 정상이야. 내일 09:30에 다시 확인해서 통관·국내 배송이 잡히면 바로 알려줄게. 수령확정은 12/16 예정이야. → 12/4 02:25 배송사고 취소 안내가 왔고, 16:26 오안내일 수 있다며 배송 보류로 재확인 중이야.',
      tags: ['에바비바 301258543473', '통관 대기', '→ 12/4 배송 보류로 재확인'] },
    { id: 'q4', team: 'survey', cat: 'survey', status: 'done', date: '2026-12-03', day: '12/3 (목)', time: '17:37',
      title: '🎁 공공 이벤트 8건 응모 완료 · 발표 확인 예약 4건',
      body: '보내준 링크와 새로 찾은 것까지 합쳐 8건 접수 끝냈어. 국토부 우수사례 투표 2건(각 1만원 기프티콘 300명·발표 12/11), 국가가뭄정보포털(버즈4 프로·에어팟5·스타벅스 1만원 100명·12/14), 성평등가족부(1만원 300명·12/24), 새만금개발청(1만원 상품권·12월 중 문자), 과천돋보기(기프티콘 60명·12월 중순), 하남시 청정하남 퀴즈(정답 어린이영어), 수원시립미술관 만족도(연락처·경품 칸이 없는 일반 설문)야. 발표일 있는 건은 12/11·12/14·12/15·12/24로 확인 예약 걸어 뒀어. AI 응답 금지나 SNS 인증, 로그인이 필요한 건은 넣지 않았어.',
      tags: ['공공 이벤트 8건', '발표 확인 4건 예약', 'AI 금지·SNS 인증 제외'] },
    { id: 'h4', team: 'office', cat: 'tool', status: 'done', date: '2026-12-03', day: '12/3 (목)', time: '15:21',
      title: '📒 가계부 자산 최신화 · 케이뱅크 5개 계좌(주계좌 제외)',
      body: '보내준 화면 그대로 주계좌만 빼고 5개 계좌 자산을 가계부 JSON에 넣었어. 이제 지출을 적어도 자산이 같이 보여. 금액은 공개 저장소에 올라가지 않게 이 기기에만 저장했고, 앞으로 매일 저녁에 보내주면 그때그때 맞춰 둘게.',
      tags: ['가계부', '케이뱅크 5계좌', '주계좌 제외'] },
    { id: 'b2', team: 'office', cat: 'schedule', status: 'done', date: '2026-12-03', day: '12/3 (목)', time: '06:18',
      title: '☕ 목요일 아침 브리핑 · 고성동 반려견 동반 카페 아티크',
      body: '관음동 오늘 6~15°C, 오전 8~10시 이슬비 54%가 살짝 온 뒤 오후부터 맑아져. 미세먼지는 보통이야. 산책 코스는 고성동 아티크(고성북로 43-12)로 잡았어 — 식약처 반려동물 동반출입 음식점으로 등재된 실내 카페, 목요일 10:30~19:00, 1층 이용 권장(입구 낮은 단차만), 디카페인 콜드브루 있어. 집에서 차량 22분.',
      tags: ['06:18 브리핑', '아티크 · 고성동', '관음동 6~15°'] },
    { id: 'm3', team: 'survey', cat: 'apptech', status: 'done', date: '2026-12-03', day: '12/3 (목)', time: '09:10',
      title: '🎁 맘큐 데일리퍼즐 12월 3일차 +50원 · 총 1,650원',
      body: '아침 9시 10분에 3일차 출석체크 끝냈어. 기본 50원이 들어와서 12월 누적은 800원, 11월까지 합친 총 누적은 1,650원이야. 포인트 유효기간이 30일이라 11월에 모은 850원은 12월 말 전에 쓰면 돼.',
      tags: ['맘큐', '+50원', '12월 800원'] },
    { id: 'a2', team: 'survey', cat: 'apptech', status: 'done', date: '2026-12-03', day: '12/3 (목)', time: '10:10',
      title: '💚 네이버페이 포인트 줍기 +3원 · 잔액 125원',
      body: '10시 10분 클릭 미션에서 3원이 들어와서 잔액은 122원에서 125원이 됐어. 15원짜리 클릭 캠페인 6개는 이미 참여한 상태라 오늘은 더 적립되지 않았어 — 새 캠페인이 뜨는지 12/4 10시에 다시 볼게. 2단계 인증은 이번에도 안 떴어.',
      tags: ['네이버페이', '+3원', '잔액 125원'] },
    { id: 'h3', team: 'office', cat: 'tool', status: 'done', date: '2026-12-03', day: '12/3 (목)', time: '10:26',
      title: '🛡️ 가계부 안전장치 배포 · 자산 파일을 불러와도 지출은 그대로',
      body: '자산만 들어 있는 백업 파일을 불러올 때 "백업으로 바꾸기" 버튼이 뜨지 않게 고쳤어. 이제 "지금 기록에 더하기"만 보여서, 자산을 새로 넣어도 그동안 적어 둔 지출과 예산이 지워지지 않아.',
      tags: ['가계부', '자산 복원 안전장치', '지출 보존'] },
    { id: 'p1', team: 'office', cat: 'schedule', status: 'done', date: '2026-12-03', day: '12/3 (목)', time: '11:00',
      title: '속눈썹', body: '오늘 11시 속눈썹 일정은 지난 일정으로 정리했어. 다음 약속 잡으면 알려줘.',
      tags: ['속눈썹', '12/3 11:00', '지난 일정'] },
    { id: 'q2', team: 'survey', cat: 'survey', status: 'done', date: '2026-12-03', day: '12/3 (목)', time: '14:04',
      title: '🎁 속초시 10대뉴스 당첨 확인 · 이번엔 미당첨',
      body: '오후 2시 4분에 속초시 공식 블로그에 올라온 당첨자 100명 명단을 확인했는데 도연 님 이름은 없었어. 응모는 정상 접수됐고, 확인 예약은 정리해 뒀어. 다음 이벤트가 열리면 또 찾아볼게.',
      tags: ['속초시', '미당첨', '100명 명단 확인'] },
    { id: 'g7', team: 'gift', cat: 'gift', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '21:57',
      title: '🎁 레드루트 첫 세탁 선물박스 신청 완료 · 100명 추첨',
      body: '오늘 밤 21:57에 레드루트 첫 세탁 선물 박스를 신청했어. 12월 회차는 오늘 23:59까지만 접수라 마감 직전에 넣었어. 구성은 무향 세탁세제 + 무향 젖병세정제이고 100명 추첨이야. 카카오 1초 간편가입으로 계정을 만들고 임신확인서를 첨부해서 접수했어. 당첨자는 12/11(금) 공식몰 공지와 개별 문자로 나오니까 그날 오후에 확인해서 바로 알려줄게.',
      tags: ['레드루트', '21:57 신청 완료', '100명 추첨', '12/11(금) 발표'] },
    { id: 'd4', team: 'office', cat: 'delivery', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '18:35',
      title: '📦 젤리캣 바쉬풀 크림 버니 배송 완료 · 12/2 15:13 문 앞',
      body: '🐰 젤리캣 바쉬풀 크림 버니(531147339211)가 12/2 12:26:53 대구북구태전에서 배송출발한 뒤 15:13:09에 문 앞 도착으로 배송 완료됐어. 집화 → 청원HUB → 대구북 → 배송출발 → 완료까지 4단계 다 끝났고, 이제 추적은 종료야. 🧴 에바비바 아기립밤(301258543473)은 아직 해외 통관 전이라 국내 조회가 안 찍혀 — 09:30·13:30·18:30 자동 추적으로 계속 볼게.',
      tags: ['젤리캣 배송 완료', '12/2 15:13 문 앞', '에바비바 통관 대기'] },
    { id: 'h1', team: 'office', cat: 'delivery', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '13:26',
      title: '🔥 도시가스 94,970원 확인 · 보일러는 온돌+예약 4시간으로',
      body: '자가검침 1346과 계량기·누설 점검까지 이상이 없어서 실제 사용량이 맞았어. 대성에너지 기준 1㎥에 약 1,124원이라 이번 달에 약 84㎥를 쓴 셈이고, 난방을 넉넉히 튼 집이면 충분히 나오는 금액이야. 린나이 RBMC-56은 온돌 모드 50~55℃에 예약 4시간으로 맞추면 가스비가 덜 나와 — 실내 모드보다 온돌을 추천했어.',
      tags: ['도시가스 94,970원', '약 84㎥', '온돌 50~55℃ + 예약 4시간'] },
    { id: 'h2', team: 'office', cat: 'tool', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '12:12',
      title: '🎀 출산·혜택에 축하 선물 탭 추가 · 준비물 61개로 정리',
      body: '지인에게 받은 임신 축하 선물을 적어 둘 수 있는 🎀 축하 선물 탭을 넣었어. 출산 준비물도 중복을 빼고 6개 카테고리 61개로 다시 정리하면서 빠져 있던 기저귀갈이대까지 채웠어. 상단 👶 출산·혜택 버튼에서 바로 볼 수 있어.',
      tags: ['🎀 축하 선물 탭', '6개 카테고리 61개', '기저귀갈이대 포함'] },
    { id: 'd3', team: 'office', cat: 'delivery', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '11:52',
      title: '📦 올 택배 2건 최신화 · 젤리캣 대구북 도착 · 에바비바 송장 등록',
      body: '🐰 젤리캣 바쉬풀 크림 버니(531147339211)는 12/1 09:11 집화 → 12/2 04:36 청원HUB → 12/2 08:07 대구북 간선하차야. 오늘 안이나 내일 아침에 배송 출발할 가능성이 커. 🧴 에바비바 아기립밤(주문번호 C261129UCUKM1)은 CJ대한통운 301258543473 송장이 등록됐어. 해외 직구라 아직 통관 전이고, 국내 조회는 통관 이후부터 찍혀. 수령확정은 12/16 예정이야.',
      tags: ['젤리캣 대구북 도착', '에바비바 301258543473', '12/16 수령확정'] },
    { id: 'g3', team: 'gift', cat: 'gift', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '10:50',
      title: '🎁 킨도·위틀스토어 12월 회차 아직 미오픈', body: '킨도 감탄박스는 신청 버튼이 아직 비활성이라 12월 접수 전이고, 위틀집 웰컴박스도 11·12월 공지가 없어. 위틀스토어는 오늘(12/2) 운영종료 공지를 올렸으니 앞으로는 위틀집에서만 확인하면 돼. 12/5 10:30에 다시 확인할게.',
      tags: ['킨도 미오픈', '위틀스토어 운영종료', '12/5 10:30 재확인'] },
    { id: 'g6', team: 'gift', cat: 'gift', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '10:15',
      title: '🗑️ 더블하트몰 회원 탈퇴 신청 완료', body: '적립금·쿠폰·주문이 모두 0건이라 당첨된 건 없었어. 탈퇴 신청을 넣고 로그아웃된 것까지 확인했는데, 사이트가 "관리자 승인 후 탈퇴 처리" 방식이라 최종 삭제는 승인 시점에 돼. 카톡 "더블하트" 채널 차단만 직접 해 주면 돼!',
      tags: ['더블하트 탈퇴', '당첨 0건', '카톡 채널 차단만 남음'] },
    { id: 'a3', team: 'survey', cat: 'apptech', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '10:12',
      title: '💚 네이버페이 포인트 줍기 +90원 · 오늘부터 매일 10시', body: '15원씩 6건 적립해서 90원 들어왔어. 잔액은 32원에서 122원이 됐어. 이제 월·수·금이 아니라 매일 오전 10시에 자동으로 돌아가니까 2단계 인증 창이 뜨면 바로 알려줄게.',
      tags: ['네이버페이', '+90원', '매일 10:00 · 잔액 122원'] },
    { id: 'd2', team: 'office', cat: 'delivery', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '09:38',
      title: '젤리캣 송장 09:38 자동 조회 · 대구북 간선하차', body: '아침 9시 38분 자동 조회에서 12/1 09:11 평택 집화 → 12/2 04:36 청원HUB → 12/2 08:07 대구북 간선하차(배송예정)를 확인했어. 바로 알림 보냈고, 에바비바 아기립밤은 그때까지 송장 전이었어.',
      tags: ['젤리캣', '09:38 자동 확인', '대구북 하차'] },
    { id: 'm2', team: 'survey', cat: 'apptech', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '09:10',
      title: '맘큐 데일리퍼즐 12월 2일차 +50원 · 총 1,600원', body: '아침 9시 10분에 2일차 출석체크 끝냈어. 기본 50원이 들어와서 12월 누적은 750원, 11월까지 합친 총 누적은 1,600원이야. 포인트 유효기간이 30일이라 12월에 모은 건 연말 전에 쓰면 돼.',
      tags: ['맘큐', '+50원', '12월 750원'] },
    { id: 'b1', team: 'office', cat: 'schedule', status: 'done', date: '2026-12-02', day: '12/2 (수)', time: '06:15',
      title: '수요일 아침 브리핑 · 서변동 로에베 플로레스', body: '관음동 오늘 5~17°C로 낮엔 포근해. 산책 코스는 서변동 로에베 플로레스(이곡길 35-10)로 잡았어 — 10:30~20:00 정상영업이야. 다만 강아지랑 실내에 들어가려면 캐리어나 슬링백이 꼭 있어야 해! 비는 12/5(토) 베이비페어 날부터 와.',
      tags: ['06:15 브리핑', '로에베 플로레스', '관음동 5~17°'] },
    { id: 'd1', team: 'office', cat: 'delivery', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '18:42',
      title: '📦 올 택배 2건 · 젤리캣 · 에바비바',
      body: '🐰 젤리캣 바쉬풀 크림 버니는 CJ대한통운 531147339211, 12/1 17:56에 송장이 등록됐고 아직 기사님 집화 전이야. 대구 북구 관음동 주소로 와 있고 12/3~12/4 도착 예상이었어! 🧴 에바비바 아기립밤은 주문번호 C261129UCUKM1, 11/29에 결제했고 그때는 발송 준비중이었어. 해외 직구라 주말 빼고 3일 안에 발송된대.',
      tags: ['젤리캣 531147339211', '에바비바 발송준비중', '12/3~12/4 도착 예상'] },
    { id: 't4', team: 'office', cat: 'tool', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '18:42',
      title: '상단 📦 올 택배 탭 추가 · 2건 자동 추적', body: '출산·혜택 옆에 올 택배 탭을 넣었어. 배지에 2건이 뜨고, 누르면 젤리캣·에바비바 진행 단계와 CJ대한통운 조회 바로가기가 한눈에 보여. 젤리캣은 매일 09:30·13:30·18:30에 자동으로 확인해.',
      tags: ['올 택배 탭', '배지 2건', '자동 추적 3회'] },
    { id: 'f3', team: 'survey', cat: 'survey', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '15:48',
      title: '대구시 폭염 대응 시민 의견조사 제출', body: '내일 18시 마감인데 오늘 미리 넣었어. 관음동 생활권 무더위쉼터가 부족한 점이랑 그늘 없는 보행로·횡단보도 그늘막을 우선으로 적었어. 커피쿠폰 100명 추첨이야.',
      tags: ['대구시 폭염', '커피쿠폰 100명', '마감 전 제출'] },
    { id: 'w1', team: 'gift', cat: 'gift', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '15:45',
      title: '12월 무료 임신축하박스 점검 · 신규 0건', body: '12월 회차가 열린 곳을 다시 뒤져봤는데 오늘 바로 무료로 넣을 수 있는 곳은 없었어. 킨도·위틀스토어는 아직 오픈 전이고, 아기를부탁해 49회는 SNS 공유 링크가 필요해. 하기스 허그박스는 배송비 3,500원(후기 쓰면 환급)이라 결정만 해주면 넣을게.',
      tags: ['신규 0건', '킨도·위틀스토어 대기', '하기스 3,500원'] },
    { id: 'f2', team: 'survey', cat: 'survey', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '15:41',
      title: '12월 공공 설문·퀴즈 10건 응모 완료', body: '중앙사회서비스원·해양환경공단·부산시·정보통신정책연구원 AI퀴즈·부천시·출판문화산업진흥원·대구교통공사·방송미디어통신위원회·서울교통공사 임산부 배려석·파주시까지 10건 제출했어. 로그인·본인인증 없는 웹 폼만 골랐고 마케팅 동의는 다 뺐어.',
      tags: ['12월 신규 10건', '임산부 배려석', '발표 12/8~12/30'] },
    { id: 'f1', team: 'survey', cat: 'survey', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '15:36',
      title: '국토안전관리원 안전 인식조사 응모 완료', body: '보내준 스레드 링크로 국민생각함 설문 15문항 답하고 이벤트 참여 팝업까지 끝냈어. 이 건은 추첨이 아니라 응답자 전원 기프티콘이래! 12/11까지 하고 연락처로 문자 온대.',
      tags: ['국토안전관리원', '응답자 전원 기프티콘', '~12/11'] },
    { id: 't3', team: 'office', cat: 'tool', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '15:03',
      title: '연두 준비 노트 열었어 · 준비물 17개 + 대구 지원금 10개', body: '상단 👶 출산·혜택 버튼으로 들어가면 돼. 출산 준비물 17개(가진 3개는 미리 체크)를 시기별로 나눴고, 대구 북구 임산부·출산 지원금 10개도 같이 담았어. 12/5 베이비페어에서 기준가로 비교해 보자.',
      tags: ['연두 준비 노트', '준비물 17개', '대구 지원금 10개'] },
    { id: 't2', team: 'office', cat: 'tool', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '14:43',
      title: '비서실 화이트·하늘파랑 리뉴얼 · 앱 아이콘 교체', body: '비서실을 화이트톤에 책상·책장·소파를 하늘파랑으로 다시 꾸몄어. 아이콘도 오피스는 노트북 하는 오리, 가계부는 선글라스 포차코로 바꿨어. 홈 화면 아이콘은 한 번 지웠다 다시 추가하면 새 걸로 보여.',
      tags: ['화이트·하늘파랑', '오리 아이콘', '포차코 아이콘'] },
    { id: 't1', team: 'office', cat: 'tool', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '13:56',
      title: '퐁이 가계부 열었어 · 자산 6계좌 넣기', body: '홈 화면 가계부 앱에 케이뱅크 자산 6개(입출금·예적금)를 넣었어. 지출 분류는 "소금·후추·설탕"으로 바꿨고, 영수증이나 내역을 보내주면 파일로 바로 넣어줄게. 기록은 이 기기에만 저장돼.',
      tags: ['퐁이 가계부', '자산 6계좌', '소금·후추·설탕'] },
    { id: 'gb1', team: 'gift', cat: 'gift', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '10:05',
      title: '페넬로페 · 르소메 12월 마감 → 1월은 패스', body: '페넬로페 더 퍼스트박스는 10:02 제출 직전에 200명 선착순이 마감됐고, 르소메는 12월 신청 폼이 아예 안 열렸어. 둘 다 1월 재도전은 패스하고 카톡 채널만 정리하면 돼. 르소메는 공식몰 가입 자체가 없어서 탈퇴할 계정도 없었어.',
      tags: ['페넬로페 200명 마감', '르소메 미오픈', '1월 패스'] },
    { id: 'm1', team: 'survey', cat: 'apptech', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '09:08',
      title: '맘큐 데일리퍼즐 12월 첫날 +700원 · 누적 1,550원', body: '12월 첫 출석이라 기본 50원에 1일차 보너스 650원이 붙어서 700원 들어왔어. 누적은 1,550원! 포인트 유효기간이 30일이라 11월에 모은 850원은 12월 말 전에 쓰면 돼.',
      tags: ['맘큐', '+700원', '누적 1,550원'] },
    { id: 'gb2', team: 'gift', cat: 'gift', status: 'done', date: '2026-12-01', day: '12/1 (화)', time: '22:00',
      title: '더블하트 더블박스 · 끝까지 변화 없음 → 탈퇴로 정리', body: '20시에 공지사항·이벤트 게시판과 마이페이지를 다시 봤는데 새 공지도 0원 주문도 없었어. 발표가 사이트 명단이 아니라 개별 문자·알림톡이라 내가 볼 수가 없었는데, 12/2에 탈퇴하면서 주문·적립금 0건을 마지막으로 확인했어. 휴대폰 문자랑 카톡 "더블하트" 채널만 한 번 봐주고, 채널은 직접 차단해 주면 돼.',
      tags: ['더블하트', '변화 없음', '12/2 탈퇴로 종료'] },

    { id: 'r1', team: 'review', cat: 'review', status: 'done', date: '2026-11-30', day: '11/30 (월)', time: '21:05',
      title: '쿠팡 리뷰 1,728건 · 잔여 0건', body: '마지막 3건까지 등록 끝냈어. 이제 쿠팡은 잔여 0건이야. 별점 5점 · 50자 이상으로 정리했어.',
      tags: ['쿠팡', '누적 1,728건', '잔여 0건'] },
    { id: 'r2', team: 'review', cat: 'review', status: 'done', date: '2026-11-30', day: '11/30 (월)', time: '19:40',
      title: '다이소몰 오늘 12건 완료', body: '매장 구매분 12건 등록 완료. 다이소몰 누적은 195건이야.',
      tags: ['다이소몰', '오늘 12건', '누적 195건'] },
    { id: 'r3', team: 'review', cat: 'review', status: 'wait', date: '2026-11-30', day: '11/30 (월)', time: '17:20',
      title: '올리브영 4건 완료 · 400P 정산 대기', body: '올리브영 누적 10건 중 오늘 4건 등록 완료. 400포인트는 정산 대기 중이라 들어오면 알려줄게.',
      tags: ['올리브영', '누적 10건', '400P 정산 대기'] },
    { id: 'q1', team: 'survey', cat: 'survey', status: 'done', date: '2026-11-30', day: '11/30 (월)', time: '16:30',
      title: '공공 설문·투표 18곳 응모 완료', body: '1차 5건 + 2차 8건 + 3차(중앙응급의료센터·서울온·긍정양육·국가유산진흥원·국립해양박물관)까지 접수 완료했어.',
      tags: ['1차 5건', '2차 8건', '3차 5곳'] },
    { id: 's2', team: 'office', cat: 'schedule', status: 'done', date: '2026-11-30', day: '11/30 (월)', time: '11:30',
      title: '이은정 님 치과 스케일링 완료', body: '11/30 스케일링 일정 완료로 정리했어. 다음 약속 생기면 알려줘.',
      tags: ['이은정 님', '치과', '완료'] },
    { id: 's3', team: 'office', cat: 'schedule', status: 'wait', date: '2026-11-30', day: '11/30 (월)', time: '06:12',
      title: '매일 06:12 아침 브리핑', body: '내일도 06:12에 대구 날씨 · 현황 · 산책 코스로 브리핑할게.',
      tags: ['매일 06:12', '아침 브리핑'] },

    { id: 'p4', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-05', day: '12/5 (토)', time: '10:30',
      title: '베이비&키즈페어 · 대구 엑스코 동관', body: '엄마와 10:30~11:00 만나 식사 후 대구 엑스코 동관으로 출발 예정. 비 예보(강수 96%)라 우산 챙기고, 필요한 것 리스트·기준가 정리해 뒀어.',
      tags: ['10:30 엄마와 식사', '대구 엑스코 동관', '비 96%'] },
    { id: 'p5', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-07', day: '12/7 (월)', time: '미정',
      title: '은정 님 치과', body: '은정 님 치과 일정. 시간 정해지면 알려줘.',
      tags: ['은정 님', '치과', '시간 미정'] },
    { id: 'g4', team: 'gift', cat: 'gift', status: 'wait', date: '2026-12-08', day: '12/8 (화)', time: '10:30',
      title: '베베쿡 발표 확인', body: '베베쿡 핑크박스 발표일. 결과 나오면 알려줄게.',
      tags: ['베베쿡', '12/8 발표'] },
    { id: 'g8', team: 'gift', cat: 'gift', status: 'wait', date: '2026-12-11', day: '12/11 (금)', time: '14:00',
      title: '🎁 레드루트 첫세탁 선물박스 발표 확인', body: '12/11(금)에 공식몰 공지와 개별 문자로 당첨자가 발표돼. 14시에 확인해서 당첨이면 축하와 배송 일정까지, 미당첨이면 다음 회차(2027-01-06) 이야기까지 같이 알려줄게.',
      tags: ['레드루트', '12/11(금) 14:00', '공지+문자'] },
    { id: 'q5', team: 'survey', cat: 'survey', status: 'wait', date: '2026-12-11', day: '12/11 (금)', time: '14:00',
      title: '🎁 국토부 국민투표 2건 발표 확인', body: '국토교통부 우수사례 투표 2건(산하 공공기관·업무혁신) 당첨자를 14시에 확인해서 알려줄게. 각 1만원 기프티콘 300명이야.',
      tags: ['국토부 2건', '12/11 14:00', '1만원 300명'] },
    { id: 'p6', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-13', day: '12/13 (일)', time: '종일',
      title: '혜지 님 결혼식', body: '혜지 님 결혼식. 하루 전에 준비물 챙겨서 알려줄게.',
      tags: ['혜지 님', '결혼식'] },
    { id: 'p7', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-14', day: '12/14 (월)', time: '종일',
      title: '렌즈 교체', body: '렌즈 교체하는 날로 잡아둘게.',
      tags: ['렌즈 교체', '12/14'] },
    { id: 'q6', team: 'survey', cat: 'survey', status: 'wait', date: '2026-12-14', day: '12/14 (월)', time: '14:00',
      title: '🎁 국가가뭄정보포털 발표 확인', body: '국가가뭄정보포털 만족도 조사 당첨자를 14시에 확인할게. 버즈4 프로 1명·에어팟5 2명·스타벅스 1만원 100명이고, 공지가 없으면 문자가 왔는지 같이 볼게.',
      tags: ['가뭄포털', '12/14 14:00', '버즈4·에어팟5'] },
    { id: 'p8', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-15', day: '12/15 (화)', time: '종일',
      title: '이불 세탁 · 2주 뒤', body: '2주 뒤인 12/15(화)로 이불 세탁 일정 잡아뒀어. 하루 전에 알려줄게.',
      tags: ['이불 세탁', '12/15 (화)', '2주 뒤'] },
    { id: 'q7', team: 'survey', cat: 'survey', status: 'wait', date: '2026-12-15', day: '12/15 (화)', time: '14:00',
      title: '🎁 과천돋보기 발표 확인', body: '과천도시공사 「과천돋보기」 설문 기프티콘 60명 당첨자를 확인할게. 고정 발표일이 없어 12월 중순으로 잡아 두고, 아직이면 하순에 한 번 더 볼게.',
      tags: ['과천돋보기', '12/15 14:00', '기프티콘 60명'] },
    { id: 'p9', team: 'office', cat: 'schedule', status: 'plan', date: '2026-12-18', day: '12/18 (금)', time: '10:30',
      title: '🏥 로즈마리병원 · 연두 입체초음파 (재예약)',
      body: '12/4에 연두가 뒤돌아 있어 두 번 다 실패해서 다시 잡은 예약이야. 예약 시간 20분 전(10:10)까지 원무데스크 도착 확인이 필요해. 하루 전 저녁에 한 번 더 알려줄게.',
      tags: ['로즈마리병원', '입체초음파 재예약', '10:10 원무데스크 도착'] },
    { id: 'q3', team: 'survey', cat: 'survey', status: 'wait', date: '2026-12-18', day: '12/18 (금)', time: '14:00',
      title: '경기도 이벤트 발표 확인', body: '경기도 설문 발표일. 결과 확인해서 알려줄게.',
      tags: ['경기도', '발표 확인'] },
    { id: 'q8', team: 'survey', cat: 'survey', status: 'wait', date: '2026-12-24', day: '12/24 (목)', time: '14:00',
      title: '🎁 성평등가족부 발표 확인', body: '성평등가족부 누리집 만족도 조사 당첨자를 14시에 확인할게. 커피·제과상품권 1만원 300명이야.',
      tags: ['성평등가족부', '12/24 14:00', '1만원 300명'] },
    { id: 'g5', team: 'gift', cat: 'gift', status: 'wait', date: '2027-01-15', day: '1/15 (금)', time: '10:00',
      title: 'HiPP 선물 확인', body: 'HiPP 베이비클럽 선물 배송 상태를 1/15에 확인할게.',
      tags: ['HiPP', '1/15'] },
  ],
};

const CATS = [
  { k: 'all', l: '전체' }, { k: 'review', l: '리뷰' }, { k: 'gift', l: '임신축하박스' },
  { k: 'survey', l: '설문·퀴즈' }, { k: 'apptech', l: '앱테크' }, { k: 'schedule', l: '일정·임신' },
  { k: 'delivery', l: '생활·배송' }, { k: 'tool', l: '비서실 기능' },
];
const STATUSES = [
  { k: 'all', l: '전체' }, { k: 'doing', l: '진행중' }, { k: 'wait', l: '예약대기' },
  { k: 'plan', l: '일정' }, { k: 'done', l: '완료' },
];
const DATES = [
  { k: 'all', l: '전체' }, { k: '2026-12-04', l: '오늘' }, { k: '2026-12-03', l: '12/3' }, { k: '2026-12-02', l: '12/2' }, { k: '2026-12-01', l: '12/1' }, { k: '2026-11-30', l: '11/30' },
  { k: '2026-12-05', l: '12/5' }, { k: '2026-12-07', l: '12/7' }, { k: '2026-12-08', l: '12/8' },
  { k: '2026-12-11', l: '12/11' },
  { k: '2026-12-13', l: '12/13' }, { k: '2026-12-14', l: '12/14' }, { k: '2026-12-15', l: '12/15' },
  { k: '2026-12-18', l: '12/18' },
  { k: '2026-12-24', l: '12/24' },
  { k: '2027-01-15', l: '1/15' },
];

const state = { cat: 'all', status: 'all', date: 'all', part: null, hot: null };

/* ---------------- 올 택배 (상단 탭 화면) ---------------- */
const PARCELS = [
  {
    id: 'tangle', tone: 'lilac', ico: '🍝',
    name: '삼양식품 프로틴파스타 큰컵 탱글 3입',
    carrier: '롯데택배', no: '319278140182',
    state: '발송준비', stateTone: 'ready',
    track: [
      { t: '발송준비', d: '12/4 13:55', on: true, cur: true },
      { t: '집하', d: '롯데택배 대기', on: false },
      { t: '배송중', d: '—', on: false },
      { t: '배송 완료', d: '—', on: false },
    ],
    rows: [
      ['주문', '2026.11.27 · 톡딜 첫구매 100원딜'],
      ['구성', '갈릭쉬림프 · 바질토마토 · 머쉬룸크림 · 갈릭오일'],
      ['받는 곳', '대구 북구 관음동'],
      ['현재', '12/4 13:55 발송준비 · 롯데택배 집하 전'],
      ['자동 추적', '30분마다 자동 확인'],
    ],
    link: { href: 'https://www.lotteglogis.com/home/reservation/tracking/linkView?InvNo=319278140182', label: '롯데택배 배송 조회 바로가기' },
    note: '톡딜 화면에는 "상품이 택배사로 이동 중입니다."로 나오고, 롯데택배 조회에는 아직 송장이 잡히지 않아(집하 전). 집하되면 단계가 바뀌는 대로 바로 알려줄게.',
  },
  {
    id: 'jellycat', tone: 'mint', ico: '🐰',
    name: '젤리캣 바쉬풀 크림 버니',
    carrier: 'CJ대한통운', no: '531147339211',
    state: '배송 완료', stateTone: 'done',
    track: [
      { t: '집화', d: '12/1 09:11', on: true },
      { t: '청원HUB', d: '12/2 04:36', on: true },
      { t: '배송출발', d: '12/2 12:27', on: true },
      { t: '배송 완료', d: '12/2 15:13', on: true },
    ],
    rows: [
      ['현재', '12/2 15:13 문 앞 배송 완료'],
      ['완료 시각', '12/2(수) 15:13'],
      ['받는 곳', '대구 북구 관음동'],
      ['자동 추적', '추적 종료 (배송 완료)'],
    ],
    link: { href: 'https://trace.cjlogistics.com/next/tracking.html?wblNo=531147339211', label: 'CJ대한통운 배송 조회 바로가기' },
  },
  {
    id: 'evabiba', tone: 'rose', ico: '🧴',
    name: '에바비바 립앤칙밤 아기립밤 · 대왕립밤 1개',
    carrier: 'CJ대한통운', no: '301258543473',
    state: '배송 보류', stateTone: 'hold',
    track: [
      { t: '결제 완료', d: '11/29', on: true },
      { t: '송장 등록', d: '12/2', on: true },
      { t: '배송사고 안내', d: '12/4 02:25', on: true },
      { t: '판매자 재확인', d: '12/4 16:26', on: true, cur: true },
    ],
    rows: [
      ['주문', '11/29 결제 · C261129UCUKM1'],
      ['현재', '12/4 16:26 판매자 내부 재확인 중'],
      ['사유', '배송사고 취소 안내 · 오안내 가능성'],
      ['환불', '접수 대기 (재확인 결과에 따름)'],
      ['자동 추적', '잠시 멈춤 (판매자 답 대기)'],
    ],
    link: { href: 'https://trace.cjlogistics.com/next/tracking.html?wblNo=301258543473', label: 'CJ대한통운 배송 조회 바로가기' },
    note: '12/4 02:25 판매자(베스트 셀러)가 배송사고로 주문 취소·환불한다고 알려 왔는데, 16:26에 다시 "취소 안내가 오안내일 수 있다"며 내부 확인 중이라고 해. 확인 결과에 따라 배송이 다시 진행되거나 환불 접수로 넘어가 — 답이 오면 바로 알려줄게.',
  },
];

/* 확인이 필요한 택배 = 배송 완료·취소를 뺀 것들 (상단 배지 숫자) — 진행 중 + 보류 */
const parcelOpen = (p) => p.stateTone !== 'done' && p.stateTone !== 'cancel';
/* 배송 보류 = 판매자 확인·환불 접수처럼 다음 답을 기다리는 상태 (자동 추적은 멈춤) */
const parcelHeld = (p) => p.stateTone === 'hold';

function renderParcels() {
  const box = $('#parcelList');
  if (!box) return;
  box.innerHTML = PARCELS.map((p) => {
    const steps = p.track.map((s) =>
      `<li class="${s.on ? 'done' : ''}${s.cur ? ' cur' : ''}"><b>${esc(s.t)}</b><span>${esc(s.d)}</span></li>`
    ).join('');
    const rows = p.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    const go = p.link
      ? `<a class="pc-go" href="${esc(p.link.href)}" target="_blank" rel="noopener">🔎 ${esc(p.link.label)} ↗</a>`
      : '';
    const note = p.note ? `<p class="pc-note">${esc(p.note)}</p>` : '';
    return `<article class="pc-item" data-tone="${esc(p.tone)}">
      <div class="pc-top">
        <span class="pc-ico" aria-hidden="true">${p.ico}</span>
        <div class="pc-name">${esc(p.name)}<small>${esc(p.carrier)} · ${esc(p.no)}</small></div>
        <span class="pc-state" data-tone="${esc(p.stateTone)}">${esc(p.state)}</span>
      </div>
      <ol class="pc-track" aria-label="${esc(p.name)} 배송 단계">${steps}</ol>
      <dl class="pc-rows">${rows}</dl>${note}${go}
    </article>`;
  }).join('');
  const doneN = PARCELS.filter((p) => p.stateTone === 'done').length;
  const cancelN = PARCELS.filter((p) => p.stateTone === 'cancel').length;
  const holdN = PARCELS.filter(parcelHeld).length;
  const activeN = PARCELS.filter((p) => parcelOpen(p) && !parcelHeld(p)).length;
  const watchN = activeN + holdN;
  const cnt = $('#pcCount');
  if (cnt) {
    const bits = [`${PARCELS.length}건`];
    if (activeN) bits.push(`${activeN}건 진행 중`);
    if (holdN) bits.push(`${holdN}건 보류`);
    if (doneN) bits.push(`${doneN}건 배송 완료`);
    if (cancelN) bits.push(`${cancelN}건 취소·환불`);
    cnt.textContent = bits.join(' · ');
  }
  const foot = $('#pcFoot');
  if (foot) {
    if (watchN) {
      const b = [];
      if (activeN) b.push(`진행 중 ${activeN}건은 30분마다 확인`);
      if (holdN) b.push(`보류 ${holdN}건은 판매자 답을 기다리는 중`);
      foot.textContent = `퐁이 ${b.join(' · ')} · 바뀌면 바로 알려줄게`;
    } else {
      foot.textContent = '지금 추적 중인 택배는 없어 · 새 택배가 생기면 30분마다 확인할게';
    }
  }
  const dot = $('#tabParcelDot');
  if (dot) dot.textContent = String(watchN);
  const tab = $('.tab-parcel');
  if (tab) tab.setAttribute('aria-label', watchN ? `올 택배 ${watchN}건 확인 중` : '올 택배 · 추적 중 0건');
}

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

/* ---------------- 연두 임신 주수 · D-day (Asia/Seoul 기준) ---------------- */
const BABY_DUE = { y: 2027, m: 2, d: 26 }; /* 분만예정일 = 임신 40주 0일 */
const BABY_TERM_DAYS = 280;                /* 40주 */

function seoulToday(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(date);
  const pick = (t) => Number((parts.find((p) => p.type === t) || {}).value);
  return { y: pick('year'), m: pick('month'), d: pick('day') };
}

function babyProgress(date = new Date()) {
  const t = seoulToday(date);
  const today = Date.UTC(t.y, t.m - 1, t.d);
  const due = Date.UTC(BABY_DUE.y, BABY_DUE.m - 1, BABY_DUE.d);
  const dday = Math.round((due - today) / 86400000);
  const passed = BABY_TERM_DAYS - dday; /* 임신 경과일 = 280 - D-day */
  return { dday, weeks: Math.floor(passed / 7), days: ((passed % 7) + 7) % 7, passed };
}

function renderBabyBadge() {
  const badge = $('#pregBadge');
  if (!badge) return;
  const b = babyProgress();
  const label = `연두 ${b.weeks}주 ${b.days}일`;
  const ddayText = b.dday > 0 ? `D-${b.dday}` : b.dday === 0 ? 'D-DAY' : `D+${-b.dday}`;
  const week = $('#pregWeek');
  const dday = $('#pregDday');
  /* 값이 바뀜 때만 DOM 터치 (30초 주기 갱신이 화면을 흔들지 않게) */
  if (week && week.textContent !== label) week.textContent = label;
  if (dday && dday.textContent !== ddayText) dday.textContent = ddayText;
  badge.title = `분만예정일 2027-02-26 · 임신 ${b.weeks}주 ${b.days}일 (${b.passed}일째) · ${ddayText}`;
  badge.dataset.dday = String(b.dday);
}

function startBabyClock() {
  renderBabyBadge();
  /* 자정이 지나 날짜가 바뀌면 자동 갱신 (30초마다 재계산 · 가벼운 연산) */
  setInterval(renderBabyBadge, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) renderBabyBadge(); });
  window.addEventListener('focus', renderBabyBadge);
}
function counts() {
  const c = { doing: 0, wait: 0, plan: 0, done: 0 };
  DATA.items.forEach((i) => { if (c[i.status] !== undefined) c[i.status] += 1; });
  return c;
}
function partItems(key) {
  const p = PARTS[key];
  if (!p) return [];
  return p.cats ? DATA.items.filter((i) => p.cats.includes(i.cat)) : DATA.items.slice();
}

/* ---------------- 헤더 / 요약 ---------------- */
function renderHeader() {
  $('#ava').innerHTML = ART.pong;
  const c = counts();
  $('#subLine').textContent = `${nowLabel().split(' ')[1]} 기준 · 실행 ${c.doing} · 대기 ${c.wait} · 일정 ${c.plan} · 완료 ${c.done}`;
}

function renderOfficeCounts() {
  const c = counts();
  $('#officeCounts').innerHTML =
    `<span class="c-doing">실행 <b>${c.doing}</b></span>` +
    `<span class="c-wait">대기 <b>${c.wait}</b></span>` +
    `<span class="c-plan">일정 <b>${c.plan}</b></span>` +
    `<span class="c-done">완료 <b>${c.done}</b></span>`;
}

/* ---------------- 지도 : 핀 5개 ---------------- */
let CH = [];
let gathering = false;
let gatherT = null;

function buildPins() {
  const b = babyProgress();
  const subOf = (k, p) => (k === 'office' ? `전체 회의 · 연두 ${b.weeks}주 ${b.days}일` : p.sub);
  $('#pins').innerHTML = Object.entries(PARTS).map(([k, p]) =>
    `<button class="pin" data-part="${k}" type="button" style="left:${p.pin[0]}%;top:${p.pin[1]}%"
       aria-pressed="false" title="${esc(p.label)} · ${esc(subOf(k, p))}">
       <span class="pin-ico" aria-hidden="true">${p.icon}</span><span class="pin-txt">${esc(p.label)}</span>
       <i class="pin-dot" aria-hidden="true"></i>
     </button>`
  ).join('');
}

function updatePins() {
  $$('#pins .pin').forEach((btn) => {
    const k = btn.dataset.part;
    const on = state.part === k;
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', String(on));
    const hot = partItems(k).some((i) => i.status === 'doing');
    const dot = btn.querySelector('.pin-dot');
    dot.classList.toggle('hot', hot);
    dot.classList.toggle('cool', !hot);
  });
}

/* 배경 캐릭터 스포트라이트 */
function buildSpots() {
  $('#spots').innerHTML = Object.keys(CHAR_AT).map((k) =>
    `<i class="spot" data-char="${k}" style="left:${CHAR_AT[k][0]}%;top:${CHAR_AT[k][1]}%"></i>`).join('');
}
function spotlight(charId) {
  $$('#spots .spot').forEach((el) => el.classList.toggle('on', el.dataset.char === charId));
}

/* 말풍선 */
function setBubble(main, sub) {
  $('#tipMain').textContent = main;
  $('#tipSub').textContent = sub || '';
  const b = $('#tipBub');
  b.classList.remove('pop');
  void b.offsetWidth;
  b.classList.add('pop');
}

/* ---------------- 미니 캐릭터 ---------------- */
function buildMap() {
  buildPins();
  buildSpots();

  const box = $('#chars');
  box.innerHTML = '';
  CH = WALKERS.map((c, i) => {
    const el = document.createElement('div');
    el.className = 'ch';
    el.dataset.id = c.id;
    el.style.left = c.spot[0] + '%';
    el.style.top = c.spot[1] + '%';
    el.style.zIndex = Math.round(c.spot[1] * 10);
    el.innerHTML = `<div class="bub"></div><div class="body">${ART[c.id]}</div><div class="sh"></div>`;
    box.appendChild(el);
    const o = {
      ...c, el, zone: c.zone,
      bodyEl: el.querySelector('.body'),
      bubEl: el.querySelector('.bub'),
      busy: false, x: c.spot[0], y: c.spot[1],
    };
    o.bodyEl.style.animationDelay = (i * 0.31).toFixed(2) + 's';
    o.bodyEl.style.animationDuration = (2.3 + (i % 3) * 0.28).toFixed(2) + 's';
    el.addEventListener('click', (ev) => { ev.stopPropagation(); poke(o); });
    return o;
  });
  updatePins();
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

async function walkTo(c, zone, spot) {
  if (c.busy) return;
  c.busy = true;
  if (c.zone !== zone) {
    place(c, HUB[0] + rnd(-4, 4), HUB[1] + rnd(-3, 1), 760);
    await sleep(780);
    place(c, spot[0], spot[1], 980);
    await sleep(1000);
    c.zone = zone;
  } else {
    place(c, spot[0], spot[1], 1050);
    await sleep(1080);
  }
  c.busy = false;
}

function say(c, text, ms = 2200) {
  if (!c.bubEl) return;
  c.bubEl.textContent = text;
  c.bubEl.classList.add('show');
  clearTimeout(c.bt);
  c.bt = setTimeout(() => c.bubEl.classList.remove('show'), ms);
}

function freeSpot(zone, avoid) {
  const spots = ZONES[zone].filter((s) => !avoid || s[0] !== avoid[0] || s[1] !== avoid[1]);
  return pick(spots.length ? spots : ZONES[zone]);
}

/* 산책 · 잡담 루프 */
setInterval(() => {
  if (document.hidden || gathering || !CH.length) return;
  const idle = CH.filter((c) => !c.busy);
  if (!idle.length) return;
  const c = pick(idle);
  if (Math.random() < 0.24) { say(c, pick(PARTS[c.part].lines)); return; }
  walkTo(c, c.zone, freeSpot(c.zone, [c.x, c.y]));
}, 2700);

/* 가끔 다른 구역으로 이동 */
setInterval(() => {
  if (document.hidden || gathering || !CH.length) return;
  const idle = CH.filter((c) => !c.busy);
  if (!idle.length) return;
  const c = pick(idle);
  const zones = Object.keys(ZONES).filter((z) => z !== c.zone && z !== 'mid');
  const zone = Math.random() < 0.5 ? (c.zone === 'left' ? 'right' : 'left') : pick(zones);
  say(c, pick(['저기 갔다 올게!', '잠깐 다녀올게', '따라와~']));
  walkTo(c, zone, freeSpot(zone));
}, 11000);

/* 회의 소집 */
const MEET_SPOTS = [[38, 96], [46, 97], [54, 97], [62, 96], [33, 93], [67, 93]];
function gather() {
  gathering = true;
  const map = $('#map');
  map.classList.add('gathering');
  const seats = MEET_SPOTS.slice(0, CH.length);
  const order = CH.slice().sort(() => Math.random() - 0.5);
  order.forEach((c, i) => {
    c.busy = false;
    walkTo(c, 'mid', seats[i % seats.length]);
    if (i < 4) setTimeout(() => say(c, pick(['네!', '출석!', '옹?', '왔어요']), 1500), 900 + i * 420);
  });
  setTimeout(() => say(CH[0], '회의 시작!', 2600), 1500);
  toast('회의실로 다 모였어 🗣️');
  clearTimeout(gatherT);
  gatherT = setTimeout(() => {
    gathering = false;
    map.classList.remove('gathering');
    say(CH[0], '해산~ 수고했어!');
    disperse();
  }, 15000);
}

function disperse() {
  CH.forEach((c, i) => {
    setTimeout(() => { c.busy = false; walkTo(c, c.zone, freeSpot(c.zone)); }, i * 220);
  });
}

/* ---------------- 파트 열기 ---------------- */
function focusPart(key) {
  const p = PARTS[key];
  if (!p) return;

  if (key === 'office') {
    gather();
  } else {
    gathering = false;
    clearTimeout(gatherT);
    $('#map').classList.remove('gathering');
  }

  state.part = key;
  state.cat = 'all'; state.status = 'all'; state.date = 'all';
  const n = partItems(key).length;
  setBubble(`${p.icon} ${p.label} · ${n}건`, p.sub);
  spotlight(p.char);

  /* 그 파트 미니 캐릭터가 대답 */
  CH.forEach((c, i) => {
    if (c.part !== key) return;
    c.busy = false;
    setTimeout(() => { walkTo(c, c.zone, freeSpot(c.zone)); say(c, pick(p.lines), 2400); }, i * 120);
  });

  updatePins();
  renderFilters();
  renderFeed();
  toast(key === 'office' ? '전체 회의 열었어 🏠' : `${p.label} ${n}건 열었어 ${p.icon}`);
}

function clearPart() {
  state.part = null;
  $$('#spots .spot').forEach((el) => el.classList.remove('on'));
  setBubble('핀 눌러서 파트 열어 봐요 ✨', '');
  updatePins();
  renderFilters();
  renderFeed();
}

function poke(c) {
  const p = PARTS[c.part];
  say(c, pick(p.lines), 2500);
  try {
    c.bodyEl.animate(
      [{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-7px) scale(1.08)' }, { transform: 'translateY(0) scale(1)' }],
      { duration: 430, easing: 'cubic-bezier(.3,1.4,.5,1)' }
    );
  } catch (e) {}
  spotlight(p.char);
  toast(`${CHAR_NAME[c.id]} · ${p.icon} ${p.label}`);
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
  if (state.part) {
    const p = PARTS[state.part];
    if (p.cats && !p.cats.includes(it.cat)) return false;
  }
  if (state.cat !== 'all' && it.cat !== state.cat) return false;
  if (state.status !== 'all' && it.status !== state.status) return false;
  if (state.date !== 'all' && it.date !== state.date) return false;
  return true;
}

function itemHTML(it) {
  const t = TEAM[it.team] || TEAM.office;
  return `<article class="item${state.hot === it.id ? ' is-hot' : ''}" data-team="${it.team}" data-id="${it.id}">
    <div class="who">${ART[t.char]}</div>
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

  if (state.part) {
    const p = PARTS[state.part];
    const n = partItems(state.part).filter(pass).length;
    html += `<div class="filter-note">${p.icon} <b>${p.label}</b> · ${n}건 보고 있어
      <button class="tagx" id="clearPart">전체 보기 ✕</button></div>`;
  }

  const showMemos = !state.part && state.cat === 'all' && state.status === 'all' && state.date === 'all' && memos.length;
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
  renderHeader(); renderBabyBadge(); renderOfficeCounts(); renderStatus(); renderFilters(); renderFeed(); updatePins(); renderParcels();
}

/* ---------------- 날씨 · 미세먼지 (대구 북구 관음동) ---------------- */
const WX_LAT = 35.948;
const WX_LON = 128.544;

const WX_MARK = {
  0: ['☀️', '맑음'], 1: ['🌤️', '대체로 맑음'], 2: ['⛅', '구름 조금'], 3: ['☁️', '흐림'],
  45: ['🌫️', '안개'], 48: ['🌫️', '안개'],
  51: ['🌦️', '이슬비'], 53: ['🌦️', '이슬비'], 55: ['🌦️', '이슬비'],
  56: ['🌧️', '어는 비'], 57: ['🌧️', '어는 비'],
  61: ['🌧️', '비'], 63: ['🌧️', '비'], 65: ['🌧️', '비'],
  66: ['🌧️', '어는 비'], 67: ['🌧️', '어는 비'],
  71: ['🌨️', '눈'], 73: ['🌨️', '눈'], 75: ['❄️', '눈'], 77: ['🌨️', '싸락눈'],
  80: ['🌦️', '소나기'], 81: ['🌦️', '소나기'], 82: ['⛈️', '강한 소나기'],
  85: ['🌨️', '눈 소나기'], 86: ['🌨️', '눈 소나기'],
  95: ['⛈️', '천둥번개'], 96: ['⛈️', '천둥번개'], 99: ['⛈️', '천둥번개'],
};
const WX_WET = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99];
const WX_SNOW = [71, 73, 75, 77, 85, 86];

/* 기본 화면 값 — 2026-12-04 14:31 KST 실측 스냅샷
   · weather 'Gwaneum-dong, Buk-gu, Daegu, South Korea' → Apple Weather (현재·체감·습도·바람·일출일몰·시간대별·날짜별)
   · air_quality → AirKorea 태전동 측정소(2.1km · 12-04 14:00 관측) PM10 33 / PM2.5 21
   기본값은 예약 갱신(매일 09:15·14:30·22:00)으로 최신화하고, ↻ 를 눌렀을 때만 Open-Meteo 실시간 값을 겹쳐 보여 준다.
   (자동 로드로 Open-Meteo가 AirKorea 실측 미세먼지를 덮어쓰지 않는다) */
const WX_BASE = {
  issuedLabel: '12/4 14:31',
  now: {
    time: '14:31', temp: 14, feels: 15, code: 0, cond: '맑음',
    low: 4, high: 14, humidity: 54, windDir: '북서', windKmh: 8,
    pop: 0, sunrise: '07:19', sunset: '17:11', uv: 1,
  },
  hourly: [
    { t: '17시', code: 2, temp: 11, pop: 0 },
    { t: '20시', code: 1, temp: 8, pop: 0 },
    { t: '23시', code: 0, temp: 6, pop: 0 },
    { t: '02시', code: 2, temp: 5, pop: 0 },
    { t: '05시', code: 2, temp: 5, pop: 0 },
  ],
  days: [
    { tag: '내일', md: '12/5', wd: '토', code: 61, low: 4, high: 12, pop: 96, note: '베이비&키즈페어 · 비 예보' },
    { tag: '', md: '12/6', wd: '일', code: 61, low: 11, high: 14, pop: 99 },
    { tag: '', md: '12/7', wd: '월', code: 61, low: 12, high: 14, pop: 92 },
    { tag: '', md: '12/8', wd: '화', code: 61, low: 11, high: 14, pop: 90 },
  ],
  air: {
    station: '태전동', distance: 2.1, atLabel: '12/4 14:00',
    pm10: 33, pm25: 21, g10: '보통', g25: '보통', g10_24: '보통', g25_24: '보통',
  },
};

const WX_ATTR_W = '<a href="https://developer.apple.com/weatherkit/data-source-attribution/" target="_blank" rel="noopener">&#xF8FF; Weather</a>';
const WX_ATTR_A = '<a href="https://www.airkorea.or.kr/" target="_blank" rel="noopener">AirKorea</a>';

function wxNum(v, suffix) {
  const n = Number(v);
  return v === null || v === undefined || v === '' || !isFinite(n) ? '–' : String(Math.round(n)) + (suffix || '');
}

function wxGrade(v, kind) {
  const n = Number(v);
  if (v === null || v === undefined || v === '' || !isFinite(n)) return { lvl: 0, label: '—' };
  const cut = kind === 'pm10' ? [30, 80, 150] : [15, 35, 75];
  const names = ['좋음', '보통', '나쁨', '매우나쁨'];
  const i = n <= cut[0] ? 0 : n <= cut[1] ? 1 : n <= cut[2] ? 2 : 3;
  return { lvl: i + 1, label: names[i] };
}

const WX_COMPASS = ['북', '북북동', '북동', '동북동', '동', '동남동', '남동', '남남동',
  '남', '남남서', '남서', '서남서', '서', '서북서', '북서', '북북서'];
function wxCompass(deg) {
  const n = Number(deg);
  if (!isFinite(n)) return '';
  return WX_COMPASS[Math.round((((n % 360) + 360) % 360) / 22.5) % 16];
}

/* 기본 스냅샷 사본 — 화면에 그릴 값 묶음 */
function wxBaseView() {
  return {
    live: false,
    issuedLabel: WX_BASE.issuedLabel,
    now: Object.assign({}, WX_BASE.now),
    hourly: WX_BASE.hourly.map((h) => Object.assign({}, h)),
    days: WX_BASE.days.map((d) => Object.assign({}, d)),
    air: Object.assign({}, WX_BASE.air),
  };
}

let wxView = wxBaseView();   /* 지금 화면에 그려진 값 */
let wxLive = null;           /* ↻ 로 받은 Open-Meteo 실시간 값 (있으면 기본값 위에 겹쳐 보여 줌) */
let wxBusy = false;

function wxHourHTML(h) {
  const mk = WX_MARK[h.code] || ['🌡️', '—'];
  const pop = Number(h.pop) >= 20 ? `<u>${Math.round(h.pop)}%</u>` : '';
  return `<span class="wx-hour" title="${esc(h.t)} ${esc(mk[1])} ${wxNum(h.temp, '°')}${pop ? ` · 강수 ${Math.round(h.pop)}%` : ''}">
    <i>${esc(h.t)}</i><b aria-hidden="true">${mk[0]}</b><em>${wxNum(h.temp, '°')}</em>${pop}
  </span>`;
}

function wxDayHTML(d) {
  const mk = WX_MARK[d.code] || ['🌡️', '—'];
  const wet = WX_WET.includes(d.code) || WX_SNOW.includes(d.code);
  const label = d.tag ? `${d.tag} ${d.md}` : `${d.md}(${d.wd})`;
  const popN = Number(d.pop) || 0;
  const pop = `<u${popN < 20 ? ' class="dim"' : ''}>${Math.round(popN)}%</u>`;
  return `<span class="wx-day${wet ? ' is-wet' : ''}" title="${esc(label)} ${esc(mk[1])} 최저 ${wxNum(d.low, '°')} 최고 ${wxNum(d.high, '°')}${Number(d.pop) ? ` · 강수 ${Math.round(d.pop)}%` : ''}">
    <i>${esc(label)}</i><b aria-hidden="true">${mk[0]}</b>
    <em>${wxNum(d.low, '°')}<span>/${wxNum(d.high, '°')}</span></em>${pop}
  </span>`;
}

function wxChipPaint(sel, value, grade, title) {
  const el = $(sel);
  if (!el) return;
  const ok = value !== null && value !== undefined && value !== '' && isFinite(Number(value));
  el.dataset.grade = ok ? String(grade.lvl) : '0';
  el.querySelector('b').textContent = ok ? String(Math.round(Number(value))) : '–';
  el.querySelector('span').textContent = grade.label;
  el.title = ok ? `${title} · ${Math.round(Number(value))} ㎍/㎥` : '측정값 없음';
}

function wxTipText(vm) {
  const n = vm.now;
  const worst = Math.max(wxGrade(vm.air.pm10, 'pm10').lvl || 0, wxGrade(vm.air.pm25, 'pm25').lvl || 0);
  const code = Number(n.code);
  const bits = [];
  if (worst >= 4) bits.push('😷 공기가 매우 나빠요 · 실내에서 쉬어요');
  else if (worst === 3) bits.push('😷 공기가 나빠요 · 마스크 챙기고 짧게 다녀와요');

  if (WX_SNOW.includes(code)) bits.push('❄️ 눈이 와요 · 길 미끄럼 조심');
  else if (WX_WET.includes(code)) bits.push('☔ 비 와요 · 우산 챙겨요');
  else if (Number(n.temp) <= 3) bits.push('🧣 쌀쌀해요 · 따뜻하게 입어요');
  else if (Number(n.temp) >= 28) bits.push('🥤 더워요 · 한낮 외출은 피해요');
  else if (worst < 3) bits.push('🌿 산책하기 좋은 날씨예요');

  const t = vm.days[0];
  if (t) {
    const ti = (WX_MARK[t.code] || [''])[0];
    bits.push(`${t.tag || t.md} ${ti} ${wxNum(t.low, '°')}~${wxNum(t.high, '°')}`);
  }
  const rain = vm.days.filter((d) => Number(d.pop) >= 60).sort((a, b) => Number(b.pop) - Number(a.pop))[0];
  if (rain) bits.push(`${rain.md}${rain.note ? ' ' + rain.note : ''} 비 ${Math.round(rain.pop)}% · 우산 챙겨요`);
  return bits.join(' · ');
}

function wxPaint(vm) {
  const w = $('#wx');
  if (!w || !vm) return;
  wxView = vm;
  const n = vm.now;
  const mk = WX_MARK[n.code] || ['🌡️', '—'];

  $('#wxIcon').textContent = mk[0];
  $('#wxTemp').textContent = wxNum(n.temp, '°');
  $('#wxCond').textContent = n.cond || mk[1];
  $('#wxLow').textContent = wxNum(n.low, '°');
  $('#wxHigh').textContent = wxNum(n.high, '°');
  const hl = $('.wx-hl');
  if (hl) hl.title = `오늘 최저 ${wxNum(n.low, '°')} · 최고 ${wxNum(n.high, '°')}`;

  $('#wxFeel').textContent = wxNum(n.feels, '°');
  $('#wxHum').textContent = wxNum(n.humidity, '%');
  $('#wxWind').textContent = n.windDir ? `${n.windDir} ${wxNum(n.windKmh, '')}`.trim() : wxNum(n.windKmh, '');
  $('#wxPop').textContent = wxNum(n.pop, '%');
  $('#wxSunrise').textContent = n.sunrise || '–';
  $('#wxSunset').textContent = n.sunset || '–';

  const timeEl = $('#wxTime');
  const tLabel = vm.live ? `${n.time || ''} 지금`.trim() : `${String(vm.issuedLabel || '').slice(-5)} 기준`;
  timeEl.textContent = tLabel;
  timeEl.title = vm.live ? 'Open-Meteo 방금 값' : `Apple Weather · AirKorea ${vm.issuedLabel} 기준`;
  const badge = $('#wxBadge');
  if (badge) {
    badge.textContent = vm.live ? '실시간' : 'Apple · AirKorea';
    badge.title = vm.live ? 'Open-Meteo 실시간 값 (미세먼지는 AirKorea 태전동)' : 'Apple Weather · AirKorea 기준값';
  }
  w.dataset.src = vm.live ? 'live' : 'base';

  $('#wxHours').innerHTML = vm.hourly.map(wxHourHTML).join('');
  $('#wxDays').innerHTML = vm.days.map(wxDayHTML).join('');

  const g10 = wxGrade(vm.air.pm10, 'pm10');
  const g25 = wxGrade(vm.air.pm25, 'pm25');
  wxChipPaint('#wxPm10', vm.air.pm10, g10, `미세먼지 PM10 · 24시간 ${vm.air.g10_24 || '—'}`);
  wxChipPaint('#wxPm25', vm.air.pm25, g25, `초미세먼지 PM2.5 · 24시간 ${vm.air.g25_24 || '—'}`);

  const st = $('#wxStation');
  if (st) {
    st.textContent = `${vm.air.station} 측정소 ${Number(vm.air.distance).toFixed(2)}km · ${vm.air.atLabel} 관측 · 24시간 PM10 ${vm.air.g10_24 || '—'} / PM2.5 ${vm.air.g25_24 || '—'}`;
  }

  $('#wxTip').textContent = wxTipText(vm);

  const src = $('#wxSrc');
  if (src) {
    src.innerHTML = vm.live
      ? `기온·습도·바람 Open-Meteo 방금 값 · 시간대별 ${WX_ATTR_W} · 미세먼지 ${WX_ATTR_A} 태전동`
      : `기본값 · 하루 3회 자동 갱신 · ${WX_ATTR_W} · ${WX_ATTR_A}`;
  }
  const back = $('#wxBack');
  if (back) back.hidden = !vm.live;
}

async function wxJson(url) {
  const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctl ? setTimeout(() => ctl.abort(), 7000) : null;
  try {
    const res = await fetch(url, { cache: 'no-store', signal: ctl ? ctl.signal : undefined });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/* ↻ 를 눌렀을 때만 Open-Meteo 실시간 값을 받아 기본값 위에 겹친다.
   미세먼지·시간대별·날짜별은 기본값(AirKorea·Apple Weather) 그대로 둔다. */
async function wxLoadLive(interactive) {
  const w = $('#wx');
  if (!w || wxBusy) return;
  wxBusy = true;
  w.classList.add('is-loading');
  const hour = new Date(Date.now() + 9 * 3600 * 1000).getUTCHours(); /* KST 시각 */
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${WX_LAT}&longitude=${WX_LON}` +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m' +
    '&hourly=precipitation_probability&forecast_days=1&timezone=Asia%2FSeoul';
  try {
    const res = await wxJson(url);
    const cur = res.current || {};
    const pops = (res.hourly && res.hourly.precipitation_probability) || [];
    const pop = pops[hour] !== undefined && pops[hour] !== null ? pops[hour] : wxView.now.pop;

    const vm = wxBaseView();
    vm.live = true;
    vm.now = Object.assign({}, vm.now, {
      time: (cur.time || '').slice(11, 16) || nowLabel().split(' ')[1],
      temp: cur.temperature_2m !== undefined ? cur.temperature_2m : vm.now.temp,
      feels: cur.apparent_temperature !== undefined ? cur.apparent_temperature : vm.now.feels,
      code: cur.weather_code !== undefined ? cur.weather_code : vm.now.code,
      humidity: cur.relative_humidity_2m !== undefined ? cur.relative_humidity_2m : vm.now.humidity,
      windDir: wxCompass(cur.wind_direction_10m) || vm.now.windDir,
      windKmh: cur.wind_speed_10m !== undefined ? cur.wind_speed_10m : vm.now.windKmh,
      pop: pop,
    });
    vm.now.cond = (WX_MARK[vm.now.code] || ['', vm.now.cond])[1];
    wxLive = vm;
    wxPaint(vm);
    if (interactive) toast('Open-Meteo 지금 값으로 보여 줄게 ↻');
  } catch (e) {
    if (interactive) toast('실시간 값을 못 받았어 · 기본값 그대로 둘게');
  } finally {
    wxBusy = false;
    w.classList.remove('is-loading');
  }
}

function wxRevertBase() {
  wxLive = null;
  wxPaint(wxBaseView());
}

/* 접힘(기본) / 펼침 토글 */
function wxSetOpen(open) {
  const w = $('#wx');
  const detail = $('#wxDetail');
  const btn = $('#wxToggle');
  const sum = $('#wxSum');
  if (!w || !detail) return;
  const on = !!open;
  w.dataset.open = on ? '1' : '0';
  detail.hidden = !on;
  if (btn) {
    btn.innerHTML = on ? '접기<i aria-hidden="true">▴</i>' : '자세히<i aria-hidden="true">▾</i>';
    btn.setAttribute('aria-expanded', String(on));
    btn.setAttribute('aria-label', on ? '날씨 자세히 접기' : '날씨 자세히 펼치기');
  }
  if (sum) {
    sum.setAttribute('aria-expanded', String(on));
    sum.setAttribute('aria-label', on ? '날씨 자세히 접기' : '날씨 자세히 펼치기');
  }
}

function wxIsOpen() {
  const w = $('#wx');
  return !!w && w.dataset.open === '1';
}

/* 예약 갱신(09:15·14:30·22:00) 슬롯이 바뀌면 실시간 값을 기본값으로 되돌린다 */
function wxSlotKey(d = new Date()) {
  const h = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', hour: '2-digit', hour12: false }).format(d));
  return `${seoulToday(d).y}-${seoulToday(d).m}-${seoulToday(d).d}-${h >= 22 ? 22 : h >= 14 ? 14 : h >= 9 ? 9 : 0}`;
}

function wxInit() {
  if (!$('#wx')) return;
  wxSetOpen(false);
  wxPaint(wxBaseView());
  let slot = wxSlotKey();
  setInterval(() => {
    if (document.hidden) return;
    const s = wxSlotKey();
    if (s !== slot) { slot = s; if (wxLive) wxRevertBase(); }
  }, 60000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || !$('#wx')) return;
    slot = wxSlotKey();
    wxPaint(wxLive || wxBaseView());
  });
}

/* 다음 예약 — 대기·일정 중 날짜/시간이 가까운 순 */
function nextUp(n = 5) {
  const t = seoulToday();
  const todayKey = `${t.y}-${String(t.m).padStart(2, '0')}-${String(t.d).padStart(2, '0')}`;
  const tkey = (i) => `${i.date} ${/^\d{1,2}:\d{2}$/.test(i.time) ? i.time.padStart(5, '0') : '99:99'}`;
  return DATA.items
    .filter((i) => (i.status === 'wait' || i.status === 'plan') && i.date >= todayKey)
    .sort((a, b) => tkey(a).localeCompare(tkey(b)))
    .slice(0, n);
}

/* ---------------- 요약 시트 ---------------- */
function openSummary() {
  const c = counts();
  const next = nextUp(5);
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
  const next = nextUp(1)[0];
  const filt = state.part ? ` (${PARTS[state.part].label}만)` : '';
  const b = babyProgress();
  const nextTxt = next ? `${next.day.replace(' · 오늘', '')} ${next.time} ${next.title}` : '비어 있어';
  return `퐁이, 퐁이 오피스 현황 정리해서 알려줘${filt}. 지금 실행중 ${c.doing}건 · 예약대기 ${c.wait}건 · 12월 일정 ${c.plan}건 · 완료 ${c.done}건이고, 다음은 ${nextTxt}이야. 임신은 ${b.weeks}주 ${b.days}일(예정일 2027-02-26, ${b.dday > 0 ? 'D-' + b.dday : 'D-DAY'})이고, 맘큐는 매일 09:05 출석 중이야.`;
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

/* ---------------- 💾 백업 · 불러오기 (연두 노트) ----------------
   출산 준비물 · 출산 혜택(체크리스트)과 축하 선물 기록을 파일 하나로 저장·복원.
   같은 주소(dyeon2.github.io)라 저장소(localStorage)를 그대로 읽고 씁니다. */
const CK_KEY = 'pong-checklist-v1';
const GT_KEY = 'pong-gifts-v1';
const BK_KEY = 'pong-backup-last';
let bkPending = null;

function readLS(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
}
function readCk() {
  const c = readLS(CK_KEY);
  return c && typeof c === 'object' && !Array.isArray(c) ? c : null;
}
function ckCounts(c) {
  if (!c) return { marks: 0, custom: 0 };
  const marks = Object.keys(c.s || {}).length + Object.keys(c.b || {}).length;
  const custom = (Array.isArray(c.cS) ? c.cS.length : 0) + (Array.isArray(c.cB) ? c.cB.length : 0);
  return { marks, custom };
}
function giftItems() {
  const g = readLS(GT_KEY);
  const arr = Array.isArray(g) ? g : (g && Array.isArray(g.items) ? g.items : []);
  return arr.filter((x) => x && typeof x === 'object' && x.id);
}
function giftSig(g) {
  return (String(g.from || '') + '|' + String(g.gift || '') + '|' + String(g.date || ''))
    .replace(/\s+/g, '').toLowerCase();
}
function isoDay() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function lastBackupText() {
  let at = '';
  try { at = localStorage.getItem(BK_KEY) || ''; } catch (e) { at = ''; }
  const d = at ? new Date(at) : null;
  if (!d || isNaN(d.getTime())) return '마지막 백업: 아직 없어요';
  const p = (n) => String(n).padStart(2, '0');
  return `마지막 백업: ${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}. ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function bkMark() {
  try { localStorage.setItem(BK_KEY, new Date().toISOString()); } catch (e) {}
}
function bkSnapshot() {
  const ck = readCk();
  return {
    app: 'pong-office',
    kind: 'backup',
    v: 1,
    exportedAt: new Date().toISOString(),
    checklist: ck ? { v: 2, s: ck.s || {}, b: ck.b || {}, cS: Array.isArray(ck.cS) ? ck.cS : [], cB: Array.isArray(ck.cB) ? ck.cB : [] } : null,
    gifts: giftItems().map((g) => ({
      id: String(g.id), from: g.from || '', gift: g.gift || '', date: g.date || '',
      memo: g.memo || '', done: !!g.done, at: Number(g.at) || 0
    }))
  };
}
function isIOS() {
  const ua = navigator.userAgent || '';
  return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1);
}
function bkDownload(text, name) {
  try {
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    bkMark();
    toast('백업 파일을 저장했어 💾');
    openBackup();
  } catch (e) { toast('백업 파일을 만들지 못했어'); }
}
function bkSave() {
  const text = JSON.stringify(bkSnapshot(), null, 2);
  const name = `pong-backup-${isoDay()}.json`;
  const blob = new Blob([text], { type: 'application/json' });
  /* 아이폰은 홈 화면 앱에서도 공유 시트가 가장 확실해요 */
  let file = null;
  try { file = new File([blob], name, { type: 'application/json' }); } catch (e) { file = null; }
  let canShareFile = false;
  if (file && navigator.canShare) {
    try { canShareFile = navigator.canShare({ files: [file] }); } catch (e) { canShareFile = false; }
  }
  if (isIOS() && canShareFile) {
    navigator.share({ files: [file], title: name }).then(() => {
      bkMark();
      toast('백업 파일을 내보냈어 💾');
      openBackup();
    }).catch((err) => {
      if (err && err.name === 'AbortError') return;
      bkDownload(text, name);
    });
    return;
  }
  bkDownload(text, name);
}
function bkMainHTML() {
  const c = ckCounts(readCk());
  const gN = giftItems().length;
  return `
    <p class="bdesc">연두 노트(<b>출산 준비물 · 출산 혜택 · 축하 선물</b>) 기록을 <b>파일 하나</b>로 저장해 둬요.<br>폰을 바꾸거나 기록이 사라져도 이 파일로 되살릴 수 있어요.</p>
    <div class="bstat">
      <div><b>${c.marks}</b><span>체크·메모</span></div>
      <div><b>${c.custom}</b><span>추가한 품목</span></div>
      <div><b>${gN}</b><span>축하 선물</span></div>
    </div>
    <p class="bwhen">${lastBackupText()}</p>
    <div class="bbtns">
      <button class="bmain" id="bkSave" type="button">백업 저장 (JSON)</button>
      <button class="bghost" id="bkLoad" type="button">백업 불러오기</button>
    </div>
    <input type="file" id="bkFile" accept=".json,application/json" hidden>
    <p class="bfoot">기록은 이 폰(브라우저)에만 저장돼요 · 가계부는 퐁이 가계부의 백업을 따로 써 주세요</p>
  `;
}
function openBackup() {
  bkPending = null;
  $('#bkTitle').textContent = '💾 연두 노트 백업';
  $('#bkBody').innerHTML = bkMainHTML();
  $('#bkSheet').hidden = false;
}
function closeBackup() {
  $('#bkSheet').hidden = true;
  bkPending = null;
}
function bkPickState(parsed) {
  const c = parsed.checklist || parsed.state || (parsed.data && parsed.data.checklist) || parsed;
  if (!c || typeof c !== 'object' || Array.isArray(c)) return null;
  const has = (c.s && typeof c.s === 'object') || (c.b && typeof c.b === 'object')
    || Array.isArray(c.cS) || Array.isArray(c.cB);
  if (!has) return null;
  return {
    s: (c.s && typeof c.s === 'object') ? c.s : {},
    b: (c.b && typeof c.b === 'object') ? c.b : {},
    cS: Array.isArray(c.cS) ? c.cS.filter((x) => x && x.id) : [],
    cB: Array.isArray(c.cB) ? c.cB.filter((x) => x && x.id) : []
  };
}
function bkHandleFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    let parsed = null;
    try { parsed = JSON.parse(String(reader.result || '')); } catch (e) { parsed = null; }
    if (!parsed || typeof parsed !== 'object') { toast('백업 파일(JSON)을 읽지 못했어'); return; }
    const ck = bkPickState(parsed);
    const giftSrc = Array.isArray(parsed) ? parsed : (parsed.gifts || (parsed.data && parsed.data.gifts) || null);
    const hasGiftSection = Array.isArray(giftSrc);
    const gifts = (hasGiftSection ? giftSrc : []).filter((g) => g && typeof g === 'object' && g.id);
    if (!ck && !gifts.length) { toast('백업 파일에서 기록을 찾지 못했어'); return; }
    bkPending = { ck, gifts, hasGiftSection };
    const marks = ck ? Object.keys(ck.s).length + Object.keys(ck.b).length : 0;
    const custom = ck ? ck.cS.length + ck.cB.length : 0;
    const when = parsed.exportedAt ? new Date(String(parsed.exportedAt)) : null;
    const whenTxt = (when && !isNaN(when.getTime()))
      ? `${when.getFullYear()}. ${when.getMonth() + 1}. ${when.getDate()}.에 저장한 파일` : '';
    const bits = [];
    if (marks) bits.push(`체크·메모 <b>${marks}개</b>`);
    if (custom) bits.push(`추가한 품목 <b>${custom}개</b>`);
    if (gifts.length) bits.push(`축하 선물 <b>${gifts.length}건</b>`);
    $('#bkTitle').textContent = '백업 파일을 찾았어요';
    $('#bkBody').innerHTML = `
      <p class="bdesc">${whenTxt ? whenTxt + '<br>' : ''}${bits.join(' · ')}</p>
      <div class="bwhat"><b>지금 기록에 더하기</b> — 있는 건 그대로 두고 없는 것만 채워요.<br><b>백업으로 바꾸기</b> — 지금 기록을 지우고 백업 내용으로 다시 채워요.</div>
      <div class="bbtns" style="margin-top:12px">
        <button class="bmain" id="bkMerge" type="button">지금 기록에 더하기</button>
        <button class="bghost" id="bkReplace" type="button">백업으로 바꾸기</button>
        <button class="blink" id="bkCancel" type="button">취소</button>
      </div>
    `;
    $('#bkMerge').addEventListener('click', () => bkApply('merge'));
    $('#bkReplace').addEventListener('click', () => bkApply('replace'));
    $('#bkCancel').addEventListener('click', openBackup);
  };
  reader.onerror = () => toast('파일을 읽지 못했어');
  reader.readAsText(file);
}
function bkApply(mode) {
  const p = bkPending;
  if (!p) { openBackup(); return; }
  const cur = readCk() || {};
  const base = {
    v: 2,
    tab: (cur.tab === 'benefit' || cur.tab === 'gift') ? cur.tab : 'stock',
    s: Object.assign({}, cur.s || {}),
    b: Object.assign({}, cur.b || {}),
    cS: Array.isArray(cur.cS) ? cur.cS.slice() : [],
    cB: Array.isArray(cur.cB) ? cur.cB.slice() : []
  };
  let added = 0;
  if (p.ck) {
    if (mode === 'replace') {
      base.s = Object.assign({}, p.ck.s);
      base.b = Object.assign({}, p.ck.b);
      base.cS = p.ck.cS.slice();
      base.cB = p.ck.cB.slice();
    } else {
      Object.keys(p.ck.s).forEach((k) => { if (!base.s[k]) { base.s[k] = p.ck.s[k]; added++; } });
      Object.keys(p.ck.b).forEach((k) => { if (!base.b[k]) { base.b[k] = p.ck.b[k]; added++; } });
      p.ck.cS.forEach((c) => { if (!base.cS.some((x) => x && x.id === c.id)) { base.cS.push(c); added++; } });
      p.ck.cB.forEach((c) => { if (!base.cB.some((x) => x && x.id === c.id)) { base.cB.push(c); added++; } });
    }
  }
  let outGifts = giftItems().slice();
  if (mode === 'replace') {
    if (p.hasGiftSection) outGifts = p.gifts.slice();
  } else {
    p.gifts.forEach((g) => {
      if (outGifts.some((x) => String(x.id) === String(g.id) || giftSig(x) === giftSig(g))) return;
      outGifts.push(g); added++;
    });
  }
  try {
    localStorage.setItem(CK_KEY, JSON.stringify(base));
    localStorage.setItem(GT_KEY, JSON.stringify({ v: 1, items: outGifts }));
  } catch (e) {
    toast('저장 공간이 부족해 되돌리지 못했어');
    return;
  }
  closeBackup();
  toast(mode === 'replace' ? '백업으로 되돌렸어 · 연두 노트를 새로 열어 봐' : `기록 ${added}개를 더했어 · 연두 노트를 새로 열어 봐`);
}
function bindBackup() {
  const sheet = $('#bkSheet');
  if (!sheet) return;
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet || e.target.closest('#bkClose')) { closeBackup(); return; }
    if (e.target.closest('#bkSave')) { bkSave(); return; }
    if (e.target.closest('#bkLoad')) { const f = $('#bkFile'); if (f) f.click(); }
  });
  sheet.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'bkFile') {
      const f = e.target.files && e.target.files[0];
      e.target.value = '';
      bkHandleFile(f);
    }
  });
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
  $('#pins').addEventListener('click', (e) => {
    const btn = e.target.closest('.pin');
    if (!btn) return;
    focusPart(btn.dataset.part);
  });

  $('#btnCall').addEventListener('click', (e) => { e.stopPropagation(); focusPart('office'); });

  $('#filters').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state[chip.dataset.fkey] = chip.dataset.val;
    state.part = null;
    $$('#spots .spot').forEach((el) => el.classList.remove('on'));
    setBubble('핀 눌러서 파트 열어 봐요 ✨', '');
    updatePins();
    renderFilters(); renderFeed();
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
    if (e.target.closest('#clearPart')) clearPart();
  });

  const wxBtn = $('#wxRefresh');
  if (wxBtn) wxBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); wxLoadLive(true); });
  const wxToggle = $('#wxToggle');
  if (wxToggle) wxToggle.addEventListener('click', (e) => { e.preventDefault(); wxSetOpen(!wxIsOpen()); });
  const wxSum = $('#wxSum');
  if (wxSum) {
    wxSum.addEventListener('click', () => wxSetOpen(!wxIsOpen()));
    wxSum.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); wxSetOpen(!wxIsOpen()); }
    });
  }
  const wxBack = $('#wxBack');
  if (wxBack) wxBack.addEventListener('click', (e) => { e.preventDefault(); wxRevertBase(); toast('Apple Weather · AirKorea 기준으로 돌아왔어'); });

  $('#btnRefresh').addEventListener('click', refresh);
  document.addEventListener('click', (e) => { if (e.target.closest('#btnRefresh2')) refresh(e); });

  $('#btnSummary').addEventListener('click', openSummary);
  const bkBtn = $('#btnBackup');
  if (bkBtn) bkBtn.addEventListener('click', openBackup);
  bindBackup();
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

  $$('.tab[data-go]').forEach((tab) => tab.addEventListener('click', () => openView(tab.dataset.go)));

  $$('.bnav').forEach((b) => b.addEventListener('click', () => {
    const go = b.dataset.go;
    if (go === 'office' || go === 'parcel') { openView(go); return; }
    openView('feed');
    state.part = null; state.cat = 'gift'; state.status = 'all'; state.date = 'all';
    $$('#spots .spot').forEach((el) => el.classList.remove('on'));
    setBubble('핀 눌러서 파트 열어 봐요 ✨', '');
    updatePins(); renderFilters(); renderFeed();
    $('#feed').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));

  /* 처음엔 인사만, 회의는 살짝 뒤에 */
  setTimeout(() => say(CH[0], '어서 와!', 2200), 1200);
  setTimeout(() => { if (!document.hidden && !gathering) gather(); }, 3200);
}

/* 화면 전환: office(지도) · feed(현황) · parcel(올 택배) */
function openView(which) {
  const v = which === 'feed' || which === 'parcel' ? which : 'office';
  const parcel = $('#parcel');
  const onParcel = v === 'parcel';
  document.body.classList.toggle('view-parcel', onParcel);
  if (parcel) parcel.hidden = !onParcel;
  setTab(v);
  if (onParcel) {
    renderParcels();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    const el = v === 'feed' ? $('#feed') : $('#office');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function setTab(which) {
  $$('.tab[data-go]').forEach((t) => {
    const on = t.dataset.go === which;
    t.classList.toggle('is-on', on);
    t.setAttribute('aria-selected', String(on));
  });
  $$('.bnav').forEach((b) => {
    const go = b.dataset.go;
    const on = go === which || (which === 'feed' && go === 'gift');
    b.classList.toggle('is-on', on);
  });
}

function refresh(e) {
  if (e) e.preventDefault();
  DATA.updated = new Date().toISOString();
  renderAll();
  wxPaint(wxLive || wxBaseView());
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
  wxInit();
  startBabyClock();
  if (location.hash === '#parcel') openView('parcel');
  if (location.hash === '#backup') openBackup();

  /* PWA: 서비스 워커 */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}

document.addEventListener('DOMContentLoaded', init);
