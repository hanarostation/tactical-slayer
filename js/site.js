{
// 이메일 주소 복사 (고객지원 · 계정 삭제)
for (const b of document.querySelectorAll('[data-copy]')) b.addEventListener('click', async () => {
  const old = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = '복사했습니다'; }
  catch { b.textContent = '주소를 길게 눌러 복사하세요'; }
  setTimeout(() => (b.textContent = old), 2500);
});

// 탈것 슬라이드 (vendor/swiper)
if (window.Swiper && document.getElementById('cars')) new Swiper('#cars', { slidesPerView: 1.5, spaceBetween: 14, watchOverflow: true, keyboard: { enabled: true }, navigation: { prevEl: '#prev', nextEl: '#next' }, breakpoints: { 600: { slidesPerView: 2.5, spaceBetween: 18 }, 900: { slidesPerView: 4, spaceBetween: 20 } } });

const pts = document.getElementById('pts');
if (pts) {
  // 게임 데이터(src/game/data/world.ts · dungeons.ts · level-balance.ts)와 같은 값. 게임을 고치면 여기도 고친다.
  const M = {
    town_blue: ['청색 마을', .05, .24, '1~20', '청색 진영이 서부 평야 뒤에 세운 마을. 상인과 교관, 병원이 있고 마을 안에서는 전투가 없습니다.', [['지하 갱도', '지하 7층']]],
    town_red: ['적색 마을', .95, .23, '1~20', '적색 진영이 중앙 고속도로 뒤에 세운 마을. 상인과 교관, 병원이 있고 마을 안에서는 전투가 없습니다.', [['폐 보급창고', '지하 4층 ~ 지상 3층']]],
    west_plains: ['서부 평야', .106, .493, '20~27', '연구소 사고 뒤 가장 먼저 봉쇄된 들판. 종합 병원과 관공서에 남은 사람들이 그대로 감염됐습니다.', [['종합 병원', '지상 8층'], ['관공서', '지하 1층 ~ 지상 5층'], ['지하 수로', '지하 6층']]],
    south_mine: ['남부 광산', .128, .803, '26~35', '문을 닫은 노천 광산. 관리소 2층에 두 진영이 함께 쓰는 거점이 있고, 갱도는 하수처리장까지 뻗습니다.', [['광산 관리소', '지상 3층'], ['지하 갱도', '지하 6층']]],
    central_ridge: ['중부 산맥', .2, .06, '33~43', '연구소를 내려다보는 바위 산맥. 약탈자와 껍질 변이체가 고갯길을 나눠 가졌습니다.', [['야생 동굴', '지하 5층']]],
    central_hwy: ['중앙 고속도로', .8, .43, '20~27', '피난 차량이 멈춰 선 고속도로. 마지막 수송대와 함께 감염이 들어왔습니다.', [['도로 관리 사무소', '지상 5층'], ['지하 톨게이트', '지하 3층']]],
    south_hwy: ['남부 고속도로', .9, .76, '26~35', '기름에 젖은 화물 도로. 지하 차도 2층에 두 진영이 함께 쓰는 거점이 있습니다.', [['지하 차도', '지하 3층'], ['관공서', '지하 3층 ~ 지상 3층']]],
    north_hwy: ['북부 고속도로', .75, .06, '33~43', '공항과 시청으로 이어지는 도심 도로. 무너진 건물 사이를 약탈자 저격수가 지킵니다.', [['공항', '지하 1층 ~ 지상 4층'], ['시청', '지상 5층'], ['대형마트', '지상 3층']]],
    north_forest: ['북부 숲', .47, .06, '42~54', '탈출한 실험체가 숨어든 숲. 두 진영의 선발대가 처음으로 맞부딪칩니다.', [['기상 관측소', '지하 5층 ~ 지상 3층'], ['야생 동굴', '지하 5층']]],
    undercorridor: ['지하연결 복도', .6, .68, '46~58', '남부 관공서와 하수처리장을 잇는 지하 3개 층. 두 진영이 좁은 통로에서 맞붙습니다.', [['지하연결 복도', '지하 3층']]],
    sewage_plant: ['하수처리장', .44, .95, '46~58', '연구소의 배양액이 흘러드는 하수 시설. 던전 깊은 층의 통로로만 들어갑니다.', [['하수처리장', '단층']]],
    infected_lab: ['감염 연구소', .492, .407, '54~70', '프로젝트 키메라가 시작된 곳. 다섯 건물이 지하 3층에서 이어지고, 완성형 실험체가 깨어났습니다.', [['중앙 연구소', '지하 3층 ~ 지상 8층'], ['실험 A동', '지하 5층 ~ 지상 2층'], ['실험 B동', '지하 4층 ~ 지상 3층'], ['연구소 병원', '지하 3층 ~ 지상 2층'], ['자재 창고', '지하 3층 ~ 지상 3층']]],
  };
  const ROADS = [['town_blue','west_plains'],['west_plains','central_ridge'],['west_plains','south_mine'],['central_ridge','north_forest'],['central_ridge','infected_lab'],['north_forest','infected_lab'],['north_forest','north_hwy'],['north_hwy','central_hwy'],['central_hwy','town_red'],['central_hwy','south_hwy']];
  const TUNNELS = [['west_plains','south_mine'],['south_mine','sewage_plant'],['infected_lab','sewage_plant'],['south_hwy','undercorridor'],['undercorridor','sewage_plant']];
  const HOME = { blue: ['town_blue','west_plains','south_mine','central_ridge'], red: ['town_red','central_hwy','south_hwy','north_hwy'] };
  const foe = (s) => (s === 'blue' ? 'town_red' : 'town_blue');
  let side = 'blue', at = 'west_plains';

  const lines = document.getElementById('lines');
  const drawLines = () => {
    const box = pts.parentElement.getBoundingClientRect(), p = pts.getBoundingClientRect();
    lines.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    const xy = (id) => [p.left - box.left + M[id][1] * p.width, p.top - box.top + M[id][2] * p.height];
    const one = ([a, b], dash) => { const [x1, y1] = xy(a), [x2, y2] = xy(b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${dash ? '#7d8572' : '#454b3e'}" stroke-width="${dash ? 2 : 4}"${dash ? ' stroke-dasharray="3 7"' : ''}/>`; };
    lines.innerHTML = ROADS.map((r) => one(r)).join('') + TUNNELS.map((r) => one(r, true)).join('');
  };
  pts.innerHTML = Object.entries(M).map(([id, m]) => `<button type="button" data-id="${id}" style="left:${m[1] * 100}%;top:${m[2] * 100}%"><span>${m[0]}<small>Lv ${m[3]}</small></span></button>`).join('');
  const show = () => {
    for (const b of document.querySelectorAll('[data-pick]')) b.setAttribute('aria-pressed', b.dataset.pick === side);
    for (const b of pts.children) {
      const id = b.dataset.id;
      b.className = HOME[side].includes(id) ? 'mine' : '';
      b.setAttribute('aria-pressed', id === at);
    }
    const m = M[at], shut = at === foe(side);
    document.getElementById('info').innerHTML = `<h3>${m[0]}</h3><p class="lv">${shut ? '상대 진영 마을이라 들어갈 수 없습니다' : `적 레벨 ${m[3]}`}</p><p>${m[4]}</p><ul>${m[5].map(([n, f]) => `<li>${n}<span>${f}</span></li>`).join('')}</ul>`;
  };
  for (const b of document.querySelectorAll('[data-pick]')) b.addEventListener('click', () => {
    side = b.dataset.pick; at = HOME[side][1]; show();
  });
  pts.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { at = b.dataset.id; show(); } });
  show();
  const ro = new ResizeObserver(drawLines); ro.observe(pts);
}
}
