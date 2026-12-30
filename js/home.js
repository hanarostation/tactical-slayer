{
const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ── 시작 여섯 컷 ──
{
  const cuts = [...$('cuts').children], bars = [...document.querySelectorAll('.bars i')], btn = $('cplay');
  const ICON = { play: 'M8 5l11 7-11 7z', stop: 'M9 5v14M15 5v14' };
  let n = 0, timer = 0;
  const show = (i) => {
    n = (i + cuts.length) % cuts.length;
    cuts.forEach((c, k) => { c.classList.toggle('on', k === n); c.setAttribute('aria-hidden', k !== n); });
    bars.forEach((b, k) => b.classList.toggle('on', k === n));
    $('cno').textContent = `컷 ${n + 1} / ${cuts.length}`;
  };
  const play = (on) => {
    clearInterval(timer);
    timer = on ? setInterval(() => show(n + 1), 5500) : 0;
    btn.setAttribute('aria-label', on ? '멈춤' : '재생');
    btn.querySelector('path').setAttribute('d', on ? ICON.stop : ICON.play);
  };
  btn.addEventListener('click', () => play(!timer));
  $('cprev').addEventListener('click', () => { play(false); show(n - 1); });
  $('cnext').addEventListener('click', () => { play(false); show(n + 1); });
  show(0); play(!calm);
}

// ── 작전 지도 · 진영 ── 게임의 src/game/data/world.ts, dungeons.ts, src/lib/world-map-data.ts와 같은 값
const M = {
  town_blue: ['청색 마을', '1~20', '서부 평야 뒤에 세운 마을. 마을 안에서는 전투가 없고, 밑으로 뻗은 갱도가 첫 던전이다.', [['지하 갱도', '지하 7층']]],
  town_red: ['적색 마을', '1~20', '중앙 고속도로 뒤에 세운 마을. 마을 안에서는 전투가 없고, 비워 둔 보급창고가 첫 던전이다.', [['폐 보급창고', '지하 4층 ~ 지상 3층']]],
  west_plains: ['서부 평야', '20~27', '연구소 사고 뒤 가장 먼저 봉쇄된 들판. 병원과 관공서에 남은 사람들이 그대로 감염됐다.', [['종합 병원', '지상 8층'], ['관공서', '지하 1층 ~ 지상 5층'], ['지하 수로', '지하 6층']]],
  south_mine: ['남부 광산', '26~35', '문을 닫은 노천 광산. 관리소 2층은 두 진영이 함께 쓰는 거점이고, 갱도는 하수처리장까지 뻗는다.', [['광산 관리소', '지상 3층'], ['지하 갱도', '지하 6층']]],
  central_ridge: ['중부 산맥', '33~43', '연구소를 내려다보는 바위 산맥. 약탈자와 껍질 변이체가 고갯길을 나눠 가졌다.', [['야생 동굴', '지하 5층']]],
  central_hwy: ['중앙 고속도로', '20~27', '피난 차량이 멈춰 선 고속도로. 마지막 수송대와 함께 감염이 들어왔다.', [['도로 관리 사무소', '지상 5층'], ['지하 톨게이트', '지하 3층']]],
  south_hwy: ['남부 고속도로', '26~35', '기름에 젖은 화물 도로. 지하 차도 2층은 두 진영이 함께 쓰는 거점이다.', [['지하 차도', '지하 3층'], ['관공서', '지하 3층 ~ 지상 3층']]],
  north_hwy: ['북부 고속도로', '33~43', '공항과 시청으로 이어지는 도심 도로. 무너진 건물 사이를 약탈자 저격수가 지킨다.', [['공항', '지하 1층 ~ 지상 4층'], ['시청', '지상 5층'], ['대형마트', '지상 3층']]],
  north_forest: ['북부 숲', '42~54', '탈출한 실험체가 숨어든 숲. 두 진영의 선발대가 처음으로 맞부딪친다.', [['기상 관측소', '지하 5층 ~ 지상 3층'], ['야생 동굴', '지하 5층']]],
  undercorridor: ['지하연결 복도', '46~58', '남부 관공서와 하수처리장을 잇는 지하 3개 층. 던전 깊은 층의 통로로만 들어간다.', [['지하연결 복도', '지하 3층']]],
  sewage_plant: ['하수처리장', '46~58', '연구소의 배양액이 흘러드는 하수 시설. 광산, 연구소, 복도에서 모두 닿는다.', [['하수처리장', '단층']]],
  infected_lab: ['감염 연구소', '54~70', '프로젝트 키메라가 시작된 곳. 다섯 건물이 지하 3층에서 이어지고, 완성형 실험체가 깨어났다.', [['중앙 연구소', '지하 3층 ~ 지상 8층'], ['실험 A동', '지하 5층 ~ 지상 2층'], ['실험 B동', '지하 4층 ~ 지상 3층'], ['연구소 병원', '지하 3층 ~ 지상 2층'], ['자재 창고', '지하 3층 ~ 지상 3층']]],
};
const SHAPE = {
  town_blue: [[394,570],[[496,130],[176,130],[176,798],[252,782],[324,758],[404,726],[452,699],[483,698],[549,708],[636,702],[622,683],[610,650],[609,566],[604,526],[588,494],[558,460],[532,422],[495,305],[493,286],[506,214],[496,130]]],
  town_red: [[1964,483],[[1808,130],[1809,262],[1806,289],[1787,333],[1752,377],[1747,398],[1750,421],[1779,487],[1792,530],[1822,548],[1856,578],[1876,606],[1901,661],[1920,690],[1975,747],[2011,775],[2070,812],[2111,851],[2179,894],[2180,898],[2224,902],[2224,130],[1808,130]]],
  west_plains: [[482,906],[[636,702],[549,708],[483,698],[452,699],[404,726],[324,758],[252,782],[176,798],[176,1158],[232,1150],[335,1125],[440,1123],[493,1115],[561,1087],[621,1051],[668,1034],[712,1031],[816,1038],[794,981],[791,957],[793,933],[807,887],[808,870],[786,856],[762,832],[708,758],[648,708],[636,702]]],
  south_mine: [[522,1248],[[816,1038],[712,1031],[668,1034],[621,1051],[561,1087],[493,1115],[440,1123],[335,1125],[232,1150],[176,1158],[176,1666],[860,1666],[878,1564],[900,1475],[913,1383],[936,1310],[941,1238],[935,1198],[916,1138],[887,1111],[858,1076],[816,1038]]],
  central_ridge: [[757,459],[[496,130],[506,214],[493,286],[495,305],[532,422],[544,442],[588,494],[604,526],[609,566],[608,637],[617,673],[636,702],[648,708],[716,766],[762,832],[786,856],[808,870],[865,799],[907,713],[948,675],[968,646],[972,596],[1000,533],[1004,511],[1001,487],[964,351],[961,317],[973,286],[1006,240],[1023,209],[1035,173],[1040,130],[496,130]]],
  central_hwy: [[1730,798],[[1792,530],[1734,568],[1619,629],[1493,679],[1465,699],[1436,730],[1443,741],[1454,776],[1464,826],[1476,832],[1506,864],[1574,956],[1585,977],[1601,1041],[1611,1063],[1632,1090],[1652,1102],[1706,1072],[1806,1028],[1824,1014],[1886,948],[1914,928],[1956,906],[2006,892],[2048,888],[2180,898],[2179,894],[2111,851],[2070,812],[2030,788],[1975,747],[1920,690],[1901,661],[1876,606],[1856,578],[1822,548],[1792,530]]],
  south_hwy: [[1856,1167],[[2180,898],[2048,888],[2006,892],[1956,906],[1934,916],[1886,948],[1832,1006],[1806,1028],[1706,1072],[1652,1102],[1659,1154],[1644,1246],[1623,1305],[1582,1376],[1556,1450],[1558,1466],[1573,1497],[1633,1581],[1656,1606],[1691,1635],[1716,1666],[2224,1666],[2224,902],[2180,898]]],
  north_hwy: [[1564,450],[[1384,130],[1379,189],[1368,239],[1369,275],[1404,381],[1408,404],[1401,436],[1365,495],[1352,530],[1340,597],[1340,662],[1391,707],[1436,730],[1465,699],[1493,679],[1619,629],[1734,568],[1792,530],[1779,487],[1750,421],[1747,398],[1752,377],[1787,333],[1806,289],[1809,262],[1808,130],[1384,130]]],
  north_forest: [[1169,448],[[1040,130],[1035,173],[1023,209],[1006,240],[973,286],[961,317],[964,351],[995,463],[1004,511],[1000,533],[972,596],[968,646],[1007,637],[1046,634],[1073,637],[1162,660],[1216,668],[1340,662],[1340,597],[1352,530],[1365,495],[1401,436],[1408,404],[1404,381],[1369,275],[1368,239],[1379,189],[1384,130],[1040,130]]],
  infected_lab: [[1185,810],[[968,646],[948,675],[907,713],[865,799],[808,870],[807,887],[791,945],[794,981],[816,1038],[834,1052],[916,1138],[956,1098],[976,1087],[999,1081],[1035,1084],[1105,1109],[1144,1118],[1146,1114],[1162,1114],[1212,1102],[1246,1088],[1274,1068],[1328,994],[1378,948],[1464,826],[1454,776],[1443,741],[1436,730],[1391,707],[1340,662],[1216,668],[1162,660],[1073,637],[1046,634],[1020,635],[968,646]]],
  undercorridor: [[1433,1139],[[1464,826],[1378,948],[1328,994],[1274,1068],[1256,1082],[1224,1098],[1162,1114],[1146,1114],[1144,1118],[1203,1139],[1258,1180],[1346,1236],[1420,1306],[1491,1395],[1556,1450],[1582,1376],[1623,1305],[1637,1271],[1657,1180],[1658,1128],[1652,1102],[1632,1090],[1611,1063],[1601,1041],[1585,977],[1574,956],[1506,864],[1476,832],[1464,826]]],
  sewage_plant: [[1247,1392],[[1144,1118],[1105,1109],[1035,1084],[999,1081],[976,1087],[956,1098],[916,1138],[938,1211],[940,1282],[933,1323],[913,1383],[900,1475],[878,1564],[860,1666],[1716,1666],[1691,1635],[1656,1606],[1633,1581],[1573,1497],[1558,1466],[1556,1450],[1491,1395],[1435,1323],[1396,1282],[1337,1229],[1258,1180],[1213,1145],[1181,1129],[1144,1118]]],
};
const SITES = { town_blue: [[408,548]], town_red: [[1976,461]], west_plains: [[400,870],[548,983],[400,955]], south_mine: [[574,1217],[546,1309]], central_ridge: [[830,386]], central_hwy: [[1643,767],[1804,859]], south_hwy: [[1784,1127],[1902,1232]], north_hwy: [[1630,402],[1466,518],[1648,518]], north_forest: [[1209,399],[1109,508]], infected_lab: [[1110,751],[1260,751],[1210,839],[1110,873],[1260,873]], undercorridor: [[1433,1139]], sewage_plant: [[1247,1392]] };
// 지하 통로: 수로-갱도, 갱도-하수처리장, 실험 A동-하수처리장, 남부 관공서-복도, 복도-하수처리장, 톨게이트-남부 고속도로
const TUNNELS = [[[400,955],[546,1309]],[[546,1309],[1247,1392]],[[1260,751],[1247,1392]],[[1902,1232],[1433,1139]],[[1433,1139],[1247,1392]],[[1804,859],[1929,1110]]];
// 이름표 자리 (겹치지 않게 지역 가운데에서 조금 옮긴 것)
const LABEL = { town_blue: [394,690], town_red: [1964,625], west_plains: [610,860], south_mine: [500,1440], central_ridge: [740,250], central_hwy: [1800,925], south_hwy: [1900,1400], north_hwy: [1590,240], north_forest: [1190,250], infected_lab: [1185,985], undercorridor: [1480,1235], sewage_plant: [1247,1545] };
const HOME = { blue: ['town_blue', 'west_plains', 'south_mine', 'central_ridge'], red: ['town_red', 'central_hwy', 'south_hwy', 'north_hwy'] };
{
  const war = $('war'), frame = $('frame');
  let side = 'blue', at = 'west_plains';
  const pct = ([x, y]) => `left:${((x - 176) / 20.48).toFixed(2)}%;top:${((y - 130) / 15.36).toFixed(2)}%`;
  war.insertAdjacentHTML('beforeend', `<svg viewBox="176 130 2048 1536" aria-hidden="true">${Object.entries(SHAPE).map(([id, s]) => `<path class="area" data-id="${id}" d="M${s[1].join('L')}Z"/>`).join('')}${TUNNELS.map((t) => `<path class="tun" d="M${t.join('L')}"/>`).join('')}<g id="pins"></g></svg>${Object.keys(M).map((id) => `<button type="button" data-id="${id}" style="${pct(LABEL[id])}">${M[id][0]}<small>레벨 ${M[id][1]}</small></button>`).join('')}`);
  const areas = [...war.querySelectorAll('.area')], tags = [...war.querySelectorAll('button')];
  const center = () => { const b = tags.find((t) => t.dataset.id === at); frame.scrollLeft = b.offsetLeft - frame.clientWidth / 2; };
  const show = () => {
    const shut = at === (side === 'blue' ? 'town_red' : 'town_blue');
    for (const a of areas) a.setAttribute('class', `area${HOME[side].includes(a.dataset.id) ? ' home' : ''}${a.dataset.id === at ? ' sel' : ''}`);
    war.querySelector('#pins').before(areas.find((a) => a.dataset.id === at));
    for (const t of tags) t.setAttribute('aria-pressed', t.dataset.id === at);
    $('pins').innerHTML = SITES[at].map(([x, y]) => `<circle class="pin" cx="${x}" cy="${y}" r="17"/>`).join('');
    const m = M[at];
    $('info').innerHTML = `<h3>${m[0]}</h3><p class="lv">${shut ? '상대 진영 마을이라 들어갈 수 없다' : `적 레벨 ${m[1]}`}</p><p>${m[2]}</p><ul>${m[3].map(([n, f]) => `<li>${n}<span>${f}</span></li>`).join('')}</ul>`;
    for (const b of document.querySelectorAll('[data-pick]')) b.setAttribute('aria-pressed', b.dataset.pick === side);
    for (const s of document.querySelectorAll('.spot[data-side]')) s.hidden = s.dataset.side !== side;
  };
  war.addEventListener('click', (e) => { const t = e.target.closest('[data-id]'); if (t) { at = t.dataset.id; show(); } });
  for (const b of document.querySelectorAll('[data-pick]')) b.addEventListener('click', () => {
    const y = b.getBoundingClientRect().top;
    side = b.dataset.pick; at = HOME[side][1]; show(); center();
    scrollBy(0, b.getBoundingClientRect().top - y);
  });
  show(); center();
}

// ── 장비 입혀 보기 ── 게임의 src/game/data/gear-visuals.ts와 같은 목록. [그림, 이름, 나오는 등급 시작, 끝]
{
  const GEAR = {
    head: ['머리', [['cap','야구모',1,4],['beanie','비니',1,4],['boonie','정글모',2,6],['shemagh','쉬마그 두건',2,7],['patrol','패트롤 캡',3,7],['pasgt','구형 방탄모',3,6],['mich','중형 방탄모',4,9],['fast','하이컷 방탄모',5,11],['balaclava','바라클라바와 헤드셋',6,11],['fast_nvg','하이컷과 야간투시경',7,11],['assault','돌격 방탄모와 안면 보호대',8,11]]],
    vest: ['몸통', [['utility','작업 조끼',1,3],['harness','멜빵 장구',1,4],['chest_rig','체스트 리그',2,7],['recon','정찰 조끼',3,7],['light_pc','경량 플레이트 캐리어',4,9],['plate_carrier','플레이트 캐리어',5,11],['slick_pc','슬릭 플레이트 캐리어',6,11],['heavy_pc','중형 플레이트 캐리어',7,11]]],
    outfit: ['복장', [['civilian','후드와 청바지',1,3],['work','작업복',1,4],['olive','올리브 단색',2,6],['woodland','우드랜드 위장',2,7],['desert','3색 사막 위장',3,7],['urban','디지털 도심 위장',4,8],['multi','다지형 위장',5,11],['tiger','타이거 스트라이프',5,9],['arid','건조 지형 위장',6,10],['winter','설상 위장',7,11],['black','흑복',8,11],['night','야간 위장',9,11]]],
    boots: ['신발', [['sneakers','운동화',1,3],['work_boots','작업화',1,4],['jungle','정글화',2,7],['desert_boots','사막 전투화',3,8],['tactical','전술화',4,10],['mountain','산악 전투화',6,11],['assault_boots','돌격 전투화',8,11]]],
    belt: ['벨트', [['rope','노끈 허리띠',1,2],['web','웨빙 벨트',1,4],['ammo','탄띠',2,6],['gun','건 벨트',3,8],['suspender','서스펜더 탄띠',4,9],['medic','메딕 벨트',4,11],['battle','배틀 벨트',5,11],['holster','레그 홀스터 벨트',6,11]]],
    weapon: ['총', [['smg','기관단총'],['pdw','개인방어화기'],['carbine','카빈'],['assault','돌격소총'],['akm','돌격소총, 곡선 탄창'],['battle','전투소총'],['bullpup','불펍 소총'],['dmr','지정사수소총'],['sniper','저격소총'],['amr','대물저격총'],['lmg','경기관총'],['gpmg','범용기관총'],['gl','유탄발사기']]],
  };
  // 긴 총은 넓게 담은 그림이라 그만큼 크게 겹친다 (ks-art.ts KS_WEAPON_FIT)
  const WIDE = { amr: [1.5, 222], gpmg: [1.5, 222], lmg: [1.3, 225], sniper: [1.3, 225] };
  const ORDER = ['outfit', 'boots', 'belt', 'vest', 'head', 'weapon'], ROWS = ['head', 'vest', 'outfit', 'boots', 'belt', 'weapon'];
  const ZOOM = 1.04, wear = { head: 9, vest: 5, outfit: 6, boots: 4, belt: 6, weapon: 2 };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const arrow = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  $('slots').innerHTML = ROWS.map((k) => `<div class="slot"><span>${GEAR[k][0]}</span><button type="button" data-k="${k}" data-d="-1" aria-label="이전 ${GEAR[k][0]}">${arrow('M15 5l-7 7 7 7')}</button><b id="w-${k}"></b><button type="button" data-k="${k}" data-d="1" aria-label="다음 ${GEAR[k][0]}">${arrow('M9 5l7 7-7 7')}</button></div>`).join('');
  $('grades').innerHTML = Array.from({ length: 11 }, (_, i) => `<button type="button" data-g="${i + 1}" aria-label="${i + 1}등급" aria-pressed="false">${i + 1}</button>`).join('') + '<button type="button" class="rnd" data-g="0">무작위로 입기</button>';
  // 발바닥이 무대의 94% 높이에 오도록 놓는다
  const layer = (src, wide = 1, foot = 232) => { const w = ZOOM * wide * 100; return `<img src="img/${src}.webp" alt="" style="width:${w}%;left:${50 - w / 2}%;top:${94 - w * foot / 256}%">`; };
  const draw = () => {
    $('stage').innerHTML = layer('l_base') + ORDER.map((k) => { const id = GEAR[k][1][wear[k]][0]; return layer(`l_${k}_${id}`, ...(k === 'weapon' ? WIDE[id] ?? [] : [])); }).join('');
    for (const k of ROWS) { const g = GEAR[k][1][wear[k]]; $(`w-${k}`).innerHTML = g[1] + (g[2] ? `<small>${g[2]}~${g[3]}등급</small>` : ''); }
    $('stage').setAttribute('aria-label', '장비를 입은 오퍼레이터: ' + ROWS.map((k) => GEAR[k][1][wear[k]][1]).join(', '));
  };
  const mark = (g) => { for (const b of $('grades').children) if (b.dataset.g !== '0') b.setAttribute('aria-pressed', b.dataset.g === String(g)); };
  $('slots').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const n = GEAR[b.dataset.k][1].length; wear[b.dataset.k] = (wear[b.dataset.k] + Number(b.dataset.d) + n) % n; mark(0); draw(); });
  $('grades').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const g = Number(b.dataset.g);
    for (const k of ROWS) wear[k] = pick(GEAR[k][1].map((v, i) => i).filter((i) => { const v = GEAR[k][1][i]; return !g || !v[2] || (v[2] <= g && g <= v[3]); }));
    mark(g); draw();
  });
  draw();
}

// ── 탈것 슬라이드 (vendor/swiper) ──
if (window.Swiper) new Swiper('#cars', { slidesPerView: 1.5, spaceBetween: 14, watchOverflow: true, navigation: { prevEl: '#prev', nextEl: '#next' }, breakpoints: { 600: { slidesPerView: 2.5, spaceBetween: 18 }, 900: { slidesPerView: 4, spaceBetween: 20 } } });
}
