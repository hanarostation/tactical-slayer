{
const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ── 작전 지도 · 진영 ── 게임의 src/game/data/world.ts, dungeons.ts, src/lib/world-map-data.ts와 같은 값
const M = {
  town_blue: ['청색 마을', '1~20', '청색 진영의 시작 마을입니다. 마을 안에서는 전투가 없습니다.', [['지하 갱도', '지하 7층']]],
  town_red: ['적색 마을', '1~20', '적색 진영의 시작 마을입니다. 마을 안에서는 전투가 없습니다.', [['폐 보급창고', '지하 4층 ~ 지상 3층']]],
  west_plains: ['서부 평야', '20~27', '청색 진영의 첫 필드 사냥터입니다. 종합 병원, 관공서, 지하 수로 던전이 있습니다.', [['종합 병원', '지상 8층'], ['관공서', '지하 1층 ~ 지상 5층'], ['지하 수로', '지하 6층']]],
  south_mine: ['남부 광산', '26~35', '폐쇄된 노천 광산입니다. 광산 관리소 2층은 양 진영 공용 거점이고, 지하 갱도는 하수처리장과 연결됩니다.', [['광산 관리소', '지상 3층'], ['지하 갱도', '지하 6층']]],
  central_ridge: ['중부 산맥', '33~43', '총을 쓰는 약탈자와 방어력이 높은 갑각 변이체가 나옵니다. 대구경 총기가 유리합니다.', [['야생 동굴', '지하 5층']]],
  central_hwy: ['중앙 고속도로', '20~27', '적색 진영의 첫 필드 사냥터입니다. 도로 관리 사무소와 지하 톨게이트 던전이 있습니다.', [['도로 관리 사무소', '지상 5층'], ['지하 톨게이트', '지하 3층']]],
  south_hwy: ['남부 고속도로', '26~35', '화물차가 다니던 산업 도로입니다. 지하 차도 2층은 양 진영 공용 거점입니다.', [['지하 차도', '지하 3층'], ['관공서', '지하 3층 ~ 지상 3층']]],
  north_hwy: ['북부 고속도로', '33~43', '공항, 시청, 대형마트 던전이 있는 도심 지역입니다. 약탈자 저격수를 조심하세요.', [['공항', '지하 1층 ~ 지상 4층'], ['시청', '지상 5층'], ['대형마트', '지상 3층']]],
  north_forest: ['북부 숲', '42~54', '양 진영이 처음 만나는 지역입니다. 연구소에서 탈출한 실험체가 나옵니다.', [['기상 관측소', '지하 5층 ~ 지상 3층'], ['야생 동굴', '지하 5층']]],
  central_front: ['중앙 교전지', '48~58', '북부 숲과 감염 연구소 사이의 자유 PVP 지역입니다. 양 끝에 두 진영의 전진 기지가 있습니다.', [['청색 전진 기지', '서쪽 끝'], ['적색 전진 기지', '동쪽 끝']]],
  south_front: ['남부 교전지', '52~62', '감염 연구소 남쪽의 자유 PVP 지역입니다. 하수처리장으로 내려가는 입구가 있습니다.', [['청색 전진 기지', '서쪽 끝'], ['적색 전진 기지', '동쪽 끝'], ['하수처리장 입구', '남쪽']]],
  undercorridor: ['지하연결 복도', '46~58', '남부 관공서와 하수처리장을 잇는 지하 3층 던전입니다. 다른 던전의 깊은 층을 통해서만 들어갈 수 있습니다.', [['지하연결 복도', '지하 3층']]],
  sewage_plant: ['하수처리장', '46~58', '연구소 폐수가 흘러드는 지역입니다. 남부 광산, 감염 연구소, 지하연결 복도, 남부 교전지에서 들어갈 수 있습니다.', [['하수처리장', '단층']]],
  infected_lab: ['감염 연구소', '54~70', '최종 지역입니다. 건물 5개가 지하 3층에서 하나로 연결되며, 마지막 보스는 프로토타입입니다.', [['중앙 연구소', '지하 3층 ~ 지상 8층'], ['실험 A동', '지하 5층 ~ 지상 2층'], ['실험 B동', '지하 4층 ~ 지상 3층'], ['연구소 병원', '지하 3층 ~ 지상 2층'], ['자재 창고', '지하 3층 ~ 지상 3층']]],
};
const SHAPE = {
  town_blue: [[394,570],[[496,130],[176,130],[176,798],[252,782],[324,758],[404,726],[452,699],[483,698],[549,708],[636,702],[622,683],[610,650],[609,566],[604,526],[588,494],[558,460],[532,422],[495,305],[493,286],[506,214],[496,130]]],
  town_red: [[1964,483],[[1808,130],[1809,262],[1806,289],[1787,333],[1752,377],[1747,398],[1750,421],[1779,487],[1792,530],[1822,548],[1856,578],[1876,606],[1901,661],[1920,690],[1975,747],[2011,775],[2070,812],[2111,851],[2179,894],[2180,898],[2224,902],[2224,130],[1808,130]]],
  west_plains: [[482,906],[[636,702],[549,708],[483,698],[452,699],[404,726],[324,758],[252,782],[176,798],[176,1158],[249,1147],[298,1132],[339,1125],[444,1123],[496,1114],[553,1091],[613,1055],[658,1036],[715,1031],[804,1038],[804,1010],[796,992],[790,957],[808,870],[786,856],[762,832],[708,758],[648,708],[636,702]]],
  south_mine: [[522,1248],[[804,1038],[715,1031],[658,1036],[634,1044],[553,1091],[496,1114],[444,1123],[339,1125],[298,1132],[249,1147],[176,1158],[176,1666],[860,1666],[878,1564],[900,1475],[910,1396],[925,1322],[926,1282],[919,1243],[910,1220],[864,1154],[828,1094],[804,1038]]],
  central_ridge: [[757,459],[[496,130],[506,214],[493,286],[495,305],[532,422],[544,442],[588,494],[604,526],[609,566],[608,637],[617,673],[636,702],[648,708],[716,766],[762,832],[786,856],[808,870],[857,811],[875,781],[901,706],[918,691],[943,653],[965,597],[1000,533],[1004,511],[1001,487],[964,351],[961,317],[973,286],[1006,240],[1023,209],[1035,173],[1040,130],[496,130]]],
  central_hwy: [[1730,798],[[1792,530],[1734,568],[1619,629],[1493,679],[1465,699],[1436,730],[1443,741],[1454,776],[1464,826],[1476,832],[1506,864],[1574,956],[1585,977],[1601,1041],[1611,1063],[1632,1090],[1652,1102],[1706,1072],[1806,1028],[1824,1014],[1886,948],[1914,928],[1956,906],[2006,892],[2048,888],[2180,898],[2179,894],[2111,851],[2070,812],[2030,788],[1975,747],[1920,690],[1901,661],[1876,606],[1856,578],[1822,548],[1792,530]]],
  south_hwy: [[1856,1167],[[2180,898],[2048,888],[2006,892],[1956,906],[1934,916],[1886,948],[1832,1006],[1806,1028],[1706,1072],[1652,1102],[1659,1154],[1644,1246],[1623,1305],[1582,1376],[1556,1450],[1558,1466],[1573,1497],[1633,1581],[1656,1606],[1691,1635],[1716,1666],[2224,1666],[2224,902],[2180,898]]],
  north_hwy: [[1564,450],[[1384,130],[1379,189],[1368,239],[1369,275],[1404,381],[1408,404],[1405,426],[1396,447],[1354,513],[1348,584],[1350,610],[1367,655],[1396,704],[1404,714],[1436,730],[1465,699],[1493,679],[1619,629],[1734,568],[1792,530],[1779,487],[1750,421],[1747,398],[1752,377],[1787,333],[1806,289],[1809,262],[1808,130],[1384,130]]],
  north_forest: [[1169,448],[[1040,130],[1035,173],[1023,209],[1006,240],[973,286],[961,317],[964,351],[995,463],[1004,511],[996,543],[972,586],[1016,584],[1131,593],[1198,606],[1219,600],[1239,589],[1284,554],[1314,536],[1352,526],[1354,513],[1364,494],[1396,447],[1405,426],[1408,404],[1404,381],[1369,275],[1368,239],[1379,189],[1384,130],[1040,130]]],
  infected_lab: [[1185,810],[[900,710],[875,781],[857,811],[808,870],[790,957],[796,992],[804,1010],[830,1004],[885,980],[918,970],[964,967],[1028,970],[1139,1001],[1163,1002],[1186,998],[1207,989],[1256,958],[1300,938],[1361,920],[1404,914],[1411,899],[1464,826],[1443,741],[1436,730],[1404,714],[1282,742],[1249,736],[1187,704],[1088,684],[1036,686],[952,710],[900,710]]],
  undercorridor: [[1433,1139],[[1464,826],[1405,909],[1404,914],[1412,925],[1421,958],[1423,983],[1419,1051],[1407,1085],[1388,1114],[1363,1169],[1340,1230],[1351,1237],[1422,1308],[1493,1397],[1556,1450],[1582,1376],[1623,1305],[1637,1271],[1657,1180],[1658,1128],[1652,1102],[1632,1090],[1611,1063],[1601,1041],[1585,977],[1574,956],[1506,864],[1476,832],[1464,826]]],
  sewage_plant: [[1247,1392],[[1340,1230],[1201,1234],[1139,1242],[1085,1244],[1047,1250],[1008,1274],[962,1340],[916,1370],[900,1475],[878,1564],[860,1666],[1716,1666],[1691,1635],[1656,1606],[1633,1581],[1573,1497],[1558,1466],[1556,1450],[1493,1397],[1422,1308],[1351,1237],[1340,1230]]],
  central_front: [[1178,629],[[1352,526],[1314,536],[1284,554],[1239,589],[1219,600],[1198,606],[1131,593],[1016,584],[972,586],[943,653],[925,682],[900,710],[952,710],[1036,686],[1088,684],[1187,704],[1249,736],[1282,742],[1404,714],[1367,655],[1353,622],[1348,584],[1352,526]]],
  south_front: [[1209,1112],[[1404,914],[1361,920],[1300,938],[1256,958],[1207,989],[1174,1001],[1139,1001],[1028,970],[964,967],[918,970],[885,980],[830,1004],[804,1010],[804,1038],[828,1094],[864,1154],[898,1200],[919,1243],[927,1296],[916,1370],[962,1340],[1008,1274],[1047,1250],[1201,1234],[1340,1230],[1363,1169],[1388,1114],[1407,1085],[1419,1051],[1423,983],[1421,958],[1412,925],[1404,914]]],
};
const SITES = { town_blue: [[408,548]], town_red: [[1976,461]], west_plains: [[400,870],[548,983],[400,955]], south_mine: [[574,1217],[546,1309]], central_ridge: [[830,386]], central_hwy: [[1643,767],[1804,859]], south_hwy: [[1784,1127],[1902,1232],[1929,1110]], north_hwy: [[1630,402],[1466,518],[1648,518]], north_forest: [[1209,399],[1109,508]], infected_lab: [[1110,751],[1260,751],[1222,827],[1110,873],[1260,879]], undercorridor: [[1433,1139]], sewage_plant: [[1247,1392]], central_front: [], south_front: [[1210,1194]] };
// 지하 통로: 수로-갱도, 갱도-하수처리장, 실험 A동-하수처리장, 남부 관공서-복도, 복도-하수처리장, 톨게이트-남부 고속도로
const TUNNELS = [[[400,955],[546,1309]],[[546,1309],[1247,1392]],[[1260,751],[1247,1392]],[[1902,1232],[1433,1139]],[[1433,1139],[1247,1392]],[[1804,859],[1929,1110]],[[1210,1194],[1247,1392]]];
// 이름표 자리 (겹치지 않게 지역 가운데에서 조금 옮긴 것)
const LABEL = { town_blue: [394,690], town_red: [1964,625], west_plains: [610,860], south_mine: [500,1440], central_ridge: [740,250], central_hwy: [1800,925], south_hwy: [1900,1400], north_hwy: [1590,240], north_forest: [1190,250], central_front: [1130,640], infected_lab: [1185,835], south_front: [1110,1090], undercorridor: [1490,1235], sewage_plant: [1247,1545] };
const HOME = { blue: ['town_blue', 'west_plains', 'south_mine', 'central_ridge'], red: ['town_red', 'central_hwy', 'south_hwy', 'north_hwy'] };
let side = 'blue';
const paths = () => Object.entries(SHAPE).map(([id, s]) => `<path class="area" data-id="${id}" d="M${s[1].join('L')}Z"/>`).join('');

// ── 직접 둘러보는 지도 ──
const board = (() => {
  const war = $('war'), frame = $('frame');
  let at = 'west_plains';
  const pct = ([x, y]) => `left:${((x - 176) / 20.48).toFixed(2)}%;top:${((y - 130) / 15.36).toFixed(2)}%`;
  war.insertAdjacentHTML('beforeend', `<svg viewBox="176 130 2048 1536" aria-hidden="true">${paths()}${TUNNELS.map((t) => `<path class="tun" d="M${t.join('L')}"/>`).join('')}<g id="pins"></g></svg>${Object.keys(M).map((id) => `<button type="button" data-id="${id}" style="${pct(LABEL[id])}">${M[id][0]}<small>레벨 ${M[id][1]}</small></button>`).join('')}`);
  const areas = [...war.querySelectorAll('.area')], tags = [...war.querySelectorAll('button')];
  const show = () => {
    const shut = at === (side === 'blue' ? 'town_red' : 'town_blue');
    for (const a of areas) a.setAttribute('class', `area${HOME[side].includes(a.dataset.id) ? ' home' : ''}${a.dataset.id === at ? ' sel' : ''}`);
    $('pins').before(areas.find((a) => a.dataset.id === at));
    for (const t of tags) t.setAttribute('aria-pressed', t.dataset.id === at);
    $('pins').innerHTML = SITES[at].map(([x, y]) => `<circle class="pin" cx="${x}" cy="${y}" r="17"/>`).join('');
    const m = M[at];
    $('info').innerHTML = `<h3>${m[0]}</h3><p class="lv">${shut ? '상대 진영 마을 (입장 불가)' : `적 레벨 ${m[1]}`}</p><p>${m[2]}</p><ul>${m[3].map(([n, f]) => `<li>${n}<span>${f}</span></li>`).join('')}</ul>`;
  };
  war.addEventListener('click', (e) => { const t = e.target.closest('[data-id]'); if (t) { at = t.dataset.id; show(); } });
  return () => { at = HOME[side][1]; show(); const b = tags.find((t) => t.dataset.id === at); frame.scrollLeft = b.offsetLeft - frame.clientWidth / 2; };
})();

// ── 지도를 따라 들어가는 길 ── 화면 가운데에 온 단락이 가리키는 지역으로 지도를 옮긴다
{
  const LATE = ['north_forest', 'undercorridor', 'sewage_plant', 'infected_lab'];
  const box = $('jmap'), earth = $('earth'), gauge = $('gauge');
  const steps = [...document.querySelector('.legs').children];
  const way = () => [...HOME[side], ...LATE];
  earth.insertAdjacentHTML('beforeend', `<svg viewBox="176 130 2048 1536">${paths()}<g id="trail"></g></svg>`);
  const areas = [...earth.querySelectorAll('.area')];
  $('gway').innerHTML = Array.from({ length: 8 }, (_, i) => `<li><a href="#s${i + 1}"></a></li>`).join('');
  const links = [...$('gway').querySelectorAll('a')];
  let now = steps[0];
  const cardOf = (s) => [...s.querySelectorAll('.card')].find((c) => !c.hidden);
  const regOf = (s) => s.dataset.reg || cardOf(s)?.dataset.reg;

  const camera = (reg) => {
    const W = box.clientWidth, H = box.clientHeight, slim = W < 900, fit = Math.max(W / 2048, H / 1536);
    const s = reg ? Math.max(fit, W / (slim ? 640 : 1150)) : fit;
    const [x, y] = reg ? SHAPE[reg][0] : [slim ? 1185 : 1200, 898];
    const tx = W * (!reg || slim ? .5 : x < 1200 ? .3 : .7), ty = H * (reg && slim ? .3 : .5);
    const hold = (v, min) => Math.min(0, Math.max(min, v));
    earth.style.transform = `translate(${hold(tx - (x - 176) * s, W - 2048 * s)}px,${hold(ty - (y - 130) * s, H - 1536 * s)}px) scale(${s})`;
  };
  const draw = () => {
    const rest = now.classList.contains('rest'), reg = regOf(now), list = way();
    // 정비 단락에서는 지도가 가려지므로 앞 구역에 머문다
    const from = rest ? steps.slice(0, steps.indexOf(now)).reverse().find((s) => s.dataset.no) : now;
    const no = Number(from?.dataset.no || (now.dataset.done ? 8 : 0)), mark = (now.dataset.mark || reg || '').split(' ');
    gauge.classList.toggle('on', no > 0);
    $('gnow').innerHTML = no ? `<b>레벨 ${from?.dataset.lv || M[list[no - 1]][1]}</b> ${from?.dataset.name || M[list[no - 1]][0]}` : '';
    links.forEach((a, i) => { a.textContent = M[list[i]][0]; a.className = i + 1 < no ? 'past' : ''; i + 1 === no ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); });
    gauge.style.setProperty('--go', Math.max(0, no - 1) / 7);
    if (rest) return;
    camera(reg);
    const mine = now.dataset.view === 'all' && now.id === 'side' ? HOME[side] : [];
    for (const a of areas) a.setAttribute('class', `area${mine.includes(a.dataset.id) ? ' home' : ''}${mark.includes(a.dataset.id) ? ' sel' : ''}`);
    $('trail').innerHTML = no || now.id === 'side' ? list.slice(1).map((id, i) => `<path class="${i + 2 <= no ? 'gone' : ''}" d="M${SHAPE[list[i]][0]}L${SHAPE[id][0]}"/>`).join('') + list.map((id, i) => `<circle class="${i + 1 <= no ? 'gone' : ''}" cx="${SHAPE[id][0][0]}" cy="${SHAPE[id][0][1]}" r="${i + 1 === no ? 15 : 9}"/>`).join('') : '';
  };
  // 카드는 지역 반대편에 둔다
  const place = () => { for (const s of steps) { const r = regOf(s); if (r) s.classList.toggle('east', SHAPE[r][0][0] < 1200); } };
  const pick = (v) => {
    const top = now.getBoundingClientRect().top;
    side = v;
    for (const b of document.querySelectorAll('[data-pick]')) b.setAttribute('aria-pressed', b.dataset.pick === side);
    for (const s of document.querySelectorAll('.legs [data-side]')) s.hidden = s.dataset.side !== side;
    place(); draw(); board();
    return top;
  };
  for (const b of document.querySelectorAll('[data-pick]')) b.addEventListener('click', () => {
    const own = gauge.contains(b) ? now : b, y = own.getBoundingClientRect().top;
    pick(b.dataset.pick);
    scrollBy(0, own.getBoundingClientRect().top - y);
  });
  for (const b of document.querySelectorAll('[data-go]')) b.addEventListener('click', () => { pick(b.dataset.go); $('ch1').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });
  const seen = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) { now = e.target; draw(); } }, { rootMargin: '-50% 0px -49% 0px' });
  steps.forEach((s) => seen.observe(s));
  new IntersectionObserver(([e]) => gauge.classList.toggle('off', !e.isIntersecting), { rootMargin: '-130px 0px -40% 0px' }).observe($('journey'));
  addEventListener('resize', () => { if (!now.classList.contains('rest')) camera(regOf(now)); });
  pick('blue');
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('live')));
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
  const WIDE = { akm: [1.3, 215], battle: [1.3, 215], dmr: [1.3, 215], sniper: [1.5, 212], amr: [1.5, 212], lmg: [1.5, 212], gpmg: [1.5, 212] };
  const ORDER = ['outfit', 'boots', 'belt', 'vest', 'head', 'weapon'], ROWS = ['head', 'vest', 'outfit', 'boots', 'belt', 'weapon'];
  const ZOOM = 1.04, wear = { head: 9, vest: 5, outfit: 6, boots: 4, belt: 6, weapon: 2 };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const arrow = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  $('slots').innerHTML = ROWS.map((k) => `<div class="slot"><span>${GEAR[k][0]}</span><button type="button" data-k="${k}" data-d="-1" aria-label="이전 ${GEAR[k][0]}">${arrow('M15 5l-7 7 7 7')}</button><b id="w-${k}"></b><button type="button" data-k="${k}" data-d="1" aria-label="다음 ${GEAR[k][0]}">${arrow('M9 5l7 7-7 7')}</button></div>`).join('');
  $('grades').innerHTML = Array.from({ length: 11 }, (_, i) => `<button type="button" data-g="${i + 1}" aria-label="${i + 1}등급" aria-pressed="false">${i + 1}</button>`).join('') + '<button type="button" class="rnd" data-g="0">랜덤 착용</button>';
  // 발바닥이 무대의 94% 높이에 오도록 놓는다
  const layer = (src, wide = 1.14, foot = 221) => { const w = ZOOM * wide * 100; return `<img src="img/${src}.webp" alt="" style="width:${w}%;left:${50 - w / 2}%;top:${94 - w * foot / 256}%">`; };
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
