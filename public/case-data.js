// AI 심문 추리 게임 — 사건 1: 탕비실 노트북 실종 사건 (데이터만, 코드와 분리)
const CASE = {
  id: 'case1',
  title: '탕비실 노트북 실종 사건',
  minutes: 45,
  company: '꿀벌컴퍼니',
  publicFacts:
    '오늘 오후 3시 꿀벌컴퍼니 신제품 "꿀벌톡 2.0" 발표가 있다. 한대표의 발표용 노트북이 13시 50분까지 대표실 책상에 있었는데, 14시 30분에 사라진 것이 발견됐다. 한대표는 입사 3개월 차 신입을 임시 조사관으로 임명했고, 조사관은 메신저로 직원들을 심문하고 있다. 용의자는 개발팀 박민재 대리, 마케팅팀 최서연 사원, 영업팀 오지훈 과장 세 명이다.',

  lead: { id: 'kim', name: '김팀장', role: '총무팀장', color: '#5e5ce6' },

  briefing: [
    '조사관님, 큰일 났어요. 대표님 발표용 노트북이 사라졌어요 😱',
    '1시 50분까지 대표실에 있었는데 2시 30분에 없어진 걸 발견했대요. 발표는 3시예요.',
    '그 시간에 대표실 근처에 있던 사람은 박민재 대리, 최서연 씨, 오지훈 과장 셋이에요. 각자 대화방 열어 뒀으니 심문해 주세요.',
    '지금까지 모은 증거는 증거함에 넣어 뒀어요. 대화 중에 + 버튼으로 증거를 들이밀 수 있어요.',
    '범인, 결정적 증거, 노트북 위치를 알아내면 보고 앱으로 올려 주세요. 한 번만 보고할 수 있으니 신중하게요!',
  ],

  suspects: [
    {
      id: 'park', name: '박민재', title: '개발팀 대리', age: 32, color: '#ff9f0a',
      opener: '네네 조사관님! 저 아무것도 안 했습니다 진짜로요 😅',
      persona: '32살 개발팀 대리. 야근 단골이고 사내에서 간식 도둑으로 유명하다. 능청스럽고 말이 많으며 농담으로 상황을 넘기려 한다. "아 진짜요~", "에이~" 같은 말버릇. 존댓말을 쓰지만 가볍다.',
      alibi: '14시부터 14시 30분까지 자리에서 코드 리뷰를 하고 있었다고 주장한다. (거짓말)',
      truth: '사실 14시 12분부터 14시 25분까지 탕비실에서 대표 전용 마카롱 상자를 몰래 열어 먹고 있었다. 노트북은 건드리지도 않았다. 탕비실에 숨어 있던 14시 22분쯤 오지훈 과장이 불룩한 쇼핑백을 들고 들어와 쌀 포대 앞에서 뭔가를 하다 나가는 걸 봤다. 마카롱이 들킬까 봐 아무에게도 말하지 않았다.',
      hidden: '탕비실에서 마카롱을 먹은 것, 그리고 오지훈 과장을 본 것',
      breakers: ['E2'],
      nervous: [],
      crackAllows: '이제 탕비실에서 대표 전용 마카롱을 몰래 먹었다는 걸 민망해하며 인정한다. 그리고 숨어 있던 14시 22분쯤 오지훈 과장이 불룩한 쇼핑백을 들고 와서 탕비실 쌀 포대 앞에서 뭔가를 하고 나가는 걸 봤다고 털어놓는다. 그게 노트북이었는지는 모른다.',
      unlock: { evidence: 'E7', lead: ['박대리 말 듣고 탕비실 가 봤는데요…', '쌀 포대가 이상하게 네모나게 불룩해요. 사진 찍어서 증거함에 넣었어요!'] },
      fallback: {
        deflect: ['에이~ 저 그 시간에 자리에서 코드 리뷰 하고 있었다니까요 😅', '아 진짜요~ 저 노트북엔 관심 없어요. 간식이면 몰라도… 아, 아무것도 아닙니다!', '제 자리 모니터 보시면 다 나와요~ 저는 결백합니다!'],
        crack: '아… 그 CCTV… 네, 맞아요. 사실 탕비실에서 대표님 마카롱을 몰래 먹고 있었어요 😭 근데요! 숨어 있을 때 오과장님이 불룩한 쇼핑백 들고 와서 쌀 포대 앞에서 뭔가 하시더라고요?',
      },
    },
    {
      id: 'choi', name: '최서연', title: '마케팅팀 사원', age: 29, color: '#ff375f',
      opener: '…네. 무슨 일로 연락하셨어요?',
      persona: '29살 마케팅팀 사원. 발표 자료를 직접 만들었다. 오늘 오전 대표와 발표 크레딧 문제로 언쟁을 했다. 날카롭고 방어적이며 말을 짧게 끊는다. 존댓말이지만 차갑다. 억울함이 섞여 있다.',
      alibi: '14시부터 14시 30분까지 자기 자리에서 발표 자료 마지막 수정을 했다고 주장한다. (사실이다)',
      truth: '노트북에는 손대지 않았다. 다만 대표가 자기 공을 가로챌까 봐 14시 05분에 발표 자료 파일을 개인 메일로 몰래 보냈다. 이건 회사 규정 위반이라 숨기고 있다. 그리고 14시쯤 오지훈 과장이 "발표 같이 한다"며 회의실 B에서 대표 노트북으로 리허설하는 걸 봤다.',
      hidden: '발표 자료를 개인 메일로 보낸 것, 그리고 오지훈 과장이 그 노트북을 들고 회의실 B에 있었던 것',
      breakers: ['E5'],
      nervous: [],
      crackAllows: '이제 발표 자료를 개인 메일로 보낸 걸 인정한다. 대표가 공을 가로챌까 봐 증거를 남기려 했다고 억울해하며 말한다. 그리고 14시쯤 오지훈 과장이 발표를 같이 한다며 회의실 B에서 바로 그 대표 노트북으로 리허설하는 걸 봤다고 털어놓는다.',
      unlock: { evidence: 'E6', lead: ['최서연 씨 말이 사실이면 오과장이 노트북을 들고 있었던 거네요.', 'IT팀에 오과장 PC 기록 요청했더니 이상한 검색 기록이 나왔어요. 증거함 확인해 주세요!'] },
      fallback: {
        deflect: ['저는 자리에서 자료 수정하고 있었어요. 확인해 보시면 되잖아요.', '노트북 없어지면 제일 손해 보는 게 저예요. 그 자료 제가 만든 거거든요.', '…그 얘기는 하고 싶지 않아요.'],
        crack: '…맞아요. 자료 제 메일로 보냈어요. 대표님이 또 자기가 다 한 것처럼 발표할까 봐요. 근데 노트북은 진짜 아니에요. 2시쯤 오과장님이 발표 같이 한다고 회의실 B에서 그 노트북으로 리허설하시던데요.',
      },
    },
    {
      id: 'oh', name: '오지훈', title: '영업팀 과장', age: 41, color: '#30d158',
      opener: '아이고 조사관님~ 제가 범인이면 손에 장을 지집니다 하하 😂',
      persona: '41살 영업팀 과장. 넉살 좋고 아재개그를 자주 한다. 웃음으로 상황을 넘기려 하지만 궁지에 몰리면 말이 빨라지고 횡설수설한다. "아이고", "하하" 같은 말버릇. 존댓말.',
      alibi: '14시부터 15시까지 자리에서 거래처와 통화하고 있었다고 주장한다. (거짓말)',
      truth: '진범. 발표를 같이 하게 돼서 14시에 대표실에서 노트북을 들고 회의실 B로 가 리허설을 했다. 14시 18분에 아이스 아메리카노를 노트북에 쏟았다. 14시 19분에 자기 PC로 "노트북 커피 쏟았을 때 쌀"을 검색했다. 14시 22분에 노트북을 쇼핑백에 넣어 탕비실로 가서 쌀 포대 속에 묻어 두었다. 쌀에 넣으면 마른다는 말을 믿었다. 악의는 없고 혼날까 봐 겁이 났다.',
      hidden: '노트북을 가져간 것, 커피를 쏟은 것, 탕비실 쌀 포대에 숨긴 것',
      breakers: ['E6', 'E7'],
      nervous: [
        { e: 'E3', text: 'E3(복도 CCTV 쇼핑백)을 보면 당황하며 "거래처에 줄 선물"이었다고 둘러댄다. 무슨 선물인지 물으면 말이 꼬인다. 노트북 얘기는 절대 인정하지 않는다.' },
        { e: 'E4', text: 'E4(회의실 B 커피 얼룩)를 보면 눈에 띄게 당황하며 "회의실이야 다들 쓰니까 누가 흘렸겠죠"라고 넘긴다. 회의실 B에 갔다는 건 인정하지 않는다.' },
      ],
      crackAllows: '이제 모든 걸 울먹이며 자백한다. 리허설하다 커피를 쏟았고, 쌀에 넣으면 마른다길래 탕비실 쌀 포대 안에 묻어 뒀다고. 노트북은 지금 탕비실 쌀 포대 안에 있다. 제발 대표님께 잘 말해 달라고 빈다.',
      unlock: { lead: ['오과장님이 자백했다고요?! 대단해요 조사관님 👏', '이제 보고 앱에서 범인, 결정적 증거, 노트북 위치를 정리해서 올려 주세요. 발표 전에!'] },
      fallback: {
        deflect: ['아이고 저는 2시부터 거래처랑 통화만 했습니다~ 영업맨의 하루가 다 그렇죠 하하', '노트북이요? 저는 노트북보다 노트에 적는 게 편한 사람입니다 하하하', '조사관님 오늘 표정이 너무 진지하신데요~ 커피라도 한잔… 아, 아닙니다!'],
        nervous: { E3: '아 그 쇼핑백이요? 하하… 거래처에 드릴 선물이었죠! 뭐였더라… 아무튼 선물이요!', E4: '어… 회의실이야 다들 쓰니까요~ 누가 흘렸겠죠 하하… 하…' },
        crack: '…조사관님, 죄송합니다 😭 리허설하다가 아아를 쏟았어요. 쌀에 넣으면 마른다길래… 탕비실 쌀 포대 안에 묻어 뒀어요. 대표님께 잘 좀 말씀해 주세요…',
      },
    },
  ],

  evidence: [
    { id: 'E1', title: '대표실 책상', sub: '13:50 마지막 확인', start: true, kind: 'svg', desc: '대표실 책상 사진. 노트북 충전기만 남아 있다. 13시 50분에 노트북이 있는 걸 마지막으로 확인했다.' },
    { id: 'E2', title: '탕비실 앞 CCTV', sub: '14:12:08', start: true, kind: 'svg', desc: '탕비실 앞 CCTV 14시 12분. 박민재 대리로 보이는 사람이 주위를 살피며 탕비실로 들어간다.' },
    { id: 'E3', title: '복도 CCTV', sub: '14:22:41', start: true, kind: 'svg', desc: '복도 CCTV 14시 22분. 오지훈 과장이 불룩한 쇼핑백을 들고 탕비실 쪽으로 간다.' },
    { id: 'E4', title: '회의실 B 카펫', sub: '14:30 미화원 제보', start: true, kind: 'svg', desc: '회의실 B 카펫의 큰 커피 얼룩. 14시 30분 미화원이 발견했다.' },
    { id: 'E5', title: '사내 메일 기록', sub: '14:05 외부 발송', start: true, kind: 'doc', desc: '사내 메일 기록. 최서연이 14시 05분에 "꿀벌톡2.0_발표자료_최종_진짜최종.pptx"를 개인 메일로 보냈다.',
      doc: [['발신', '최서연 (마케팅팀)'], ['수신', 'seoyeon.choi@개인메일'], ['시각', '14:05:12'], ['첨부', '꿀벌톡2.0_발표자료_최종_진짜최종.pptx'], ['비고', '외부 발송 · 보안 정책 위반 가능']] },
    { id: 'E6', title: 'IT팀 검색 기록', sub: '오지훈 PC 14:19', start: false, kind: 'doc', desc: 'IT팀이 제공한 오지훈 과장 PC의 검색 기록. 14시 19분에 "노트북 커피 쏟았을 때 쌀"을 검색했다.',
      doc: [['기기', 'SALES-PC-07 (오지훈)'], ['14:19:03', '노트북 커피 쏟았을 때'], ['14:19:20', '노트북 커피 쏟았을 때 쌀'], ['14:19:41', '쌀에 넣으면 몇 시간'], ['14:20:02', '대표님 화 안 내는 법']] },
    { id: 'E7', title: '탕비실 쌀 포대', sub: '김팀장 촬영', start: false, kind: 'svg', desc: '탕비실 20kg 쌀 포대 사진. 가운데가 이상하게 네모나게 불룩하다.' },
  ],

  locations: ['대표실 책상 서랍', '회의실 B 수납장', '탕비실 쌀 포대', '주차장 영업팀 차량'],
  answer: { culprit: 'oh', evidence: ['E6', 'E7'], location: '탕비실 쌀 포대' },

  leadHints: {
    start: '용의자마다 숨기는 게 하나씩 있는 것 같아요. 무작정 묻기보다 증거를 들이밀어 보세요. CCTV나 메일 기록 같은 거요.',
    one: '털어놓은 사람 얘기를 들어 보니 오과장님 쪽이 수상한데요? 새로 들어온 증거를 오과장님께 보여 주세요.',
    confessed: '자백까지 받았잖아요! 보고 앱에서 정리해서 올려 주세요.',
  },

  endings: {
    perfect: { title: '완벽한 해결', text: '쌀 포대에서 노트북을 꺼내 말리고, 발표 자료는 최서연 씨 메일에서 살려 냈어요. 발표는 정시에 시작했고, 한대표는 무대에서 "오늘의 MVP는 신입 조사관"이라고 말했어요. 오과장은 한 달 동안 탕비실 커피 담당이 됐고요.' },
    half: { title: '절반의 해결', text: '범인은 맞혔지만 근거나 위치가 엉성했어요. 오과장이 버티는 사이 시간이 흘러, 노트북은 결국 찾았지만 발표는 15분 늦게 시작했어요.' },
    wrong: { title: '오답', text: '엉뚱한 사람이 대표실로 불려 가 한참 혼났어요. 진짜 범인은 끝까지 웃으며 아재개그를 했고요. 사건은 미궁으로…' },
    timeout: { title: '시간 초과', text: '3시가 됐어요. 한대표는 화이트보드에 손으로 그림을 그리며 발표했어요. 의외로 반응은 좋았지만, 노트북은 다음 주에 쌀 냄새를 풍기며 발견됐어요.' },
  },
};

