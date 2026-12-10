/* 픽툴 웹툴 번호·키워드 검색창
   - 해민로그(category/life-webtools) 상단에 번호(#01~#15)·키워드 즉시 검색창을 붙임
   - 번호는 01/#01/1, 공휴일 달력은 02-2 로도 찾힘
   - 다른 페이지에서는 아무것도 하지 않음
*/
(function () {
  'use strict';
  if (location.pathname.indexOf('/category/life-webtools') !== 0) return;
  if (window.__wtbRun) return;
  window.__wtbRun = 1;

  var D = [
    { n: '01', t: '일본 알바 연봉의 벽 계산기', d: '시급과 근무시간으로 130만·136만 엔 벽 넘는지 계산', u: 'https://haeminlog.com/webtool-01-arubaito-kabe/', k: '알바 아르바이트 시급 연봉 벽 130만 136만 178만 유학생 주28시간 일본' },
    { n: '02', t: '2027 연차 꿀조합 계산기', d: '남은 연차로 최대 9일 연휴 만드는 조합 찾기', u: 'https://haeminlog.com/webtool-02-yeoncha-2027/', k: '연차 휴가 연휴 꿀조합 징검다리 2027 달력' },
    { n: '02', a: '02-2', t: '2027 공휴일 달력', d: '2027년 공휴일·대체공휴일·연휴 한눈에 보기', u: 'https://haeminlog.com/webtool-02-2027-holidays/', k: '공휴일 달력 대체공휴일 연휴 빨간날 2027' },
    { n: '03', t: '2026 결혼식 축의금 계산기', d: '관계와 식대를 넣으면 축의금 얼마 낼지 바로', u: 'https://haeminlog.com/webtool-03-chukuigeum/', k: '축의금 결혼식 식대 봉투 관계 참석' },
    { n: '04', t: '병맛 상장 생성기', d: '연말 모임에서 쓸 16가지 웃긴 상장 이미지 만들기', u: 'https://haeminlog.com/webtool-04-sangjang/', k: '상장 병맛 연말 시상식 지각상 읽씹 친구' },
    { n: '05', t: '2027 새해 빙고 만들기', d: '목표 채우고 도장 찍는 2027 새해 빙고판', u: 'https://haeminlog.com/webtool-05-bingo-2027/', k: '빙고 새해 목표 2027 갓생 스토리 신년계획' },
    { n: '06', t: '물가 감각 테스트', d: '요즘 가격 10개 맞히면 내 물가 감각이 몇 년도인지', u: 'https://haeminlog.com/webtool-06-mulga/', k: '물가 감각 테스트 요즘 가격 김밥 짜장면 지하철 냉면 외식비 몇년도 심리테스트' },
    { n: '07', t: '오늘의 오미쿠지', d: '하루 한 번 종이운세 뽑기와 일본 오미쿠지 한자 해석', u: 'https://haeminlog.com/webtool-07-omikuji/', k: '오미쿠지 종이운세 운세 뽑기 일본 신사 한자 해석 대길 흉 길흉' },
    { n: '08', t: '월급날까지 생존 계산기', d: '통장 잔액과 월급날로 하루 예산과 생존 등급 계산', u: 'https://haeminlog.com/webtool-08-payday/', k: '월급날 생존 계산기 통장 잔액 하루 예산 월세 카드값 비상벨 태평성대 구내식당' },
    { n: '09', t: '지름 판결문', d: '살까 말까 고민될 때 노동시간과 점수로 사도 되는지 판결', u: 'https://haeminlog.com/webtool-09-jireum/', k: '지름 판결문 살까 말까 노동시간 계산기 지름신 장바구니 소비 습관 구매 허가 조건부 허가 집행유예 기각 판결문' },
    { n: '10', t: '덕질 영수증', d: '최애에게 올해 쓴 돈을 영수증 모양으로, 치킨 몇 마리인지까지', u: 'https://haeminlog.com/webtool-10-deokjil/', k: '덕질 영수증 덕질 비용 최애 지출 치킨 몇 마리 아이돌 앨범 콘서트 포토카드 야구 직관 유니폼 애니 게임 과금 피규어 뮤지컬 공연 티켓 굿즈 연말 결산 입덕 새내기 성실한 팬 VIP 고객 전설의 큰손' },
    { n: '11', t: '결혼식 갈까 말까 판결', d: '안 친한 사람 결혼식, 참석·봉투만·안 가도 됨 판결문 만들어 저장', u: 'https://haeminlog.com/webtool-11-hagaek/', k: '결혼식 갈까 말까 참석 봉투만 안가도됨 하객 판결 판결문 청첩장 축의금 직장동료 안친한친구 지인 초대받았을때 가야할까 모바일청첩장 결혼식참석예절' },
    { n: '12', t: '신칸센 캐리어 판정기', d: '내 캐리어가 신칸센 특대 수하물 예약 대상인지 세 변 합 160cm로 판정', u: 'https://haeminlog.com/webtool-12-shinkansen/', k: '신칸센 캐리어 특대 수하물 특대석 예약 세변합 160cm 250cm 28인치 30인치 코인로커 일본여행 도카이도 산요 도호쿠 수하물 1000엔' },
    { n: '13', t: '돈키호테 쇼핑리스트 메이커', d: '추천템 눌러 담으면 합계·면세·쿠폰까지 계산해 리스트 이미지 한 장으로', u: 'https://haeminlog.com/webtool-13-donki/', k: '돈키호테 쇼핑리스트 쇼핑 리스트 면세 면세한도 5000엔 쿠폰 일본여행 도쿄 오사카 추천템 기념품 선물 합계 엔화 환율 800달러 리펀드 부탁 쇼핑목록' },
    { n: '14', t: '선물 얼마짜리 판결', d: '친구 생일·집들이·출산·환갑·연인 선물, 얼마가 적당한지 판결 카드로', u: 'https://haeminlog.com/webtool-14-seonmul/', k: '선물 얼마 선물 가격 적당한 금액 친구 생일 선물 집들이 선물 출산 선물 환갑 칠순 부모님 선물 여자친구 남자친구 연인 기념일 선물 가격대 판결 선물법원 축의금 답례품 얼마짜리' },
    { n: '15', t: '보일러 끌까 말까 판결', d: '집·난방 방식·비우는 시간·최저기온으로 끄기·2도 낮추기·외출 모드·예약 난방 판결, 수도·세탁기 동파 안내까지', u: 'https://haeminlog.com/webtool-15-boiler/', k: '보일러 외출 외출모드 보일러 끄기 끌까 말까 난방비 겨울 난방비 절약 동파 방지 수도 계량기 수도꼭지 세탁기 호스 한파 영하 지역난방 개별난방 예약 난방 아파트 원룸 빌라 오피스텔 단독주택 집 비울 때 며칠 여행 명절' }
  ];
  var CH = [['#01', '알바 벽', 0], ['#02', '연차', 1], ['#02', '공휴일', 2], ['#03', '축의금', 3], ['#04', '상장', 4], ['#05', '빙고', 5], ['#06', '물가', 6], ['#07', '오미쿠지', 7], ['#08', '월급날', 8], ['#09', '지름 판결문', 9], ['#10', '덕질 영수증', 10], ['#11', '결혼식 판결', 11], ['#12', '캐리어 판정', 12], ['#13', '돈키호테 리스트', 13], ['#14', '선물 판결', 14], ['#15', '보일러 판결', 15]];

  for (var i = 0; i < D.length; i++) {
    D[i].h = ('#' + D[i].n + ' ' + D[i].n + ' ' + (D[i].a || '') + ' ' + D[i].t + ' ' + D[i].d + ' ' + D[i].k).toLowerCase();
  }

  var CSS = [
    '.wtb{margin:0 0 28px;padding:20px 18px 16px;background:#FFFDF5;border:2px dashed #1E3A5F;border-radius:16px;color:#1E3A5F;font-family:inherit;grid-column:1/-1;width:100%}',
    '.wtb,.wtb *{box-sizing:border-box}',
    '.wtb-kick{display:inline-block;margin:0 0 8px;padding:4px 10px;border:1.5px dashed #7DD3FC;border-radius:999px;background:#EAF8FF;color:#1E3A5F;font-size:12px;font-weight:800;letter-spacing:.12em}',
    '.wtb-h{margin:0 0 6px;color:#1E3A5F;font-size:23px;line-height:1.28;font-weight:800;letter-spacing:-.02em}',
    '.wtb-p{margin:0 0 14px;color:#3F5A78;font-size:15px;line-height:1.55}',
    '#wtb-widget .wtb-q{width:100%;height:56px;margin:0;padding:0 16px;border:2px solid #7DD3FC;border-radius:12px;background:#fff;color:#1E3A5F;font-size:17px;font-weight:700;line-height:1.2;-webkit-appearance:none;appearance:none}',
    '#wtb-widget .wtb-q:focus{outline:none;border-color:#1E3A5F;box-shadow:0 0 0 3px rgba(125,211,252,.45)}',
    '#wtb-widget .wtb-q::placeholder{color:#8C9BAA;font-weight:500;opacity:1}',
    '.wtb-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}',
    '.wtb-tip{margin:8px 0 0;font-size:13px;line-height:1.4;color:#5A7391}',
    '.wtb-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}',
    '.wtb-chip{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:10px 15px;border:1.5px solid #7DD3FC;border-radius:999px;background:#fff;color:#1E3A5F;font-size:15px;font-weight:800;text-decoration:none;line-height:1.15}',
    '.wtb-chip b{font-size:15px;letter-spacing:-.01em}',
    '.wtb-chip:hover,.wtb-chip:focus{background:#EAF8FF;border-color:#1E3A5F;color:#1E3A5F;text-decoration:none}',
    '.wtb-list{list-style:none;margin:12px 0 0;padding:0}',
    '.wtb-list li{margin:0;padding:0;list-style:none}',
    '.wtb-a{display:flex;align-items:center;gap:11px;padding:14px 6px;border-top:1.5px dashed #BFD8EA;color:#1E3A5F;text-decoration:none}',
    '.wtb-a:hover,.wtb-a:focus{background:#FFF6DE;color:#1E3A5F;text-decoration:none}',
    '.wtb-no{flex:0 0 auto;min-width:48px;padding:5px 8px;border-radius:9px;background:#1E3A5F;color:#fff;font-size:13.5px;font-weight:800;text-align:center;letter-spacing:.02em}',
    '.wtb-nm{flex:1 1 auto;font-size:17.5px;font-weight:800;line-height:1.32}',
    '.wtb-ds{display:block;margin-top:3px;font-size:13.5px;font-weight:500;color:#5A7391;line-height:1.42}',
    '.wtb-go{flex:0 0 auto;font-size:20px;color:#7DD3FC;font-weight:800;line-height:1}',
    '@media(max-width:544px){.wtb{padding:17px 14px 14px;border-radius:14px;margin-bottom:22px}.wtb-h{font-size:20px}.wtb-p{font-size:14.5px}#wtb-widget .wtb-q{height:54px;font-size:16px}.wtb-nm{font-size:16.5px}.wtb-chip{min-height:42px;padding:9px 13px;font-size:14.5px}.wtb-a{padding:13px 4px;gap:9px}.wtb-no{min-width:44px}}'
  ].join('');

  var st = document.createElement('style');
  st.id = 'wtb-css';
  st.appendChild(document.createTextNode(CSS));
  document.head.appendChild(st);

  var w = document.createElement('div');
  w.id = 'wtb-widget';
  w.className = 'wtb';
  w.innerHTML = ''
    + '<p class="wtb-kick">PICKTOOL · #01–#15</p>'
    + '<p class="wtb-h">번호로 바로 찾기</p>'
    + '<p class="wtb-p">번호(예: 05)나 이름을 넣으면 바로 나와요. 아래 칩을 누르면 한 번에 이동합니다.</p>'
    + '<label class="wtb-sr" for="wtb-q">웹툴 번호나 이름으로 찾기</label>'
    + '<input id="wtb-q" class="wtb-q" type="search" placeholder="번호(#15)나 이름으로 찾기" autocomplete="off" enterkeyhint="search" aria-controls="wtb-list">'
    + '<p class="wtb-tip" id="wtb-tip" aria-live="polite"></p>'
    + '<div class="wtb-chips" id="wtb-chips"></div>'
    + '<ul class="wtb-list" id="wtb-list"></ul>';

  var inp = w.querySelector('#wtb-q');
  var list = w.querySelector('#wtb-list');
  var chips = w.querySelector('#wtb-chips');
  var tip = w.querySelector('#wtb-tip');

  for (var c = 0; c < CH.length; c++) {
    var ch = document.createElement('a');
    ch.className = 'wtb-chip';
    ch.href = D[CH[c][2]].u;
    ch.innerHTML = '<b>' + CH[c][0] + '</b> ' + CH[c][1];
    ch.setAttribute('title', CH[c][0] + ' ' + D[CH[c][2]].t);
    chips.appendChild(ch);
  }

  function norm(s) {
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (c === '#' || c === '＃' || c === '번') out += ' ';
      else out += c;
    }
    var parts = out.toLowerCase().split(' '), clean = [];
    for (var j = 0; j < parts.length; j++) if (parts[j] !== '') clean.push(parts[j]);
    return clean.join(' ');
  }

  function numKey(t) {
    var d = '', k = 0;
    while (k < t.length && t.charAt(k) >= '0' && t.charAt(k) <= '9') { d += t.charAt(k); k++; }
    if (!d) return '';
    if (k === t.length) return d.length > 2 ? '' : ('0' + d).slice(-2);
    if (t.charAt(k) === '-' && k + 2 === t.length) return ('0' + d).slice(-2) + t.substring(k);
    return '';
  }

  function hit(e, t) {
    var nk = numKey(t);
    if (nk) return e.n === nk || e.a === nk;
    return e.h.indexOf(t) >= 0;
  }

  function row(e) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.className = 'wtb-a';
    a.href = e.u;
    var no = document.createElement('span');
    no.className = 'wtb-no';
    no.textContent = '#' + e.n;
    var nm = document.createElement('span');
    nm.className = 'wtb-nm';
    nm.textContent = e.t;
    var ds = document.createElement('span');
    ds.className = 'wtb-ds';
    ds.textContent = e.d;
    nm.appendChild(ds);
    var go = document.createElement('span');
    go.className = 'wtb-go';
    go.textContent = '→';
    a.appendChild(no); a.appendChild(nm); a.appendChild(go);
    li.appendChild(a);
    return li;
  }

  function render() {
    var q = norm(inp.value);
    list.innerHTML = '';
    if (!q) { tip.textContent = '#01~#15 중에 고르거나, 이름 한 글자만 넣어 보세요.'; return; }
    var toks = q.split(' '), res = [];
    for (var i = 0; i < D.length; i++) {
      var ok = true;
      for (var j = 0; j < toks.length; j++) if (!hit(D[i], toks[j])) { ok = false; break; }
      if (ok) res.push(D[i]);
    }
    if (!res.length) { tip.textContent = '그 번호나 이름은 아직 없어요. #01~#15를 눌러 보세요.'; return; }
    tip.textContent = res.length + '개 찾았어요. 누르면 바로 이동해요.';
    for (var r = 0; r < res.length; r++) list.appendChild(row(res[r]));
  }

  inp.addEventListener('input', render);
  inp.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter') {
      var a = list.querySelector('a');
      if (a) { ev.preventDefault(); location.href = a.getAttribute('href'); }
    } else if (ev.key === 'Escape') { inp.value = ''; render(); }
  });

  var main = document.getElementById('main') || document.querySelector('.site-main');
  if (!main) return;
  var hd = main.querySelector('.page-header');
  if (hd && hd.parentNode === main) hd.parentNode.insertBefore(w, hd.nextSibling);
  else main.insertBefore(w, main.firstChild);
  render();
})();
