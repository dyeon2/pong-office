/* 퐁이 출산 준비 노트 — 체크·메모·가격은 이 폰(localStorage)에만 저장 */
(function () {
  'use strict';

  var LS_KEY = 'pong-checklist-v1';
  var GIFT_KEY = 'pong-gifts-v1'; /* 축하 선물 기록은 이 키에만 (공개 저장소 코드에는 넣지 않음) */
  var BK_KEY = 'pong-backup-last'; /* 마지막 백업 시각만 (이 폰에만) */

  /* ---------------- 기본 데이터 ---------------- */

  var GROUPS = [
    { id: 'clothes', label: '아기 옷 · 싸개',        sub: '배냇저고리부터 손수건까지',        chip: '👕 옷·싸개' },
    { id: 'feed',    label: '수유용품',              sub: '젖병 · 분유 · 소독기',            chip: '🍼 수유용품' },
    { id: 'bath',    label: '목욕 · 스킨케어',       sub: '욕조 · 바스 · 비판텐',            chip: '🛁 목욕' },
    { id: 'bed',     label: '침구 · 이동용품',       sub: '침대 · 카시트 · 유모차',          chip: '🛏️ 침구·이동' },
    { id: 'home',    label: '기타 가구 · 소모품',    sub: '체온계 · 소모품 · 고민템',        chip: '🏠 기타' },
    { id: 'bag',     label: '출산가방 · 병원/조리원', sub: '병원용 · 조리원용 따로 싸기',     chip: '🎒 출산가방' }
  ];

  var STOCK = [
    /* ===== 👕 아기 옷 · 싸개 ===== */
    { id: 'cl1', g: 'clothes', name: '배냇저고리 2~3벌', ref: '가격 미정', est: 0,
      tip: '생각보다 많이 안 입혀요 · 선물로 한두 벌은 꼭 들어오니 최소로' },
    { id: 'cl2', g: 'clothes', name: '배냇슈트 3~4벌 (70사이즈)', ref: '가격 미정', est: 0,
      tip: '유니클로 배냇슈트 후기가 좋아요 · 처음엔 70사이즈로 세네 벌, 한두 달 뒤 80 바디슈트로' },
    { id: 'cl3', g: 'clothes', name: '모자 1 · 손싸개 2 · 양말 2', ref: '가격 미정', est: 0,
      tip: '모자는 1개면 충분하고 나머지는 2개씩' },
    { id: 'cl4', g: 'clothes', name: '속싸개 1개', ref: '가격 미정', est: 0,
      tip: '스와들업 있으면 많이 안 써요 · 천기저귀로 대체 가능, 병원에서 주는지 확인' },
    { id: 'cl5', g: 'clothes', name: '겉싸개 1개', ref: '가격 미정', est: 0,
      tip: '생각보다 많이 안 쓰지만 2월 출산이라 두꺼운 겨울용으로 · 병원에서 주는 곳도 있으니 확인' },
    { id: 'cl6', g: 'clothes', name: '스와들업 2~3개', ref: '가격 미정', est: 0,
      tip: '모로반사 심한 아기는 스와들업만 잘 해줘도 잘 자요 · 속싸개보다 입히기 편해요' },
    { id: 'cl7', g: 'clothes', name: '기저귀 (1단계)', ref: '가격 미정', est: 0,
      tip: '조리원에서 시켜도 상관없어요 · 보통 1단계는 적게 씁니다' },
    { id: 'cl8', g: 'clothes', name: '손수건 20~30장', ref: '0.7만~1.2만원', est: 6700,
      tip: '옷 선물에 끼어 있는 것 + 거즈사면 충분 · 아바드 20매 11,800 · 오즈맘 10p 6,700' },

    /* ===== 🍼 수유용품 ===== */
    { id: 'f1', g: 'feed', name: '120 젖병 4개', ref: '가격 미정', est: 0,
      tip: '국민템은 있지만 아기마다 달라서 일단 4개만 · 완모면 4개 넉넉, 완분이면 나중에 8개' },
    { id: 'f2', g: 'feed', name: '젖꼭지 (가장 작은 단계~1단계)', ref: '가격 미정', est: 0,
      tip: '브랜드마다 사이즈가 달라요 · 젖병과 같은 브랜드로 가장 작은 단계부터' },
    { id: 'f3', g: 'feed', name: '분유', ref: '가격 미정', est: 0,
      tip: '조리원에서 먹이던 브랜드로 맞추는 게 안전 · 스틱·액상도 있어요' },
    { id: 'f4', g: 'feed', name: '유산균 & 비타민', ref: '가격 미정', est: 0,
      tip: '출생 직후 병원에서 안내받은 제품으로 준비' },
    { id: 'f5', g: 'feed', name: '유축기', ref: '보건소 대여', est: 0,
      tip: '보통 보건소에서 대여해 줘요 · 조리원 퇴소일(소낭)에 맞춰 대여 신청' },
    { id: 'f6', g: 'feed', name: '모유저장팩', ref: '가격 미정', est: 0,
      tip: '모유량 보고 구매해도 안 늦어요 · 나중에 쿠팡으로 사도 됩니다' },
    { id: 'f7', g: 'feed', name: '수유쿠션 또는 수유시트', ref: '가격 미정', est: 0,
      tip: '모유수유면 쿠션, 분유면 시트가 편하다는 후기' },
    { id: 'f8', g: 'feed', name: '역류방지쿠션', ref: '가격 미정', est: 0,
      tip: '트림 못 할 때 눕혀놓으면 꿀템 · 나중에 이유식 먹일 때도 써요' },
    { id: 'f9', g: 'feed', name: '분유포트', ref: '가격 미정', est: 0,
      tip: '완분이면 반드시 필수 · 완모여도 가끔 분유 줄 때·이유식에 사용' },
    { id: 'f10', g: 'feed', name: '젖병소독기', ref: '14.7만~23.7만원', est: 147000,
      tip: '해님 미니 UV 147,000 · 4세대 플러스 237,000 · 세척+스팀건조기와 UV 중 선택' },
    { id: 'f11', g: 'feed', name: '세척솔 · 건조대 · 아기젖병세제', ref: '가격 미정', est: 0,
      tip: '기본으로 구비 · 축하박스에 유아세제가 들어오면 중복은 빼기' },

    /* ===== 🛁 목욕 · 스킨케어 ===== */
    { id: 'b1', g: 'bath', name: '아기 욕조', ref: '0.8만~1.7만원', est: 7560,
      tip: '슈너글+센스2024 조합이 가장 많이 쓰여요 · 말랑하니·소베맘 등받이형도 괜찮음 · 센스2030 7,560 · 리틀클라우드 17,360' },
    { id: 'b2', g: 'bath', name: '목욕타올', ref: '가격 미정', est: 0,
      tip: '천기저귀로 대체 가능하지만 타올이 흡수력·보온력 좋아요' },
    { id: 'b3', g: 'bath', name: '아기전용 바스', ref: '가격 미정', est: 0,
      tip: '올인원으로 나오는 제품으로' },
    { id: 'b4', g: 'bath', name: '수딩젤 + 크림', ref: '가격 미정', est: 0,
      tip: '수딩젤만 바르면 보습이 떨어져서 크림까지 세트로' },
    { id: 'b5', g: 'bath', name: '비판텐', ref: '가격 미정', est: 0,
      tip: '태열·발진에 발라줘야 해요 · 엄마도 사용 가능' },
    { id: 'b6', g: 'bath', name: '아기 비데', ref: '가격 미정', est: 0,
      tip: '엄마 손목 보호를 위해 구입 추천 · 욕실이 좁으면 수전형, 넓으면 설치형도 함께' },
    { id: 'b7', g: 'bath', name: '튼살크림', ref: '보유', est: 0, done: true, own: true,
      tip: '프라젠트라 벨리크림 Plus 50g 이미 있어요' },
    { id: 'b8', g: 'bath', name: '아기 립밤', ref: '주문 취소 · 환불', est: 0,
      tip: '에바비바 립앤칙밤(CJ대한통운 301258543473)은 12/4 배송사고로 주문 취소·환불됐어 · 다시 살지 정하면 알려줘' },

    /* ===== 🛏️ 침구 · 이동용품 ===== */
    { id: 'd1', g: 'bed', name: '아기 침대 (이동식)', ref: '9.5만~23.7만원', est: 94900,
      tip: '신생아~100일은 이동식 침대, 그 뒤 범퍼나 데이베드로 · 헬로디노 94,900 · 리안 드림콧 237,150' },
    { id: 'd2', g: 'bed', name: '방수패드 2~4장', ref: '가격 미정', est: 0,
      tip: '갈이대·침대·수유시트에 다 깔아야 해서 여유 있을수록 좋아요 · 기저귀 뗀 아기라도 계워내거나 이유식 때 유용' },
    { id: 'd3', g: 'bed', name: '매쉬 침대패드', ref: '가격 미정', est: 0,
      tip: '얇은 매쉬 소재 추천 · 어차피 위에 방수패드를 깔아야 해요' },
    { id: 'd4', g: 'bed', name: '아기 이불 / 블랭킷', ref: '가격 미정', est: 0,
      tip: '얇은 블랭킷이나 요루면처럼 가벼운 제품 추천 · 신생아 때는 이불 사용을 잘 안 해요(위험)' },
    { id: 'd5', g: 'bed', name: '두상베개', ref: '가격 미정', est: 0, opt: true,
      tip: '신생아 때는 크게 안 쓰는데 좀 크면 두상베개를 잘 써요 · 옆잠베개는 선택' },
    { id: 'd6', g: 'bed', name: '카시트', ref: '27.8만~37.6만원', est: 278100,
      tip: '퇴원 때부터 필수 · 바구니 카시트는 사용기간이 짧아 당근·대여도 · 순성 아크 회전형 278,100 · 폴레드 올에이지 360 376,200' },
    { id: 'd7', g: 'bed', name: '유모차 (디럭스+휴대용)', ref: '36.4만~47.8만원', est: 363800,
      tip: '바로 구매할 필요는 없어요 · 보통 디럭스+휴대용 조합 · 리안 네스트 363,800 · 리안 솔로 2025 478,000' },
    { id: 'd8', g: 'bed', name: '아기띠', ref: '가격 미정', est: 0,
      tip: '신생아 때부터 쓰려면 슬링이나 베이비뵨 강추 · 크면 힙시트 달린 아기띠로' },

    /* ===== 🏠 기타 가구 · 소모품 ===== */
    { id: 'h1', g: 'home', name: '체온계', ref: '7.9만~10.1만원', est: 78900,
      tip: '브라운 IRT6030 78,900 · IRT6525KO 101,370' },
    { id: 'h2', g: 'home', name: '온습도계', ref: '보유', est: 0, done: true, own: true,
      tip: '브루마 미니 온습도계 있어요' },
    { id: 'h3', g: 'home', name: '기저귀 갈이대', ref: '보유', est: 0, done: true, own: true,
      tip: '이것만 있다고 했던 그 품목 · 뒤집기 시작하면 위험해져 그 전까지 활용' },
    { id: 'h4', g: 'home', name: '손톱깎이 & 가위 세트', ref: '0.6만~1.3만원', est: 6500,
      tip: '마더케이 신생아 손톱가위 6,500 · 4종 세트 13,050' },
    { id: 'h5', g: 'home', name: '아기 면봉', ref: '가격 미정', est: 0,
      tip: '신생아용 얇은 면봉으로 넉넉하게' },
    { id: 'h6', g: 'home', name: '아기 물티슈', ref: '가격 미정', est: 0,
      tip: '손·입 닦는 용도까지 생각하면 넉넉하게' },
    { id: 'h7', g: 'home', name: '쪽쪽이', ref: '가격 미정', est: 0, opt: true,
      tip: '보통 30일 이후에 물리는 걸 추천 · 필수는 아니지만 꽤 유용' },
    { id: 'h8', g: 'home', name: '유아 세제 / 섬유유연제', ref: '가격 미정', est: 0,
      tip: '유연제는 보통 나중에 쓰는 느낌 · 축하박스 유아세제 1L와 겹칠 수 있어요' },
    { id: 'h9', g: 'home', name: '지퍼백', ref: '가격 미정', est: 0,
      tip: '굳이 항균 아니어도 됨 · 미리 세탁한 용품 보관용' },
    { id: 'h10', g: 'home', name: '천기저귀', ref: '가격 미정', est: 0,
      tip: '목욕타올이나 속싸개로 사용 가능 · 낱별로는 안 사요' },
    { id: 'h11', g: 'home', name: '콧물흡입기', ref: '가격 미정', est: 0,
      tip: '생각보다 많이 안 써요 · 신생아 때는 습도 조절+물+면봉으로 닦는 게 더 편함' },
    { id: 'h12', g: 'home', name: '모빌 · 초점책 · 딸랑이', ref: '가격 미정', est: 0,
      tip: '신생아 때는 초점책과 모빌 위주로' },
    { id: 'h13', g: 'home', name: '브레짜 (고민템)', ref: '가격 미정', est: 0, opt: true,
      tip: '이모님 최고인데 관리가 귀찮고 배앓이 가능성이 있어요' },
    { id: 'h14', g: 'home', name: '트립트랩 + 뉴본세트 (고민템)', ref: '가격 미정', est: 0, opt: true,
      tip: '가격은 사악한데 뉴본세트까지 사면 뽕 뽑는다고 해요 · 이유식 시작하며 의자를 살 거면 트립트랩·부가부·싸이벡스 비교 후 구매' },

    /* ===== 🎒 출산가방 · 병원/조리원 ===== */
    { id: 'g1', g: 'bag', name: '산모수첩 · 신분증', ref: '가격 미정', est: 0,
      tip: '입원 수속 때 바로 꺼내게 맨 위에' },
    { id: 'g2', g: 'bag', name: '휴대폰 · 충전기 · 멀티탭', ref: '가격 미정', est: 0,
      tip: '멀티탭 필수! 아이패드나 노트북도 챙기면 재밌어요' },
    { id: 'g3', g: 'bag', name: '영양제', ref: '가격 미정', est: 0,
      tip: '평소 먹던 철분제·유산균 그대로' },
    { id: 'g4', g: 'bag', name: '텀블러 · 빨대 · 일회용 수세미', ref: '가격 미정', est: 0,
      tip: '다이소에서 파는 일회용 수세미를 챙기면 좋아요' },
    { id: 'g5', g: 'bag', name: '맘스안심팬티 · 오버나이트 · 가위', ref: '가격 미정', est: 0,
      tip: '입는 오버나이트도 괜찮아요 · 안심팬티는 가위로 찢어야 해서 가위를 같이' },
    { id: 'g6', g: 'bag', name: '머리끈 · 집게핀', ref: '가격 미정', est: 0,
      tip: '집게 필수! 화장실 갈 때나 치마 잡을 때 유용' },
    { id: 'g7', g: 'bag', name: '압박스타킹 · 손목보호대', ref: '가격 미정', est: 0,
      tip: '출산 후 붓기·손목 부담에 챙겨요' },
    { id: 'g8', g: 'bag', name: '수유브라 · 수유나시 · 수유패드', ref: '가격 미정', est: 0,
      tip: '병원·조리원에서 바로 필요해요' },
    { id: 'g9', g: 'bag', name: '세안 · 샤워 · 기초', ref: '가격 미정', est: 0,
      tip: '가볍게 · 마스크팩과 립밤은 필수' },
    { id: 'g10', g: 'bag', name: '양말 · 레깅스 · 가디건 · 실내화', ref: '가격 미정', est: 0,
      tip: '발 편한 실내화까지 챙기면 좋아요' },
    { id: 'g11', g: 'bag', name: '마이비데', ref: '가격 미정', est: 0,
      tip: '생각보다 많이 안 써요' },
    { id: 'g12', g: 'bag', name: '조리원 · 병원 확인사항 메모', ref: '가격 미정', est: 0,
      tip: '조리원 입소 기념선물·젖병/세제 지참, 병원 아기용품·디펜스 안심패드, 시카케어밴드·흉터젤 판매 여부를 미리 확인' }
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
      tip: '예정일 40일 전(1월 중순)부터 신청할 수 있어요. 업체는 이레아이맘 3주로 예약해 뒀으니 1월 중순에 바우처만 신청하면 돼요.' },
    { id: 'ba6', s: 'after', name: '산후도우미 업체 예약 (이레아이맘)', amount: '3주 · 예약금 10만 원',
      sum: '이레아이맘 대구지점 · 3주 예약 완료 (2026-12-07, 예약금 10만 원)',
      where: '이레아이맘 대구지점',
      need: '',
      done: true,
      memo: '이레아이맘 3주, 예약금 10만 원',
      tip: '업체 예약과 정부지원 바우처는 따로예요. 바우처는 예정일 40일 전인 1월 중순에 복지로·보건소에서 신청해야 해요.' }
  ];

  var STAGES = [
    { id: 'pregnant', label: '임신 중 챙길 것', sub: '지금~출산 전', chip: '🤰 임신 중' },
    { id: 'after',    label: '출산 후 챙길 것', sub: '출생신고 즈음 신청', chip: '🍼 출산 후' }
  ];

  /* ---------------- 상태 ---------------- */

  var blank = { v: 2, tab: 'stock', s: {}, b: {}, cS: [], cB: [] };

  /* 예전 17개 품목(localStorage) → 새 6개 카테고리 품목으로 체크·가격·메모를 옮긴다 */
  var MIGRATE = {
    so1: 'h3', so2: 'h2', so3: 'b7',
    sn1: 'd1', sn2: 'd6', sn3: 'd7', sn4: 'f10', sn5: 'f9', sn6: 'd2',
    sm1: 'f1', sm2: 'cl8', sm3: 'h4', sm4: 'h1', sm5: 'b1',
    sl1: 'cl1', sl2: 'g8', sl3: 'g12'
  };
  var GMIGRATE = { own: 'home', now: 'bed', mid: 'home', late: 'bag' };

  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return JSON.parse(JSON.stringify(blank));
      var d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return JSON.parse(JSON.stringify(blank));

      var src = d.s && typeof d.s === 'object' ? d.s : {};
      var s = {};
      Object.keys(src).forEach(function (k) { s[k] = src[k]; });
      Object.keys(MIGRATE).forEach(function (oldId) {
        if (!s[oldId]) return;
        if (!s[MIGRATE[oldId]]) s[MIGRATE[oldId]] = s[oldId];
        delete s[oldId];
      });

      var cS = (Array.isArray(d.cS) ? d.cS : []).map(function (c) {
        var g = GMIGRATE[c.g] || c.g;
        var ok = GROUPS.some(function (x) { return x.id === g; });
        return { id: c.id, g: ok ? g : 'home', name: c.name, ref: c.ref, est: c.est, tip: c.tip };
      });

      return {
        v: 2,
        tab: (d.tab === 'benefit' || d.tab === 'gift' || d.tab === 'settings') ? d.tab : 'stock',
        s: s,
        b: d.b && typeof d.b === 'object' ? d.b : {},
        cS: cS,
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

  /* ---------------- 축하 선물 기록 (별도 키 · 이 폰에만) ---------------- */

  var gifts = loadGifts();

  function normGift(g) {
    if (!g || typeof g !== 'object' || !g.id) return null;
    return {
      id: String(g.id),
      from: String(g.from == null ? '' : g.from).slice(0, 20),
      gift: String(g.gift == null ? '' : g.gift).slice(0, 40),
      date: String(g.date == null ? '' : g.date),
      memo: String(g.memo == null ? '' : g.memo).slice(0, 80),
      done: !!g.done,
      at: Number(g.at) || 0
    };
  }

  function loadGifts() {
    try {
      var raw = localStorage.getItem(GIFT_KEY);
      if (!raw) return [];
      var d = JSON.parse(raw);
      var arr = Array.isArray(d) ? d : (d && Array.isArray(d.items) ? d.items : []);
      return arr.map(normGift).filter(function (g) { return !!g; });
    } catch (e) {
      return [];
    }
  }

  function saveGifts() {
    try { localStorage.setItem(GIFT_KEY, JSON.stringify({ v: 1, items: gifts })); } catch (e) {}
  }

  function todayISO() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  function fmtDate(iso) {
    var p = String(iso || '').split('-');
    if (p.length !== 3) return '날짜 미정';
    var y = p[0], m = Number(p[1]), d = Number(p[2]);
    if (!m || !d) return '날짜 미정';
    if (y === String(new Date().getFullYear())) return m + '월 ' + d + '일';
    return y + '. ' + m + '. ' + d + '.';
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
        own: !!it.own, opt: !!it.opt,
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
        done: typeof o.done === 'boolean' ? o.done : !!it.done,
        memo: typeof o.memo === 'string' ? o.memo : (it.memo || '')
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
  var filters = { stock: 'all', benefit: 'all', gift: 'all' };
  var openRow = { stock: null, benefit: null };
  var editingGift = null;

  function isTab(tab) { return tab === 'stock' || tab === 'benefit' || tab === 'gift' || tab === 'settings'; }

  function setTab(tab, skipHash) {
    if (!isTab(tab)) tab = 'stock';
    curTab = tab;
    state.tab = tab; save();
    ['stock', 'benefit', 'gift', 'settings'].forEach(function (t) {
      var on = t === tab;
      var v = $('view-' + t);
      v.hidden = !on;
      v.classList.toggle('is-on', on);
    });
    var btns = document.querySelectorAll('.tabbar .tb');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-tab') === tab;
      btns[i].classList.toggle('is-on', on);
      btns[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    if (!skipHash) {
      try { history.replaceState(null, '', '#' + tab); } catch (e) {}
    }
    if (tab === 'gift') renderGifts();
    if (tab === 'settings') paintVer();
    updateSub();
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
    var tags = '';
    if (it.own) {
      tags += '<i class="tag own">✅ ' + (it.ref === '배송중' ? '배송중' : '보유중') + '</i>';
      if (it.price) tags += '<i class="tag" data-role="price">' + esc(priceLine) + '</i>';
    } else {
      tags += '<i class="tag" data-role="price">' + esc(priceLine) + '</i>';
    }
    if (it.opt) tags += '<i class="tag opt">선택</i>';
    return '<div class="row' + (it.done ? ' done' : '') + (open ? ' open' : '') + '" data-id="' + it.id + '" data-ref="' + esc(it.ref || '가격 미정') + '">'
      + '<div class="row-main">'
      + '<button type="button" class="cbox" data-act="toggle" aria-pressed="' + (it.done ? 'true' : 'false') + '" aria-label="' + esc(it.name) + ' 준비 완료 표시"><span>✓</span></button>'
      + '<button type="button" class="row-txt" data-act="open">'
      + '<span class="row-name">' + esc(it.name) + '</span>'
      + '<span class="row-meta">' + tags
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

  /* ---------------- 탭 3 렌더 · 축하 선물 ---------------- */

  function giftsSorted() {
    return gifts.slice().sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return (b.at || 0) - (a.at || 0);
    });
  }

  function giftMatches(g, f) {
    if (f === 'todo') return !g.done;
    if (f === 'done') return g.done;
    return true;
  }

  function renderGiftChips(all, doneN, left) {
    var html = chip('all', '전체 ' + all.length, filters.gift === 'all');
    html += chip('todo', '답례 전 ' + left, filters.gift === 'todo');
    html += chip('done', '답례 완료 ' + doneN, filters.gift === 'done');
    $('giftChips').innerHTML = html;
  }

  function renderGifts() {
    var all = giftsSorted();
    var doneN = all.filter(function (g) { return g.done; }).length;
    var total = all.length;
    var left = total - doneN;
    var pct = total ? Math.round(doneN / total * 100) : 0;

    $('giftPct').textContent = pct + '%';
    $('giftTotal').textContent = total + '건';
    $('giftDone').textContent = doneN + '건';
    $('giftLeft').textContent = left + '건';
    $('giftBarFill').style.width = pct + '%';
    $('giftBar').setAttribute('aria-valuenow', String(pct));
    $('giftNote').textContent = !total
      ? '선물을 기록하면 답례 여부를 같이 챙겨요'
      : (left ? '답례·감사인사 남은 선물 ' + left + '건' : '받은 선물 모두 답례했어요 🎉');

    renderGiftChips(all, doneN, left);

    var rows = all.filter(function (g) { return giftMatches(g, filters.gift); });
    var html = '';
    if (!total) {
      html = '<div class="gempty"><span class="ge-ico">🎀</span>'
        + '<b>아직 기록한 선물이 없어요</b>'
        + '<p>지인들에게 받은 연두 축하 선물을 기록해 보세요 🎀</p></div>';
    } else if (!rows.length) {
      html = '<p class="empty">' + (filters.gift === 'todo'
        ? '답례 전 선물이 없어요 🎉 · 모두 답례했어요'
        : '아직 답례 완료로 표시한 선물이 없어요') + '</p>';
    } else {
      html = rows.map(giftCard).join('');
    }
    $('giftList').innerHTML = html;
    updateSub();
  }

  function giftCard(g) {
    if (editingGift === g.id) return giftEditForm(g);
    return '<div class="gcard' + (g.done ? ' is-done' : '') + '" data-id="' + esc(g.id) + '">'
      + '<div class="ghead">'
      + '<span class="gfrom">' + esc(g.from || '보낸 분 미입력') + '</span>'
      + '<span class="gdate">' + esc(fmtDate(g.date)) + '</span>'
      + '</div>'
      + '<div class="ggift">🎁 ' + esc(g.gift || '선물 미입력') + '</div>'
      + (g.memo ? '<p class="gmemo">' + esc(g.memo) + '</p>' : '')
      + '<div class="gfoot">'
      + '<button type="button" class="gtog" data-act="tog" aria-pressed="' + (g.done ? 'true' : 'false') + '"'
      + ' aria-label="' + esc(g.from) + ' ' + esc(g.gift) + ' 답례 완료 표시">'
      + (g.done ? '💌 답례 완료 ✓' : '💌 답례 완료') + '</button>'
      + '<div class="gtools">'
      + '<button type="button" class="gtool" data-act="edit">수정</button>'
      + '<button type="button" class="gtool del" data-act="del">삭제</button>'
      + '</div></div></div>';
  }

  function giftEditForm(g) {
    return '<form class="gcard gedit" data-id="' + esc(g.id) + '">'
      + '<label class="fld"><span>보낸 분</span>'
      + '<input type="text" name="from" maxlength="20" value="' + esc(g.from) + '" placeholder="예) 친구 · 언니 · 회사 동료" autocomplete="off"></label>'
      + '<label class="fld"><span>선물 품목</span>'
      + '<input type="text" name="gift" maxlength="40" value="' + esc(g.gift) + '" placeholder="예) 애착인형 · 아기옷" autocomplete="off"></label>'
      + '<label class="fld"><span>받은 날짜</span>'
      + '<input type="date" name="date" value="' + esc(g.date) + '"></label>'
      + '<label class="fld"><span>메모 (선택)</span>'
      + '<input type="text" name="memo" maxlength="80" value="' + esc(g.memo) + '" placeholder="사이즈 · 포장 · 감사인사 방식"></label>'
      + '<div class="addrow">'
      + '<button type="button" class="btn ghost" data-act="cancel">취소</button>'
      + '<button type="submit" class="btn">저장</button>'
      + '</div></form>';
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ---------------- 이벤트 ---------------- */

  document.querySelectorAll('.tabbar .tb').forEach(function (b) {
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
      var tagEl = row.querySelector('[data-role="price"]');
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
      var cur = benefitAll().filter(function (i) { return i.id === id; })[0];
      state.b[id] = state.b[id] || {};
      state.b[id].done = !(cur && cur.done);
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

  /* --- 탭 3 · 축하 선물 이벤트 --- */

  $('giftChips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    filters.gift = b.getAttribute('data-f');
    editingGift = null;
    renderGifts();
  });

  $('giftList').addEventListener('click', function (e) {
    var act = e.target.closest('[data-act]');
    if (!act) return;
    var a = act.getAttribute('data-act');
    var card = e.target.closest('[data-id]');
    if (!card) return;
    var id = card.getAttribute('data-id');
    var g = gifts.filter(function (x) { return x.id === id; })[0];
    if (!g) return;

    if (a === 'tog') {
      g.done = !g.done;
      saveGifts();
      renderGifts();
      toast(g.done ? '답례 완료로 표시했어요 💌' : '답례 전으로 되돌렸어요');
      return;
    }
    if (a === 'edit') {
      editingGift = id;
      renderGifts();
      var form = document.querySelector('#giftList form.gedit');
      if (form) {
        setTimeout(function () {
          form.scrollIntoView({ block: 'center', behavior: 'smooth' });
          var inp = form.querySelector('input[name="from"]');
          if (inp) inp.focus({ preventScroll: true });
        }, 80);
      }
      return;
    }
    if (a === 'cancel') {
      editingGift = null;
      renderGifts();
      return;
    }
    if (a === 'del') {
      var ok = window.confirm('"' + (g.gift || g.from || '이 선물') + '" 기록을 지울까요?');
      if (!ok) return;
      gifts = gifts.filter(function (x) { return x.id !== id; });
      if (editingGift === id) editingGift = null;
      saveGifts();
      renderGifts();
      toast('선물 기록을 지웠어요');
    }
  });

  $('giftList').addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.tagName !== 'FORM' || !form.classList.contains('gedit')) return;
    e.preventDefault();
    var id = form.getAttribute('data-id');
    var g = gifts.filter(function (x) { return x.id === id; })[0];
    if (!g) return;
    var from = form.querySelector('input[name="from"]').value.trim();
    var giftName = form.querySelector('input[name="gift"]').value.trim();
    if (!from) { toast('보낸 분을 적어 주세요'); return; }
    if (!giftName) { toast('선물 품목을 적어 주세요'); return; }
    g.from = from;
    g.gift = giftName;
    g.date = form.querySelector('input[name="date"]').value || g.date;
    g.memo = form.querySelector('input[name="memo"]').value.trim();
    editingGift = null;
    saveGifts();
    renderGifts();
    toast('수정했어요');
  });

  /* --- 품목 · 혜택 추가 --- */

  (function fillGroupSelect() {
    $('addGroup').innerHTML = GROUPS.map(function (g) {
      return '<option value="' + g.id + '"' + (g.id === 'clothes' ? ' selected' : '') + '>' + g.label + '</option>';
    }).join('');
  })();

  function showForm(which, on) {
    var map = {
      stock: ['stockForm', 'btnAddStock', 'addName'],
      benefit: ['benefitForm', 'btnAddBenefit', 'addBName'],
      gift: ['giftForm', 'btnAddGift', 'gFrom']
    }[which];
    var f = $(map[0]);
    var b = $(map[1]);
    f.hidden = !on;
    b.hidden = on;
    if (on) {
      var inp = $(map[2]);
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
  $('btnAddGift').addEventListener('click', function () {
    $('gDate').value = todayISO();
    showForm('gift', true);
  });
  $('btnAddGCancel').addEventListener('click', function () {
    $('giftForm').reset();
    $('gDate').value = todayISO();
    showForm('gift', false);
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

  $('giftForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var from = $('gFrom').value.trim();
    var giftName = $('gGift').value.trim();
    if (!from) { toast('보낸 분을 적어 주세요'); $('gFrom').focus(); return; }
    if (!giftName) { toast('선물 품목을 적어 주세요'); $('gGift').focus(); return; }
    gifts.push({
      id: 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      from: from,
      gift: giftName,
      date: $('gDate').value || todayISO(),
      memo: $('gMemo').value.trim(),
      done: false,
      at: Date.now()
    });
    saveGifts();
    $('giftForm').reset();
    $('gDate').value = todayISO();
    showForm('gift', false);
    filters.gift = 'all';
    editingGift = null;
    renderGifts();
    toast('"' + giftName + '" 기록했어요 🎀');
  });

  /* --- 초기화 --- */

  $('btnReset').addEventListener('click', function () {
    var ok = window.confirm('체크·메모·가격을 모두 처음 상태로 되돌릴까요?\n(추가한 품목도 지워져요 · 축하 선물 기록은 그대로 남아요)');
    if (!ok) return;
    var tab = curTab;
    state = JSON.parse(JSON.stringify(blank));
    state.tab = tab;
    save();
    filters = { stock: 'all', benefit: 'all', gift: 'all' };
    openRow = { stock: null, benefit: null };
    editingGift = null;
    renderStock();
    renderBenefit();
    updateSub();
    toast('처음 상태로 되돌렸어요');
  });

  /* ---------------- 부가 ---------------- */

  function updateSub() {
    if (curTab === 'settings') {
      $('subLine').textContent = '백업·설정 · 기록은 이 폰에만 저장돼요';
      return;
    }
    if (curTab === 'gift') {
      var doneN = gifts.filter(function (g) { return g.done; }).length;
      $('subLine').textContent = '받은 선물 ' + gifts.length + '건 · 답례 완료 ' + doneN + '건';
      return;
    }
    var items = stockAll();
    var done = items.filter(function (i) { return i.done; }).length;
    $('subLine').textContent = '연두 준비 ' + done + '/' + items.length + ' · 6개 카테고리 · 예정일 2027-02-26';
  }

  function paintVer() {
    var el = $('verLine');
    if (!el) return;
    el.innerHTML = '퐁이 연두 준비 노트 v1.5 · 품목 <b>' + stockAll().length + '</b>개 · 선물 <b>' + gifts.length + '</b>건';
  }

  /* ---------------- 백업 · 불러오기 (JSON) ---------------- */

  function backupName() {
    return 'pong-checklist-backup-' + todayISO() + '.json';
  }

  /* 체크리스트 상태(체크·가격·메모·추가 품목) + 축하 선물을 한 파일로 */
  function snapshot() {
    return {
      app: 'pong-checklist',
      kind: 'backup',
      v: 1,
      exportedAt: new Date().toISOString(),
      checklist: {
        v: 2,
        s: state.s,
        b: state.b,
        cS: state.cS,
        cB: state.cB
      },
      gifts: gifts.map(function (g) {
        return { id: g.id, from: g.from, gift: g.gift, date: g.date, memo: g.memo, done: !!g.done, at: g.at || 0 };
      })
    };
  }

  function markBackup() {
    try { localStorage.setItem(BK_KEY, new Date().toISOString()); } catch (e) {}
    paintBackupNote();
  }

  function paintBackupNote() {
    var el = $('bkNote');
    if (!el) return;
    var at = '';
    try { at = localStorage.getItem(BK_KEY) || ''; } catch (e) { at = ''; }
    var d = at ? new Date(at) : null;
    if (!d || isNaN(d.getTime())) { el.textContent = '마지막 백업: 아직 없어요'; return; }
    var hh = d.getHours(), mm = d.getMinutes();
    el.textContent = '마지막 백업: ' + d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '. '
      + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }

  function downloadBlob(blob, name) {
    try {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = name;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
      markBackup();
      toast('백업 파일을 저장했어요 💾');
    } catch (e) {
      toast('백업 파일을 만들지 못했어요');
    }
  }

  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent || '')
      || ((navigator.platform === 'MacIntel') && (navigator.maxTouchPoints || 0) > 1);
  }

  function saveBackup() {
    var text = JSON.stringify(snapshot(), null, 2);
    var name = backupName();
    var blob = new Blob([text], { type: 'application/json' });

    /* 아이폰은 홈 화면 앱에서도 저장 시트가 가장 확실해요 · 그 밖에는 파일로 바로 저장 */
    var file = null;
    try { file = new File([blob], name, { type: 'application/json' }); } catch (e) { file = null; }
    var canShareFile = false;
    if (file && navigator.canShare) {
      try { canShareFile = navigator.canShare({ files: [file] }); } catch (e) { canShareFile = false; }
    }
    if (isIOS() && canShareFile) {
      navigator.share({ files: [file], title: name }).then(function () {
        markBackup();
        toast('백업 파일을 내보냈어요 💾');
      }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        downloadBlob(blob, name);
      });
      return;
    }
    downloadBlob(blob, name);
  }

  /* ---------- 모달 ---------- */

  var modalResolve = null;

  function chooseModal(html) {
    return new Promise(function (resolve) {
      modalResolve = resolve;
      $('modalCard').innerHTML = html;
      $('modal').hidden = false;
      setTimeout(function () { $('modal').classList.add('on'); }, 10);
    });
  }

  function closeModal(ans) {
    var m = $('modal');
    m.classList.remove('on');
    setTimeout(function () { m.hidden = true; }, 180);
    var r = modalResolve;
    modalResolve = null;
    if (r) r(ans);
  }

  $('modal').addEventListener('click', function (e) {
    var b = e.target.closest('[data-ans]');
    if (!b) return;
    closeModal(b.getAttribute('data-ans'));
  });

  /* ---------- 불러오기 ---------- */

  function cleanMarks(src) {
    var out = {};
    if (!src || typeof src !== 'object') return out;
    Object.keys(src).forEach(function (k) {
      var o = src[k];
      if (!o || typeof o !== 'object') return;
      var r = {};
      if (typeof o.done === 'boolean') r.done = o.done;
      if (typeof o.price === 'string' || typeof o.price === 'number') {
        var p = digits(String(o.price));
        if (p) r.price = p;
      }
      if (typeof o.memo === 'string' && o.memo) r.memo = o.memo.slice(0, 120);
      if (Object.keys(r).length) out[String(k)] = r;
    });
    return out;
  }

  function cleanCustomStock(list) {
    var out = [];
    (Array.isArray(list) ? list : []).forEach(function (c) {
      if (!c || typeof c !== 'object' || !c.id || !c.name) return;
      var g = GROUPS.some(function (x) { return x.id === c.g; }) ? c.g : 'home';
      out.push({
        id: String(c.id), g: g, name: String(c.name).slice(0, 40),
        ref: String(c.ref || '가격 미정'), est: Number(c.est) || 0, tip: String(c.tip || '')
      });
    });
    return out;
  }

  function cleanCustomBenefit(list) {
    var out = [];
    (Array.isArray(list) ? list : []).forEach(function (c) {
      if (!c || typeof c !== 'object' || !c.id || !c.name) return;
      out.push({
        id: String(c.id), s: c.s === 'after' ? 'after' : 'pregnant',
        name: String(c.name).slice(0, 40), amount: String(c.amount || '').slice(0, 50)
      });
    });
    return out;
  }

  /* 백업 파일에서 체크리스트 부분을 찾는다(여러 모양 허용) */
  function pickState(parsed) {
    var c = parsed.checklist || parsed.state || (parsed.data && parsed.data.checklist) || parsed;
    if (!c || typeof c !== 'object') return null;
    var hasS = c.s && typeof c.s === 'object';
    var hasB = c.b && typeof c.b === 'object';
    var hasCS = Array.isArray(c.cS);
    var hasCB = Array.isArray(c.cB);
    if (!hasS && !hasB && !hasCS && !hasCB) return null;
    return {
      s: cleanMarks(hasS ? c.s : null),
      b: cleanMarks(hasB ? c.b : null),
      cS: cleanCustomStock(hasCS ? c.cS : null),
      cB: cleanCustomBenefit(hasCB ? c.cB : null)
    };
  }

  function giftSig(g) {
    return (String(g.from || '') + '|' + String(g.gift || '') + '|' + String(g.date || ''))
      .replace(/\s+/g, '').toLowerCase();
  }

  function hasGift(g) {
    var sig = giftSig(g);
    return gifts.some(function (x) { return x.id === g.id || giftSig(x) === sig; });
  }

  function readBackup(text) {
    var parsed = null;
    try { parsed = JSON.parse(text); } catch (e) { parsed = null; }
    if (!parsed || typeof parsed !== 'object') { toast('백업 파일(JSON)을 읽지 못했어요'); return; }

    var ck = pickState(parsed);
    var giftSrc = Array.isArray(parsed) ? parsed
      : (parsed.gifts || (parsed.data && parsed.data.gifts) || null);
    var hasGiftSection = Array.isArray(giftSrc);
    var incGifts = [];
    var seenGid = {};
    (hasGiftSection ? giftSrc : []).forEach(function (raw) {
      var g = normGift(raw);
      if (!g || seenGid[g.id]) return;
      seenGid[g.id] = true;
      incGifts.push(g);
    });

    var markN = ck ? Object.keys(ck.s).length + Object.keys(ck.b).length : 0;
    var customN = ck ? ck.cS.length + ck.cB.length : 0;
    if (!markN && !customN && !incGifts.length) { toast('백업 파일에서 기록을 찾지 못했어요'); return; }

    var when = '';
    var at = parsed.exportedAt ? new Date(String(parsed.exportedAt)) : null;
    if (at && !isNaN(at.getTime())) when = at.getFullYear() + '. ' + (at.getMonth() + 1) + '. ' + at.getDate() + '.에 저장한 파일';

    var bits = [];
    if (markN) bits.push('체크·메모 <b>' + markN + '개</b>');
    if (customN) bits.push('추가한 품목 <b>' + customN + '개</b>');
    if (incGifts.length) bits.push('축하 선물 <b>' + incGifts.length + '건</b>');

    chooseModal(
      '<h3 id="modalTitle">백업 파일을 찾았어요</h3>' +
      '<p class="modal-msg">' + (when ? when + '<br>' : '') + bits.join(' · ') + '<br>' +
        '<b>지금 기록에 더하기</b>는 있는 건 그대로 두고 없는 것만 채워요.<br>' +
        '<b>백업으로 바꾸기</b>는 지금 기록을 지우고 백업 내용으로 다시 채워요.</p>' +
      '<div class="modal-btns col">' +
        '<button class="mbtn primary" type="button" data-ans="merge">지금 기록에 더하기</button>' +
        '<button class="mbtn ghost" type="button" data-ans="replace">백업으로 바꾸기</button>' +
        '<button class="mbtn link" type="button" data-ans="0">취소</button>' +
      '</div>'
    ).then(function (ans) {
      if (ans === 'merge') mergeBackup(ck, incGifts);
      else if (ans === 'replace') replaceBackup(ck, incGifts, hasGiftSection);
    });
  }

  function mergeBackup(ck, incGifts) {
    var marks = 0, customs = 0, giftN = 0;
    if (ck) {
      Object.keys(ck.s).forEach(function (k) {
        if (state.s[k]) return;
        state.s[k] = ck.s[k];
        marks++;
      });
      Object.keys(ck.b).forEach(function (k) {
        if (state.b[k]) return;
        state.b[k] = ck.b[k];
        marks++;
      });
      ck.cS.forEach(function (c) {
        if (state.cS.some(function (x) { return x.id === c.id; })) return;
        state.cS.push(c);
        customs++;
      });
      ck.cB.forEach(function (c) {
        if (state.cB.some(function (x) { return x.id === c.id; })) return;
        state.cB.push(c);
        customs++;
      });
    }
    incGifts.forEach(function (g) {
      if (hasGift(g)) return;
      gifts.push(g);
      giftN++;
    });

    save();
    saveGifts();
    openRow = { stock: null, benefit: null };
    editingGift = null;
    renderStock();
    renderBenefit();
    renderGifts();
    updateSub();

    var parts = [];
    if (marks) parts.push('체크·메모 ' + marks + '개');
    if (customs) parts.push('품목 ' + customs + '개');
    if (giftN) parts.push('선물 ' + giftN + '건');
    toast(parts.length ? parts.join(' · ') + '을 더했어요' : '이미 다 들어 있어요 · 바뀐 게 없어요');
  }

  function replaceBackup(ck, incGifts, hasGiftSection) {
    var tab = curTab;
    if (ck) {
      state = { v: 2, tab: tab, s: ck.s, b: ck.b, cS: ck.cS, cB: ck.cB };
    }
    /* 파일에 선물 기록이 들어 있을 때만 선물을 그 내용으로 맞쳐요(없으면 지금 기록 유지) */
    if (hasGiftSection) {
      var seen = {};
      gifts = incGifts.filter(function (g) {
        if (seen[g.id]) return false;
        seen[g.id] = true;
        return true;
      });
    }
    save();
    saveGifts();
    filters = { stock: 'all', benefit: 'all', gift: 'all' };
    openRow = { stock: null, benefit: null };
    editingGift = null;
    renderStock();
    renderBenefit();
    renderGifts();
    updateSub();
    toast('백업으로 되돌렸어요');
  }

  $('btnBackupSave').addEventListener('click', saveBackup);
  $('btnBackupLoad').addEventListener('click', function () { $('backupFile').click(); });
  $('backupFile').addEventListener('change', function () {
    var f = this.files && this.files[0];
    this.value = '';
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () { readBackup(String(reader.result || '')); };
    reader.onerror = function () { toast('파일을 읽지 못했어요'); };
    reader.readAsText(f);
  });

  /* ---------------- 시작 ---------------- */

  renderStock();
  renderBenefit();
  renderGifts();
  paintBackupNote();
  paintVer();

  /* 백업·설정 화면은 탭에서 빠졌어요. 주소로 #backup 을 직접 열 때만 보여요(오피스 하단 💾 백업이 기본 길) */
  var hash = (location.hash || '').replace('#', '');
  var wantBackup = hash === 'backup' || /[?&]backup=1/.test(location.search || '');
  setTab(wantBackup ? 'settings' : (hash === 'benefit' || hash === 'gift' ? hash : 'stock'), true);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