// 증거 그림 (임시 일러스트, 나중에 실제 이미지로 교체 가능)
export const EVIDENCE_SVG = {
  E1: `<svg viewBox="0 0 300 210"><rect width="300" height="210" fill="#e9dfd2"/><rect x="20" y="96" width="260" height="90" rx="6" fill="#9a6b45"/><rect x="20" y="96" width="260" height="12" fill="#b9845a"/><rect x="88" y="64" width="124" height="36" rx="4" fill="none" stroke="#7a5236" stroke-dasharray="6 5" stroke-width="2"/><text x="150" y="87" font-size="12" text-anchor="middle" fill="#7a5236">노트북 자리</text><path d="M212 90 C238 92 240 120 262 124" stroke="#333" stroke-width="4" fill="none"/><rect x="250" y="118" width="22" height="14" rx="3" fill="#444"/><circle cx="60" cy="80" r="14" fill="#fff" stroke="#ccc"/><rect x="225" y="18" width="62" height="20" rx="4" fill="#0008"/><text x="256" y="32" font-size="11" text-anchor="middle" fill="#fff">13:50</text></svg>`,
  E2: `<svg viewBox="0 0 300 210"><rect width="300" height="210" fill="#2b2f33"/><g opacity=".15">${Array.from({length:21},(_,i)=>`<rect y="${i*10}" width="300" height="1" fill="#fff"/>`).join('')}</g><rect x="180" y="40" width="70" height="140" fill="#3d4349" stroke="#596068"/><text x="215" y="34" font-size="11" text-anchor="middle" fill="#9aa">탕비실</text><circle cx="140" cy="88" r="15" fill="#8a9096"/><path d="M118 180 L124 112 Q140 100 156 112 L162 180Z" fill="#8a9096"/><path d="M154 92 L168 84" stroke="#8a9096" stroke-width="5"/><rect x="104" y="58" width="72" height="16" rx="3" fill="#ffd60a"/><text x="140" y="70" font-size="10" text-anchor="middle" fill="#000">박민재(추정)</text><text x="8" y="16" font-size="10" fill="#fff" font-family="monospace">CAM-03 탕비실 앞</text><text x="8" y="200" font-size="10" fill="#fff" font-family="monospace">2026-12-01 14:12:08</text><circle cx="288" cy="12" r="4" fill="#ff453a"/></svg>`,
  E3: `<svg viewBox="0 0 300 210"><rect width="300" height="210" fill="#2b2f33"/><g opacity=".15">${Array.from({length:21},(_,i)=>`<rect y="${i*10}" width="300" height="1" fill="#fff"/>`).join('')}</g><path d="M0 180 L300 180" stroke="#596068"/><circle cx="110" cy="86" r="15" fill="#8a9096"/><path d="M88 180 L94 110 Q110 98 126 110 L132 180Z" fill="#8a9096"/><rect x="132" y="112" width="54" height="50" rx="6" fill="#c7a46b"/><path d="M140 112 Q159 92 178 112" stroke="#c7a46b" stroke-width="4" fill="none"/><rect x="72" y="56" width="76" height="16" rx="3" fill="#ffd60a"/><text x="110" y="68" font-size="10" text-anchor="middle" fill="#000">오지훈(추정)</text><path d="M200 140 L260 140" stroke="#fff" stroke-width="2" marker-end="url(#a)"/><defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="#fff"/></marker></defs><text x="230" y="132" font-size="10" text-anchor="middle" fill="#ccc">탕비실 방향</text><text x="8" y="16" font-size="10" fill="#fff" font-family="monospace">CAM-05 2층 복도</text><text x="8" y="200" font-size="10" fill="#fff" font-family="monospace">2026-12-01 14:22:41</text><circle cx="288" cy="12" r="4" fill="#ff453a"/></svg>`,
  E4: `<svg viewBox="0 0 300 210"><rect width="300" height="210" fill="#6f7785"/><g opacity=".25">${Array.from({length:16},(_,i)=>`<rect x="${i*20}" width="10" height="210" fill="#596170"/>`).join('')}</g><path d="M120 70 C160 50 220 80 210 120 C230 150 170 170 140 150 C100 160 80 120 120 70Z" fill="#5a3a22" opacity=".85"/><circle cx="96" cy="150" r="18" fill="none" stroke="#5a3a22" stroke-width="4" opacity=".7"/><rect x="216" y="14" width="74" height="20" rx="4" fill="#0008"/><text x="253" y="28" font-size="11" text-anchor="middle" fill="#fff">회의실 B</text></svg>`,
  E7: `<svg viewBox="0 0 300 210"><rect width="300" height="210" fill="#dfe5e1"/><rect x="0" y="170" width="300" height="40" fill="#b9c2bd"/><path d="M90 40 Q150 26 210 40 L224 178 Q150 192 76 178Z" fill="#f4ecd8" stroke="#c9b98e" stroke-width="2"/><rect x="118" y="96" width="66" height="46" rx="4" fill="#e9dcbc" stroke="#c9b98e" stroke-dasharray="4 3"/><text x="150" y="74" font-size="18" text-anchor="middle" fill="#7a5c2e" font-weight="700">햅쌀 20kg</text><path d="M98 40 Q150 54 202 40" stroke="#c9b98e" stroke-width="3" fill="none"/><text x="150" y="162" font-size="11" text-anchor="middle" fill="#7a5c2e">?</text></svg>`,
};

export default CASE;
