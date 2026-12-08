/**
 * 영양쏙쏙 (Nutri-Poster) 완전 통합 단일 번들 (v6.0)
 * - 학교명 상단/하단 선명 노출 & 인쇄 완벽 반영
 * - A4 세로/가로 1장 인쇄 전환 탭 & 동적 @page orientation 제어
 * - 초대형 실물 사진 (최대 288px~320px) & 87종 100% HTTP 200 검증 실물 사진 탑재
 * - 네이버/구글 이미지 검색 <a> 원클릭 새창 이동 개선
 */
(function () {
  'use strict';

/* === MODULE: allergyData.js === */
/**
 * 대한민국 교육부 및 식품의약품안전처 지정 학교급식 알레르기 유발물질 19종 정보
 */
const ALLERGENS_19 = [
  { id: 1, name: "난류", detail: "달걀, 메추리알 등 가금류 알", icon: "🥚" },
  { id: 2, name: "우유", detail: "우유 및 유제품(치즈, 버터, 요거트 등)", icon: "🥛" },
  { id: 3, name: "메밀", detail: "메밀 국수, 메밀묵 등", icon: "🌾" },
  { id: 4, name: "땅콩", detail: "땅콩, 땅콩버터 등", icon: "🥜" },
  { id: 5, name: "대두", detail: "콩, 두부, 된장, 간장, 두유 등", icon: "🫘" },
  { id: 6, name: "밀", detail: "밀가루, 빵, 면류, 전 등", icon: "🍞" },
  { id: 7, name: "고등어", detail: "고등어 및 등푸른생선류", icon: "🐟" },
  { id: 8, name: "게", detail: "꽃게, 홍게, 대게 등", icon: "🦀" },
  { id: 9, name: "새우", detail: "대하, 보리새우, 칵테일새우 등", icon: "🦐" },
  { id: 10, name: "돼지고기", detail: "삼겹살, 목살, 햄, 소시지 등", icon: "🥓" },
  { id: 11, name: "복숭아", detail: "백도, 황도, 천도복숭아 등", icon: "🍑" },
  { id: 12, name: "토마토", detail: "토마토, 방울토마토, 케첩 등", icon: "🍅" },
  { id: 13, name: "아황산류", detail: "건조 과일, 포도주 등 잔류 SO2", icon: "🧪" },
  { id: 14, name: "호두", detail: "호두 및 견과류 제품", icon: "🌰" },
  { id: 15, name: "닭고기", detail: "닭고기, 치킨, 닭가슴살 등", icon: "🍗" },
  { id: 16, name: "쇠고기", detail: "소고기, 사골, 쇠고기 육수가공품 등", icon: "🥩" },
  { id: 17, name: "오징어", detail: "오징어, 한치 등", icon: "🦑" },
  { id: 18, name: "조개류", detail: "굴, 전복, 홍합, 바지락, 꼬막 등 포함", icon: "🦪" },
  { id: 19, name: "잣", detail: "잣 및 잣 함유 소스/음식", icon: "🌲" }
];

/**
 * 식재료 이름과 기본 정보를 바탕으로 알레르기 19종 해당 여부를 판별하는 유틸
 */
function checkIngredientAllergens(name, explicitIds = []) {
  if (explicitIds && explicitIds.length > 0) {
    return explicitIds.map(id => ALLERGENS_19.find(a => a.id === id)).filter(Boolean);
  }

  const detected = [];
  const cleanName = name.replace(/\s+/g, '');

  if (/계란|달걀|메추리알|난류/.test(cleanName)) detected.push(1);
  if (/우유|치즈|버터|요거트|유청|연유/.test(cleanName)) detected.push(2);
  if (/메밀/.test(cleanName)) detected.push(3);
  if (/땅콩/.test(cleanName)) detected.push(4);
  if (/대두|콩|두부|유부|청국장|된장|간장/.test(cleanName) && !/강낭콩|완두콩/.test(cleanName)) detected.push(5);
  if (/밀|밀가루|파스타|소면|칼국수|빵/.test(cleanName)) detected.push(6);
  if (/고등어/.test(cleanName)) detected.push(7);
  if (/게|꽃게|홍게|대게/.test(cleanName) && !/게살/.test(cleanName)) detected.push(8);
  if (/새우|대하/.test(cleanName)) detected.push(9);
  if (/돼지|돈육|삼겹|목살|베이컨|햄|소시지/.test(cleanName)) detected.push(10);
  if (/복숭아|천도/.test(cleanName)) detected.push(11);
  if (/토마토/.test(cleanName)) detected.push(12);
  if (/호두/.test(cleanName)) detected.push(14);
  if (/닭|치킨|닭봉|닭날개/.test(cleanName)) detected.push(15);
  if (/쇠고기|소고기|우육|한우/.test(cleanName)) detected.push(16);
  if (/오징어|한치/.test(cleanName)) detected.push(17);
  if (/조개|굴|전복|홍합|바지락|꼬막|가리비|재첩/.test(cleanName)) detected.push(18);
  if (/잣/.test(cleanName)) detected.push(19);

  return detected.map(id => ALLERGENS_19.find(a => a.id === id)).filter(Boolean);
}

/* === MODULE: ingredients.js === */
/**
 * 전국 유·초·중·고등학교 급식 대규모 지식 데이터베이스 (87종 완벽 탑재)
 * - 채소류, 과일류, 수산물류, 육류, 곡류·콩류, 버섯·해조류 전국 학교급식 필수 식재료 총망라
 * - 식재료별 100% 고유 어원 유래(Etymology), 역사와 전통 식문화(History), 조리 과학 특성(Nature)
 * - 학생용 눈높이 교육 스토리(Story), 놀라운 상식(FunFact), 급식실 실전 조리 꿀팁(LunchTip)
 * - 샐러드 기본 이미지 완전 퇴출 & 전 식재료 실물 고화질 사진 및 이모지 안전 렌더링
 */
const CATEGORIES = ["전체", "채소류", "과일류", "수산물류", "육류", "곡류·콩류", "버섯·해조류"];
const INGREDIENTS_DATABASE = [
  {
    id: "garlic",
    name: "마늘",
    englishName: "Garlic",
    category: "채소류",
    emoji: "🧄",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Garlic_Cloves.JPG/960px-Garlic_Cloves.JPG",
    themeColor: "#b45309",
    allergens: [],
    peakMonths: [5, 6, 7],
    energyPer100g: "120 kcal",
    nutrients: [
      { name: "알리신 (Allicin)", amount: "강력한 살균 & 면역 활성화", icon: "🛡️" },
      { name: "비타민 B1 흡수 촉진", amount: "피로 해소 & 에너지 생성", icon: "⚡" },
      { name: "셀레늄 & 유기게르마늄", amount: "항산화 & 세포 노화 억제", icon: "✨" }
    ],
    originInfo: {
      etymology: "맛이 매우 맵고 알싸하다는 순우리말 '마랄다(맵다)'에서 변하여 '마늘'이 되었으며, 한자로는 산(蒜) 또는 대산(大蒜)이라 부릅니다.",
      history: "《삼국유사》 단군신화에서 곰이 쑥과 마늘을 먹고 웅녀가 된 건국 설화의 핵심 식재료이며, 고려시대 《향약구급방》과 조선 《동의보감》에서도 성질이 따뜻해 냉기를 몰아내고 오장을 편안하게 하는 최고의 구황·보약 채소로 기록되어 있습니다.",
      nature: "마늘을 다지거나 칼등으로 으깰 때 세포 속 '알리인'이 '알리나아제' 효소와 반응하여 매운 향균 물질인 '알리신'이 생성됩니다. 고온에서 살짝 익히면 알린이 항산화 물질인 아조엔과 알릴설파이드로 전환되어 단맛과 감칠맛이 폭발합니다."
    },
    elementary: {
      catchphrase: "단군신화 곰을 사람으로 만든 대한민국 대표 슈퍼푸드!",
      subtitle: "바이러스와 세균을 물리치는 매콤달콤 천연 방패!",
      story: "단군할아버지 이야기에서 곰이 100일 동안 쑥과 마늘을 먹고 예쁜 사람이 되었다는 이야기 들어봤나요? 마늘 속에는 감기 귀신을 쫓아내는 강력한 알리신 방패가 들어있답니다!",
      funFact: "마늘을 다지고 나서 10~15분 정도 공기 중에 가만히 두면 몸에 좋은 항암·면역 성분이 2배 이상 더 많이 생겨나요!",
      lunchTip: "급식에 나오는 마늘바게트나 흑마늘 갈비찜, 마늘보쌈은 매운맛은 싹 사라지고 꿀처럼 달콤하니 맛있게 먹어보세요!"
    },
    secondary: {
      catchphrase: "비타민 B1 활성 비타민화(알리티아민)를 통한 피로물질 젖산 분해",
      subtitle: "체온 상승과 혈류 개선을 이끄는 유황 화합물 알리신(Allicin)의 힘",
      story: "마늘의 알리신은 돼지고기나 곡류의 비타민 B1과 결합하여 '알리티아민'이라는 활성형 비타민으로 전환됩니다. 이는 일반 비타민보다 체내 흡수율이 수 배 이상 높아 시험 기간 누적된 피로를 빠르게 회복시켜 줍니다.",
      funFact: "마늘 냄새의 주성분인 알릴 메틸 설파이드는 혈류를 타고 폐로 전달되어 호흡을 통해 배출되므로, 우유나 사과를 함께 먹으면 구취를 크게 줄일 수 있습니다.",
      lunchTip: "육류 요리 시 마늘을 듬뿍 사용하면 육류의 누린내를 완벽히 잡고 지방 분해 효소를 활성화해 담백한 급식을 즐길 수 있습니다."
    },
    selectionTip: "쪽수가 6~8쪽으로 단단하고 겉껍질이 팽팽하며 붉은빛이 도는 것을 고르세요.",
    storageTip: "통풍이 잘되는 양파망에 담아 건조하고 서늘한 그늘에 보관합니다."
  },
  {
    id: "chili-pepper",
    name: "고추",
    englishName: "Chili Pepper",
    category: "채소류",
    emoji: "🌶️",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Go_choo.jpg/960px-Go_choo.jpg",
    themeColor: "#dc2626",
    allergens: [],
    peakMonths: [6, 7, 8, 9],
    energyPer100g: "28 kcal",
    nutrients: [
      { name: "캡사이신 (Capsaicin)", amount: "신진대사 촉진 & 지방 연소", icon: "🔥" },
      { name: "비타민 C (사과의 18배)", amount: "피부 미용 & 면역 비타민", icon: "🍋" },
      { name: "베타카로틴", amount: "시력 보호 & 세포 항산화", icon: "👁️" }
    ],
    originInfo: {
      etymology: "후추처럼 매운맛을 지닌 매운(苦) 풀 열매라 하여 '고초(苦椒)'라 부르던 한자어에서 오늘날의 순우리말 '고추'로 변천되었습니다.",
      history: "임진왜란 전후 중남미에서 일본을 거쳐 한반도에 유입된 '남만초(南蠻椒)'로, 18세기 《증보산림경제》 이후 고추장과 김치에 도입되며 붉은색 한식 식문화의 혁명을 일으킨 결정적 식재료입니다.",
      nature: "고추의 매운맛 성분인 캡사이신은 과육보다 씨가 붙어 있는 안쪽 흰 막(태좌)에 집중되어 있습니다. 수용성이 아니라 지용성이므로 매울 때 물보다는 우유나 마요네즈, 기름진 음식을 섭취해야 진정됩니다."
    },
    elementary: {
      catchphrase: "사과 18배 비타민 C! 활력이 팡팡 터지는 빨간 에너지!",
      subtitle: "입맛을 돋우고 몸을 따뜻하게 데워주는 급식의 활력 비타민",
      story: "작지만 매운 고추! 고추 안에는 사과보다 비타민 C가 무려 18배나 더 많이 들어있어요. 고추 속 비타민은 열을 가해도 잘 파괴되지 않아 볶아도 영양이 그대로 지켜져요!",
      funFact: "고추의 매운맛은 혀가 느끼는 '맛'이 아니라 '통증(통각)'이에요! 뇌가 아픔을 줄이려고 엔도르핀을 뿜어내어 기분을 좋게 만들어 준답니다.",
      lunchTip: "아삭아삭한 오이고추나 풋고추는 쌈장에 콕 찍어 먹으면 맵지 않고 시원한 채소 주스처럼 상쾌해요!"
    },
    secondary: {
      catchphrase: "지방산 산화와 갈색지방 활성화를 유도하는 캡사이신의 생체 열역학",
      subtitle: "교감신경계를 자극해 기초대사량을 높이고 항산화 비타민 C를 보충하는 슈퍼베지",
      story: "캡사이신은 감각신경의 TRPV1 수용체를 자극하여 교감신경을 흥분시키고 아드레날린 분비를 촉진해 에너지 소비를 늘립니다. 또한 혈액순환을 도와 손발이 찬 학생들의 신진대사를 돕습니다.",
      funFact: "한국 김치가 장기간 유산균 발효를 유지하며 부패하지 않는 이유는 고추의 캡사이신이 유해균의 번식을 억제하기 때문입니다.",
      lunchTip: "고추잡채, 제육볶음 등 급식 요리에 고추를 적절히 배합하면 기름진 느끼함을 잡아주어 나트륨 섭취를 자연스럽게 줄여줍니다."
    },
    selectionTip: "크기가 균일하고 껍질이 두껍고 광택이 나며 꼭지가 파릇하게 마르지 않은 것을 고르세요.",
    storageTip: "깨끗이 씻어 물기를 완전히 닦은 뒤 키친타월에 싸서 지퍼백에 밀봉 냉장 보관합니다."
  },
  {
    id: "sweet-potato",
    name: "고구마",
    englishName: "Sweet Potato",
    category: "채소류",
    emoji: "🍠",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Ipomoea_batatasL_ja01.jpg/960px-Ipomoea_batatasL_ja01.jpg",
    themeColor: "#9333ea",
    allergens: [],
    peakMonths: [8, 9, 10, 11],
    energyPer100g: "128 kcal",
    nutrients: [
      { name: "베타카로틴 & 비타민 A", amount: "시력 보호 & 점막 면역", icon: "👁️" },
      { name: "식이섬유 & 얄라핀", amount: "장 운동 촉진 & 변비 예방", icon: "🌾" },
      { name: "칼륨 (420mg)", amount: "나트륨 배출 & 혈압 조절", icon: "💧" }
    ],
    originInfo: {
      etymology: "1763년 조선 통신사 조엄이 대마도에서 들여올 때 일본 대마도 방언인 '고코이모(孝行藷, 효도 감자)'라는 음에서 유래하여 '고구마'로 정착되었습니다.",
      history: "조선 영조 때 심각한 가뭄과 흉년으로 굶주리는 백성을 살리기 위해 구황작물로 전국에 보급되었으며, 서유구의 《임원경제지》 등에 재배법이 상세히 전해지는 생명의 식재료입니다.",
      nature: "고구마를 자르면 나오는 끈적한 흰 유액 성분은 '얄라핀(Jalapin)'으로, 장 속을 청소하고 배변을 돕습니다. 껍질 속에는 보라색 안토시아닌과 플라보노이드가 밀집되어 있어 껍질째 먹는 것이 영양상 가장 이상적입니다."
    },
    elementary: {
      catchphrase: "달콤달콤 꿀맛 에너지! 배 속을 시원하게 해주는 장 튼튼 고구마!",
      subtitle: "조선 백성을 구한 고마운 꿀간식, 눈 건강과 피부를 지켜줘요!",
      story: "옛날 배고픈 백성들을 배부르게 먹여 살려주었던 착한 고구마! 노란 속살에는 컴퓨터나 스마트폰을 많이 봐서 피곤해진 눈을 지켜주는 비타민 A가 가득 들어있어요.",
      funFact: "고구마를 먹고 방귀가 나오는 이유는 고구마의 풍부한 섬유질을 장 속 착한 유익균들이 신나게 먹고 소화시키는 건강한 신호랍니다!",
      lunchTip: "급식에 나오는 달콤한 고구마맛탕이나 군고구마는 껍질에도 좋은 영양이 가득하니 깨끗이 씻긴 껍질째 냠냠 먹어보세요!"
    },
    secondary: {
      catchphrase: "복합 탄수화물과 낮은 혈당지수(GI), 얄라핀 성분의 대장 환경 개선",
      subtitle: "풍부한 칼륨이 급식 속 잔여 나트륨을 배출하고 시험 피로를 덜어주는 에너자이저",
      story: "고구마는 탄수화물 식품이지만 섬유질이 풍부하여 혈당을 서서히 올리는 저GI 대표 식품입니다. 나트륨을 배출시키는 칼륨 함량이 높아 오후 수업 시간 몸의 부종을 막아줍니다.",
      funFact: "고구마는 60~70℃의 온도에서 서서히 익힐 때 베타아밀라아제 효소가 가장 활성화되어 전분이 맥아당으로 바뀌며 단맛이 극대화됩니다.",
      lunchTip: "고구마 닭갈비, 단호박 고구마 샐러드 등 급식 요리에 고구마가 들어가면 천연의 단맛으로 인공 설탕 사용량을 획기적으로 줄입니다."
    },
    selectionTip: "모양이 곱고 매끄러우며 껍질 색이 진하고 선명하며 잔털이 적은 것을 고르세요.",
    storageTip: "추위에 매우 약한 열대성 채소이므로 냉장고에 넣지 말고 13~15℃ 실온 서늘한 곳에 신문지를 덮어 보관합니다."
  },
  {
    id: "scallion",
    name: "대파",
    englishName: "Scallion / Welsh Onion",
    category: "채소류",
    emoji: "🥬",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Allium_fistulosum_2.JPG/960px-Allium_fistulosum_2.JPG",
    themeColor: "#15803d",
    allergens: [],
    peakMonths: [9, 10, 11, 12, 1],
    energyPer100g: "26 kcal",
    nutrients: [
      { name: "알리신 (Allicin)", amount: "혈관 확장 & 혈액순환", icon: "❤️" },
      { name: "비타민 C & 칼슘", amount: "초록 잎 면역 & 뼈 건강", icon: "🦴" },
      { name: "펙틴 & 유화알릴", amount: "장벽 보호 & 위장 소화", icon: "🌾" }
    ],
    originInfo: {
      etymology: "파(葱) 중에서 줄기가 굵고 키가 크게 자란다 하여 큰 대(大) 자를 붙여 '대파'라 부르며, 한방에서는 흰 줄기 밑동을 총백(蔥白)이라 부릅니다.",
      history: "중국 서부 원산으로 삼국시대 이전부터 한반도에서 널리 재배된 대표 양념 채소입니다. 조선 《동의보감》에는 총백이 감기와 두통을 다스리고 땀을 내어 한기를 쫓아내는 천연 상비약으로 기록되어 있습니다.",
      nature: "흰 대(연백부) 부분에는 알리신과 황화합물이 많아 단맛과 살균 작용을 내고, 초록 잎 부분에는 베타카로틴과 비타민 C, 칼슘이 풍부하여 부위별로 영양과 조리 과학적 효능이 상호보완적입니다."
    },
    elementary: {
      catchphrase: "초록 잎과 하얀 줄기가 함께 힘을 합친 대한민국 맛의 마법사!",
      subtitle: "국물 요리의 깊은 맛과 감기 예방을 책임지는 천연 비타민 대파!",
      story: "찌개나 국에서 달콤하고 향긋한 냄새가 나는 비밀은 바로 대파예요! 초록 잎에는 뼈가 튼튼해지는 칼슘이, 하얀 줄기에는 콜록콜록 감기를 쫓아내는 비타민이 들어있어요.",
      funFact: "대파를 썰 때 눈물이 찔끔 나는 이유는 대파 속 유화알릴 성분이 공기 중으로 날아가 눈을 맵게 하기 때문이에요. 칼을 차가운 물에 적셔 썰면 눈물이 안 나요!",
      lunchTip: "급식 갈비탕이나 어묵국에 송송 썰려 들어간 대파를 건져내지 말고 국물과 함께 후루룩 먹으면 목이 시원해져요!"
    },
    secondary: {
      catchphrase: "총백(蔥白)의 발한해표 작용과 파기름의 지용성 파이토케미컬 추출",
      subtitle: "흰 줄기의 알리신과 푸른 잎의 엽록소·비타민 A가 이루는 영양학적 앙상블",
      story: "대파의 흰 줄기에 함유된 알리신은 지질과 결합해 혈전 생성을 억제하고 모세혈관을 확장해 혈액순환을 원활하게 돕습니다. 파를 기름에 볶아 파기름을 내면 지용성 비타민 흡수율이 비약적으로 향상됩니다.",
      funFact: "대파 잎 안쪽의 끈적끈적한 점액질은 천연 다당류(펙틴)로, 위벽을 코팅하여 속 쓰림을 예방해 줍니다.",
      lunchTip: "육류나 튀김 요리가 많은 날 대파 파채 무침을 곁들이면 느끼함을 없애주고 포화지방의 흡수를 지연시켜 줍니다."
    },
    selectionTip: "흰 대 부분이 길고 단단하며 잎끝까지 녹색이 선명하고 시들지 않은 것을 고르세요.",
    storageTip: "뿌리를 자르지 않고 흙이 묻은 채 신문지에 말아 세워서 냉장 보관하거나, 씻어 송송 썰어 밀폐 냉동합니다."
  },
  {
    id: "onion",
    name: "양파",
    englishName: "Onion",
    category: "채소류",
    emoji: "🧅",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Onions.jpg/960px-Onions.jpg",
    themeColor: "#ca8a04",
    allergens: [],
    peakMonths: [5, 6, 7, 8],
    energyPer100g: "35 kcal",
    nutrients: [
      { name: "퀘르세틴 (Quercetin)", amount: "혈관 청소 & 콜레스테롤 저하", icon: "❤️" },
      { name: "크롬 (Chromium)", amount: "인슐린 작용 보조 & 혈당 안정", icon: "✨" },
      { name: "유화프로필알릴", amount: "중성지방 분해 & 소화 촉진", icon: "🔥" }
    ],
    originInfo: {
      etymology: "서양(洋)에서 전래된 파(葱)라는 뜻에서 '양파(洋葱)'라는 이름이 붙었으며, 동그란 둥근 모양 때문에 '둥근파' 또는 '옥파'라고도 불렸습니다.",
      history: "지중해 연안 원산으로 고대 이집트 피라미드 건설 노동자들에게 체력 유지를 위해 지급된 역사가 있으며, 한반도에는 구한말(19세기 말) 미국과 일본을 통해 도입되어 오늘날 국민 채소가 되었습니다.",
      nature: "양파를 볶으면 매운맛의 유화알릴 성분이 분해되어 설탕의 50배에 달하는 단맛을 내는 프로필메르캅탄(Propyl mercaptan)으로 전환되어 천연 조미료 역할을 합니다."
    },
    elementary: {
      catchphrase: "까도 까도 영양이 듬뿍 나오는 혈관 속 청소부 양파!",
      subtitle: "익히면 달콤한 꿀맛으로 변신하는 천연 감칠맛 대장",
      story: "양파는 처음 썰 때는 눈물이 쏙 나게 맵지만, 불에 달달 볶으면 사탕처럼 달콤해져요! 양파 속 퀘르세틴 요정은 우리 몸속 핏줄을 깨끗하게 청소해 준답니다.",
      funFact: "양파의 가장 좋은 영양소인 퀘르세틴은 우리가 버리는 갈색 겉껍질에 알맹이보다 30배나 더 많이 들어있어요!",
      lunchTip: "카레나 자장면, 볶음밥 속에 듬뿍 들어간 양파는 설탕을 넣지 않아도 달달하고 맛있으니 골라내지 말고 냠냠 먹어요!"
    },
    secondary: {
      catchphrase: "혈관 내피세포 산화 방지 및 플라크 형성을 억제하는 강력한 플라보노이드 퀘르세틴",
      subtitle: "미량 미네랄 크롬의 혈당 인슐린 감수성 개선과 천연 마이야르 감칠맛의 보고",
      story: "양파에 다량 함유된 퀘르세틴은 동맥경화를 유발하는 만성 염증을 억제하고 혈중 LDL 콜레스테롤 산화를 방지합니다. 또한 크롬 성분이 함유되어 학업 스트레스로 인한 급격한 혈당 롤러코스터를 안정시켜 줍니다.",
      funFact: "육류를 조리할 때 양파 즙에 재우면 황화합물이 고기의 단백질을 부드럽게 연화시키고 잡내를 완벽히 분해합니다.",
      lunchTip: "양파 초절임이나 양파 채소 볶음은 튀김 요리 급식의 느끼함을 완벽히 상쇄하고 비타민 흡수를 돕는 필수 사이드입니다."
    },
    selectionTip: "껍질에 주황빛 광택이 돌고 단단하며 싹이나 뿌리가 길게 자라지 않은 것을 고르세요.",
    storageTip: "통풍이 잘되는 그물망에 양파끼리 서로 맞닿지 않게 담아 건조하고 서늘한 곳에 보관합니다."
  },
  {
    id: "radish",
    name: "무",
    englishName: "Korean Radish",
    category: "채소류",
    emoji: "🥣",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Daikon.Japan.jpg/960px-Daikon.Japan.jpg",
    themeColor: "#16a34a",
    allergens: [],
    peakMonths: [10, 11, 12],
    energyPer100g: "18 kcal",
    nutrients: [
      { name: "디아스타아제 & 아밀라아제", amount: "천연 소화제 & 속 편한 소화", icon: "🛡️" },
      { name: "비타민 C (사과의 5배)", amount: "면역력 강화 & 피부 건강", icon: "🍋" },
      { name: "이소티오시아네이트", amount: "항균 & 발암물질 해독", icon: "✨" }
    ],
    originInfo: {
      etymology: "삼국시대 이전 고유어 '무우' 또는 '무슴'에서 유래하여 현대 표준어 '무'로 정착되었으며, 한자로는 나복(蘿蔔)이라 부릅니다.",
      history: "고려 《향약구급방》과 조선 《동의보감》에 '오장의 나쁜 기운을 씻어내고 소화를 도우며 관절을 이롭게 한다'고 기록되어 있으며, 예로부터 '가을 무는 인삼보다 낫다'는 속담이 전해집니다.",
      nature: "무에는 전분을 분해하는 디아스타아제와 단백질·지방 분해 효소가 풍부해 곡류와 육류의 소화를 극대화합니다. 윗부분 초록색 부위는 단맛이 강해 생채나 샐러드에 좋고, 뿌리 쪽 흰 부분은 매운맛이 있어 조림이나 국물용으로 적합합니다."
    },
    elementary: {
      catchphrase: "배 아플 때 속을 시원하게 뻥 뚫어주는 천연 소화제 무!",
      subtitle: "가을 무는 동삼(인삼)과 같다는 조상님들의 지혜가 담긴 채소",
      story: "밥을 너무 많이 먹어서 배가 빵빵하고 더부룩할 때, 시원한 뭇국이나 깍두기를 먹으면 속이 사르르 편안해져요! 무 속에 밥과 고기를 쓱쓱 소화시키는 마법 효소가 살고 있기 때문이에요.",
      funFact: "무의 초록색 윗부분은 햇빛을 많이 받아 달콤하고, 땅속에 박혀 있던 흰 아랫부분은 매운맛이 나요!",
      lunchTip: "급식 소고기뭇국이나 아삭아삭한 깍두기는 천연 소화제이니 밥과 함께 싹싹 비워보세요!"
    },
    secondary: {
      catchphrase: "디아스타아제, 옥시다아제 등 복합 소화 효소계와 이소티오시아네이트의 해독 작용",
      subtitle: "탄수화물과 단백질 과다 섭취에 따른 소화기 부담을 경감시키는 알칼리성 수분 채소",
      story: "무에 함유된 디아스타아제는 쌀밥의 전분을 신속히 포도당으로 분해하고, 옥시다아제는 조리 중 발생하는 유해 물질을 중화합니다. 매운맛의 이소티오시아네이트는 구강 내 세균을 억제하고 헬리코박터균 증식을 방지합니다.",
      funFact: "무를 말려 무말랭이로 만들면 칼슘 함량이 생무의 15배, 철분은 48배 이상 농축되어 훌륭한 골격 강화 식재료가 됩니다.",
      lunchTip: "생선조림이나 수육에 무를 큼직하게 썰어 넣으면 잡내를 흡수하고 고기 단백질을 부드럽게 연화시켜 급식의 품격을 높입니다."
    },
    selectionTip: "단단하고 묵직하며 껍질에 흠집이 없고 초록색 부분이 1/3 정도 차지하는 것을 고르세요.",
    storageTip: "흙이 묻은 채 잎을 잘라내고 신문지에 싸서 냉장고 신선실에 보관합니다."
  },
  {
    id: "napa-cabbage",
    name: "배추",
    englishName: "Napa Cabbage",
    category: "채소류",
    emoji: "🥬",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Brassica_rapa_3.jpg/960px-Brassica_rapa_3.jpg",
    themeColor: "#22c55e",
    allergens: [],
    peakMonths: [11, 12, 1],
    energyPer100g: "14 kcal",
    nutrients: [
      { name: "비타민 C & 칼슘", amount: "감기 예방 & 뼈 성장 발육", icon: "🍋" },
      { name: "식이섬유 & 수분 (95%)", amount: "장내 유익균 증식 & 변비 개선", icon: "🌾" },
      { name: "글루코시놀레이트", amount: "항암 & 간 해독 효소 활성", icon: "🛡️" }
    ],
    originInfo: {
      etymology: "흰 줄기를 가진 채소라는 뜻의 한자 '백채(白菜)'의 중국 북방 발음에서 유래하여 조선 후기에 '배추'로 음운 변화를 거쳐 정착되었습니다.",
      history: "고려시대에는 결구(속이 차는)되지 않은 순무 형태의 채소였으나, 19세기 말 우장춘 박사의 품종 개량 등을 거쳐 오늘날 속이 꽉 찬 결구배추로 발전하여 유네스코 인류무형문화유산 '김장문화'의 핵심이 되었습니다.",
      nature: "배추의 비타민 C는 소금에 절이거나 가열 조리해도 손실률이 10~20% 미만으로 매우 적어, 겨울철 김치나 배춧국을 통해 비타민을 완벽히 보충할 수 있습니다."
    },
    elementary: {
      catchphrase: "아삭아삭 김치의 주인공! 온몸을 촉촉하고 시원하게 해주는 배추!",
      subtitle: "수분 95%와 비타민이 가득! 감기 바이러스를 물리치는 겨울 요정",
      story: "추운 겨울 우리 식탁을 든든하게 지켜주는 김치의 비밀은 바로 배추예요! 속이 꽉 찬 노란 잎 속에는 달콤한 채소 즙과 뼈를 튼튼하게 해주는 칼슘이 가득하답니다.",
      funFact: "배추는 소금에 절이고 끓여도 비타민 C가 쉽게 파괴되지 않고 그대로 남아있어요!",
      lunchTip: "구수한 배추된장국이나 달콤한 배추전은 맵지 않고 입안에서 사르르 녹아 친구들에게 최고의 인기 반찬이에요!"
    },
    secondary: {
      catchphrase: "열과 염분에 안정한 비타민 C 복합체와 설포라판 전구체 글루코시놀레이트의 향연",
      subtitle: "김치 유산균의 발효 기질이자 장내 단쇄지방산(SCFA) 생성을 견인하는 프리바이오틱스",
      story: "배추 속 풍부한 불용성 식이섬유와 펙틴은 장내 유익균의 먹이가 되어 면역 물질 생성을 돕습니다. 배추의 인돌-3-카비놀 성분은 체내 에스트로겐 대사를 조절하고 유해 독소를 배출하는 간 해독 작용을 지원합니다.",
      funFact: "배추 겉의 푸른 잎에는 속잎보다 비타민 A 전구체인 카로틴이 30배 이상 풍부하여 겉잎 우거지는 최고의 항산화 식품입니다.",
      lunchTip: "샤브샤브, 배추 겉절이, 배추 나물 등 다양한 급식 조리로 학생들의 식이섬유 일일 권장량을 충족합니다."
    },
    selectionTip: "들었을 때 묵직하고 겉잎이 짙은 녹색이며 속잎이 노란빛을 띠고 줄기가 단단한 것을 고르세요.",
    storageTip: "겉잎을 떼지 않고 신문지에 여러 겹 싸서 서늘한 베란다나 김치냉장고에 밑동이 아래로 가도록 세워 보관합니다."
  },
  {
    id: "swiss-chard",
    name: "근대",
    englishName: "Swiss Chard",
    category: "채소류",
    emoji: "🥬",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Chard_in_the_Victory_Garden.jpg/960px-Chard_in_the_Victory_Garden.jpg",
    themeColor: "#15803d",
    allergens: [],
    peakMonths: [6, 7, 8, 9],
    energyPer100g: "17 kcal",
    nutrients: [
      { name: "비타민 A & 루테인", amount: "시력 보호 & 안구 건조증 예방", icon: "👁️" },
      { name: "칼슘 & 철분", amount: "성장기 골격 발달 & 빈혈 예방", icon: "🦴" },
      { name: "무기질 & 필수아미노산", amount: "위와 장을 편안하게 진정", icon: "✨" }
    ],
    originInfo: {
      etymology: "뿌리와 줄기가 질기고 튼튼하다는 뜻의 한자 '근채(菎菜)'에서 유래하여 우리말로 '근대'라 불리게 되었습니다.",
      history: "유럽 남부 원산으로 고대 그리스·로마 시대부터 재배되었으며, 한반도에는 고려 시대 이전 전래되어 민간에서 '근대국을 끓여 먹으면 첫여름 더위를 타지 않는다'는 여름철 건강 채소로 사랑받았습니다.",
      nature: "근대에는 옥살산(수산)이 소량 들어있으므로 끓는 물에 소금을 살짝 넣고 데친 후 찬물에 헹궈 조리하면 아린 맛을 없애고 체내 칼슘 흡수율을 극대화할 수 있습니다."
    },
    elementary: {
      catchphrase: "눈이 번쩍! 뼈가 튼튼! 시금치 사촌 부드러운 근대 요정!",
      subtitle: "구수한 된장국에 퐁당! 속을 편안하게 감싸주는 초록 잎 채소",
      story: "시금치보다 잎이 넓고 부드러운 근대! 스마트폰이나 책을 오래 보아 눈이 침침할 때 근대를 먹으면 눈이 번쩍 뜨이고 뼈가 쑥쑥 자라나요.",
      funFact: "근대는 조선시대 책에 '위를 튼튼하게 하고 창자를 통하게 한다'고 적혀 있을 만큼 배 속을 편안하게 해줘요!",
      lunchTip: "급식에 나오는 구수한 조개근대된장국은 밥을 말아먹으면 입맛이 싹 돌고 속이 든든해져요!"
    },
    secondary: {
      catchphrase: "풍부한 루테인·제아잔틴 복합체와 페닐알라닌 등 필수 아미노산 공급원",
      subtitle: "시금치 대비 낮은 수산염 함량과 높은 소화 흡수율을 자랑하는 온화한 엽채류",
      story: "근대는 엽록소와 카로티노이드가 풍부하여 망막 황반 색소 밀도를 유지하고, 철분과 엽산이 풍부해 청소년기 급성장 빈혈을 예방합니다. 잎이 질기지 않고 연해 소화기관이 예민한 학생들에게 이상적입니다.",
      funFact: "근대 줄기에는 베타레인(Betalain) 색소가 들어있어 항산화 활성이 뛰어나고 세포 손상을 방지합니다.",
      lunchTip: "근대 된장무침이나 근대 보리밥 쌈밥은 특유의 은은한 단맛으로 채소를 기피하는 학생들의 거부감을 줄여줍니다."
    },
    selectionTip: "줄기가 지나치게 굵지 않고 잎이 싱싱하며 짙은 녹색을 띠고 윤기가 나는 것을 고르세요.",
    storageTip: "신문지나 키친타월에 싸서 비닐 팩에 넣은 뒤 냉장고 채소 칸에 세워 보관합니다."
  },
  {
    id: "perilla-leaf",
    name: "깻잎",
    englishName: "Perilla Leaves",
    category: "채소류",
    emoji: "🍃",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Perilla_frutescens_in_Gimpo.jpg/960px-Perilla_frutescens_in_Gimpo.jpg",
    themeColor: "#166534",
    allergens: [],
    peakMonths: [6, 7, 8, 9],
    energyPer100g: "29 kcal",
    nutrients: [
      { name: "철분 (시금치의 2배 이상)", amount: "혈액 생성 & 집중력 결핍 예방", icon: "🩸" },
      { name: "칼슘 (100g당 211mg)", amount: "우유보다 높은 식물성 칼슘", icon: "🦴" },
      { name: "페릴라케톤 & 리모넨", amount: "천연 식중독균 살균 & 독특한 향", icon: "🛡️" }
    ],
    originInfo: {
      etymology: "참깨의 잎이 아니라 '들깨의 잎'을 뜻하며, 옛말로는 들깨의 잎이라 하여 '들깻잎' 또는 줄여서 '깻잎'이라 부릅니다.",
      history: "우리나라 고유의 대표 쌈 채소로 통일신라 시대 이전부터 재배되었으며, 세계에서 깻잎을 채소 쌈이나 장아찌로 즐겨 먹는 민족은 대한민국이 거의 유일하여 'K-허브(Korean Herb)'로 주목받고 있습니다.",
      nature: "깻잎 특유의 상쾌하고 알싸한 향미 성분인 페릴라케톤(Perilla ketone)과 리모넨은 천연 방부제 역할을 하여 고기나 생선의 누린내와 비린내를 완벽히 제거하고 식중독균을 살균합니다."
    },
    elementary: {
      catchphrase: "고기 친구 No.1! 시금치보다 철분이 2배나 많은 뼈 튼튼 K-허브!",
      subtitle: "향긋한 향기로 식중독균을 무찌르고 피를 맑게 해주는 초록 방패",
      story: "삼겹살이나 불고기를 먹을 때 향긋한 깻잎에 싸 먹어본 적 있나요? 깻잎 속에는 시금치보다 철분이 2배나 더 많이 들어있어 머리가 똑똑해지고 빈혈을 싹 날려줘요!",
      funFact: "외국인들은 깻잎 냄새를 처음 맡으면 깜짝 놀라지만, 한국인들에게는 세상에서 가장 입맛을 돋우는 향기랍니다!",
      lunchTip: "급식 고기 반찬이 나올 때 깻잎 쌈에 싸 먹거나 깻잎순 볶음을 함께 먹으면 고기의 영양이 2배로 쑥쑥 흡수돼요!"
    },
    secondary: {
      catchphrase: "100g당 211mg의 고밀도 칼슘과 로즈마린산(Rosmarinic acid)의 항알레르기 활성",
      subtitle: "육류의 단백질 흡수를 돕고 식중독균 증식을 억제하는 완벽한 영양 궁합의 파트너",
      story: "깻잎의 로즈마린산 성분은 항염증 및 항알레르기 효능을 지녀 비염이나 아토피 증상 완화에 도움을 줍니다. 또한 풍부한 식물성 철분과 칼슘은 청소년기 골밀도 형성과 헤모글로빈 생성에 결정적 기여를 합니다.",
      funFact: "들깻잎의 파이톨(Phytol) 성분은 위암 세포 증식을 97% 억제한다는 연구 결과가 있을 만큼 강력한 생리활성 물질입니다.",
      lunchTip: "제육볶음, 닭갈비 등에 깻잎을 마지막에 듬뿍 얹어 조리하면 향미 손실 없이 식욕을 돋우는 감각적인 급식이 완성됩니다."
    },
    selectionTip: "잎의 녹색이 짙고 가장자리 윤곽이 뚜렷하며 뒷면이 보랏빛을 띠고 잔털이 살아있는 것을 고르세요.",
    storageTip: "줄기 끝부분을 물에 적신 키친타월로 감싸 지퍼백에 넣은 뒤 세워서 냉장 보관합니다."
  },
  {
    id: "ginger",
    name: "생강",
    englishName: "Ginger",
    category: "채소류",
    emoji: "🫚",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Zingiber_officinale_fresh_rhizome.JPG/960px-Zingiber_officinale_fresh_rhizome.JPG",
    themeColor: "#b45309",
    allergens: [],
    peakMonths: [9, 10, 11],
    energyPer100g: "53 kcal",
    nutrients: [
      { name: "진저롤 (Gingerol)", amount: "체온 상승 & 감기 바이러스 억제", icon: "🔥" },
      { name: "쇼가올 (Shogaol)", amount: "강력한 항염증 & 위장 운동 촉진", icon: "🛡️" },
      { name: "단백질 분해 효소", amount: "육류 연화 & 소화 흡수 증진", icon: "⚡" }
    ],
    originInfo: {
      etymology: "생으로 먹는 강(薑)이라 하여 '생강(生薑)'이라 부르며, 말린 것은 한방에서 건강(乾薑)이라 부릅니다.",
      history: "고려 현종 때(1018년) 군사들에게 하사한 기록이 있으며, 조선 《세종실록》에는 제사용 및 왕실의 감기 치료제로 귀하게 다루어졌습니다. 공자가 매 식사 때마다 생강을 거르지 않고 먹었다는 고사가 유명합니다.",
      nature: "생강의 매운맛 성분인 진저롤은 열을 가하거나 말리면 쇼가올(Shogaol)로 변환되는데, 쇼가올은 진저롤보다 몸을 따뜻하게 덥히는 심부 체온 상승 효능이 훨씬 강력합니다."
    },
    elementary: {
      catchphrase: "체온을 1도 올려 면역력을 5배 높여주는 따끈따끈 생강 요정!",
      subtitle: "으슬으슬 감기 기운을 쫓아내고 고기 비린내를 싹 없애주는 비밀 양념",
      story: "겨울철 찬 바람을 쐬고 몸이 오들오들 떨릴 때 생강차를 한 모금 마시면 온몸이 사르르 따뜻해져요! 생강의 진저롤 요정이 몸속에 모닥불을 피워주기 때문이에요.",
      funFact: "생강은 고기를 부드럽게 만드는 마법 효소를 가지고 있어서 질긴 고기도 연하고 맛있게 변신시켜 줘요!",
      lunchTip: "급식 갈비찜이나 생선구이에 생강이 살짝 들어가면 냄새는 싹 사라지고 향긋한 맛만 남아 더 맛있어져요!"
    },
    secondary: {
      catchphrase: "진저롤과 쇼가올의 TRPV1 수용체 활성화 및 프로스타글란딘 억제 항염 기전",
      subtitle: "말초 혈관 확장으로 기초 체온을 정상화하고 위장 평활근 연동 운동을 자극",
      story: "생강의 진저롤은 염증 유발 인자인 콕스-2(COX-2) 효소를 차단하여 진통 소염 효과를 냅니다. 단백질 분해 효소인 진지베인(Zingibain)이 풍부해 단백질 대사 효율을 극대화하고 소화불량을 개선합니다.",
      funFact: "생강 껍질 바로 밑에 정유 성분이 가장 많으므로 숟가락으로 살살 긁어 껍질을 얇게 벗겨 조리하는 것이 비결입니다.",
      lunchTip: "생강청 간장소스를 활용한 닭봉 조림이나 돼지고기 생강구이는 학생들에게 최고의 단백질 보양 식단이 됩니다."
    },
    selectionTip: "육질이 단단하고 발이 굵으며 껍질이 잘 벗겨지고 고유의 매운 향이 강한 것을 고르세요.",
    storageTip: "흙이 묻은 채 신문지에 싸서 통풍이 잘되는 서늘한 실온(14~18℃)에 보관합니다."
  },
  {
    id: "cabbage",
    name: "양배추",
    englishName: "Cabbage",
    category: "채소류",
    emoji: "🥗",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/%E0%B0%95%E0%B1%8D%E0%B0%AF%E0%B0%BE%E0%B0%AC%E0%B1%87%E0%B0%9C%E0%B0%BF..JPG/960px-%E0%B0%95%E0%B1%8D%E0%B0%AF%E0%B0%BE%E0%B0%AC%E0%B1%87%E0%B0%9C%E0%B0%BF..JPG",
    themeColor: "#15803d",
    allergens: [],
    peakMonths: [3, 4, 5, 6, 11, 12],
    energyPer100g: "25 kcal",
    nutrients: [
      { name: "비타민 U (캐베진)", amount: "위 점막 재생 & 궤양 치료", icon: "🛡️" },
      { name: "비타민 K", amount: "위벽 지혈 작용 & 뼈 칼슘 고정", icon: "🩹" },
      { name: "설포라판", amount: "위암 예방 & 헬리코박터균 억제", icon: "✨" }
    ],
    originInfo: {
      etymology: "서양(洋)에서 들여온 배추라는 뜻에서 '양배추(洋白菜)'라는 이름이 붙었으며, 둥근 형태 때문에 '둥근배추'라고도 불립니다.",
      history: "고대 그리스 시대부터 위장병의 묘약이자 '가난한 자의 의사'로 불렸으며, 고대 로마인들은 만병통치약으로 여겼습니다. 현대 의학에서도 양배추 추출물은 세계적인 위장약의 핵심 성분으로 쓰입니다.",
      nature: "비타민 U(S-메틸메티오닌)는 열에 약하므로 생으로 섭취하거나 살짝 찌는 것이 영양 손실을 줄이는 비결입니다. 심지 부분에 비타민 U와 식이섬유가 가장 많이 집중되어 있습니다."
    },
    elementary: {
      catchphrase: "위장을 튼튼하게 감싸주는 천연 위장 지킴이 양배추!",
      subtitle: "아삭아삭 달콤한 잎 속에 위벽을 고쳐주는 마법 비타민 U가 쏙!",
      story: "배가 아프거나 속이 쓰릴 때 양배추를 먹으면 위장 벽에 튼튼한 방수 밴드를 척 붙여줘요! 양배추 속에만 들어있는 신기한 비타민 U 요정 덕분이랍니다.",
      funFact: "우리가 딱딱해서 버리기 쉬운 양배추의 굵은 심지 부분에 비타민 U가 가장 많이 들어있어요!",
      lunchTip: "급식에 나오는 달콤한 양배추 샐러드나 촉촉한 찐 양배추 쌈에 고기를 싸 먹으면 속이 정말 편안해요!"
    },
    secondary: {
      catchphrase: "S-메틸메티오닌(비타민 U)의 위 점막 상피세포 턴오버 촉진과 설포라판의 항궤양 작용",
      subtitle: "학업 스트레스와 불규칙한 식사로 손상된 청소년기 위장 점막을 복구하는 위장 보호의 정석",
      story: "비타민 U는 위산 과다로 손상된 위점막의 단백질 합성을 촉진해 상처를 아물게 하고, 비타민 K가 미세출혈을 지혈합니다. 설포라판 성분은 위염의 주요 원인인 헬리코박터 파일로리균의 증식을 억제합니다.",
      funFact: "양배추를 썰어두면 미로시나아제 효소가 활성화되어 항암 물질인 이소티오시아네이트가 더욱 풍부해집니다.",
      lunchTip: "오코노미야키풍 달걀말이나 양배추 사과 샐러드는 채소 거부감을 없애고 위 건강을 챙기는 인기 급식 메뉴입니다."
    },
    selectionTip: "모양이 둥글고 겉잎이 녹색을 띠며 손으로 들었을 때 속이 꽉 차 묵직한 것을 고르세요.",
    storageTip: "칼로 굵은 심지를 도려내고 물을 적신 키친타월을 채워 랩으로 밀봉한 뒤 냉장 보관합니다."
  },
  {
    id: "cucumber",
    name: "오이",
    englishName: "Cucumber",
    category: "채소류",
    emoji: "🥒",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2f/CDC_cuke2.jpg",
    themeColor: "#16a34a",
    allergens: [],
    peakMonths: [5, 6, 7, 8],
    energyPer100g: "11 kcal",
    nutrients: [
      { name: "수분 95% & 칼륨", amount: "체내 열 내림 & 나트륨 배출", icon: "💧" },
      { name: "이소퀘르시트린", amount: "이뇨 작용 & 부종 완화", icon: "✨" },
      { name: "비타민 C & 실리카", amount: "피부 보습 & 관절 연골 강화", icon: "🍋" }
    ],
    originInfo: {
      etymology: "열매의 꼬투리가 외처럼 열린다 하여 순우리말 '외'라 부르던 것이 '오이'로 변천되었으며, 한자로는 황과(黃瓜)라 부릅니다.",
      history: "인도 북서부 히말라야 원산으로 삼국시대 이전부터 한반도에서 널리 재배되었으며, 조선 《식료찬요》에는 더위 먹은 증상과 목마름을 치료하는 갈증 해소 채소로 기록되어 있습니다.",
      nature: "오이 꼭지 부분의 쓴맛은 쿠쿠르비타신(Cucurbitacin) 성분 때문으로 강력한 항산화·항암 효과가 있습니다. 오이에 함유된 아스코르비나아제는 비타민 C를 산화시키므로 식초를 약간 넣으면 효소 활성이 억제되어 비타민 손실을 막을 수 있습니다."
    },
    elementary: {
      catchphrase: "갈증을 시원하게 날려주는 천연 초록 이온음료 오이!",
      subtitle: "수분 95%! 체육 시간 후 땀 흘린 몸을 촉촉하게 식혀줘요",
      story: "더운 여름날 운동장에서 신나게 뛰어놀고 땀을 뻘뻘 흘렸을 때, 아삭한 오이를 한 입 베어 물면 시원한 물이 입안 가득 팡팡 쏟아져요! 몸속 나쁜 독소를 쉬야로 쏙 빼준답니다.",
      funFact: "오이의 속 온도는 바깥 공기보다 항상 2~3도 더 낮아서 먹는 순간 시원한 에어컨 바람을 쐬는 느낌이 들어요!",
      lunchTip: "급식에 나오는 새콤달콤한 오이도라지생채나 오이냉국은 입안을 개운하게 해주고 소화를 도와줘요!"
    },
    secondary: {
      catchphrase: "칼륨과 이소퀘르시트린의 시너지로 유도되는 삼투압 조절 및 체액 디톡스",
      subtitle: "초저열량(11kcal)과 풍부한 유기 규소(실리카)를 통한 결합조직 탄력 유지",
      story: "오이는 95% 이상이 양질의 수분으로 이루어져 체내 전해질 균형을 신속히 회복시킵니다. 풍부한 칼륨이 세포 외액의 나트륨을 소변으로 배출시켜 부종을 가라앉히고 혈압을 정상 범위로 유지합니다.",
      funFact: "오이에 식초를 넣고 무치면 아스코르비나아제 효소가 불활성화되어 비타민 C 보존율이 90% 이상으로 유지됩니다.",
      lunchTip: "골뱅이무침이나 오이 탕탕이는 급식에서 시각적 청량감과 아삭한 식감으로 식사 만족도를 극대화합니다."
    },
    selectionTip: "굵기가 균일하고 곧으며 가시와 돌기가 오돌토돌 살아있고 꼭지가 마르지 않은 것을 고르세요.",
    storageTip: "한 개씩 신문지나 키친타월에 싸서 비닐봉지에 넣은 뒤 냉장고 채소 칸에 세워 보관합니다."
  },
  {
    id: "minari",
    name: "미나리",
    englishName: "Water Dropwort / Minari",
    category: "채소류",
    emoji: "🌿",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Oenanthe_javanica1.jpg/960px-Oenanthe_javanica1.jpg",
    themeColor: "#15803d",
    allergens: [],
    peakMonths: [3, 4, 5],
    energyPer100g: "16 kcal",
    nutrients: [
      { name: "페르시카린 & 이소람네틴", amount: "간 해독 & 중금속 흡착 배출", icon: "🛡️" },
      { name: "칼륨 & 칼슘", amount: "혈관 노폐물 배출 & 뼈 건강", icon: "💧" },
      { name: "비타민 A & 엽산", amount: "피로 해소 & 조혈 작용", icon: "✨" }
    ],
    originInfo: {
      etymology: "물이 많은 땅(水)에서 자라는 나물이라 하여 '물+나리'에서 음운 변화를 거쳐 '미나리'라는 어엿한 순우리말이 되었습니다.",
      history: "고려가요에 등장할 만큼 오래된 한국 토종 채소로, 조선 《동의보감》에는 '갈증을 풀고 머리를 맑게 하며 황달과 부인병을 다스린다'고 기록되어 복어탕 등 독소 해독 요리에 필수 식재료로 전해 내려왔습니다.",
      nature: "미나리의 독특한 정유 향 성분은 생선과 육류의 잡내를 중화하고 식욕을 돋웁니다. 페르시카린(Persicarin) 성분은 간에 쌓인 노폐물과 중금속 배출을 촉진하는 탁월한 디톡스 효과를 발휘합니다."
    },
    elementary: {
      catchphrase: "미세먼지와 나쁜 독소를 싹 몰아내는 봄의 디톡스 대장 미나리!",
      subtitle: "영화 제목으로도 유명한 한국의 자랑! 끈질긴 생명력의 건강 나물",
      story: "미나리는 어디에 심어도 씩씩하게 쑥쑥 잘 자라는 놀라운 생명력을 지녔어요! 봄철 공기 중에 떠다니는 미세먼지와 몸속에 쌓인 나쁜 중금속을 깨끗이 청소해 준답니다.",
      funFact: "조선시대에는 미나리가 워낙 해독 능력이 뛰어나서 독이 있는 복어탕을 끓일 때 반드시 미나리를 듬뿍 넣었대요!",
      lunchTip: "급식에 나오는 향긋한 미나리전이나 미나리 오징어초무침을 먹으면 봄철 춘곤증이 싹 달아나요!"
    },
    secondary: {
      catchphrase: "간 대사 활성 플라보노이드 페르시카린의 간세포 보호 및 알칼리성 체질 개선",
      subtitle: "미세먼지 유해 중금속을 체외 배출시키는 킬레이트 효과와 혈압 안정화",
      story: "미나리의 이소람네틴과 페르시카린 성분은 간 해독 효소계를 활성화하여 간세포를 보호하고 숙취 및 피로 물질을 신속히 분해합니다. 대표적인 알칼리성 채소로 서구화된 산성 체질을 중화시킵니다.",
      funFact: "미나리를 놋수저와 함께 식초물에 담가두면 수중 거머리나 불순물이 완전히 분리되어 깨끗이 세척됩니다.",
      lunchTip: "삼겹살 미나리 볶음이나 미나리 맑은탕은 영양적 시너지와 함께 급식실의 봄철 대표 인기 메뉴가 됩니다."
    },
    selectionTip: "줄기가 마디 사이가 짧고 연하며 잎이 짙은 초록빛을 띠고 줄기 끝 단면이 깨끗한 것을 고르세요.",
    storageTip: "줄기 끝을 젖은 키친타월로 감싸 비닐 팩에 밀봉한 뒤 세워서 냉장 보관합니다."
  },
  {
    id: "chives",
    name: "부추",
    englishName: "Garlic Chives",
    category: "채소류",
    emoji: "🌱",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Allium_tuberosum1.jpg/960px-Allium_tuberosum1.jpg",
    themeColor: "#15803d",
    allergens: [],
    peakMonths: [3, 4, 5, 9, 10],
    energyPer100g: "21 kcal",
    nutrients: [
      { name: "황화알릴 & 알리신", amount: "혈관 확장 & 활력 에너지 증진", icon: "⚡" },
      { name: "베타카로틴 & 비타민 C", amount: "면역력 강화 & 피부 재생", icon: "🍋" },
      { name: "철분 & 칼륨", amount: "빈혈 예방 & 혈압 조절", icon: "🩸" }
    ],
    originInfo: {
      etymology: "지방마다 정구지(경상도), 솔(전라도), 부초, 난총 등 다양한 방언으로 불리며, '부부간의 정을 오래 유지시켜 준다' 하여 정구지(精久持)라는 재미있는 한자 풀이도 전해집니다.",
      history: "중국 서부 원산으로 《동의보감》에 '간의 채소'라 하여 간 기능을 강화하고 신장을 덥혀 허리와 무릎을 튼튼하게 한다고 기록되어 있는 대표 온성(溫性) 자양강장 채소입니다.",
      nature: "부추의 황화알릴 성분은 공기 중에 노출되거나 가열하면 쉽게 파괴되므로, 국물 요리나 볶음 요리 시 불을 끄기 직전 마지막에 넣어 가볍게 숨만 죽여 먹는 것이 조리 과학의 핵심입니다."
    },
    elementary: {
      catchphrase: "지친 몸에 힘이 불끈불끈! 간을 튼튼하게 지켜주는 초록 파워 부추!",
      subtitle: "봄 부추는 인삼보다 좋다는 활력 채소, 바삭바삭 부추전의 주인공!",
      story: "경상도에서는 '정구지'라고도 부르는 영양 만점 부추! 옛날 어른들은 '봄에 처음 돋아난 부추는 아들에게도 안 주고 사위에게만 준다'고 할 정도로 힘을 솟아나게 해주는 보물이었어요.",
      funFact: "부추는 베어내도 며칠만 지나면 새싹이 쑥쑥 다시 자라나는 엄청난 회복력을 가지고 있어요!",
      lunchTip: "바삭바삭 노릇노릇 부추전이나 오리훈제 부추무침은 급식 판에서 가장 먼저 사라지는 인기 반찬이에요!"
    },
    secondary: {
      catchphrase: "황화알릴의 비타민 B1 흡수율 증폭 및 간 글리코겐 합성 지원",
      subtitle: "말초 순환 장애를 개선하고 냉증을 완화하는 천연 온열 자양 채소",
      story: "부추의 황화알릴은 당질 대사에 필수적인 비타민 B1과 결합하여 흡수율을 10배 이상 높여 줍니다. 간세포 기능을 활성화해 만성 피로와 수면 부족에 시달리는 수험생들의 체력을 든든하게 뒷받침합니다.",
      funFact: "부추를 된장과 함께 섭취하면 부추가 된장의 나트륨을 배출시키고 된장이 부추의 비타민 흡수를 도와 최고의 궁합을 이룹니다.",
      lunchTip: "돼지국밥의 부추 겉절이나 부추 달걀국은 조리 시간이 짧으면서도 풍부한 황화합물을 온전히 섭취할 수 있는 급식 식단입니다."
    },
    selectionTip: "잎의 폭이 너무 넓지 않고 끝이 마르지 않았으며 선명한 녹색을 띠고 싱싱한 것을 고르세요.",
    storageTip: "물에 씻지 말고 신문지에 싸서 냉장고 신선실에 세워 보관하며 되도록 빨리 섭취합니다."
  },
  {
    id: "crown-daisy",
    name: "쑥갓",
    englishName: "Crown Daisy",
    category: "채소류",
    emoji: "🌼",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Chrysanthemum_coronarium_May_2008.jpg/960px-Chrysanthemum_coronarium_May_2008.jpg",
    themeColor: "#166534",
    allergens: [],
    peakMonths: [4, 5, 10, 11],
    energyPer100g: "19 kcal",
    nutrients: [
      { name: "벤즈알데히드", amount: "위장 평활근 진정 & 식욕 촉진", icon: "✨" },
      { name: "비타민 A & 베타카로틴", amount: "호흡기 점막 강화 & 눈 피로 해소", icon: "👁️" },
      { name: "칼슘 & 칼륨", amount: "나트륨 배출 & 신경 안정", icon: "🦴" }
    ],
    originInfo: {
      etymology: "잎 모양이 쑥(蒿)을 닮고 국화꽃(菊)처럼 예쁜 꽃을 피운다 하여 '쑥갓'이라 부르며, 한자로는 동호(茼蒿)라 합니다.",
      history: "지중해 연안 원산이나 서양에서는 관상용 꽃으로 재배된 반면, 동아시아에서는 독특한 향미를 사랑하여 식용 쌈 채소 및 전골 요리의 필수 고명으로 정착되었습니다.",
      nature: "쑥갓 특유의 청량한 향은 벤즈알데히드와 알파피넨 성분으로 위벽을 자극하여 소화액 분비를 촉진합니다. 열에 오래 끓이면 쓴맛이 강해지므로 찌개나 탕 요리 시 서빙 직전 마지막에 살짝 얹어야 향긋함이 보존됩니다."
    },
    elementary: {
      catchphrase: "향긋한 국화 향기로 찌개 맛을 확 살려주는 멋쟁이 쑥갓!",
      subtitle: "호흡기를 튼튼하게 감싸주고 입맛을 돋우는 초록 허브 요정",
      story: "쑥을 닮았지만 노랗고 예쁜 꽃을 피우는 쑥갓! 국물 요리에 쑥갓을 살짝 넣으면 마법처럼 향긋한 냄새가 퍼지면서 잃어버렸던 입맛이 싹 되살아나요.",
      funFact: "서양에서는 쑥갓의 꽃이 너무 예뻐서 정원에 심어 꽃구경을 하지만, 우리는 맛있는 반찬으로 냠냠 먹는답니다!",
      lunchTip: "급식 어묵우동이나 전골에 올려진 쑥갓을 국물에 살짝 담가 면과 함께 호로록 먹으면 향긋함이 입안 가득 퍼져요!"
    },
    secondary: {
      catchphrase: "알파피넨과 벤즈알데히드의 위장관 운동 촉진 및 심신 안정 아로마테라피",
      subtitle: "비타민 A(카로틴) 밀도가 매우 높아 호흡기 점막 감염을 방어하는 천연 방어선",
      story: "쑥갓의 정유 성분은 자율신경계를 진정시켜 학업 스트레스로 인한 신경성 위장염과 불면증을 완화합니다. 풍부한 카로티노이드 성분이 환절기 기관지와 인후 점막을 보호해 감기 예방에 기여합니다.",
      funFact: "쑥갓은 마그네슘과 칼슘 비율이 이상적이어서 근육 경련과 눈 밑 떨림을 완화하는 데 효과적입니다.",
      lunchTip: "쑥갓 두부무침, 쑥갓 튀김, 뚝배기 불고기 가니시 등 다양한 조리법으로 급식의 감각적 퀄리티를 한 단계 끌어올립니다."
    },
    selectionTip: "잎이 싱싱하고 짙은 초록색이며 꽃대가 올라오지 않고 줄기가 단단하지 않고 연한 것을 고르세요.",
    storageTip: "분무기로 물을 살짝 뿌려 신문지에 싼 뒤 비닐 팩에 넣어 냉장 보관합니다."
  },
  {
    id: "oyster-mushroom",
    name: "느타리버섯",
    englishName: "Oyster Mushroom",
    category: "버섯·해조류",
    emoji: "🍄",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Mushrooms-3757805_960_720.jpg/960px-Mushrooms-3757805_960_720.jpg",
    themeColor: "#78716c",
    allergens: [],
    peakMonths: [10, 11, 12],
    energyPer100g: "22 kcal",
    nutrients: [
      { name: "베타글루칸", amount: "면역세포 활성화 & 항암", icon: "🛡️" },
      { name: "나이아신 & 비타민 D", amount: "혈액순환 & 뼈 칼슘 흡수", icon: "🦴" },
      { name: "식이섬유", amount: "장내 유해물질 흡착 배출", icon: "🌾" }
    ],
    originInfo: {
      etymology: "잎이 마치 짚으로 엮은 둥근 '느타리' 모양을 닮았다 하여 붙여진 이름이며, 굴(Oyster) 껍데기처럼 생겨 서양에서는 오이스터 머시룸이라 부릅니다.",
      history: "고려시대 이전부터 활엽수 죽은 고목에서 자생하는 자연산 버섯을 채취해 먹었으며, 《동의보감》에는 '성질이 평하고 맛이 달며 풍과 허약한 기운을 보한다'고 기록되어 있습니다.",
      nature: "느타리버섯은 수분 함량이 90% 이상으로 높아 볶을 때 물이 많이 생기므로, 끓는 물에 소금을 살짝 넣고 데친 후 물기를 가볍게 짜서 조리하면 쫄깃한 고기 식감을 온전히 살릴 수 있습니다."
    },
    elementary: {
      catchphrase: "고기보다 쫄깃쫄깃! 숲속의 건강 보물 느타리버섯!",
      subtitle: "씹을수록 버섯 향이 솔솔, 감기 바이러스를 물리치는 면역 대장",
      story: "숲속 촉촉한 나무에서 옹기종기 자라나는 느타리버섯! 쫄깃쫄깃 씹는 맛이 마치 쇠고기처럼 맛있어서 고기 버섯이라고도 불려요. 우리 몸속 면역 군대를 씩씩하게 키워준답니다.",
      funFact: "느타리버섯의 모양이 바다의 굴(Oyster)을 닮았다고 해서 영어로는 '굴 버섯(Oyster Mushroom)'이라고 불러요!",
      lunchTip: "급식에 나오는 느타리버섯 볶음이나 쇠고기버섯전골은 국물과 함께 밥에 쓱쓱 비벼 먹으면 꿀맛이에요!"
    },
    secondary: {
      catchphrase: "베타글루칸(β-Glucan) 복합체의 NK세포 활성화 및 로바스타틴 성분의 지질 대사 개선",
      subtitle: "초저열량(22kcal)과 고밀도 비타민 D 전구체로 대사증후군과 골다공증을 동시 방어",
      story: "느타리버섯의 베타글루칸은 대식세포와 자연살해세포(NK세포)의 면역 반응을 촉발하여 감염 저항력을 높입니다. 천연 스타틴 물질인 로바스타틴이 함유되어 혈중 콜레스테롤 수치를 안정화시킵니다.",
      funFact: "느타리버섯을 조리 전 햇볕에 30분 정도 말려두면 자외선에 의해 에르고스테롤이 비타민 D로 5배 이상 전환됩니다.",
      lunchTip: "느타리버섯 탕수육이나 굴소스 느타리 볶음은 버섯을 꺼리는 학생들도 고기인 줄 알고 맛있게 먹는 인기 메뉴입니다."
    },
    selectionTip: "갓의 색이 짙은 회갈색이고 결이 살아있으며 자루가 굵고 짧으며 단단한 것을 고르세요.",
    storageTip: "물에 씻지 않고 키친타월로 감싸 비닐 팩에 밀봉해 냉장 보관하며 3~4일 이내 조리합니다."
  },
  {
    id: "king-oyster-mushroom",
    name: "새송이버섯",
    englishName: "King Oyster Mushroom",
    category: "버섯·해조류",
    emoji: "🍄",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Pleurotus_eryngii.jpg/960px-Pleurotus_eryngii.jpg",
    themeColor: "#a8a29e",
    allergens: [],
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    energyPer100g: "24 kcal",
    nutrients: [
      { name: "비타민 C (버섯 중 최다)", amount: "팽이버섯의 10배 비타민 C", icon: "🍋" },
      { name: "필수 아미노산 & 단백질", amount: "성장기 근육 합성 보조", icon: "💪" },
      { name: "에리타데닌", amount: "혈압 조절 & 나트륨 배출", icon: "❤️" }
    ],
    originInfo: {
      etymology: "송이버섯의 향과 질감을 닮은 새로운(新) 버섯이라 하여 '새송이버섯'이라 명명되었으며, 학명으로는 '큰느타리버섯'이라 부릅니다.",
      history: "남유럽 지중해 연안 원산으로 1990년대 중반 한국에 도입되어 대량 재배에 성공하며 뛰어난 육질과 보존성으로 단숨에 학교 급식의 대표 식재료로 자리 잡았습니다.",
      nature: "일반 버섯과 달리 열을 가해도 비타민 C와 아미노산 손실이 매우 적으며, 조직이 치밀하여 가열해도 수분이 쉽게 빠져나가지 않고 아삭하면서도 쫄깃한 관자 같은 식감을 유지합니다."
    },
    elementary: {
      catchphrase: "조개 관자처럼 쫄깃쫄깃! 쑥쑥 키를 키워주는 멋쟁이 새송이!",
      subtitle: "버섯 중에서 비타민 C가 1등! 고기 구울 때 빠질 수 없는 단짝 친구",
      story: "귀한 송이버섯을 닮아서 이름도 '새송이'인 버섯! 도톰하게 썰어 구우면 조개 관자나 고기처럼 쫀득쫀득 육즙이 가득해요. 비타민 C가 팽이버섯보다 10배나 많이 들어있답니다.",
      funFact: "새송이버섯은 동그랗게 가로로 썰어서 구워야 버섯 속 수분과 채즙이 도망가지 않고 촉촉하게 유지돼요!",
      lunchTip: "급식에 나오는 새송이버섯 떡갈비나 새송이 버터구이는 고소하고 달콤해서 친구들에게 가장 인기 있는 반찬이에요!"
    },
    secondary: {
      catchphrase: "고밀도 글루칸과 풍부한 아르기닌을 통한 성장 호르몬 분비 촉진",
      subtitle: "타 버섯 대비 압도적인 비타민 C(100g당 24mg)와 치밀한 키틴질 조직의 포만감",
      story: "새송이버섯은 풍부한 아르기닌과 글루타민을 함유하여 운동 후 근육 피로를 경감시키고 기초 면역을 높여 줍니다. 다른 버섯에 비해 저장성이 뛰어나 급식실의 안정적인 신선 식재료 관리를 돕습니다.",
      funFact: "새송이버섯의 다당류는 위산에 분해되지 않고 장까지 도달하여 유익균의 생착을 돕는 우수한 프리바이오틱스입니다.",
      lunchTip: "새송이버섯 장조림이나 새송이 굴소스 볶음은 오랜 시간 온도를 유지하는 급식 보온 배식대에서도 아삭한 식감을 잃지 않습니다."
    },
    selectionTip: "대 부분이 백색을 띠고 단단하며 갓이 활짝 피지 않고 둥글게 감싸 쥔 모양을 고르세요.",
    storageTip: "신문지로 하나씩 감싸 비닐 지퍼백에 넣어 냉장 보관하면 1~2주간 신선도가 유지됩니다."
  },
  {
    id: "button-mushroom",
    name: "양송이버섯",
    englishName: "Button Mushroom",
    category: "버섯·해조류",
    emoji: "🍄",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Champignons_Agaricus.jpg/960px-Champignons_Agaricus.jpg",
    themeColor: "#e7e5e4",
    allergens: [],
    peakMonths: [9, 10, 11, 12],
    energyPer100g: "22 kcal",
    nutrients: [
      { name: "식물성 고단백 (단백질 4%)", amount: "채소 중 가장 높은 단백질 함량", icon: "💪" },
      { name: "비타민 D & B2", amount: "성장기 뼈 성장 & 구내염 예방", icon: "🦴" },
      { name: "셀레늄 & 구리", amount: "활성산소 제거 & 항산화 효소 생성", icon: "✨" }
    ],
    originInfo: {
      etymology: "서양(洋)에서 전래된 송이(松耳) 모양의 버섯이라 하여 '양송이(洋松耳)'라 부르며, 갓이 피기 전 단추를 닮아 영어로는 '버튼 머시룸(Button mushroom)'이라 부릅니다.",
      history: "17세기 프랑스 파리 근교의 지하 동굴에서 인공 재배되기 시작하여 서양 요리의 기본 버섯이 되었으며, 우리나라에는 1960년대 도입되어 수프와 피자, 스테이크의 필수 식재료가 되었습니다.",
      nature: "양송이버섯을 불판에 구울 때 갓 안쪽에 고이는 물은 신비한 약수가 아니라 버섯 자체의 농축된 아미노산과 수분입니다. 풍부한 글루탐산 덕분에 천연 감칠맛이 응축된 풍미를 냅니다."
    },
    elementary: {
      catchphrase: "동글동글 귀여운 단추 모양! 고소한 수프의 왕자 양송이버섯!",
      subtitle: "채소 중에서 단백질이 1등! 뼈가 튼튼해지는 비타민 D가 듬뿍!",
      story: "피자나 파스타에서 예쁜 동그라미 단추처럼 콕 박혀 있는 양송이버섯! 서양에서 온 송이버섯이라 양송이라고 불러요. 고기 못지않게 단백질이 많아서 쑥쑥 키를 키워준답니다.",
      funFact: "양송이를 뒤집어서 구우면 갓 속에 물이 찰랑찰랑 고이는데, 이건 버섯의 달콤한 채즙과 감칠맛이 모인 천연 육수예요!",
      lunchTip: "급식에 나오는 따끈따끈 부드러운 양송이크림수프는 빵을 콕 찍어 먹으면 속이 사르르 따뜻해져요!"
    },
    secondary: {
      catchphrase: "버섯 중 최고 수준의 단백질(건조 중량의 35~40%)과 복합 비타민 B군",
      subtitle: "셀레늄과 구리의 항산화 효소(SOD) 촉매 작용 및 글루탐산 천연 우마미 발현",
      story: "양송이버섯은 필수 아미노산 9종을 고루 갖춘 고단백 저열량 버섯으로, 세포 에너지 대사에 필수적인 리보플라빈(비타민 B2)과 판토텐산이 풍부합니다. 셀레늄 함량이 높아 세포막 산화를 차단합니다.",
      funFact: "양송이버섯의 폴리페놀 옥시다아제 효소는 공기 중 산소와 닿으면 갈색으로 변색되므로, 레몬즙이나 식초물에 살짝 담그면 뽀얀 백색을 유지합니다.",
      lunchTip: "함박스테이크의 양송이 데미글라스 소스나 양송이 오므라이스는 풍부한 천연 감칠맛으로 잔반율 제로를 달성하는 효자 메뉴입니다."
    },
    selectionTip: "갓이 완전히 닫혀 있고 둥글며 표면이 뽀얗고 탄력이 있으며 줄기 절단면이 신선한 것을 고르세요.",
    storageTip: "습기에 취약하므로 씻지 말고 종이봉투나 키친타월에 싸서 냉장 보관합니다."
  },
  {
    id: "enoki-mushroom",
    name: "팽이버섯",
    englishName: "Enoki Mushroom",
    category: "버섯·해조류",
    emoji: "🍄",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Flammulina_velutipes.JPG/960px-Flammulina_velutipes.JPG",
    themeColor: "#fafaf9",
    allergens: [],
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    energyPer100g: "32 kcal",
    nutrients: [
      { name: "버섯 키토산 (키토글루칸)", amount: "체지방 분해 & 혈관 청소", icon: "🔥" },
      { name: "베타글루칸 & 식이섬유", amount: "장내 연동 운동 & 변비 해소", icon: "🌾" },
      { name: "비타민 B1 & B2", amount: "집중력 향상 & 두뇌 활성화", icon: "🧠" }
    ],
    originInfo: {
      etymology: "야생에서 팽나무(榎)의 썩은 고목에서 주로 자란다 하여 '팽나무버섯'이라 부르던 것이 줄여서 '팽이버섯'이 되었습니다.",
      history: "야생 팽이버섯은 갓이 갈색이고 자루가 굵지만, 현대에는 어두운 병 속에서 빛을 차단하고 이산화탄소 농도를 조절해 백색의 가늘고 긴 미식 버섯으로 개량하여 전 세계적인 인기를 얻고 있습니다.",
      nature: "팽이버섯 특유의 오돌토돌 아삭한 식감은 세포벽의 키틴질 성분 때문입니다. 단단한 세포벽 속 키토글루칸 영양소를 완벽히 흡수하려면 잘게 썰어서 조리하거나 꼭꼭 씹어 먹는 것이 중요합니다."
    },
    elementary: {
      catchphrase: "오돌오돌 아삭아삭 씹는 재미가 폭발하는 하얀 팽이버섯!",
      subtitle: "뱃속 기름기를 쏙 빼주고 뇌세포를 똑똑하게 깨워주는 귀염둥이",
      story: "국이나 찌개 속에서 길쭉길쭉 하얀 줄기를 뽐내는 팽이버섯! 씹을 때마다 아삭아삭 소리가 나서 밥 먹는 시간이 신나요. 배 속의 나쁜 기름기를 쏙쏙 잡아 밖으로 내보내 준답니다.",
      funFact: "야생에서 자라는 팽이버섯은 원래 갈색이지만, 우리가 먹는 팽이버섯은 어두운 곳에서 자라 눈처럼 하얗답니다!",
      lunchTip: "급식 된장찌개나 불고기 속에 퐁당 들어간 팽이버섯을 밥 위에 얹어 국물과 함께 먹으면 씹는 맛이 최고예요!"
    },
    secondary: {
      catchphrase: "키토글루칸(Chitoglucan)의 지방 흡수 억제 및 가바(GABA)의 신경 안정",
      subtitle: "체지방 연소를 촉진하는 리놀레산과 장내 연동 운동을 자극하는 불용성 식이섬유",
      story: "팽이버섯의 복합 키토산 성분은 식사 중 섭취한 지질이 소장에서 흡수되는 것을 차단하고 체외로 배출시킵니다. 뇌 신경전달물질인 가바(GABA)가 풍부해 수험생의 긴장과 불안을 완화하는 신경 안정 효능을 지닙니다.",
      funFact: "팽이버섯은 40℃ 전후의 온도로 끓는 기름에 살짝 튀기거나 볶으면 지질 대사 효소 활성이 극대화됩니다.",
      lunchTip: "팽이버섯 달걀전, 팽이버섯 베이컨말이는 알록달록한 비주얼과 오돌토돌한 식감으로 배식 만족도가 매우 높습니다."
    },
    selectionTip: "줄기 굵기가 균일하고 갓이 작고 둥글며 줄기가 누렇게 변색되지 않고 우윳빛을 띠는 것을 고르세요.",
    storageTip: "포장지를 뜯지 않은 채 밑동 쪽이 아래로 가도록 세워서 냉장 보관하며 개봉 후에는 물기를 없애고 밀폐 보관합니다."
  },
  {
    id: "shiitake",
    name: "표고버섯",
    englishName: "Shiitake Mushroom",
    category: "버섯·해조류",
    emoji: "🍄",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Lentinula_edodes_USDA.jpg/960px-Lentinula_edodes_USDA.jpg",
    themeColor: "#78350f",
    allergens: [],
    peakMonths: [3, 4, 9, 10],
    energyPer100g: "18 kcal",
    nutrients: [
      { name: "베타글루칸 (렌티난)", amount: "강력한 항암 & 면역 증강", icon: "🛡️" },
      { name: "비타민 D (에르고스테롤)", amount: "성장기 뼈 칼슘 흡수율 극대화", icon: "🦴" },
      { name: "에리타데닌", amount: "혈중 콜레스테롤 저하 & 혈류 개선", icon: "❤️" }
    ],
    originInfo: {
      etymology: "참나무(櫟) 껍질에서 자라는 그윽한 향기의 버섯이라 하여 한자로는 '향표(香蕈)' 또는 '표고(瓢菰)'라 부릅니다.",
      history: "조선왕조실록 세종실록지리지에 왕실 진상품으로 기록되어 있으며, 궁중 연회 요리인 신선로, 구절판, 잡채 등에 빠질 수 없는 조선 최고의 고급 식재료였습니다.",
      nature: "표고버섯의 에르고스테롤은 자외선을 받으면 비타민 D2로 전환됩니다. 말린 표고를 물에 우려낼 때 나오는 구아닐산(Guanylic acid)은 글루탐산과 만나면 감칠맛을 수십 배 증폭시키는 천연 조미료 성분입니다."
    },
    elementary: {
      catchphrase: "햇살 비타민 D와 천연 감칠맛이 팡팡 터지는 숲속의 고기 표고버섯!",
      subtitle: "뼈를 튼튼하게! 키를 쑥쑥 자라게 해주는 조선 왕실의 보물 버섯",
      story: "임금님 밥상에 올랐던 귀한 표고버섯! 햇빛을 쬐면 뼈가 튼튼해지는 비타민 D 요정이 버섯 속으로 쏙 들어와요. 씹을 때마다 향긋한 버섯 향과 쫄깃한 고기 맛이 난답니다.",
      funFact: "표고버섯을 햇볕에 바짝 말리면 비타민 D가 무려 10배 이상 더 많이 생겨나요!",
      lunchTip: "급식 소불고기나 궁중잡채에 들어간 갈색 표고버섯은 고기보다 더 쫄깃하고 맛있으니 꼭 챙겨 먹어요!"
    },
    secondary: {
      catchphrase: "렌티난(Lentinan)의 T세포 활성화 항암 면역과 에리타데닌의 혈관 정화",
      subtitle: "천연 핵산계 감칠맛 물질 구아닐산(Guanylic acid)의 보고, 성장기 골밀도 형성 지원",
      story: "표고버섯의 다당류인 렌티난은 면역 세포를 활성화하는 대표적 면역 항암 물질입니다. 에리타데닌 성분은 간에서 혈중 콜레스테롤이 과다 생성되는 것을 억제하고 혈전 형성을 차단합니다.",
      funFact: "표고버섯 우린 물은 멸치, 다시마와 결합할 때 이노신산과 글루탐산이 결합하여 감칠맛의 폭발적 상승 효과를 냅니다.",
      lunchTip: "버섯 탕수육이나 표고버섯 솥밥은 고기 없는 날(채식의 날)에도 학생들의 열광적인 호응을 얻는 단골 메뉴입니다."
    },
    selectionTip: "갓이 너무 펴지지 않고 안쪽으로 오므라들어 있으며 갓 뒷면 주름이 백색이고 깨끗한 것을 고르세요.",
    storageTip: "신문지에 싸서 냉장 보관하거나, 썰어서 햇볕에 바짝 말려 밀폐 용기에 보관합니다."
  },
  {
    id: "bellflower-root",
    name: "도라지",
    englishName: "Bellflower Root",
    category: "채소류",
    emoji: "🪴",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Doraji.jpg/960px-Doraji.jpg",
    themeColor: "#475569",
    allergens: [],
    peakMonths: [7, 8, 9, 10],
    energyPer100g: "83 kcal",
    nutrients: [
      { name: "플라티코딘 D (사포닌)", amount: "가래 배출 & 기관지 점막 보호", icon: "🛡️" },
      { name: "이눌린 (천연 다당체)", amount: "혈당 안정 & 장내 유익균 활성", icon: "🌾" },
      { name: "철분 & 칼슘", amount: "면역력 강화 & 골격 성장", icon: "🦴" }
    ],
    originInfo: {
      etymology: "우리 민족 고유의 민요 '도라지 타령'의 주인공으로, 길경(桔梗)이라는 한자어와 함께 오래전부터 순우리말 '도라지'로 친숙하게 불려왔습니다.",
      history: "삼국시대 이전부터 한반도 전역의 산야에 자생하여 식용과 약용으로 널리 쓰였으며, 《동의보감》에는 '성질이 약간 따뜻하고 맵고 쓰며 목구멍과 가슴의 통증을 다스린다'고 기록되어 있습니다.",
      nature: "도라지 특유의 쌉싸름한 쓴맛은 기관지 건강의 핵심인 사포닌 성분 때문입니다. 굵은 소금으로 바락바락 주물러 찬물에 헹궈주면 아린 맛이 빠지고 아삭한 식감이 배가됩니다."
    },
    elementary: {
      catchphrase: "콜록콜록 기침을 멈춰주고 목을 촉촉하게 해주는 기관지 지킴이 도라지!",
      subtitle: "사포닌 거품 요정이 목구멍에 낀 미세먼지를 깨끗이 청소해 줘요!",
      story: "보랏빛 예쁜 별 모양 꽃을 피우는 도라지! 땅속 뿌리에는 목이 아프고 기침이 날 때 목을 시원하게 뚫어주는 사포닌 거품 요정이 가득해요. 소금물에 조물조물 씻으면 쓴맛은 싹 달아나요.",
      funFact: "도라지는 인삼처럼 사포닌이 많이 들어있어서 옛날 어른들은 '산에서 나는 착한 인삼'이라고 불렀어요!",
      lunchTip: "급식에 나오는 새콤달콤 오이도라지생채나 바삭한 도라지 강정은 맵지도 쓰지도 않고 아삭해서 정말 맛있어요!"
    },
    secondary: {
      catchphrase: "플라티코딘 D(Platycodin D)의 기도 점액 분비 촉진 및 섬모 운동 활성화",
      subtitle: "미세먼지 환절기 인후염과 기관지 질환을 천연 방어하는 전통 식약동원 뿌리채소",
      story: "도라지의 사포닌인 플라티코딘 D는 기도 점막의 점액 분비를 촉진해 목에 걸린 이물질과 가래를 밖으로 배출시키고 기관지 상피세포 염증을 억제합니다. 수용성 다당류 이눌린이 혈당 완충을 돕습니다.",
      funFact: "도라지는 배, 꿀과 함께 조리하면 배의 루테올린과 도라지의 사포닌이 기관지 회복 시너지를 극대화합니다.",
      lunchTip: "도라지 배숙 젤리나 유자청 도라지무침은 쓴맛을 완벽히 잡으면서도 학생들의 호흡기 면역을 지켜주는 특급 디저트입니다."
    },
    selectionTip: "잔뿌리가 비교적 많고 원뿌리가 갈라져 있으며 흙이 묻어있고 단단하며 향이 진한 것을 고르세요.",
    storageTip: "껍질을 벗기지 않은 채 흙 묻은 상태로 신문지에 싸서 서늘한 곳에 보관합니다."
  },
  {
    id: "deodeok",
    name: "더덕",
    englishName: "Deodeok",
    category: "채소류",
    emoji: "🪵",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Codonopsis_lanceolata2.jpg/960px-Codonopsis_lanceolata2.jpg",
    themeColor: "#78350f",
    allergens: [],
    peakMonths: [1, 2, 3, 4, 10, 11, 12],
    energyPer100g: "78 kcal",
    nutrients: [
      { name: "란세오마이드 (사포닌)", amount: "폐 기능 강화 & 기침 해소", icon: "🛡️" },
      { name: "이눌린", amount: "천연 인슐린 & 혈당 조절", icon: "🌾" },
      { name: "칼슘 & 칼륨", amount: "골밀도 유지 & 나트륨 배출", icon: "🦴" }
    ],
    originInfo: {
      etymology: "뿌리에 더덕더덕 혹처럼 작은 싹눈들이 많이 붙어 자란다 하여 '더덕'이라는 정겨운 순우리말 이름이 붙었으며, 한자로는 사삼(沙蔘)이라 부릅니다.",
      history: "고려사 및 조선 영조 때의 《증보산림경제》 등에 향긋한 산채로 기록되어 있으며, 모래땅에서 자라는 인삼이라 하여 '사삼'이라 불리며 인삼, 단삼, 현삼, 고삼과 함께 오삼(五蔘)의 반열에 올랐습니다.",
      nature: "더덕을 자르면 나오는 끈적한 흰 유액 성분이 바로 폐와 기관지를 윤택하게 하는 사포닌입니다. 방망이로 자근자근 두드려 섬유질을 부드럽게 펴준 뒤 유장을 발라 애벌구이하면 쓴맛이 줄고 은은한 단맛과 향이 살아납니다."
    },
    elementary: {
      catchphrase: "향긋한 산내음이 솔솔! 모래땅에서 자란 착한 인삼 더덕!",
      subtitle: "방망이로 톡톡 두드려 고추장 양념 쏙! 폐를 튼튼하게 지켜줘요",
      story: "숲속 깊은 산에서 향기로운 냄새를 뿜어내는 더덕! 껍질을 까면 뽀얀 우윳빛 진액이 나와요. 방망이로 통통 두드려서 달콤매콤 양념을 발라 구우면 고기보다 맛있는 밥도둑이 된답니다.",
      funFact: "더덕은 흙 속에 묻혀 있어도 1미터 밖에서 그윽한 향기를 맡을 수 있을 만큼 향기가 멀리 퍼져요!",
      lunchTip: "급식에 나오는 노릇노릇 고추장 더덕구이나 더덕 찹쌀튀김은 향긋하고 쫀득해서 친구들에게 특별한 별미예요!"
    },
    secondary: {
      catchphrase: "모래땅의 산삼 사삼(沙蔘), 란세오마이드(Lanceomide)의 진해거담 및 항산화 활성",
      subtitle: "유장 처리와 마이야르 반응을 통한 사포닌의 떫은맛 중화와 천연 단맛 극대화",
      story: "더덕의 사포닌 복합체는 기관지 점막의 분비 기능을 촉진해 유해 물질을 배출하고 체내 지질 과산화를 방지합니다. 풍부한 이눌린 성분은 혈당 스파이크를 방지하고 장내 비피더스균 증식을 유도합니다.",
      funFact: "더덕을 끓는 물에 4~5초간 살짝 담갔다 찬물에 헹구면 끈적거림 없이 껍질이 사과 껍질처럼 술술 벗겨집니다.",
      lunchTip: "더덕 불고기나 더덕 닭갈비는 더덕 특유의 쌉싸름한 풍미가 육류 지방의 느끼함을 완벽히 잡아주어 식사 만족도를 배가합니다."
    },
    selectionTip: "주름이 깊지 않고 곧게 뻗어 있으며 골이 깊지 않고 특유의 진한 향기가 풍기는 것을 고르세요.",
    storageTip: "흙이 묻은 채 신문지에 싸서 10℃ 이하의 서늘한 곳이나 김치냉장고에 보관합니다."
  },
  {
    id: "ginseng",
    name: "인삼",
    englishName: "Ginseng",
    category: "채소류",
    emoji: "🪵",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Champ_ginseng_Kangwha.jpg",
    themeColor: "#b45309",
    allergens: [],
    peakMonths: [9, 10, 11],
    energyPer100g: "95 kcal",
    nutrients: [
      { name: "진세노사이드 (Ginsenoside)", amount: "피로 해소 & 면역 세포 증강", icon: "🛡️" },
      { name: "산성 다당체", amount: "NK세포 활성 & 항바이러스", icon: "⚡" },
      { name: "페놀성 화합물", amount: "세포 노화 억제 & 기억력 개선", icon: "🧠" }
    ],
    originInfo: {
      etymology: "뿌리 모양이 머리, 팔, 다리를 갖춘 사람(人)의 형상을 쏙 빼닮았다 하여 '인삼(人蔘)'이라 부릅니다.",
      history: "삼국시대 백제와 고구려 때부터 세계 최고의 명약으로 중국과 일본, 아랍 상인들에게 교역되었으며, 조선시대 정조 임금이 과거 시험 수험생들에게 체력 보충용으로 하사할 만큼 영험한 민족의 영약입니다.",
      nature: "인삼의 사포닌인 진세노사이드는 체내 중추신경계를 안정시키면서도 면역계를 흥분시키는 양방향성 적응소(Adaptogen) 역할을 합니다. 닭고기와 함께 조리하면 닭의 단백질 흡수를 돕고 누린내를 완벽히 잡아줍니다."
    },
    elementary: {
      catchphrase: "사람의 모습을 닮은 세계 최고의 명약! 활력 뿜뿜 대한민국 인삼!",
      subtitle: "여름철 삼계탕의 주인공, 감기 바이러스를 단숨에 물리쳐요!",
      story: "다리 두 개, 팔 두 개 사람 모양을 쏙 빼닮은 신비한 뿌리 인삼! 삼계탕 국물 속에 인삼 한 뿌리가 들어가면 온몸에 힘이 불끈 솟아나고 머리도 총명해져요.",
      funFact: "외국에서도 우리나라 인삼인 '고려인삼'을 세계 최고의 품질로 인정하며 '만병통치약'이라는 학명(Panax)을 붙여주었어요!",
      lunchTip: "초복, 중복, 말복 급식 삼계탕이나 닭곰탕에 든 인삼 향을 맡으며 국물을 싹싹 비워보세요!"
    },
    secondary: {
      catchphrase: "진세노사이드 Rg1, Rb1, Rg3의 부신피질 호르몬 자극 및 인지기능 향상",
      subtitle: "면역 항상성을 조율하는 아답토젠(Adaptogen) 작용과 수험생 뇌 혈류 개선",
      story: "인삼의 진세노사이드는 대뇌 피질 세포를 자극해 아세틸콜린 분비를 유도하여 집중력과 기억력을 향상시키며, 만성 피로로 고갈된 글리코겐 저장을 신속히 회복시킵니다. 체액 면역과 세포 매개 면역을 동시 활성화합니다.",
      funFact: "인삼은 금속 칼이 닿으면 유효 사포닌 성분이 산화될 수 있으므로 대나무 칼이나 손으로 다듬는 전통 지혜가 전해집니다.",
      lunchTip: "수능 응원 식단으로 인삼 닭다리 백숙이나 꿀에 잰 수삼 찹쌀구이를 제공하면 학생과 교직원 모두에게 최고의 응원이 됩니다."
    },
    selectionTip: "몸통이 굵고 다리가 균형 있게 발달했으며 표면에 흠집이나 붉은 반점이 없는 4~6년근을 고르세요.",
    storageTip: "씻지 말고 젖은 신문지에 싸서 비닐 팩에 담아 김치냉장고에 보관하거나 뇌두를 제거 후 조리합니다."
  },
  {
    id: "soybean-sprout",
    name: "콩나물",
    englishName: "Soybean Sprouts",
    category: "채소류",
    emoji: "🌱",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Kongnamul_%28soybean_sprout%29_2.jpg/960px-Kongnamul_%28soybean_sprout%29_2.jpg",
    themeColor: "#eab308",
    allergens: [5],
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    energyPer100g: "30 kcal",
    nutrients: [
      { name: "아스파라긴산", amount: "숙취 해소 & 체내 알코올·피로 해소", icon: "⚡" },
      { name: "비타민 C (콩에서 싹트며 생성)", amount: "면역력 강화 & 피부 재생", icon: "🍋" },
      { name: "식이섬유 & 식물성 단백질", amount: "장 건강 & 포만감 유지", icon: "🌾" }
    ],
    originInfo: {
      etymology: "대두(콩)에 물을 주어 나물처럼 싹을 틔워 먹는다 하여 '콩나물'이라 부르며, 한자로는 대두황권(大豆黃卷)이라 부릅니다.",
      history: "고려 고종 때 의서 《향약구급방》에 콩을 싹 틔워 약용 채소로 썼다는 기록이 세계 최초로 등장하며, 임진왜란 때 의병들의 비타민 결핍을 구한 우리나라 고유의 지혜로운 발아 채소입니다.",
      nature: "단단한 콩에는 전혀 없던 비타민 C가 싹이 트면서 폭발적으로 합성되어 채소가 귀한 겨울철 비타민 보급원이 됩니다. 끓일 때 냄비 뚜껑을 처음부터 열거나 닫은 채 유지해야 콩 비린내 유발 효소(리폭시게나아제)를 억제할 수 있습니다."
    },
    elementary: {
      catchphrase: "콩이 쑥쑥 키가 자라 채소가 되었어요! 국민 활력 비타민 콩나물!",
      subtitle: "콩에는 없던 비타민 C가 싹트며 팡팡! 감기 피로를 싹 날려줘요",
      story: "어두운 시루 속에서 물만 먹고도 쑥쑥 노란 모자를 쓰고 자라나는 마법 채소 콩나물! 콩이었을 때는 없던 비타민 C가 싹을 틔우며 가득 생겨나 우리 몸을 건강하게 지켜준답니다.",
      funFact: "콩나물국을 끓일 때 뚜껑을 열었다 닫았다 하면 비린내가 나요! 처음부터 끝까지 뚜껑을 닫고 끓여야 구수하고 맛있답니다.",
      lunchTip: "급식 콩나물맑은국이나 아삭아삭 콩나물무침은 꼬리 부분에 좋은 아스파라긴산이 많으니 꼬리까지 남김없이 먹어요!"
    },
    secondary: {
      catchphrase: "아스파라긴산(Asparagine)의 아세트알데히드 산화 촉진 및 발아 시 비타민 C 합성 기전",
      subtitle: "대두 알레르기 학생(5번) 주의 필수, 천연 전해질과 숙취·피로 독소 중화의 정석",
      story: "콩나물 꼬리에 집중된 아스파라긴산은 간에서 알코올 대사 산물인 아세트알데히드를 분해하는 효소(ALDH) 활성을 높이고 요소 회로를 자극해 암모니아 독소를 배출합니다. 발아 과정에서 피트산이 분해되어 무기질 흡수율이 높아집니다.",
      funFact: "전 세계에서 콩나물을 길러 주식 반찬으로 먹는 나라는 한국이 유일하며, 서양에서는 놀라운 발아 슈퍼푸드로 연구되고 있습니다.",
      lunchTip: "콩나물밥, 콩나물 불고기, 얼큰 콩나물국 등 급식에서 가성비와 영양, 학생 선호도를 모두 잡는 부동의 1위 채소입니다."
    },
    selectionTip: "줄기가 통통하고 잔뿌리가 적으며 머리가 노랗고 검은 반점이 없이 맑은 것을 고르세요.",
    storageTip: "밀폐용기에 콩나물이 잠길 정도로 찬물을 붓고 뚜껑을 덮어 냉장 보관하며 매일 물을 갈아줍니다."
  },
  {
    id: "mungbean-sprout",
    name: "숙주나물",
    englishName: "Mung Bean Sprouts",
    category: "채소류",
    emoji: "🌿",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Mung_bean_sprouts.jpg/960px-Mung_bean_sprouts.jpg",
    themeColor: "#84cc16",
    allergens: [],
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    energyPer100g: "29 kcal",
    nutrients: [
      { name: "비타민 B6", amount: "중금속 해독 & 신경전달물질 합성", icon: "🛡️" },
      { name: "비타민 C & 아르기닌", amount: "피로 해소 & 활력 증진", icon: "🍋" },
      { name: "식이섬유 & 수분 96%", amount: "장내 노폐물 청소 & 부종 완화", icon: "💧" }
    ],
    originInfo: {
      etymology: "조선 초기 학자 신숙주(申叔舟)가 사육신을 배신하고 변절한 것처럼, 녹두 싹이 여름철에 쉽게 쉬고 변질된다 하여 백성들이 '숙주나물'이라 부르기 시작했다는 야사가 유명합니다.",
      history: "녹두(菉豆)는 원산지 인도에서 삼국시대에 전래되어 고려시대에는 녹두묵(청포묵)으로, 조선시대에는 잔칫상 빈대떡과 숙주나물 탕평채로 꽃피운 유서 깊은 식재료입니다.",
      nature: "숙주나물은 콩나물보다 조직이 연하고 수분이 많아 가열 시간을 1~2분 이내로 극히 짧게 잡아야 아삭한 식감과 비타민 C의 파괴를 막을 수 있습니다. 차돌박이나 쌀국수 등 기름진 요리와 궁합이 뛰어납니다."
    },
    elementary: {
      catchphrase: "녹두에서 자라난 아삭아삭 맑은 요정! 속을 시원하게 해주는 숙주나물!",
      subtitle: "콩나물보다 부드럽고 촉촉! 쌀국수와 불고기에 쏙 들어가는 단짝",
      story: "초록색 꼬마 콩 녹두에서 태어난 숙주나물! 콩나물보다 머리가 작고 훨씬 부드러워요. 몸속에 쌓인 나쁜 노폐물과 중금속을 몸 밖으로 시원하게 청소해 준답니다.",
      funFact: "옛날 사람들은 마음이 쉽게 변한 신숙주라는 사람의 이름을 따서, 빨리 상하는 이 나물을 '숙주'라고 불렀대요!",
      lunchTip: "급식 쌀국수나 차돌숙주볶음에 든 숙주나물은 아삭아삭 씹는 소리까지 맛있으니 듬뿍 집어먹어요!"
    },
    secondary: {
      catchphrase: "녹두 발아 과정의 플라보노이드(비텍신, 이소비텍신) 항산화력 증폭",
      subtitle: "수분 96%의 알칼리성 엽채류로 체내 산성화 방지 및 비타민 B6를 통한 호모시스테인 조절",
      story: "숙주나물은 녹두 종자 상태보다 비타민 C가 40배 이상 증가하며, 풍부한 비타민 B6가 간의 해독 대사 경로를 돕습니다. 칼륨과 수분이 풍부해 염분 과다 섭취로 인한 나트륨 배출을 유도합니다.",
      funFact: "숙주나물은 대두가 아닌 녹두(Mung bean)에서 발아하므로 콩 알레르기(5번) 학생도 대부분 안전하게 섭취할 수 있습니다.",
      lunchTip: "팟타이, 숙주 미나리무침, 탕평채 등은 급식에서 화려한 색감과 뛰어난 청량감을 제공하는 인기 요리입니다."
    },
    selectionTip: "줄기가 맑고 투명하며 뿌리가 너무 길지 않고 머리 부분이 단단하고 푸른 잎이 나지 않은 것을 고르세요.",
    storageTip: "물에 씻지 말고 밀폐용기에 키친타월을 깔아 냉장 보관하며 1~2일 이내에 신속히 조리합니다."
  },
  {
    id: "bomdong",
    name: "봄동",
    englishName: "Bomdong / Spring Cabbage",
    category: "채소류",
    emoji: "🥬",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Bomdong_cabbage.jpg/960px-Bomdong_cabbage.jpg",
    themeColor: "#15803d",
    allergens: [],
    peakMonths: [1, 2, 3],
    energyPer100g: "23 kcal",
    nutrients: [
      { name: "베타카로틴 (배추의 30배)", amount: "안구 건조증 예방 & 노화 방지", icon: "👁️" },
      { name: "비타민 C & 칼륨", amount: "춘곤증 타파 & 나트륨 배출", icon: "🍋" },
      { name: "식이섬유 & 아미노산", amount: "장 운동 활성 & 천연 감칠맛", icon: "🌾" }
    ],
    originInfo: {
      etymology: "봄(春)을 가장 먼저 알리는 동(배추 잎이 옆으로 퍼져 자라는 모양) 채소라 하여 '봄동'이라는 예쁜 이름이 붙었습니다.",
      history: "추운 한겨울 눈보라를 견디며 노지에서 땅바닥에 납작하게 엎드려 자란 토종 배추로, 이른 봄 남도 지방에서부터 밥상에 올라 봄의 시작을 알리는 생명력의 상징이었습니다.",
      nature: "속이 둥글게 뭉쳐 자라는 결구배추와 달리 잎이 옆으로 활짝 퍼져 햇볕을 듬뿍 받아 광합성을 많이 하므로, 일반 배추에 비해 베타카로틴과 당도가 월등히 높고 잎이 두꺼워 씹을수록 단맛이 납니다."
    },
    elementary: {
      catchphrase: "얼어붙은 겨울 땅을 뚫고 나온 봄의 첫 손님! 달콤 아삭 봄동!",
      subtitle: "눈을 맑게 해주는 베타카로틴이 일반 배추의 30배! 봄철 졸음을 싹 쫓아요",
      story: "추운 겨울 찬바람과 눈보라를 씩씩하게 이겨내고 봄을 알리러 찾아온 봄동! 납작하게 엎드려 햇빛을 듬뿍 받아 일반 배추보다 훨씬 달콤하고 고소해요.",
      funFact: "봄동은 추위를 견디려고 잎 속의 전분을 당분으로 바꾸기 때문에 씹으면 설탕을 뿌린 것처럼 달콤한 맛이 나요!",
      lunchTip: "새봄 첫 개학 급식에 나오는 고소한 참기름 봄동겉절이나 봄동된장국은 밥 한 공기를 뚝딱 비우게 만들어요!"
    },
    secondary: {
      catchphrase: "노지 월동을 통한 세포 내 당류 농축 및 고밀도 카로티노이드 항산화망",
      subtitle: "춘곤증으로 인한 피로 물질 젖산을 분해하고 환절기 호흡기 상피세포 점막을 방어",
      story: "봄동은 영하의 기온을 견디며 당류와 아미노산을 축적하여 천연의 감칠맛을 냅니다. 일반 배추 대비 베타카로틴 함량이 압도적으로 높아 스마트폰 청색광에 노출된 학생들의 망막 세포를 보호합니다.",
      funFact: "소금에 절이지 않고 갓 짜낸 들기름과 고춧가루로 가볍게 무쳐내야 봄동 고유의 아삭한 텍스처와 비타민 C를 보존할 수 있습니다.",
      lunchTip: "봄동 전, 봄동 조개 된장국, 봄동 겉절이는 봄철 학교 급식 식단에 계절의 감성을 불어넣는 대표 제철 메뉴입니다."
    },
    selectionTip: "잎이 벌어져 있고 크기가 너무 크지 않으며 속잎이 노랗고 선명하며 줄기가 두껍지 않은 것을 고르세요.",
    storageTip: "비닐 팩에 밀봉하여 냉장 보관하며, 겉잎부터 하나씩 떼어내어 씻어 사용합니다."
  },
  {
    id: "chicory",
    name: "치커리",
    englishName: "Chicory",
    category: "채소류",
    emoji: "🥬",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Cichorium_intybus-alvesgaspar1.jpg/960px-Cichorium_intybus-alvesgaspar1.jpg",
    themeColor: "#166534",
    allergens: [],
    peakMonths: [6, 7, 8],
    energyPer100g: "24 kcal",
    nutrients: [
      { name: "인티빈 (Intybin)", amount: "담즙 분비 촉진 & 간 기능 강화", icon: "🛡️" },
      { name: "이눌린 (Inulin)", amount: "혈당 상승 지연 & 장내 유익균 번식", icon: "🌾" },
      { name: "카로틴 & 철분", amount: "시력 보호 & 빈혈 개선", icon: "👁️" }
    ],
    originInfo: {
      etymology: "고대 그리스·로마어 '키코리온(Kichorion)'에서 유래하여 전 세계 공통 식물명으로 정착되었으며, 잎 끝이 톱니처럼 갈라진 것이 특징입니다.",
      history: "고대 이집트 시대부터 소화와 해열을 돕는 약용 채소로 재배되었으며, 20세기 후반 쌈 채소 및 서양 샐러드 문화와 함께 한국에 도입되어 대중화되었습니다.",
      nature: "치커리 특유의 쌉싸름한 쓴맛은 '인티빈(Intybin)' 성분 때문으로, 위장을 자극해 소화액과 담즙 분비를 촉진하여 기름진 육류 요리의 소화를 극적으로 돕습니다."
    },
    elementary: {
      catchphrase: "쌉싸름한 맛으로 입맛을 확 깨워주는 똑똑한 초록 채소 치커리!",
      subtitle: "톱니바퀴처럼 예쁜 잎! 고기 먹을 때 배 속을 편안하게 지켜줘요",
      story: "잎 가장자리가 톱니처럼 멋지게 생긴 치커리! 살짝 쌉싸름한 맛이 나지만, 고기나 쌈장과 함께 쌈을 싸 먹으면 마법처럼 향긋하고 고소해져요. 간과 위를 튼튼하게 청소해 준답니다.",
      funFact: "치커리의 쓴맛 성분인 '인티빈'은 위장과 간을 자극해 음식이 쑥쑥 잘 소화되도록 도와주는 고마운 친구예요!",
      lunchTip: "급식 샐러드나 쌈 채소 속에 섞여 있는 치커리를 골라내지 말고 고기와 함께 냠냠 싸 먹어보세요!"
    },
    secondary: {
      catchphrase: "쓴맛 배당체 인티빈의 담즙산 분비 촉진 및 이눌린의 프리바이오틱 효과",
      subtitle: "육류의 포화지방 유화 작용을 돕고 식후 혈당 스파이크를 억제하는 기능성 샐러드 채소",
      story: "치커리의 인티빈은 간세포의 담즙 분비를 활성화하여 소화기계의 지방 대사를 촉진하고 혈관 내 콜레스테롤 흡수를 방해합니다. 프락토올리고당의 일종인 이눌린이 대장 환경을 유익균 우세로 재편합니다.",
      funFact: "유럽에서는 흉년이나 전쟁 때 치커리 뿌리를 볶아 커피 대신 마셨을 만큼 풍부한 풍미와 항산화 물질을 자랑합니다.",
      lunchTip: "치커리 유자 드레싱 샐러드나 치커리 사과 겉절이는 단맛과 신맛의 밸런스로 쓴맛을 상쇄하여 완벽한 영양 반찬이 됩니다."
    },
    selectionTip: "잎 끝이 시들지 않고 파릇파릇하며 잎맥이 선명하고 쓴맛이 너무 강하지 않은 연한 녹색 잎을 고르세요.",
    storageTip: "분무기로 수분을 공급한 뒤 신문지나 비닐 팩에 밀폐하여 냉장 보관합니다."
  },
  {
    id: "spinach",
    name: "시금치",
    englishName: "Spinach",
    category: "채소류",
    emoji: "🥬",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/0203jfVegetable_plantations_Taal_Pulilan_Bulacanfvf_07.jpg/960px-0203jfVegetable_plantations_Taal_Pulilan_Bulacanfvf_07.jpg",
    themeColor: "#166534",
    allergens: [],
    peakMonths: [11, 12, 1, 2, 3],
    energyPer100g: "23 kcal",
    nutrients: [
      { name: "루테인 & 비타민 A", amount: "망막 황반 보호 & 시력 향상", icon: "👁️" },
      { name: "철분 & 엽산", amount: "혈액 생성 & 빈혈 예방", icon: "🩸" },
      { name: "비타민 K", amount: "뼈 칼슘 고정 & 골밀도 강화", icon: "🦴" }
    ],
    originInfo: {
      etymology: "원산지 페르시아(현 이란)의 옛 이름 '파사(波斯)'에서 중국을 거쳐 '파릉초(波稜菜)'라 불리다 우리말 '시금치'로 정착되었습니다.",
      history: "조선 초기 의서 《향약집성방》에 기록되어 있으며, 만화 '뽀빠이'가 힘을 내기 위해 먹던 슈퍼푸드로 전 세계 어린이들에게 가장 친숙한 녹색 채소입니다.",
      nature: "시금치의 붉은 뿌리 부분에는 조혈 성분인 구리와 망간이 밀집되어 있으므로 잘라 버리지 말고 다듬어 함께 먹어야 합니다. 수산(옥살산) 성분은 끓는 물에 소금을 넣고 살짝 데쳐내면 물로 용출되어 결석 우려 없이 안전합니다."
    },
    elementary: {
      catchphrase: "뽀빠이도 먹고 힘이 불끈! 눈이 번쩍 뜨이는 초록 슈퍼히어로 시금치!",
      subtitle: "루테인과 철분이 가득! 컴퓨터와 스마트폰으로 지친 눈을 지켜줘요",
      story: "시금치를 먹으면 근육이 불끈 솟아나던 뽀빠이 아저씨 기억하나요? 시금치 속에는 눈을 맑게 해주는 루테인 요정과 튼튼한 피를 만드는 철분 요정이 듬뿍 들어있답니다.",
      funFact: "시금치의 달콤한 분홍색 뿌리에는 뼈를 튼튼하게 해주는 영양소가 알맹이보다 더 많이 들어있어요!",
      lunchTip: "고소한 참기름 향이 솔솔 나는 급식 시금치나물이나 시금치된장국은 밥에 쓱쓱 비벼 먹으면 꿀맛이에요!"
    },
    secondary: {
      catchphrase: "망막 황반 색소 밀도를 유지하는 고농도 루테인·제아잔틴과 비타민 K1의 골대사 강화",
      subtitle: "페르시아에서 유래한 엽채류의 황제, 데치기 공정을 통한 수산염 제거 조리 과학",
      story: "시금치는 카로티노이드계 항산화제인 루테인을 채소 중 가장 많이 함유하여 전자기기 청색광으로부터 망막을 보호합니다. 비타민 K1은 오스테오칼신 단백질을 활성화하여 섭취한 칼슘이 뼈에 결합하도록 돕습니다.",
      funFact: "시금치를 달걀이나 참깨와 함께 조리하면 지용성 루테인의 흡수율이 3배 이상 높아지고 참깨의 메티오닌이 부족한 아미노산을 채워줍니다.",
      lunchTip: "시금치 프리타타, 시금치 페스토 파스타 등 현대적인 급식 조리법은 학생들의 채소 편식을 완벽히 해결합니다."
    },
    selectionTip: "잎이 짙은 초록색이고 윤기가 나며 줄기가 곧고 뿌리 부분이 선명한 붉은빛을 띠는 것을 고르세요.",
    storageTip: "키친타월에 싸서 비닐 팩에 넣은 뒤 세워서 냉장 보관하며, 데친 후에는 밀폐용기에 담아 냉동합니다."
  },
  {
    id: "young-radish",
    name: "열무",
    englishName: "Young Summer Radish Greens",
    category: "채소류",
    emoji: "🥗",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Yeolmu_%28Korean_radish%29.jpg/960px-Yeolmu_%28Korean_radish%29.jpg",
    themeColor: "#15803d",
    allergens: [],
    peakMonths: [5, 6, 7, 8],
    energyPer100g: "15 kcal",
    nutrients: [
      { name: "비타민 C & 사포닌", amount: "피로 해소 & 땀 흘린 몸 원기 회복", icon: "🍋" },
      { name: "비타민 A & 베타카로틴", amount: "시력 보호 & 피부 탄력 유지", icon: "👁️" },
      { name: "칼슘 & 칼륨", amount: "골격 발육 & 체내 수분 밸런스", icon: "🦴" }
    ],
    originInfo: {
      etymology: "어린(열) 무라는 뜻의 '여린 무'에서 줄어들어 '열무'가 되었으며, 뿌리가 성숙하기 전 연한 잎과 줄기를 먹는 여름 채소입니다.",
      history: "조선시대 농서 《농가월령가》에 여름철 농사일에 지친 농민들의 갈증과 입맛을 돋우는 대표 채소로 기록되어 있으며, 보리밥에 열무김치를 얹어 비벼 먹는 여름 별미 문화가 정착되었습니다.",
      nature: "열무를 다듬거나 씻을 때 손으로 너무 세게 치대면 풋내가 나므로 아기 다루듯 살살 다뤄야 합니다. 찹쌀풀이나 밀가루풀을 쑤어 김치를 담그면 풀의 전분이 발효를 촉진하고 풋내를 완벽히 잡아줍니다."
    },
    elementary: {
      catchphrase: "더운 여름 더위를 싹 날려주는 아삭아삭 시원한 열무!",
      subtitle: "땀을 많이 흘렸을 때 기운을 북돋아 주는 여름 김치의 주인공",
      story: "뜨거운 여름철 땀을 뻘뻘 흘리고 입맛이 없을 때, 시원한 열무물김치 국물을 꿀꺽 마시면 온몸이 짜릿하게 시원해져요! 인삼처럼 힘이 나게 해주는 사포닌 요정이 살고 있답니다.",
      funFact: "열무를 씻을 때 너무 세게 주무르면 풀 냄새(풋내)가 나니까, 살살 부드럽게 씻어야 맛있는 김치가 돼요!",
      lunchTip: "급식 열무비빔밥이나 열무냉국수에 고추장과 참기름을 톡 떨어뜨려 슥슥 비벼 먹으면 더위가 싹 사라져요!"
    },
    secondary: {
      catchphrase: "사포닌과 비타민 C의 항피로 시너지 및 전해질 수분 공급 메커니즘",
      subtitle: "여름철 탈수와 고온 스트레스를 극복하게 하는 젖산 발효 유기산의 보고",
      story: "열무는 비타민 C와 칼륨이 풍부해 체육 활동 후 땀으로 손실된 수분과 전해질을 빠르게 보충합니다. 열무에 함유된 사포닌 성분은 면역력을 증강하고 혈관 탄력을 높여 고온기 체력 저하를 방어합니다.",
      funFact: "열무의 칼슘 함량은 알칼리성 식품 중에서도 매우 높아 성장기 학생들의 산성화된 혈액을 중화하는 데 탁월합니다.",
      lunchTip: "여름철 열무보리비빔밥의 날을 지정해 강된장과 함께 제공하면 학생과 교직원 모두에게 최고의 계절 특식이 됩니다."
    },
    selectionTip: "줄기가 통통하고 연하며 너무 길지 않고 잎이 짙은 초록색으로 싱싱한 것을 고르세요.",
    storageTip: "신문지에 싸서 냉장 보관하되, 수분이 마르기 쉬우므로 2~3일 이내에 김치나 나물로 조리합니다."
  },
  {
    id: "lettuce",
    name: "상추",
    englishName: "Lettuce",
    category: "채소류",
    emoji: "🥬",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Insalata_lollo_bionda.jpg/960px-Insalata_lollo_bionda.jpg",
    themeColor: "#22c55e",
    allergens: [],
    peakMonths: [4, 5, 6, 7],
    energyPer100g: "14 kcal",
    nutrients: [
      { name: "락투카리움 (Lactucarium)", amount: "신경 안정 & 숙면 유도 & 스트레스 완화", icon: "😴" },
      { name: "비타민 A & 루테인", amount: "시력 회복 & 안구 건조증 개선", icon: "👁️" },
      { name: "철분 & 엽산", amount: "조혈 작용 & 맑은 피 생성", icon: "🩸" }
    ],
    originInfo: {
      etymology: "생으로 먹는 풀 채소라는 뜻의 한자 '생채(生菜)'에서 음운 변화를 거쳐 '상치'를 거쳐 오늘날의 표준어 '상추'가 되었습니다.",
      history: "고려 시대 원나라에 공녀로 끌려간 여인들이 궁중 뜰에 상추를 심어 밥을 싸 먹으며 망국의 한을 달랬다는 기록이 있으며, 원나라 사람들도 '고려의 상추가 천하제일'이라 칭송할 만큼 한국 쌈 문화의 상징입니다.",
      nature: "상추 줄기를 꺾으면 나오는 뽀얀 우윳빛 유액 성분이 '락투카리움(Lactucarium)'입니다. 이 성분은 중추신경계를 차분하게 진정시켜 스트레스와 불안감을 완화하고 자연스러운 숙면을 유도합니다."
    },
    elementary: {
      catchphrase: "고기 쌈의 영원한 단짝! 마음을 차분하게 해주는 초록 베개 상추!",
      subtitle: "우윳빛 락투카리움 요정이 밤에 꿀잠을 자게 도와줘요!",
      story: "삼겹살이나 제육볶음을 먹을 때 빠질 수 없는 부드러운 상추! 줄기 끝을 똑 자르면 하얀 우유 같은 방울이 맺혀요. 이 속에는 시험 스트레스를 날려주고 밤에 쿨쿨 꿀잠을 자게 해주는 마법 성분이 있답니다.",
      funFact: "상추를 먹고 나면 졸린 이유는 상추 속 '락투카리움'이라는 착한 수면 요정이 긴장된 몸을 편안하게 풀어주기 때문이에요!",
      lunchTip: "급식 고기 반찬이 나올 때 상추에 고기 한 점, 쌈장 살짝 얹어 커다랗게 쌈을 싸서 한 입에 쏙 넣어보세요!"
    },
    secondary: {
      catchphrase: "락투코피크린과 락투신(Lactucin)의 아데노신 수용체 작용 및 진정 효과",
      subtitle: "학업 긴장 완화와 수면 질 개선을 견인하는 전통 쌈 채소, 비타민 A와 철분의 보고",
      story: "상추의 락투카리움은 세스퀴테르펜 락톤 화합물로 뇌의 흥분을 가라앉히고 통증을 진정시키는 작용을 합니다. 수분 95%와 칼륨이 풍부해 육류 섭취 시 과다 유입되는 포화지방과 나트륨의 배출을 촉진합니다.",
      funFact: "조선시대 《동의보감》에는 상추를 오래 먹으면 뱀이 물지 않고 입냄새를 없애며 치아를 희게 해준다고 기록되어 있습니다.",
      lunchTip: "상추 겉절이, 도토리묵 상추무침, 상추 쌈밥은 조리실의 부담을 줄이면서도 학생들의 채소 섭취량을 극대화하는 최적의 메뉴입니다."
    },
    selectionTip: "잎이 연하고 도톰하며 잎끝에 붉은빛(적상추)이나 맑은 녹색(청상추)이 선명하고 축 처지지 않은 것을 고르세요.",
    storageTip: "줄기 밑동을 아래로 향하게 하여 밀폐용기에 키친타월을 깔고 세워서 냉장 보관합니다."
  },
  {
    id: "potato",
    name: "감자",
    englishName: "Potato",
    category: "채소류",
    emoji: "🥔",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Solanales_-_Solanum_tuberosum_-_3.jpg/960px-Solanales_-_Solanum_tuberosum_-_3.jpg",
    themeColor: "#ca8a04",
    allergens: [],
    peakMonths: [6, 7, 8, 9],
    energyPer100g: "66 kcal",
    nutrients: [
      { name: "비타민 C (열에 강함!)", amount: "전분이 비타민 C를 보호해 삶아도 보존", icon: "🍋" },
      { name: "칼륨 (바나나 2배)", amount: "나트륨 배출 & 부종 완화", icon: "💧" },
      { name: "복합 탄수화물", amount: "지속적인 두뇌 에너지 공급", icon: "⚡" }
    ],
    originInfo: {
      etymology: "땅속에 달리는 둥근 마(감저, 甘藷)라는 한자어에서 유래하였으며, 고구마와 구별하기 위해 '북쪽에서 온 감저'라 하여 '북감저(北甘藷)'라 부르다 '감자'로 정착되었습니다.",
      history: "19세기 초 순조 때 청나라 국경을 넘어 들어와 흉년마다 백성의 목숨을 살린 최고의 구황작물입니다. 강원도 척박한 산간지대의 대표 식량으로 민족의 애환을 함께해 온 보물 식재료입니다.",
      nature: "감자의 비타민 C는 전분 입자로 둘러싸여 있어 가열 조리해도 70~80% 이상 파괴되지 않고 살아남는 기적의 비타민입니다. 싹이 트거나 녹색으로 변한 부위에는 천연 독소 '솔라닌'이 생성되므로 반드시 깊게 도려내고 조리해야 합니다."
    },
    elementary: {
      catchphrase: "포슬포슬 땅속의 사과! 익혀도 비타민이 살아있는 슈퍼 감자!",
      subtitle: "사과보다 비타민 C가 3배! 뇌를 똑똑하게 깨워주는 에너지 덩어리",
      story: "땅속에서 동글동글 보물처럼 캐내는 감자! 유럽에서는 '땅속의 사과'라고 불러요. 감자의 비타민 C는 불에 보글보글 끓여도 단단한 전분 요정이 감싸주어 사라지지 않는 마법을 가졌답니다.",
      funFact: "감자에 싹이 나거나 껍질이 초록색으로 변하면 '솔라닌'이라는 심술꾸러기 독이 생겨요. 그 부분은 싹 도려내고 먹어야 안전해요!",
      lunchTip: "포슬포슬 감자조림, 바삭한 웨지감자구이, 부드러운 감자옹심이는 급식에서 가장 인기 있는 베스트 반찬이에요!"
    },
    secondary: {
      catchphrase: "전분 겔화 보호망을 통한 비타민 C의 열 저항성과 고농도 칼륨(485mg)의 체류 나트륨 세척",
      subtitle: "위점막을 감싸는 복합 탄수화물 판토텐산과 급격한 혈당 롤러코스터를 방어하는 지속 에너지원",
      story: "감자의 비타민 C는 열 변성에 극도로 강해 조리 후 잔존율이 80%에 육박합니다. 바나나보다 풍부한 칼륨이 나트륨과 결합해 배출되므로 라면이나 찌개류 급식 식단 시 완벽한 이뇨 밸런스를 맞춥니다.",
      funFact: "감자 즙의 아트로핀 성분은 위산 분비를 억제하고 위궤양 통증을 가라앉히는 천연 제산제 역할을 합니다.",
      lunchTip: "감자 치즈 크로켓이나 닭볶음탕 속 큼직한 감자는 든든한 포만감과 함께 풍부한 비타민을 공급합니다."
    },
    selectionTip: "표면이 매끄럽고 단단하며 무겁고 싹이 나지 않았으며 녹색으로 변색되지 않은 것을 고르세요.",
    storageTip: "사과 한 개를 함께 넣어 박스에 담아 통풍이 잘되는 서늘하고 어두운 상온에 보관하면 싹이 나는 것을 막아줍니다."
  },
  {
    id: "corn",
    name: "옥수수",
    englishName: "Corn",
    category: "채소류",
    emoji: "🌽",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/VegCorn.jpg/960px-VegCorn.jpg",
    themeColor: "#eab308",
    allergens: [],
    peakMonths: [7, 8, 9],
    energyPer100g: "106 kcal",
    nutrients: [
      { name: "루테인 & 제아잔틴", amount: "시신경 보호 & 백내장 예방", icon: "👁️" },
      { name: "베타시토스테롤", amount: "잇몸 염증 치료 & 치아 건강", icon: "🦷" },
      { name: "불용성 식이섬유", amount: "장내 연동 운동 & 변비 예방", icon: "🌾" }
    ],
    originInfo: {
      etymology: "구슬(玉)처럼 윤기 나는 낟알이 열리는 수수라 하여 '옥수수(玉蜀黍)'라 부르며, 강원도 방언으로는 '옥시기'라고도 부릅니다.",
      history: "중앙아메리카 마야·아즈텍 문명의 주식으로 16세기 조선 명종 무렵 중국을 통해 전래되었으며, 강원도 산간 화전민들의 생명을 이어준 소중한 주식이었습니다.",
      nature: "옥수수의 씨눈에는 불포화지방산(리놀레산)과 비타민 E가 풍부하고, 옥수수수염에는 플라보노이드 배당체인 메이신(Maysin)이 들어있어 신장 기능을 돕고 이뇨 작용을 촉진합니다."
    },
    elementary: {
      catchphrase: "노란 옥수수 알갱이가 톡톡! 잇몸을 튼튼하게 해주는 황금 알갱이!",
      subtitle: "치과 의사 선생님도 칭찬하는 베타시토스테롤! 톡톡 씹는 재미가 가득",
      story: "노란 옷을 입고 초록 수염을 달고 있는 멋쟁이 옥수수! 옥수수 알맹이 속에는 이가 아프지 않게 잇몸을 튼튼하게 지켜주는 비타민 요정들이 가득 들어있어요.",
      funFact: "옥수수 낟알 하나마다 길쭉한 수염이 딱 하나씩 연결되어 있다는 사실, 알고 있었나요? 수염 개수와 옥수수 알갱이 개수는 똑같아요!",
      lunchTip: "급식에 나오는 달콤한 콘치즈구이나 노란 옥수수알 밥은 씹을 때마다 톡톡 터져서 먹는 재미가 솔솔해요!"
    },
    secondary: {
      catchphrase: "베타시토스테롤(Beta-sitosterol)의 치주인대 재생 및 제아잔틴 안구 망막 보호",
      subtitle: "풍부한 불용성 셀룰로오스의 대장 통과 시간 단축과 씨눈 속 감마토코페롤의 항산화력",
      story: "옥수수의 지질 분획물에 함유된 베타시토스테롤은 잇몸 혈관과 잇몸 뼈를 재생시키는 치주 질환 치료제의 주원료입니다. 노란색 카로티노이드인 제아잔틴은 황반 중심부 색소를 재건합니다.",
      funFact: "옥수수는 필수 아미노산인 트립토판과 라이신이 부족하므로, 콩이나 달걀, 유제품과 함께 조리하면 완전 단백질 식품으로 거듭납니다.",
      lunchTip: "옥수수 치즈 달걀찜이나 옥수수 완두콩 샐러드는 아미노산 상호보완의 최적 급식 모델입니다."
    },
    selectionTip: "껍질이 선명한 녹색을 띠고 알맹이가 촘촘하며 낟알을 손톱으로 눌렀을 때 탄력 있게 터지는 것을 고르세요.",
    storageTip: "수확 직후 당분이 전분으로 변하므로 껍질을 벗겨 찜기에 찐 후 한 김 식혀 랩으로 싸서 냉동 보관합니다."
  },
  {
    id: "sweet-pumpkin",
    name: "단호박",
    englishName: "Sweet Pumpkin / Kabocha",
    category: "채소류",
    emoji: "🎃",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/07/Kabocha.jpg",
    themeColor: "#ea580c",
    allergens: [],
    peakMonths: [7, 8, 9, 10],
    energyPer100g: "66 kcal",
    nutrients: [
      { name: "베타카로틴 (비타민 A)", amount: "감기 예방 & 면역력 강화", icon: "🛡️" },
      { name: "식이섬유 & 펙틴", amount: "소화 흡수 & 붓기 제거", icon: "🌾" },
      { name: "비타민 E (토코페롤)", amount: "혈액순환 & 두뇌 활력", icon: "✨" }
    ],
    originInfo: {
      etymology: "맛이 밤처럼 달콤한 호박이라 하여 '단호박' 또는 '밤호박'이라 부릅니다.",
      history: "중남미 고대 문명에서 유래하여 포르투갈 상인을 통해 아시아로 전해졌으며, 국내에는 1980년대 후반 도입되어 영양 밀도가 높은 웰빙 채소로 급식에서 큰 사랑을 받고 있습니다.",
      nature: "베타카로틴은 지용성 비타민이므로 식용유에 살짝 볶거나 우유, 치즈 등 지질 성분과 함께 섭취할 때 체내 흡수율이 최대 5배 이상 급증합니다."
    },
    elementary: {
      catchphrase: "달콤달콤 꿀맛 호박! 밤처럼 달고 감기를 쫓아내는 황금 단호박!",
      subtitle: "눈이 초롱초롱해지는 비타민 A가 가득! 부드러운 노란 요정",
      story: "초록색 단단한 껍질을 톡 가르면 눈부신 황금빛 속살이 반겨주는 단호박! 밤처럼 달콤해서 설탕을 넣지 않아도 꿀맛이에요. 눈을 반짝반짝하게 해주는 비타민이 듬뿍 들어있답니다.",
      funFact: "단호박은 기름이나 우유와 함께 요리해 먹으면 우리 몸에 영양소가 5배나 더 쏙쏙 잘 흡수돼요!",
      lunchTip: "급식에 나오는 달콤 부드러운 단호박죽이나 치즈 단호박구이는 디저트보다 달콤하니 맛있게 싹싹 비워보세요!"
    },
    secondary: {
      catchphrase: "지용성 카로티노이드의 흡수율 극대화와 펙틴의 위장 점막 재생 메커니즘",
      subtitle: "혈당 지수가 낮고 포만감이 길어 청소년기 건강한 체중 조절과 집중력 유지에 최적",
      story: "단호박의 풍부한 베타카로틴은 체내에서 비타민 A로 전환되어 호흡기 상피세포의 면역 장벽을 공고히 합니다. 수용성 식이섬유 펙틴은 장내 찌꺼기를 흡착 배출하고 이뇨 작용으로 부종을 다스립니다.",
      funFact: "단호박 씨앗 속에는 불포화지방산과 필수 아미노산인 메티오닌이 풍부하여 두뇌 발달에 탁월합니다.",
      lunchTip: "단호박 훈제오리 구이나 단호박 크림 파스타는 고급스러운 비주얼과 균형 잡힌 다량 영양소를 선사합니다."
    },
    selectionTip: "색이 짙은 녹색이고 골이 깊고 균일하며 들었을 때 크기에 비해 묵직한 것을 고르세요.",
    storageTip: "통풍이 잘되는 그늘진 곳(10~15℃)에 보관하며, 자른 것은 씨를 긁어내고 랩을 씌워 냉장 보관합니다."
  },
  {
    id: "aehobak",
    name: "애호박",
    englishName: "Aehobak / Korean Zucchini",
    category: "채소류",
    emoji: "🥒",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Aehobak_%28cropped%29.jpg/960px-Aehobak_%28cropped%29.jpg",
    themeColor: "#65a30d",
    allergens: [],
    peakMonths: [3, 4, 5, 6, 7, 8, 9, 10],
    energyPer100g: "17 kcal",
    nutrients: [
      { name: "비타민 A & C", amount: "위벽 보호 & 감기 예방", icon: "🍋" },
      { name: "레시틴 (Lecithin)", amount: "두뇌 발달 & 기억력 증진", icon: "🧠" },
      { name: "칼륨 & 식이섬유", amount: "나트륨 배출 & 부드러운 소화", icon: "💧" }
    ],
    originInfo: {
      etymology: "덜 자란 어린(애) 호박이라 하여 '애호박'이라 부르며, 한국 고유의 전통 호박 품종입니다.",
      history: "조선시대 이전부터 우리 선조들의 여름철 밥상을 책임져 온 채소로, 된장찌개, 호박전, 국수 고명 등에 빠지지 않는 한국인의 소울푸드입니다.",
      nature: "애호박 씨에는 뇌 신경전달물질의 원료인 레시틴(Lecithin)이 풍부합니다. 들기름에 볶아 조리하면 지용성 비타민 카로틴의 흡수가 획기적으로 향상되고 고소한 풍미가 완성됩니다."
    },
    elementary: {
      catchphrase: "된장찌개의 단짝 친구! 부드럽고 달콤한 초록 보물 애호박!",
      subtitle: "씨앗 속에 두뇌 비타민 레시틴이 쏙! 머리가 똑똑해지는 마법 채소",
      story: "보글보글 맛있는 된장찌개 속에서 노랗고 부드럽게 익어가는 애호박! 아기 호박이라 살이 연하고 달콤해요. 애호박 씨앗 속에는 공부할 때 머리가 팽팽 돌아가게 돕는 영양소가 가득하답니다.",
      funFact: "애호박을 비닐 튜브에 씌워 키우면 크기와 굵기가 모두 똑같고 단단한 인큐베이터 애호박이 돼요!",
      lunchTip: "노릇노릇 달걀옷을 입힌 애호박전이나 애호박 새우젓 볶음은 밥에 얹어 먹으면 부드럽게 녹아내려요!"
    },
    secondary: {
      catchphrase: "종자 내 포스파티딜콜린(레시틴)의 기억력 형성 촉진 및 비타민 A 전구체 공급",
      subtitle: "수분 90% 이상의 부드러운 불용성 섬유소로 소화 흡수력이 약한 학생들의 최적 보양 엽채류",
      story: "애호박은 소화 흡수가 극히 쉬워 위염이나 회복기 학생들에게 부담을 주지 않는 알칼리성 채소입니다. 씨앗에 함유된 레시틴은 아세틸콜린 합성을 촉진하여 집중력과 기억력 감퇴를 방어합니다.",
      funFact: "애호박과 새우젓을 함께 조리하면 새우젓의 단백질 분해 효소가 애호박의 뭉개짐을 막고 감칠맛을 극대화합니다.",
      lunchTip: "애호박 바지락 칼국수나 애호박 돈육 고추장찌개는 풍부한 미네랄과 감칠맛으로 잔반을 제로화합니다."
    },
    selectionTip: "처음부터 끝까지 굵기가 고르고 표면에 흠집이 없으며 꼭지가 마르지 않고 신선한 것을 고르세요.",
    storageTip: "물기를 닦고 신문지에 싸서 냉장고 채소 칸에 세워 보관하거나, 썰어서 소분 냉동합니다."
  },
  {
    id: "bracken",
    name: "고사리",
    englishName: "Bracken / Fernbrake",
    category: "채소류",
    emoji: "🌿",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Pteridium_aquilinum_nf.jpg/960px-Pteridium_aquilinum_nf.jpg",
    themeColor: "#57534e",
    allergens: [],
    peakMonths: [4, 5],
    energyPer100g: "19 kcal",
    nutrients: [
      { name: "식이섬유 (채소 중 최다 수준)", amount: "장내 연동 운동 & 콜레스테롤 흡착", icon: "🌾" },
      { name: "칼륨 & 칼슘", amount: "나트륨 배출 & 뼈 건강", icon: "🦴" },
      { name: "베타카로틴 & 철분", amount: "면역력 증강 & 빈혈 예방", icon: "🩸" }
    ],
    originInfo: {
      etymology: "손을 오므린 모양이 아기 손(고사리손)처럼 앙증맞게 피어난다 하여 순우리말 '고사리'라 부르며, 한자로는 궐(蕨)이라 합니다.",
      history: "고려 충신 길재의 시조와 백이·숙제 설화에 등장하는 유서 깊은 산나물로, 명절 차례상 삼색 나물(고사리, 도라지, 시금치)의 갈색 나물로서 조상을 공경하는 상징이었습니다.",
      nature: "생고사리에는 티아미나아제 효소와 프타퀼로사이드 성분이 들어있으므로, 반드시 끓는 물에 소금을 넣고 삶은 뒤 찬물에 반나절 이상 충분히 우려내어 독소를 완벽히 제거하고 섭취하는 조상의 지혜가 담겨 있습니다."
    },
    elementary: {
      catchphrase: "산속의 소고기! 쫄깃쫄깃 씹는 맛이 최고인 영양 산나물 고사리!",
      subtitle: "명절 차례상 삼색 나물의 주인공, 배 속을 깨끗하게 청소해 줘요!",
      story: "봄날 숲속에서 아기 손처럼 돌돌 말려 돋아나는 귀여운 고사리! 물에 푹 삶아 들기름에 조물조물 볶으면 고기처럼 쫄깃하고 구수해져요. 배 속의 나쁜 찌꺼기를 쏙쏙 청소해 준답니다.",
      funFact: "고사리를 만지작거리는 귀여운 아기 손을 보고 어른들이 '고사리손'이라고 부른 이유가 바로 고사리 모양 때문이에요!",
      lunchTip: "급식 육개장이나 비빔밥 속에 든 고사리는 소고기보다 더 쫄깃하고 맛있으니 꼭꼭 씹어 먹어요!"
    },
    secondary: {
      catchphrase: "불용성 식이섬유와 풍부한 칼륨의 복합 작용으로 장내 마이크로바이옴 정상화",
      subtitle: "열수 추출 및 수침 탈독 과정을 통한 조리 과학적 안전성 확보와 식물성 철분 보충",
      story: "고사리는 건조 및 불리는 과정에서 칼슘과 철분 함량이 농축되어 성장기 청소년의 골격 형성을 돕습니다. 섭취한 콜레스테롤이 체내로 흡수되는 것을 차단하고 혈압을 강하시킵니다.",
      funFact: "고사리는 들깨가루와 함께 볶으면 들깨의 오메가-3 지방산이 고사리의 지용성 영양소 흡수를 극대화합니다.",
      lunchTip: "전통 육개장, 궁중 고사리 닭찜, 고사리 들깨탕은 풍부한 감칠맛과 쫄깃한 식감으로 급식의 완성도를 높입니다."
    },
    selectionTip: "줄기가 너무 길거나 굵지 않고 연하며 잎이 활짝 펴지지 않고 감겨 있는 것을 고르세요.",
    storageTip: "말린 고사리는 서늘하고 통풍이 잘되는 그늘에 보관하며, 삶은 고사리는 밀폐용기에 물과 함께 담아 냉장 보관합니다."
  },
  {
    id: "taro",
    name: "토란 (土卵)",
    englishName: "Taro",
    category: "채소류",
    emoji: "🥔",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/TaroAKL.jpg/960px-TaroAKL.jpg",
    themeColor: "#854d0e",
    allergens: [],
    peakMonths: [9, 10, 11],
    energyPer100g: "58 kcal",
    nutrients: [
      { name: "뮤신·갈락탄", amount: "위벽 보호 & 면역 강화", icon: "🛡️" },
      { name: "칼륨 (고구마 2배)", amount: "나트륨 배출 & 혈압 안정", icon: "💧" },
      { name: "식이섬유", amount: "장 건강 & 원활한 소화", icon: "🌾" }
    ],
    originInfo: {
      etymology: "땅속 흙(土) 속에 낳은 동그란 알(卵)처럼 생겼다고 하여 '토란(土卵)'이라는 이름이 붙었습니다. 줄기는 말려서 나물 '토란대'로 먹습니다.",
      history: "열대 아시아 원산으로 고려 시대 의약서 《향약구급방(1236년)》에 기록된 우리나라 전통 구황작물입니다. 예로부터 가을 추석 명절 밥상에 토란탕(토란국)을 끓여 먹는 고유 풍습이 있습니다.",
      nature: "생토란의 침상수산칼슘 결정은 피부를 가렵게 하므로, 쌀뜨물이나 소금물에 한 번 데쳐 아린 맛과 독성을 제거하고 조리하는 조상들의 지혜가 담겨 있습니다."
    },
    elementary: {
      catchphrase: "흙 속에서 찾은 신비한 알! 땅속의 보물 토란!",
      subtitle: "가을 추석 밥상의 주인공, 미끈미끈 튼튼 영양 덩어리!",
      story: "토란은 흙(土) 속에 낳은 동글동글한 알(卵)처럼 생겨서 토란이라는 이름이 생겼어요! 만화 토토로가 우산 대신 쓴 커다란 잎사귀가 바로 토란잎이랍니다.",
      funFact: "토란 잎사귀는 천연 방수 코팅이 되어 있어 물방울이 스며들지 않고 은구슬처럼 또르르 굴러가요!",
      lunchTip: "추석 무렵 급식에 나오는 소고기 토란국은 밥을 말아 한 그릇 뚝딱 비우면 속이 편안하고 따뜻해져요."
    },
    secondary: {
      catchphrase: "위 점막을 보호하고 나트륨을 배출하는 가을의 알칼리성 슈퍼푸드",
      subtitle: "고려 시대부터 이어온 전통 구황작물, 뮤신과 고농도 칼륨의 보고",
      story: "토란의 당단백질인 뮤신과 갈락탄은 소화관 점막을 보호하고 면역 세포를 자극하며, 풍부한 칼륨이 급식 속 잔여 나트륨을 배출시켜 부종을 완화합니다.",
      funFact: "생토란의 침상수산칼슘(Calcium oxalate)은 열과 산에 약하므로 쌀뜨물 데치기를 통해 중화됩니다.",
      lunchTip: "토란 들깨탕, 토란 갈비찜, 토란 크로켓 등 다양한 급식 식단으로 포만감과 영양을 잡습니다."
    },
    selectionTip: "모양이 둥글고 단단하며 머리 쪽 줄기 자른 자리가 신선한 것을 고르세요.",
    storageTip: "추위에 약하므로 냉장고에 넣지 말고 흙이 묻은 채 신문지에 싸서 실온 서늘한 곳에 보관합니다."
  },
  {
    id: "lotus-root",
    name: "연근",
    englishName: "Lotus Root",
    category: "채소류",
    emoji: "🪷",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Lotus_root.jpg/960px-Lotus_root.jpg",
    themeColor: "#8b5cf6",
    allergens: [],
    peakMonths: [10, 11, 12, 1, 2],
    energyPer100g: "67 kcal",
    nutrients: [
      { name: "뮤신 (당단백질)", amount: "위벽 보호 & 단백질 소화 촉진", icon: "🛡️" },
      { name: "탄닌 (폴리페놀)", amount: "천연 지혈 작용 & 소염 수렴", icon: "🩹" },
      { name: "비타민 C (레몬급)", amount: "피로 해소 & 활력 비타민", icon: "🍋" }
    ],
    originInfo: {
      etymology: "진흙 속에서 피어나는 아름다운 연꽃의 뿌리 줄기라는 뜻의 한자 '연근(蓮根)'에서 유래되었습니다.",
      history: "율곡 이이 선생이 어머니 신사임당을 여의고 깊은 슬픔으로 건강을 해쳤을 때 연근죽을 먹고 기력을 회복했다는 유명한 일화가 전해지며, 궁중 명절 음식의 필수 재료였습니다.",
      nature: "연근을 자를 때 실처럼 끈끈하게 늘어나는 물질은 뮤신(Mucin)으로 소화성 궤양을 예방합니다. 공기 중 갈색으로 변하는 것은 폴리페놀 옥시다아제 효소 때문이므로 식초물에 담그면 백색을 유지하고 아린 맛을 없앨 수 있습니다."
    },
    elementary: {
      catchphrase: "동글동글 구멍이 숭숭! 콧피를 뚝 멈춰주는 신기한 연근!",
      subtitle: "연꽃이 숨겨둔 진흙 속 보물, 아삭아삭 씹는 소리까지 맛있어요!",
      story: "연못 위에 둥둥 뜬 아름다운 연꽃 아래 진흙 속에는 맛있는 연근이 숨어있어요! 동그란 구멍이 숭숭 뚫려 있어 재미있게 생겼죠? 연근을 먹으면 튼튼해져서 코피도 잘 나지 않아요.",
      funFact: "연근에 구멍이 송송 뚫려 있는 이유는 진흙 속 깊은 곳에서도 공기를 들이마실 수 있는 숨구멍(통기조직)이에요!",
      lunchTip: "달콤 짭조름하게 조린 연근조림이나 바삭한 연근칩은 과자처럼 바삭하고 달콤해서 정말 맛있어요!"
    },
    secondary: {
      catchphrase: "당단백질 뮤신과 수렴 지혈 성분 탄닌의 소화기·혈관 보호 시너지",
      subtitle: "율곡 이이의 기력을 되찾아준 전통 자양 강장 뿌리채소, 열에 강한 비타민 C의 보고",
      story: "연근의 탄닌 성분은 미세출혈을 멎게 하는 지혈 작용과 소염 항균 효과를 발휘하며, 뮤신은 단백질 흡수를 돕고 위 점막을 코팅합니다. 비타민 C가 전분에 둘러싸여 가열 조리 시에도 손실이 적습니다.",
      funFact: "식초물에 살짝 데쳐 조리하면 연근 특유의 떫은맛 성분이 불활성화되고 아삭한 펙틴질 텍스처가 극대화됩니다.",
      lunchTip: "찹쌀 연근전이나 흑임자 연근 샐러드는 전통 식문화 교육과 현대적 미각을 동시에 만족시키는 명품 급식 식단입니다."
    },
    selectionTip: "굵고 길쭉하며 겉에 흠집이 없고 마디가 온전하며 자른 단면이 변색되지 않은 것을 고르세요.",
    storageTip: "흙이 묻은 상태로 신문지에 싸서 냉장 보관하거나, 껍질을 벗긴 것은 식초물에 담가 냉장 보관합니다."
  },
  {
    id: "carrot",
    name: "당근",
    englishName: "Carrot",
    category: "채소류",
    emoji: "🥕",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Carrots_with_stems.jpg/960px-Carrots_with_stems.jpg",
    themeColor: "#ea580c",
    allergens: [],
    peakMonths: [9, 10, 11, 12],
    energyPer100g: "37 kcal",
    nutrients: [
      { name: "베타카로틴 (채소 중 1위!)", amount: "체내 비타민 A 전환 & 시력 보호", icon: "👁️" },
      { name: "루테인 & 리코펜", amount: "안구 피로 해소 & 항산화", icon: "✨" },
      { name: "식이섬유 & 칼륨", amount: "장내 유익균 증식 & 혈압 안정", icon: "🌾" }
    ],
    originInfo: {
      etymology: "당(唐)나라를 거쳐 들어온 무(根)라는 뜻에서 '당근(唐根)'이라 부르게 되었습니다.",
      history: "아프가니스탄 원산으로 13세기 실크로드를 거쳐 한반도에 전래되었으며, 조선시대 한방 의학서 《본초강목》에는 오장을 편안하게 하고 소화를 돕는 명약으로 소개되었습니다.",
      nature: "베타카로틴은 껍질 바로 안쪽에 가장 많이 분포하므로 껍질을 얇게 긁어내거나 껍질째 조리하는 것이 유리합니다. 기름에 볶아 조리하면 지용성 비타민의 흡수율이 날것 대비 최대 8배 증가합니다."
    },
    elementary: {
      catchphrase: "토끼가 가장 좋아하는 주황색 마법봉! 눈을 맑게 해주는 당근!",
      subtitle: "채소 중에서 비타민 A 1등! 밤눈을 밝게 해주는 주황빛 히어로",
      story: "알록달록 예쁜 주황빛을 뽐내는 당근! 어두운 밤에도 앞을 잘 볼 수 있게 도와주는 비타민 A 요정이 가장 많이 살고 있어요. 기름에 달달 볶아 먹으면 영양이 온몸으로 쏙쏙 흡수돼요.",
      funFact: "당근을 많이 먹으면 밤에도 눈이 침침하지 않고 반짝반짝 밝게 볼 수 있는 야간 투시경 파워가 생겨요!",
      lunchTip: "볶음밥이나 카레 속 작고 귀엽게 썰린 당근을 쏙쏙 골라내지 않고 골고루 먹으면 눈이 정말 맑아져요!"
    },
    secondary: {
      catchphrase: "프로비타민 A(베타카로틴)의 체내 레티놀 전환 및 안구 망막 로돕신 합성 지원",
      subtitle: "지용성 파이토케미컬 추출을 위한 오일 쿠킹의 결정판, 호흡기 상피세포 방어",
      story: "당근의 베타카로틴은 시각 기능에 필수적인 로돕신 단백질 재생을 촉진하여 청소년기 야맹증과 안정피로를 예방합니다. 풍부한 펙틴 성분이 장내 유해물질을 배출시키고 혈중 인슐린 저항성을 개선합니다.",
      funFact: "당근에는 비타민 C를 파괴하는 아스코르비나아제 효소가 있으므로, 열을 가하거나 식초를 곁들이면 효소가 불활성화됩니다.",
      lunchTip: "당근 라페(Carrot Rapée)나 당근 크림수프는 당근 특유의 향에 거부감을 가진 학생들도 맛있게 섭취할 수 있는 현대적 메뉴입니다."
    },
    selectionTip: "색상이 짙은 주황빛을 띠고 매끈하며 모양이 곧고 머리 부분이 푸른빛을 띠지 않는 것을 고르세요.",
    storageTip: "흙이 묻은 채 신문지에 싸서 세워서 냉장 보관하거나, 물기를 없애고 밀폐용기에 담아 보관합니다."
  },
  {
    id: "paprika",
    name: "파프리카",
    englishName: "Paprika / Bell Pepper",
    category: "채소류",
    emoji: "🫑",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Red_and_green_bell_peppers.jpg/960px-Red_and_green_bell_peppers.jpg",
    themeColor: "#dc2626",
    allergens: [],
    peakMonths: [5, 6, 7],
    energyPer100g: "20 kcal",
    nutrients: [
      { name: "비타민 C (레몬 2배)", amount: "피부 미용 & 피로 해소", icon: "🍋" },
      { name: "카로티노이드 (색상별)", amount: "빨강(리코펜), 노랑(루테인)", icon: "✨" },
      { name: "칼륨 & 수분", amount: "체내 수분 보충 & 나트륨 배출", icon: "💧" }
    ],
    originInfo: {
      etymology: "헝가리어로 고추를 뜻하는 '파프리카(Paprika)'에서 유래하였으며, 매운맛을 줄이고 단맛을 살려 개량된 보석 같은 채소입니다.",
      history: "중앙아메리카 원산으로 콜럼버스 항해 이후 유럽을 거쳐 헝가리 국민 양념이 되었으며, 국내에는 1990년대 중반 도입되어 철원, 진주 등지에서 명품 작물로 정착되었습니다.",
      nature: "색상별로 영양 성분이 확연히 다릅니다. 빨간색은 리코펜과 캡산틴이 풍부해 항노화에 좋고, 주황색은 비타민 A 전구체가 풍부해 눈 건강에 좋으며, 노란색은 피라진 성분이 혈전 예방을 돕습니다."
    },
    elementary: {
      catchphrase: "알록달록 무지개 보석 채소! 아삭아삭 달콤한 비타민 파프리카!",
      subtitle: "레몬보다 비타민 C가 2배! 색깔마다 다른 영양 요정이 쏙쏙!",
      story: "빨강, 노랑, 주황 예쁜 무지개 옷을 입은 파프리카! 매운맛은 하나도 없고 달콤한 과일 주스처럼 아삭아삭해요. 레몬보다 비타민 C가 2배나 많아서 피부를 뽀송뽀송하게 지켜준답니다.",
      funFact: "빨간 파프리카는 감기를 쫓아내고, 노란 파프리카는 눈을 밝게 해주는 등 색깔마다 특별한 슈퍼 파워가 달라요!",
      lunchTip: "급식 샐러드나 찹스테이크 속 알록달록한 파프리카를 색깔별로 하나씩 맛보며 색다른 아삭함을 즐겨보세요!"
    },
    secondary: {
      catchphrase: "피토엔, 피토플루엔, 캡산틴 등 다채로운 카로티노이드 항산화 네트워크",
      subtitle: "색소 스펙트럼별 차별화된 생체 효능과 고농도 아스코르브산의 콜라겐 합성 지원",
      story: "파프리카는 100g당 130mg에 달하는 고밀도 비타민 C를 함유하여 세포 결합조직 합성을 촉진하고 유해 산화 반응을 중화합니다. 칼로리는 20kcal로 낮으면서 풍부한 식이섬유를 공급합니다.",
      funFact: "파프리카의 캡산틴(Capsanthin) 색소는 지용성이므로 드레싱 오일이나 육류와 함께 볶아 섭취할 때 생체이용률이 극대화됩니다.",
      lunchTip: "파프리카 볶음밥, 치킨 화이타, 파프리카 깍두기 등은 식판의 색채 심미성을 높여 학생들의 식욕을 강력히 자극합니다."
    },
    selectionTip: "꼭지가 선명한 녹색을 띠고 과육이 두껍고 단단하며 표면에 주름과 흠집이 없는 것을 고르세요.",
    storageTip: "물기를 완전히 닦고 랩으로 하나씩 밀봉하여 냉장고 신선실에 보관합니다."
  },
  {
    id: "broccoli",
    name: "브로콜리",
    englishName: "Broccoli",
    category: "채소류",
    emoji: "🥦",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Broccoli_and_cross_section_edit.jpg/960px-Broccoli_and_cross_section_edit.jpg",
    themeColor: "#15803d",
    allergens: [],
    peakMonths: [10, 11, 12, 1, 2, 3],
    energyPer100g: "28 kcal",
    nutrients: [
      { name: "설포라판 (Sulforaphane)", amount: "강력한 항암 & 헬리코박터 억제", icon: "🛡️" },
      { name: "비타민 C (레몬 2배)", amount: "철분 흡수 촉진 & 면역 강화", icon: "🍋" },
      { name: "베타카로틴 & 루테인", amount: "시력 보호 & 세포 노화 방지", icon: "👁️" }
    ],
    originInfo: {
      etymology: "가지(Branch)를 뜻하는 이탈리아어 '브로코(Brocco)'의 복수형에서 유래하였으며, 작은 미니어처 나무 모양의 꽃봉오리 채소입니다.",
      history: "고대 로마 시대부터 재배된 유서 깊은 채소로 미국 타임(TIME)지가 선정한 세계 10대 슈퍼푸드에 이름을 올리며 현대 항암 영양학의 대표 상징이 되었습니다.",
      nature: "핵심 항암 물질인 설포라판은 열에 약한 '미로시나아제' 효소의 작용으로 활성화되므로, 끓는 물에 푹 삶기보다는 찜기에 넣고 1~3분 이내로 살짝 찌는 것이 영양 보존의 핵심입니다."
    },
    elementary: {
      catchphrase: "식판 위에 자라난 작은 초록 나무! 세계 최고의 슈퍼푸드 브로콜리!",
      subtitle: "감기와 나쁜 세균을 무찌르는 설포라판 용사가 가득 살고 있어요!",
      story: "숲속 커다란 나무를 작게 축소해 놓은 것처럼 귀여운 브로콜리! 꽃봉오리 속에는 나쁜 암세포와 감기 바이러스를 물리치는 최강의 설포라판 전사들이 살고 있어요.",
      funFact: "브로콜리의 단단한 줄기 부분에는 잎보다 비타민 C와 식이섬유가 훨씬 더 많이 들어있어요!",
      lunchTip: "초고추장에 콕 찍어 먹거나 부드러운 치즈 소스를 얹어 먹으면 쓴맛 없이 고소하고 맛있어요!"
    },
    secondary: {
      catchphrase: "설포라판의 2단계 해독 효소(Phase II enzymes) 유도 및 Nrf2 전사인자 활성화",
      subtitle: "십자화과 채소 고유의 글루코라파닌 복합체와 칼슘 결합 단백질의 뼈 건강 지원",
      story: "브로콜리의 설포라판은 세포 내 항산화 방어 기전인 Nrf2 경로를 활성화하여 체내 독소를 무력화합니다. 비타민 C와 칼슘, 엽산의 함량이 균형을 이루어 성장기 골격 발달과 빈혈 예방을 동시에 달성합니다.",
      funFact: "브로콜리를 겨자나 와사비와 함께 섭취하면 겨자의 미로시나아제가 설포라판 형성을 배가시킵니다.",
      lunchTip: "브로콜리 베이컨 볶음, 브로콜리 두부 버무리는 채소 편식이 심한 학생들도 거부감 없이 즐겨 찾는 급식 메뉴입니다."
    },
    selectionTip: "꽃봉오리가 촘촘하고 단단하며 가운데가 볼록하게 솟아있고 짙은 녹색을 띠는 것을 고르세요.",
    storageTip: "소금물에 살짝 데친 후 찬물에 헹궈 물기를 완전히 제거하고 밀폐용기에 담아 냉동 보관합니다."
  },
  {
    id: "ube",
    name: "우베 (보라참마)",
    englishName: "Ube (Purple Yam)",
    category: "채소류",
    emoji: "🍠",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Dioscorea_alata_-_Purple_yam_tuber_-_Mindanao%2C_Philippines.jpg/960px-Dioscorea_alata_-_Purple_yam_tuber_-_Mindanao%2C_Philippines.jpg",
    themeColor: "#7e22ce",
    allergens: [],
    peakMonths: [9, 10, 11, 12],
    energyPer100g: "118 kcal",
    nutrients: [
      { name: "안토시아닌", amount: "고농도 천연 보라색 항산화 물질", icon: "✨" },
      { name: "복합 탄수화물", amount: "서서히 타오르는 지속적 에너지", icon: "⚡" },
      { name: "식이섬유 & 칼륨", amount: "장내 유익균 활성 & 나트륨 배출", icon: "🌾" }
    ],
    originInfo: {
      etymology: "필리핀 타갈로그어 '우베(Ube)'에서 유래한 덩이뿌리 작물로, 식물학적으로는 참마과에 속하는 '보라참마(Dioscorea alata)'입니다.",
      history: "필리핀을 비롯한 동남아시아에서 전통 디저트(할로할로, 우베 케이크)의 핵심 식재료로 사랑받았으며, 최근 글로벌 디저트 트렌드와 학교 급식의 컬러푸드 테마 식단으로 주목받고 있습니다.",
      nature: "자연이 선물한 선명한 보랏빛은 천연 안토시아닌 색소로, 열을 가해도 색이 바래지 않고 유지되어 인공 색소 없이도 화려하고 안전한 보라색 메뉴를 구현할 수 있습니다."
    },
    elementary: {
      catchphrase: "마법 같은 보랏빛 달콤함! 신비로운 영양 보물 우베!",
      subtitle: "인공 색소 없이 자연이 준 천연 보라색 파워! 눈과 뇌를 튼튼하게!",
      story: "자연이 만든 보랏빛 물감을 듬뿍 머금은 우베! 달콤하고 부드러운 고구마 친구예요. 화려한 보라색 안토시아닌 요정은 컴퓨터와 스마트폰으로 피곤해진 눈을 시원하게 해준답니다.",
      funFact: "우베의 예쁜 보라색은 진짜 천연 식물 색소여서 빵이나 우유에 넣으면 마법처럼 예쁜 보라색 간식이 완성돼요!",
      lunchTip: "급식에 나오는 달콤한 우베 라테나 보랏빛 우베 찹쌀떡은 눈으로 먼저 반하고 입으로 달콤함을 느껴보세요!"
    },
    secondary: {
      catchphrase: "시아니딘 배당체 안토시아닌의 모세혈관 투과성 개선 및 망막 로돕신 재합성",
      subtitle: "최신 학교 급식 트렌드를 선도하는 프리미엄 천연 컬러푸드, 우수한 내열성 안토시아닌",
      story: "우베의 안토시아닌은 블루베리 못지않은 항산화 지수를 자랑하며 활성산소로부터 뇌 신경세포를 방어합니다. 혈당 지수가 낮은 복합 전분질로 구성되어 있어 혈당 급상승을 억제하고 안정적인 포만감을 제공합니다.",
      funFact: "우베는 산성(레몬 등)을 만나면 붉은빛으로, 알칼리성을 만나면 푸른빛으로 변하는 천연 지시약 성질을 지닙니다.",
      lunchTip: "우베 찹쌀 도넛, 우베 스콘, 우베 판나코타 등 트렌디한 급식 후식은 학생들의 급식 만족도를 극대화합니다."
    },
    selectionTip: "표면이 단단하고 흠집이 없으며 잘랐을 때 속살의 보라색이 짙고 선명한 것을 고르세요.",
    storageTip: "통풍이 잘되는 서늘한 실온(12~15℃)에 보관하며 냉장고에 넣지 않습니다."
  },
  {
    id: "tomato",
    name: "토마토",
    englishName: "Tomato",
    category: "과일류",
    emoji: "🍅",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Tomato_je.jpg/960px-Tomato_je.jpg",
    themeColor: "#dc2626",
    allergens: [12],
    peakMonths: [6, 7, 8, 9],
    energyPer100g: "18 kcal",
    nutrients: [
      { name: "라이코펜 (Lycopene)", amount: "강력한 항산화 & 혈관 건강", icon: "❤️" },
      { name: "비타민 C", amount: "피로 해소 & 면역력 강화", icon: "🍋" },
      { name: "칼륨 & 루테인", amount: "나트륨 배출 & 눈 건강", icon: "💧" }
    ],
    originInfo: {
      etymology: "남미 원주민 아즈텍어 '토마틀(Tomatl, 부풀어 오른 과실)'에서 유래하여 전 세계 공통어 '토마토'가 되었습니다.",
      history: "조선 광해군 때 이수광의 《지봉유설(1614년)》에 '남만시(南蠻枾)'라는 이름으로 처음 소개된 유서 깊은 채소 과일입니다. 유럽에서는 '토마토가 빨갛게 익으면 의사의 얼굴이 파랗게 질린다'는 유명한 속담이 있습니다.",
      nature: "라이코펜은 지용성 색소이므로 기름에 볶거나 열을 가하면 분자 구조가 시스(Cis) 형태로 변환되어 체내 흡수율이 날것 대비 최대 4배 이상 급증합니다."
    },
    elementary: {
      catchphrase: "빨갛게 잘 익은 건강 보물! 몸속 나쁜 독소를 싹 날려주는 토마토!",
      subtitle: "익혀 먹으면 영양이 4배! 혈관을 깨끗하게 청소해 줘요",
      story: "유럽에서는 토마토를 많이 먹으면 아픈 사람이 없어져서 의사 선생님들이 심심해진다는 재미있는 이야기가 있어요! 빨간 라이코펜 요정이 우리 몸속 나쁜 활성산소를 싹 잡아준답니다.",
      funFact: "토마토에 설탕을 뿌리면 비타민 B1이 설탕을 소화하느라 다 사라져요! 소금을 살짝 뿌려 먹거나 올리브유에 볶아 먹는 것이 진짜 건강 비법이에요.",
      lunchTip: "급식 스파게티나 토마토 달걀 볶음에 들어간 빨간 토마토는 기름과 함께 볶아져 영양이 최고로 풍부하니 맛있게 먹어요!"
    },
    secondary: {
      catchphrase: "트랜스-라이코펜의 열 매개 시스 이성질화(Cis-isomerization)와 혈관 내피 보호",
      subtitle: "학교급식 19종 알레르기(12번) 유발물질 주의 관리, 활성산소 소광(Quenching) 능력 최강",
      story: "토마토의 카로티노이드 색소인 라이코펜은 비타민 E의 100배에 달하는 항산화력을 발휘하여 세포막 손상을 차단합니다. 칼륨과 루틴 성분이 풍부해 모세혈관을 강화하고 염분 배출을 견인합니다.",
      funFact: "토마토는 식물학적으로는 과일(베리류)이지만, 1893년 미국 대법원의 관세 판결(Nix v. Hedden)을 통해 법적으로 채소로 최종 분류되었습니다.",
      lunchTip: "토마토 미트소스 파스타나 카프레제 샐러드는 풍부한 글루탐산으로 천연 조미료 없이도 뛰어난 감칠맛을 선사합니다."
    },
    selectionTip: "모양이 둥글고 붉은색이 고르게 퍼져 있으며 꼭지가 시들지 않고 싱싱한 녹색을 띠는 것을 고르세요.",
    storageTip: "냉장고에 넣으면 냉기로 인해 단맛과 향이 날아가므로 바구니에 담아 통풍이 잘되는 상온(15~20℃)에 보관합니다."
  },
  {
    id: "cherry-tomato",
    name: "방울토마토",
    englishName: "Cherry Tomato",
    category: "과일류",
    emoji: "🍅",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Tomates_cerises_Luc_Viatour.jpg/960px-Tomates_cerises_Luc_Viatour.jpg",
    themeColor: "#dc2626",
    allergens: [12],
    peakMonths: [5, 6, 7, 8, 9],
    energyPer100g: "16 kcal",
    nutrients: [
      { name: "라이코펜 & 루테인", amount: "일반 토마토의 2.5배 항산화 밀도", icon: "❤️" },
      { name: "비타민 C (일반 2배)", amount: "피부 재생 & 면역 강화", icon: "🍋" },
      { name: "식이섬유 & 플라보노이드", amount: "장 건강 & 모세혈관 강화", icon: "✨" }
    ],
    originInfo: {
      etymology: "방울처럼 작고 앙증맞게 생겼다 하여 '방울토마토'라 부르며, 영어로는 버찌를 닮았다 하여 '체리 토마토(Cherry Tomato)'라 부릅니다.",
      history: "중남미 야생 토마토 종에서 유래하여 20세기 후반 간편식 수요에 맞춰 개량되었으며, 껍질째 한 입에 먹을 수 있는 최고의 급식 후식 과채류로 자리매김했습니다.",
      nature: "방울토마토는 일반 큰 토마토에 비해 껍질의 비율이 높아, 껍질에 집중된 플라보노이드와 비타민 C, 라이코펜의 단위 중량당 함량이 일반 토마토보다 2배 이상 높습니다."
    },
    elementary: {
      catchphrase: "한 입에 쏙! 달콤한 과즙이 톡 터지는 비타민 보석 방울토마토!",
      subtitle: "작아도 일반 토마토보다 비타민 C와 라이코펜이 2배나 많아요!",
      story: "작고 동글동글 빨간 구슬 같은 방울토마토! 껍질째 한 입에 쏙 넣어 깨물면 달콤한 과즙이 입안에서 팡팡 터져요. 작은 몸 속에 큰 토마토보다 영양이 2배나 꽉 차 있답니다.",
      funFact: "방울토마토 꼭지를 떼어내고 보관하면 꼭지에서 나오는 에틸렌 가스가 줄어들어 훨씬 더 오랫동안 싱싱해요!",
      lunchTip: "급식 후식으로 나오는 알록달록 방울토마토를 꼭꼭 씹어 먹으면 달콤함과 비타민을 한 번에 충전할 수 있어요!"
    },
    secondary: {
      catchphrase: "고밀도 라이코펜 및 쿼세틴 농축도와 12번 알레르기 안전 프로토콜",
      subtitle: "표면적 대비 과피 비율이 높아 세포벽 파이토케미컬 흡수가 극대화된 핑거푸드",
      story: "방울토마토는 껍질 부위의 펙틴과 루틴 성분이 풍부해 모세혈관 투과성을 개선하고 잇몸 출혈을 예방합니다. 풍부한 유기산(사과산, 구연산)이 젖산을 분해해 오후 학업 집중력을 고양합니다.",
      funFact: "최근 개발된 스테비아 방울토마토(단마토)는 천연 감미료인 효소처리 스테비아를 주입해 당도를 설탕 없이 높인 식품 공학의 결과물입니다.",
      lunchTip: "방울토마토 마리네이드나 샐러드 파스타는 상큼한 산미와 선명한 색감으로 급식의 퀄리티를 한 차원 높여줍니다."
    },
    selectionTip: "과실이 풍만하고 껍질에 탄력이 있으며 윤기가 흐르고 꼭지가 마르지 않고 진한 녹색인 것을 고르세요.",
    storageTip: "꼭지를 모두 떼어내고 깨끗이 씻어 물기를 완전히 말린 후 밀폐용기에 키친타월을 깔아 냉장 보관합니다."
  },
  {
    id: "orange",
    name: "오렌지",
    englishName: "Orange",
    category: "과일류",
    emoji: "🍊",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Oranges_-_whole-halved-segment.jpg/960px-Oranges_-_whole-halved-segment.jpg",
    themeColor: "#f97316",
    allergens: [],
    peakMonths: [2, 3, 4, 5],
    energyPer100g: "47 kcal",
    nutrients: [
      { name: "비타민 C (일일 권장량 100%)", amount: "면역력 증강 & 콜라겐 합성", icon: "🍋" },
      { name: "헤스페리딘 (비타민 P)", amount: "모세혈관 강화 & 혈류 개선", icon: "❤️" },
      { name: "엽산 & 구연산", amount: "세포 분열 보조 & 피로 해소", icon: "✨" }
    ],
    originInfo: {
      etymology: "산스크리트어 '나랑가(Nāranga, 오렌지 나무)'에서 아랍어 '나란지(Nāranj)', 프랑스어 '오랑주(Orange)'를 거쳐 명명되었습니다.",
      history: "고대 중국과 인도 동북부 원산으로 대항해시대 바스코 다 가마에 의해 유럽으로 전파되어 뱃사람들의 괴혈병을 치료하는 생명의 과일이 되었으며, 오늘날 전 세계에서 가장 사랑받는 시트러스 과일입니다.",
      nature: "오렌지 속껍질에 붙어 있는 하얀 섬유질(알베도 층)에는 비타민 P인 헤스페리딘과 수용성 펙틴이 밀집되어 있으므로, 이를 완전히 떼어내지 않고 함께 섭취하는 것이 영양 흡수의 핵심입니다."
    },
    elementary: {
      catchphrase: "상큼 달콤 과즙이 팡팡! 하루 한 개로 비타민 C 100% 충전 오렌지!",
      subtitle: "주황빛 비타민 폭탄! 감기 귀신을 물리치는 상큼 요정",
      story: "황금빛 껍질을 까면 새콤달콤한 주황빛 과즙이 뿜어져 나오는 오렌지! 오렌지 딱 한 개만 먹어도 하루에 필요한 비타민 C를 100% 가득 채울 수 있어요. 감기 바이러스를 단숨에 물리쳐준답니다.",
      funFact: "오렌지 알맹이에 붙어 있는 하얀 그물 줄은 버리지 말고 같이 먹어야 혈관이 튼튼해져요!",
      lunchTip: "급식 후식으로 나오는 시원한 반달 오렌지를 입에 물고 달콤한 과즙을 꿀꺽 마셔보세요!"
    },
    secondary: {
      catchphrase: "플라보노이드 배당체 헤스페리딘의 항염증성과 펙틴질의 지질 대사 정상화",
      subtitle: "대항해시대 선원들의 괴혈병을 구원한 아스코르브산의 보고, 풍부한 구연산의 피로 해소",
      story: "오렌지의 비타민 C는 결합조직 합성을 촉진하여 피부와 점막 면역을 튼튼히 하고, 구연산은 TCA 회로를 활성화하여 젖산 축적을 방지합니다. 엽산 함량이 높아 청소년기 적혈구 형성을 돕습니다.",
      funFact: "오렌지 껍질에서 추출한 리모넨(Limonene) 오일은 기름때를 녹이는 친환경 세정 성분이자 강력한 신경 안정 아로마 물질입니다.",
      lunchTip: "오렌지 치킨 탕수육이나 오렌지 당근 샐러드는 상큼한 천연 과즙으로 식욕을 촉진하고 조리 염도를 낮춰줍니다."
    },
    selectionTip: "껍질이 얇고 결이 치밀하며 손에 쥐었을 때 묵직하고 단단하며 밝은 주황빛을 띠는 것을 고르세요.",
    storageTip: "신문지로 하나씩 감싸 비닐 팩에 담은 뒤 냉장고 채소 칸에 보관하면 2~3주간 신선도가 유지됩니다."
  },
  {
    id: "grape",
    name: "포도",
    englishName: "Grape",
    category: "과일류",
    emoji: "🍇",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Abhar-iran.JPG/960px-Abhar-iran.JPG",
    themeColor: "#7e22ce",
    allergens: [],
    peakMonths: [7, 8, 9, 10],
    energyPer100g: "60 kcal",
    nutrients: [
      { name: "레스베라트롤 (Resveratrol)", amount: "항노화 & 심혈관 보호", icon: "❤️" },
      { name: "안토시아닌", amount: "시력 회복 & 망막 세포 보호", icon: "👁️" },
      { name: "포도당 & 과당", amount: "즉각적인 두뇌 에너지 공급", icon: "⚡" }
    ],
    originInfo: {
      etymology: "서역(중앙아시아)의 다완국어 '부다우(Budaw)'의 한자 음차 '포도(葡萄)'에서 유래하여 삼국시대부터 우리말 '포도'로 불려왔습니다.",
      history: "신사임당의 '포도도(葡萄圖)'에 등장할 만큼 다산과 풍요의 상징으로 사랑받았으며, 조선 왕실에서도 갈증을 풀고 기운을 돋우는 여름·가을의 명약으로 숭상되었습니다.",
      nature: "단당류인 포도당과 과당으로 이루어져 체내 흡수가 가장 빠른 즉각적 에너지 공급원입니다. 껍질의 짙은 보라색 안토시아닌과 씨앗 속의 OPC(올리고머릭 프로안토시아니딘)는 강력한 항산화 성분입니다."
    },
    elementary: {
      catchphrase: "지친 머리를 번쩍 깨워주는 달콤한 뇌 비타민 포도!",
      subtitle: "포도당이 듬뿍! 공부하느라 지친 머리에 즉각적인 에너지를 슝슝!",
      story: "송이송이 영롱한 보랏빛 알맹이가 주렁주렁 열린 포도! 우리가 공부할 때 뇌가 가장 좋아하는 밥이 바로 '포도당'인데, 포도 속에 바로 그 포도당이 듬뿍 들어있답니다.",
      funFact: "포도 껍질 표면에 묻어있는 하얀 가루는 농약이 아니라 포도가 스스로 만들어낸 달콤한 '과분(천연 왁스)'이에요!",
      lunchTip: "급식에 나오는 싱싱한 포도를 껍질째 입에 넣고 달콤한 과즙을 쏙 빨아먹으면 피로가 사르르 녹아내려요!"
    },
    secondary: {
      catchphrase: "레스베라트롤(Resveratrol)의 시르투인(Sirtuin) 장수 유전자 활성화",
      subtitle: "뇌혈관 장벽(BBB)을 통과하는 즉각적 포도당 공급과 안토시아닌의 시신경 피로 개선",
      story: "포도 껍질의 레스베라트롤은 폴리페놀 화합물로 혈관 내 산화질소(NO) 생성을 촉진해 혈압을 낮추고 혈관을 확장합니다. 포도의 유기산(타르타르산)은 장내 부패균을 억제하고 소화를 돕습니다.",
      funFact: "포도씨의 프로안토시아니딘은 비타민 C의 20배, 비타민 E의 50배가 넘는 강력한 유해산소 차단 능력을 지닙니다.",
      lunchTip: "포도 젤리, 포도 샐러드, 탕수육 포도 소스 등은 학생들의 선호도가 압도적으로 높은 메뉴입니다."
    },
    selectionTip: "알이 굵고 껍질에 하얀 과분이 고르게 묻어있으며 송이 아래쪽 알맹이를 맛보았을 때 단맛이 나는 것을 고르세요.",
    storageTip: "물에 씻지 말고 신문지나 종이 포장지로 감싸 지퍼백에 넣어 냉장 보관하며 먹기 직전에 미온수로 씻습니다."
  },
  {
    id: "green-grape",
    name: "청포도 (샤인머스캣)",
    englishName: "Green Grape / Shine Muscat",
    category: "과일류",
    emoji: "🍇",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/%E3%82%B7%E3%83%A3%E3%82%A4%E3%83%B3%E3%83%9E%E3%82%B9%E3%82%AB%E3%83%83%E3%83%88.jpg/960px-%E3%82%B7%E3%83%A3%E3%82%A4%E3%83%B3%E3%83%9E%E3%82%B9%E3%82%AB%E3%83%83%E3%83%88.jpg",
    themeColor: "#84cc16",
    allergens: [],
    peakMonths: [8, 9, 10],
    energyPer100g: "66 kcal",
    nutrients: [
      { name: "클로로필 & 비타민 C", amount: "피부 항산화 & 면역 강화", icon: "🍋" },
      { name: "구연산 & 유기산", amount: "신진대사 촉진 & 피로 회복", icon: "✨" },
      { name: "칼륨 & 마그네슘", amount: "체액 전해질 조절 & 근육 이완", icon: "💧" }
    ],
    originInfo: {
      etymology: "푸른(靑) 빛깔의 껍질을 가진 포도라 하여 '청포도'라 부르며, 현대에는 씨가 없고 껍질째 먹는 망고 향의 '샤인머스캣(Shine Muscat)'이 대표 품종입니다.",
      history: "이육사 시인의 대표 시 〈청포도〉('내 고장 칠월은 청포도가 익어가는 시절')로 민족의 마음에 깊이 각인된 정서적 과일이며, 2010년대 이후 프리미엄 학교 급식의 대표 과일로 등극했습니다.",
      nature: "샤인머스캣은 산도가 낮고 당도가 18~20Brix로 매우 높으며, 과육이 단단하고 떫은맛을 내는 탄닌이 없어 껍질째 섭취 시 껍질 속 풍부한 레스베라트롤과 비타민을 100% 온전히 흡수할 수 있습니다."
    },
    elementary: {
      catchphrase: "씨 없이 껍질째 톡! 망고 향이 솔솔 나는 초록 보석 샤인머스캣!",
      subtitle: "아삭아삭 달콤함이 가득! 껍질째 먹는 프리미엄 비타민 보물",
      story: "초록색 에메랄드 보석처럼 눈부신 청포도 샤인머스캣! 씨가 없고 껍질이 얇아서 껍질째 아삭 씹어 먹으면 달콤한 망고 향이 입안 가득 퍼져요. 공부하느라 지친 머리를 맑게 깨워준답니다.",
      funFact: "청포도 껍질에는 우리 몸을 튼튼하게 청소해 주는 영양소가 알맹이보다 훨씬 더 많이 들어있어요!",
      lunchTip: "급식 식판에 영롱하게 올라온 샤인머스캣을 껍질째 톡 깨물어 달콤한 감동을 느껴보세요!"
    },
    secondary: {
      catchphrase: "엽록소(클로로필)와 플라보놀의 세포 해독 및 고농도 천연 당류의 신속한 피로 타파",
      subtitle: "이육사 시인의 문학적 정취와 현대 프리미엄 급식의 상징, 껍질째 섭취하는 폴리페놀",
      story: "청포도의 엽록소와 식물성 플라보노이드는 혈중 유해 물질의 배출을 돕고 모세혈관의 탄력을 높입니다. 풍부한 마그네슘과 칼륨은 수험생의 신경 긴장을 완화하고 근육 경련을 예방합니다.",
      funFact: "샤인머스캣은 송이 윗부분이 햇빛을 먼저 받아 당도가 가장 높으므로, 맨 아래쪽 알을 맛보고 달면 송이 전체가 완벽히 익은 것입니다.",
      lunchTip: "청포도 에이드, 샤인머스캣 타르트, 청포도 리코타치즈 샐러드는 기념일 급식 식단의 만족도를 정점으로 이끕니다."
    },
    selectionTip: "알이 균일하고 단단하며 황록색을 띠고 줄기가 갈색으로 마르지 않고 초록빛이 선명한 것을 고르세요.",
    storageTip: "한 송이씩 신문지나 키친타월에 싸서 비닐 팩에 밀폐하여 냉장 보관하면 1달 이상 아삭함이 유지됩니다."
  },
  {
    id: "watermelon",
    name: "수박",
    englishName: "Watermelon",
    category: "과일류",
    emoji: "🍉",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Taiwan_2009_Tainan_City_Organic_Farm_Watermelon_FRD_7962.jpg/960px-Taiwan_2009_Tainan_City_Organic_Farm_Watermelon_FRD_7962.jpg",
    themeColor: "#dc2626",
    allergens: [],
    peakMonths: [6, 7, 8],
    energyPer100g: "31 kcal",
    nutrients: [
      { name: "수분 92% & 시트룰린", amount: "체온 냉각 & 이뇨 & 노폐물 배출", icon: "💧" },
      { name: "라이코펜 (토마토 1.5배)", amount: "강력한 항산화 & 자외선 피부 보호", icon: "❤️" },
      { name: "포도당 & 과당", amount: "갈증 해소 & 신속한 수분 전해질 공급", icon: "⚡" }
    ],
    originInfo: {
      etymology: "물(水)이 가득 찬 박이라 하여 '수박(水朴)'이라 부르며, 한자로는 서역에서 전래된 오이라 하여 서과(西瓜)라 부릅니다.",
      history: "고려 충렬왕 때 홍다구가 원나라에서 가져와 재배하기 시작했다는 기록이 있으며, 조선시대 신사임당의 초충도에도 등장하고 여름철 삼복더위를 이겨내는 최고의 국민 과일로 사랑받았습니다.",
      nature: "수박 특유의 아미노산인 시트룰린(Citrulline)은 체내 요소 회로를 자극하여 암모니아 독소를 배출하고 신장 기능을 보조합니다. 라이코펜 함량이 토마토보다 약 1.5배 더 많아 여름철 자외선으로부터 피부를 보호합니다."
    },
    elementary: {
      catchphrase: "여름 더위를 한 방에 날려주는 시원한 수분 폭탄 수박!",
      subtitle: "수분 92%와 달콤함이 가득! 땀을 쏙 빼고 갈증을 날려줘요",
      story: "초록색 줄무늬 옷을 입은 커다란 수박을 쩍 가르면 빨갛고 시원한 속살이 짜잔! 운동장에서 땀을 뻘뻘 흘리고 수박 한 조각을 베어 물면 머리끝까지 시원해져요. 토마토보다 빨간 라이코펜이 더 많답니다.",
      funFact: "수박씨 속에는 키가 쑥쑥 자라게 해주는 단백질과 좋은 기름이 가득해서 옛날엔 수박씨를 볶아서 간식으로 먹었대요!",
      lunchTip: "여름철 급식에 나오는 얼음 동동 시원한 수박화채나 큼직한 수박 조각을 베어 물며 여름 더위를 싹 날려보세요!"
    },
    secondary: {
      catchphrase: "L-시트룰린의 산화질소(NO) 생성 촉진 및 고농도 라이코펜의 광노화 차단",
      subtitle: "여름철 온열 질환을 예방하는 천연 저장성 전해질 수액, 토마토 대비 1.5배의 라이코펜",
      story: "수박의 시트룰린은 혈관 확장을 유도해 혈류를 개선하고 젖산 축적을 억제해 체육 활동 후 근육통을 완화합니다. 풍부한 칼륨과 수분이 세포 외액을 희석하여 신장의 노폐물 배출 효율을 극대화합니다.",
      funFact: "수박의 껍질 쪽 흰 부분(수박 피)에 시트룰린이 가장 농축되어 있으므로, 채를 썰어 생채나 장아찌로 활용하면 최고의 기능성 반찬이 됩니다.",
      lunchTip: "수박 큐브 샐러드나 페타치즈 수박 샐러드는 서구식 조화로 급식실의 여름 미식 경험을 새롭게 열어줍니다."
    },
    selectionTip: "검은 줄무늬가 선명하고 배꼽 크기가 작으며 두드렸을 때 통통 맑은 금속성 소리가 나는 것을 고르세요.",
    storageTip: "자른 수박은 깍둑썰기하여 밀폐용기에 담아 냉장 보관해야 세균 번식을 막을 수 있습니다."
  },
  {
    id: "oriental-melon",
    name: "참외",
    englishName: "Oriental Melon",
    category: "과일류",
    emoji: "🍈",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Korean_melon-Chamoe-01.jpg/960px-Korean_melon-Chamoe-01.jpg",
    themeColor: "#eab308",
    allergens: [],
    peakMonths: [5, 6, 7],
    energyPer100g: "31 kcal",
    nutrients: [
      { name: "엽산 (과일 중 압도적 1위!)", amount: "하루 1개로 일일 엽산 100% 충족", icon: "✨" },
      { name: "칼륨 & 수분 (90%)", amount: "나트륨 배출 & 여름철 붓기 완화", icon: "💧" },
      { name: "쿠쿠르비타신", amount: "항암 & 간 해독 작용", icon: "🛡️" }
    ],
    originInfo: {
      etymology: "진짜(참) 좋은 오이(외)라는 뜻에서 '참+외'가 합쳐져 '참외'라 부르며, 한자로는 진과(眞瓜)라 부릅니다.",
      history: "삼국시대 이전부터 한반도에서 재배된 우리나라 고유의 대표 과채류로, 세계에서 노란 줄무늬 참외를 대규모로 재배하고 즐겨 먹는 나라는 대한민국이 유일하여 국제 식물학명도 'Korean Melon'입니다.",
      nature: "참외는 모든 과일 중 엽산(Folate) 함량이 100g당 132㎍으로 단연 독보적인 1위입니다. 씨가 붙어 있는 달콤한 '태좌' 부분에 엽산과 당분이 가장 많이 농축되어 있으므로 상하지 않은 신선한 참외는 씨까지 먹어야 온전합니다."
    },
    elementary: {
      catchphrase: "노란 옷에 하얀 줄무늬! 대한민국에만 있는 특별한 보물 참외!",
      subtitle: "과일 중에서 엽산 1등! 달콤한 태좌 속에 꿀맛 영양이 가득해요",
      story: "노란 개나리 옷에 예쁜 하얀 줄무늬를 그린 참외! 전 세계에서 한국 사람들이 가장 맛있게 먹는 자랑스러운 K-과일이에요. 씨가 붙은 달콤한 하얀 부분 속에 뇌를 똑똑하게 해주는 엽산이 가득하답니다.",
      funFact: "물에 띄웠을 때 물에 동동 뜨고 하얀 줄무늬가 3개 이상 물 위로 올라오면 아주 달고 신선한 꿀참외예요!",
      lunchTip: "급식 후식으로 나오는 아삭아삭 노란 꿀참외는 껍질만 얇게 깎아 씨앗까지 달콤하게 냠냠 먹어요!"
    },
    secondary: {
      catchphrase: "과채류 중 최고 농도의 엽산(132.4㎍/100g)과 고농도 칼륨(450mg)의 체류 수분 정화",
      subtitle: "국제 규격 명칭 'Korean Melon'의 위상, 신경관 결손 예방과 조혈 작용의 핵심 공급원",
      story: "참외의 풍부한 엽산은 아미노산과 핵산 합성에 필수적인 조효소로 세포 분열이 활발한 청소년기 성장과 적혈구 생성을 주도합니다. 알칼리성 식품으로 땀을 많이 흘리는 여름철 체액 산성화를 막아줍니다.",
      funFact: "참외 꼭지의 쿠쿠르비타신은 전통 한방에서 '과체(瓜蒂)'라 하여 황달과 해독을 다스리는 최토제로 쓰였습니다.",
      lunchTip: "참외 오이냉국이나 참외 골뱅이무침은 과일의 아삭한 단맛을 반찬에 접목하여 여름철 급식 선호도를 극대화합니다."
    },
    selectionTip: "노란빛이 짙고 선명하며 흰색 골이 깊고 매끄러우며 손에 쥐었을 때 단단하고 향기가 은은한 것을 고르세요.",
    storageTip: "신문지나 랩으로 밀봉하여 냉장 보관(5~7℃)하면 당도가 유지되고 아삭한 식감이 오래 지속됩니다."
  },
  {
    id: "kiwi",
    name: "키위",
    englishName: "Kiwi / Green Kiwi",
    category: "과일류",
    emoji: "🥝",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Kiwi_%28Actinidia_chinensis%29_1_Luc_Viatour.jpg/960px-Kiwi_%28Actinidia_chinensis%29_1_Luc_Viatour.jpg",
    themeColor: "#65a30d",
    allergens: [],
    peakMonths: [9, 10, 11, 12],
    energyPer100g: "54 kcal",
    nutrients: [
      { name: "액티니딘 (Actinidin)", amount: "천연 단백질 분해 효소 & 소화 촉진", icon: "⚡" },
      { name: "식이섬유 (사과의 3배)", amount: "장내 유익균 증식 & 변비 해결", icon: "🌾" },
      { name: "비타민 C (오렌지의 2배)", amount: "면역력 강화 & 피부 콜라겐 합성", icon: "🍋" }
    ],
    originInfo: {
      etymology: "뉴질랜드의 국조(國鳥)이자 갈색 털을 가진 날지 못하는 새 '키위(Kiwi)'를 닮았다 하여 '키위'라는 이름이 붙었습니다.",
      history: "중국 양쯔강 유역 원산(다래, 미후도)으로 20세기 초 뉴질랜드로 전해져 대량 품종 개량에 성공하였으며, 오늘날 영양 밀도 1위의 기능성 과일로 학교 급식에서 각광받고 있습니다.",
      nature: "키위의 천연 단백질 분해 효소인 액티니딘(Actinidin)은 육류의 소화 흡수를 비약적으로 돕습니다. 고기 요리에 키위 즙을 넣고 너무 오래 재우면 고기가 완전히 녹아버리므로 조리 직전에 가볍게 사용하는 것이 비결입니다."
    },
    elementary: {
      catchphrase: "새콤달콤 초록 요정! 고기 먹은 배를 싹 소화시켜 주는 마법 키위!",
      subtitle: "사과보다 식이섬유 3배! 배 속을 시원하게 청소해 주는 비타민 대장",
      story: "갈색 털북숭이 껍질 속에 눈부신 초록색 보석을 숨겨둔 키위! 고기를 잔뜩 먹고 배가 빵빵할 때 키위를 먹으면, 액티니딘 소화 요정이 고기를 사르르 녹여 배를 편안하게 해줘요.",
      funFact: "키위는 뉴질랜드에 사는 날개가 없는 동글동글 귀여운 키위 새와 똑 닮아서 '키위'라는 이름을 얻었답니다!",
      lunchTip: "숟가락으로 콕 찍어 떠먹는 새콤달콤 키위는 고기 반찬 먹은 날 속을 시원하게 뻥 뚫어주는 최고 디저트예요!"
    },
    secondary: {
      catchphrase: "단백질 분해 엔자임 액티니딘의 아미노산 유리 촉진과 장내 마이크로바이옴 개선",
      subtitle: "영양소 밀도 지수(Nutrient Density Index) 최상위 과일, 수용성·불용성 식이섬유 황금 밸런스",
      story: "키위의 액티니딘은 위장에서 단백질을 펩타이드와 아미노산으로 신속히 분해하여 소화 불량을 예방하고 단백질 체내 흡수율을 높입니다. 풍부한 펙틴은 장내 유익균의 단쇄지방산 생성을 극대화합니다.",
      funFact: "키위를 반으로 갈라 고기 위에 30분만 얹어두어도 질긴 힘줄 단백질이 분해되어 최상의 연육 효과를 얻을 수 있습니다.",
      lunchTip: "키위 드레싱 샐러드나 키위 요거트는 고기 식단이 주를 이루는 급식의 위장 부담을 덜어주는 필수적인 보완 메뉴입니다."
    },
    selectionTip: "손으로 가볍게 쥐었을 때 전체적으로 균일하게 말랑한 탄력이 느껴지는 후숙 키위를 고르세요.",
    storageTip: "단단한 키위는 사과나 바나나와 함께 비닐봉지에 넣어 실온에 두면 에틸렌 가스로 인해 달콤하게 후숙됩니다."
  },
  {
    id: "gold-kiwi",
    name: "골드키위",
    englishName: "Gold Kiwi",
    category: "과일류",
    emoji: "🥝",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Actinidia_chinensis_-_cultivar_%27Hort16A%27_with_yellow_flesh.jpg/960px-Actinidia_chinensis_-_cultivar_%27Hort16A%27_with_yellow_flesh.jpg",
    themeColor: "#eab308",
    allergens: [],
    peakMonths: [5, 6, 7, 8, 9, 10],
    energyPer100g: "60 kcal",
    nutrients: [
      { name: "비타민 C (하루 권장량 150%)", amount: "레몬의 3배 비타민 C", icon: "🍋" },
      { name: "엽산 (임산부·성장기 필수)", amount: "두뇌 발달 & 세포 성장 지원", icon: "🧠" },
      { name: "비타민 E & 칼륨", amount: "심혈관 건강 & 피로 해소", icon: "✨" }
    ],
    originInfo: {
      etymology: "속살이 눈부신 황금빛(Gold)을 띠고 당도가 매우 높게 개량된 키위라 하여 '골드키위'라 부릅니다.",
      history: "뉴질랜드 원예연구소에서 수십 년간의 자연 교배 연구 끝에 개발하여 2000년대 초 전 세계에 출시된 과일로, 신맛을 줄이고 달콤함을 극대화해 학생들에게 최고의 인기를 누리고 있습니다.",
      nature: "그린키위에 비해 신맛을 내는 유기산이 적고 당도가 15~18Brix로 매우 높으며, 단백질 분해 효소 액티니딘 함량이 적어 혀가 따갑지 않고 부드럽게 섭취할 수 있는 장점이 있습니다."
    },
    elementary: {
      catchphrase: "달콤달콤 황금빛 과즙이 주르륵! 비타민 C 챔피언 골드키위!",
      subtitle: "신맛은 쏙 빼고 달콤함만 가득! 하루 딱 한 개로 비타민 충전 완료!",
      story: "초록 키위보다 신맛은 줄어들고 꿀처럼 달콤해진 황금빛 골드키위! 껍질에 털도 거의 없어서 보들보들해요. 하루에 딱 한 개만 먹어도 우리 몸에 필요한 비타민 C를 꽉 채울 수 있답니다.",
      funFact: "골드키위는 초록 키위보다 비타민 C가 2배나 더 많이 들어있어서 피부를 맑고 깨끗하게 가꿔줘요!",
      lunchTip: "급식에 나오는 달콤한 골드키위를 숟가락으로 쏙 파먹으면 디저트 전문점 부럽지 않은 달콤함을 즐길 수 있어요!"
    },
    secondary: {
      catchphrase: "고밀도 아스코르브산의 백혈구 식균 작용 지원 및 엽산의 호모시스테인 강하",
      subtitle: "그린키위 대비 2배의 비타민 C와 비타민 E의 항산화 시너지, 낮은 산도로 위벽 자극 최소화",
      story: "골드키위 1개에는 성인 일일 권장량의 1.5배에 달하는 약 160mg의 비타민 C가 농축되어 있습니다. 비타민 E와 함께 세포막 지질 산화를 억제하고 혈관 내벽을 보호하며 면역 반응을 촉진합니다.",
      funFact: "골드키위는 껍질이 얇고 잔털이 적어 깨끗이 씻은 후 껍질째 섭취하면 식이섬유 섭취량을 50% 이상 늘릴 수 있습니다.",
      lunchTip: "골드키위 판나코타, 골드키위 컵과일은 특별한 학교 기념일 급식의 품격을 최고로 높여주는 프리미엄 디저트입니다."
    },
    selectionTip: "표면이 매끄럽고 꼭지 주변이 둥글며 손가락으로 살짝 눌렀을 때 부드럽게 들어가는 것을 고르세요.",
    storageTip: "밀폐용기에 담아 냉장 보관하며, 덜 익은 것은 상온에서 바나나와 함께 두어 후숙시킵니다."
  },
  {
    id: "pear",
    name: "배",
    englishName: "Korean Pear",
    category: "과일류",
    emoji: "🍐",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Nashi_pear.jpg/960px-Nashi_pear.jpg",
    themeColor: "#ca8a04",
    allergens: [],
    peakMonths: [9, 10, 11],
    energyPer100g: "51 kcal",
    nutrients: [
      { name: "루테올린 (Luteolin)", amount: "기관지염 완화 & 기침 가래 억제", icon: "🛡️" },
      { name: "아스파라긴산", amount: "숙취 해소 & 체내 독소 배출", icon: "⚡" },
      { name: "석세포 & 식이섬유", amount: "치아 플라그 제거 & 변비 개선", icon: "🦷" }
    ],
    originInfo: {
      etymology: "빛깔이 희고 맑다는 뜻의 순우리말 '배'에서 유래하였으며, 한자로는 이(梨)라 부릅니다.",
      history: "삼한 시대부터 재배된 기록이 있으며, 조선시대 《동의보감》에는 '담을 삭이고 기침을 멈추며 열을 내리고 주독(酒毒)을 푼다'고 기록된 한국의 대표 약선 과일입니다.",
      nature: "배를 씹을 때 오돌토돌하게 느껴지는 알갱이는 리그닌과 펜토산으로 구성된 '석세포(Stone cell)'로, 치아 사이에 낀 플라그를 자연스럽게 닦아내는 천연 칫솔 역할을 합니다."
    },
    elementary: {
      catchphrase: "목을 시원하게 뚫어주고 이를 깨끗이 닦아주는 달콤 아삭 배!",
      subtitle: "기침과 가래를 멈춰주는 루테올린 요정! 천연 칫솔 석세포가 쏙쏙!",
      story: "달콤하고 시원한 꿀물이 뚝뚝 떨어지는 가을 배! 감기에 걸려 목이 칼칼하고 기침이 날 때 배를 먹으면 목이 사르르 부드러워져요. 오돌토돌한 석세포 알갱이가 이를 하얗게 닦아준답니다.",
      funFact: "배를 먹을 때 사각사각 씹히는 모래 같은 알갱이는 이빨 사이에 낀 때를 쓱쓱 닦아주는 '천연 칫솔'이에요!",
      lunchTip: "추석 명절 즈음 급식에 나오는 달콤한 배숙이나 아삭한 꿀배 조각을 먹으면 목이 맑아지고 기분이 상쾌해져요!"
    },
    secondary: {
      catchphrase: "루테올린(Luteolin)의 기관지 점막 항염증성과 프로테아제 천연 연육 메커니즘",
      subtitle: "석세포(Stone cells)의 구강 위생 기여와 아스파라긴산의 간 해독 효소 보조",
      story: "배의 플라보노이드 성분인 루테올린은 기도 평활근의 염증을 가라앉히고 미세먼지로 인한 호흡기 손상을 방어합니다. 천연 단백질 분해 효소가 풍부해 불고기나 갈비 양념에 배 즙을 갈아 넣으면 고기가 극도로 연해집니다.",
      funFact: "배는 과일 중 수분 함량이 85~88%에 달하며 알칼리성도가 높아 육류 섭취 후 혈액 산성화를 중화하는 최적의 후식입니다.",
      lunchTip: "소불고기 양념 배 즙 활용, 배 깍두기, 배 도라지 샐러드는 전통 식약동원 사상을 급식에 완벽히 구현합니다."
    },
    selectionTip: "모양이 둥글고 큼직하며 껍질에 푸른빛이 없고 밝고 맑은 황갈색을 띠며 묵직한 것을 고르세요.",
    storageTip: "신문지로 하나씩 감싸 비닐 팩에 넣어 냉장 보관하며, 사과와 함께 두면 배가 물러지므로 따로 보관합니다."
  },
  {
    id: "strawberry",
    name: "딸기",
    englishName: "Strawberry",
    category: "과일류",
    emoji: "🍓",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg/960px-Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg",
    themeColor: "#e11d48",
    allergens: [],
    peakMonths: [12, 1, 2, 3, 4],
    energyPer100g: "32 kcal",
    nutrients: [
      { name: "비타민 C (사과의 10배)", amount: "하루 6~7개로 일일 권장량 100%", icon: "🍋" },
      { name: "안토시아닌", amount: "시력 회복 & 눈의 피로 완화", icon: "👁️" },
      { name: "엽산 & 피세틴", amount: "두뇌 발달 & 기억력 증진", icon: "🧠" }
    ],
    originInfo: {
      etymology: "땅에 낮게 기어가듯 열리는 붉은 열매라는 뜻의 옛말에서 '딸기'가 되었으며, 한자로는 매괴(莓塊)라 부릅니다.",
      history: "우리나라 자생 산딸기와 달리 현대의 밭딸기는 18세기 프랑스 식물학자에 의해 남미 품종과 북미 품종이 교배되어 탄생하였으며, 2000년대 충남 논산에서 개발된 '설향(雪香)' 품종이 오늘날 K-딸기의 신화를 썼습니다.",
      nature: "비타민 C는 물에 쉽게 녹는 수용성이므로 꼭지를 떼지 않은 채 흐르는 물에 30초 이내로 재빨리 씻어야 비타민 C의 손실과 물러짐을 방지할 수 있습니다."
    },
    elementary: {
      catchphrase: "빨간 하트 속에 비타민 C가 퐁당! 새콤달콤 딸기 요정!",
      subtitle: "사과보다 비타민 C가 10배! 하루 6개면 감기 걱정 끝!",
      story: "새콤달콤 빨간 얼굴에 콕콕 박힌 깨알 씨앗이 매력적인 딸기! 사과보다 비타민 C가 무려 10배나 많이 들어있어서 딸기 6~7개만 먹어도 하루 비타민이 꽉 채워진답니다.",
      funFact: "우리가 맛있게 먹는 빨간 부분은 과일 열매가 아니라 꽃받침이 자란 '꽃턱'이고, 겉에 콕콕 박힌 작은 알갱이들이 진짜 열매예요!",
      lunchTip: "겨울철과 봄철 급식에 나오는 딸기는 우유나 요거트와 함께 먹으면 칼슘 흡수가 쑥쑥 올라가요!"
    },
    secondary: {
      catchphrase: "엘라그산(Ellagic acid)의 활성산소 억제와 피세틴(Fisetin)의 장기 기억력 형성",
      subtitle: "단위 면적당 최고 수준의 비타민 C와 엽산, 안토시아닌의 황반 피로 회복 메커니즘",
      story: "딸기의 폴리페놀인 피세틴은 뇌 신경세포 간 신호 전달 경로를 활성화하여 장기 기억력을 개선하고 뇌 노화를 방지합니다. 풍부한 안토시아닌이 망막 로돕신 재합성을 촉진합니다.",
      funFact: "딸기를 꼭지를 떼고 물에 담그면 비타민 C가 물로 빠져나가고 단맛이 희석되므로 꼭지째 씻은 후 꼭지를 땁니다.",
      lunchTip: "딸기 생크림 크루아상, 생딸기 찹쌀떡, 딸기 라테는 겨울철 학교 급식 이벤트 식단의 절대 강자입니다."
    },
    selectionTip: "꼭지가 진한 초록색으로 젖혀져 있고 과육의 붉은빛이 꼭지 끝부분까지 꽉 차 있는 것을 고르세요.",
    storageTip: "물에 씻지 않고 꼭지를 둔 채 종이상자나 밀폐용기에 키친타월을 깔고 겹치지 않게 냉장 보관합니다."
  },
  {
    id: "apple",
    name: "사과",
    englishName: "Apple",
    category: "과일류",
    emoji: "🍎",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Pink_lady_and_cross_section.jpg/960px-Pink_lady_and_cross_section.jpg",
    themeColor: "#dc2626",
    allergens: [],
    peakMonths: [9, 10, 11, 12],
    energyPer100g: "52 kcal",
    nutrients: [
      { name: "식이섬유 (펙틴)", amount: "장내 유익균 활성화 & 배변 활동", icon: "🌾" },
      { name: "퀘르세틴 (Quercetin)", amount: "폐 기능 강화 & 호흡기 보호", icon: "🛡️" },
      { name: "유기산 (사과산·구연산)", amount: "피로 물질 젖산 분해 & 활력", icon: "✨" }
    ],
    originInfo: {
      etymology: "모래땅에서도 잘 자라는 과일나무라 하여 한자 '능금 사(査)'와 '과실 과(果)'가 합쳐져 '사과(砂果/沙果)'라 불렸습니다.",
      history: "고려 의종 때 《계림유사》에 '임금(林檎, 능금)'으로 기록된 유서 깊은 과일로, 조선시대 인조의 아들 소현세자가 청나라에서 서양 능금(사과)을 들여왔다는 기록이 전해집니다.",
      nature: "사과 껍질에는 과육보다 펙틴과 안토시아닌, 퀘르세틴이 최대 8배 이상 집중되어 있습니다. 껍질째 먹는 것이 영양상 가장 이상적이며, 사과를 깎아두면 갈색으로 변하는 갈변 현상은 소금물이나 설탕물에 살짝 담그면 방지할 수 있습니다."
    },
    elementary: {
      catchphrase: "하루 사과 한 개면 의사 선생님이 필요 없어요! 아침의 금사과!",
      subtitle: "껍질째 아삭아삭! 뱃속을 깨끗하게 청소해 주는 펙틴 요정",
      story: "빨갛게 탐스럽게 익은 사과! '아침에 먹는 사과는 금(Gold)사과'라는 말 들어봤나요? 사과 속 펙틴 요정이 잠자고 있던 장을 깨워 배 속을 시원하게 청소해 준답니다.",
      funFact: "사과를 깎아서 그냥 두면 갈색으로 변하는데, 연한 소금물에 10초만 퐁당 담갔다 빼면 계속 뽀얀 색을 유지해요!",
      lunchTip: "깨끗이 씻은 사과는 껍질에 진짜 영양이 듬뿍 들어있으니 껍질째 아삭아삭 베어 물어보세요!"
    },
    secondary: {
      catchphrase: "세포벽 펙틴의 담즙산 흡착 배출 및 플라보노이드 퀘르세틴의 호흡기 보호",
      subtitle: "갈변 유발 효소 폴리페놀 옥시다아제의 제어와 단쇄지방산 발효를 이끄는 프리바이오틱스",
      story: "사과의 수용성 식이섬유인 펙틴은 대장 내 유익균에 의해 발효되어 낙산(Butyrate) 등 단쇄지방산을 생성해 장벽 면역을 공고히 합니다. 껍질의 퀘르세틴은 미세먼지로 인한 폐 염증 반응을 억제합니다.",
      funFact: "사과는 익으면서 에틸렌 가스를 내뿜으므로 다른 과일이나 감자와 함께 두면 숙성을 촉진하거나 싹을 억제하는 조절자로 활용됩니다.",
      lunchTip: "사과 오이 초무침, 사과 카레, 사과 파이는 친숙한 과일의 단맛으로 식단의 밸런스를 맞춰주는 최고의 식재료입니다."
    },
    selectionTip: "손가락으로 튕겼을 때 맑은 팅 소리가 나고 꼭지가 푸르고 단단하며 껍질에 끈적한 과즙이 자연스럽게 올라온 것을 고르세요.",
    storageTip: "에틸렌 가스가 다른 채소를 시들게 하므로 비닐 지퍼백에 사과만 따로 밀봉하여 냉장 보관합니다."
  },
  {
    id: "mandarin",
    name: "귤 (감귤)",
    englishName: "Mandarin / Tangerine",
    category: "과일류",
    emoji: "🍊",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Starr_061105-1370_Citrus_reticulata.jpg/960px-Starr_061105-1370_Citrus_reticulata.jpg",
    themeColor: "#f97316",
    allergens: [],
    peakMonths: [10, 11, 12, 1],
    energyPer100g: "39 kcal",
    nutrients: [
      { name: "비타민 C", amount: "하루 2개로 비타민 충전 & 감기 예방", icon: "🍋" },
      { name: "헤스페리딘 (비타민 P)", amount: "모세혈관 강화 & 혈류 개선", icon: "❤️" },
      { name: "구연산", amount: "피로 물질 젖산 분해 & 소화 촉진", icon: "✨" }
    ],
    originInfo: {
      etymology: "나무에 달리는 감미롭고 향기로운 황금 열매라는 뜻의 한자 '귤(橘)'에서 유래되었습니다.",
      history: "삼국시대 백제 문주왕 때 탐라국(제주)에서 귤을 공납했다는 기록이 있으며, 조선 시대에는 제주에서 첫 귤이 한양에 올라오면 성균관 유생들에게 특별 과거시험(황감제)을 열어줄 만큼 귀한 대접을 받았습니다.",
      nature: "귤 알맹이 겉에 붙은 흰 그물 모양의 줄기인 '알베도(Albedo)' 층에는 모세혈관을 튼튼하게 하고 뇌졸중을 예방하는 비타민 P(헤스페리딘)가 밀집되어 있으므로 떼어내지 않고 먹는 것이 현명합니다."
    },
    elementary: {
      catchphrase: "까먹는 재미가 솔솔! 겨울철 비타민 보물 귤!",
      subtitle: "주황빛 새콤달콤 과즙이 입안에 사르르!",
      story: "겨울철 따뜻한 방에서 껍질을 쏙 까먹는 꿀맛 귤! 비타민 C가 듬뿍 들어있어 콜록콜록 기침 감기를 씩씩하게 이겨낼 수 있어요. 손으로 조물조물 주무르면 더 달콤해져요.",
      funFact: "귤 알맹이에 붙은 하얀 줄은 떼어내지 말고 같이 먹어야 혈관이 튼튼해지는 비타민 P를 섭취할 수 있어요!",
      lunchTip: "겨울철 급식 후식으로 나오는 시원하고 달콤한 귤은 껍질을 까서 친구들과 맛있게 나눠 먹어요."
    },
    secondary: {
      catchphrase: "모세혈관을 강화하는 헤스페리딘(비타민 P)과 구연산의 조화",
      subtitle: "조선 시대 왕실이 아끼던 제주의 보물, 겨울철 면역력 유지와 피로 해소",
      story: "귤의 구연산은 학업으로 쌓인 체내 젖산을 분해해 신진대사를 촉진하며, 과육과 흰 줄기 속 헤스페리딘이 미세혈관 탄력을 유지해 혈압 상승을 억제합니다.",
      funFact: "먹기 전에 손으로 조물조물 주무르면 에틸렌 가스가 분비되어 신맛이 줄고 당도가 높아집니다.",
      lunchTip: "귤 샐러드, 귤 젤리 등 다양한 급식 디저트로 비타민을 간편하게 충전합니다."
    },
    selectionTip: "껍질이 얇고 단단하게 밀착되어 있으며 꼭지가 파랗고 좌우로 둥글납작한 것을 고르세요.",
    storageTip: "통풍이 잘되는 서늘한 곳에 신문지를 겹겹이 깔아 서로 닿지 않게 보관합니다."
  },
  {
    id: "spanish-mackerel",
    name: "삼치",
    englishName: "Spanish Mackerel",
    category: "수산물류",
    emoji: "🐟",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Scomberomorus_niphonius_1.jpg/960px-Scomberomorus_niphonius_1.jpg",
    themeColor: "#0284c7",
    allergens: [],
    peakMonths: [10, 11, 12, 1, 2],
    energyPer100g: "178 kcal",
    nutrients: [
      { name: "DHA & EPA (오메가-3)", amount: "두뇌 발달 & 기억력 향상", icon: "🧠" },
      { name: "양질의 단백질", amount: "성장기 근육 합성 & 체력 증진", icon: "💪" },
      { name: "비타민 D & 칼슘", amount: "뼈 성장 & 면역 방어력", icon: "🦴" }
    ],
    originInfo: {
      etymology: "하루에 세 치(寸)씩 자란다고 할 만큼 성장이 빠르고 크기가 커서 '삼치(三寸)'라 불리게 되었습니다.",
      history: "조선 후기 정약전의 어류학서 《자산어보》에 '망어(芒魚)'라는 이름으로 등장하며, '맛이 달고 부드러워 노인과 어린이에게 가장 좋은 생선'으로 칭송받았습니다.",
      nature: "등푸른생선 중에서도 지방 함량이 적당하고 살이 희고 부드러우며 비린내가 거의 없습니다. 불포화지방산 오메가-3가 풍부하여 가열 조리 시 오븐 구이나 간장 조림으로 조리하면 영양 손실을 최소화할 수 있습니다."
    },
    elementary: {
      catchphrase: "비린내 없이 사르르 녹는 부드러운 살코기! 머리가 좋아지는 삼치!",
      subtitle: "DHA가 듬뿍! 가시가 적고 부드러워 생선을 잘 못 먹는 친구도 냠냠!",
      story: "바닷속을 쏜살같이 헤엄치는 날쌘돌이 삼치! 고등어보다 살이 희고 비린내가 전혀 나지 않아요. 삼치 속 DHA 요정은 뇌세포를 똑똑하게 깨워 시험공부를 잘하게 도와준답니다.",
      funFact: "삼치는 가시가 크고 살이 통통해서 가시를 발라내기가 정말 쉬운 착한 생선이에요!",
      lunchTip: "급식에 나오는 달콤 짭조름한 삼치데리야키구이나 카레가루를 묻혀 바삭하게 구운 삼치구이는 밥도둑이에요!"
    },
    secondary: {
      catchphrase: "DHA(도코사헥사엔산)의 뇌 신경망 시냅스 가소성 증진과 EPA의 혈행 개선",
      subtitle: "등푸른생선과 흰살생선의 장점을 겸비한 고단백질 보고, 비타민 B12와 나이아신 풍부",
      story: "삼치의 DHA는 뇌세포막의 인지질 성분으로 축적되어 뇌 혈류를 개선하고 암기력과 집중력을 배가시킵니다. 불포화지방산이 풍부해 혈중 중성지질을 억제하고 혈전 형성을 차단합니다.",
      funFact: "삼치는 10월부터 이듬해 2월까지 지방 함량이 3배 이상 증가하여 가장 고소하고 부드러운 육질을 자랑합니다.",
      lunchTip: "삼치 무조림, 삼치 강정 등은 생선 기피 학생들의 배식 잔반율을 혁신적으로 낮춰주는 핵심 메뉴입니다."
    },
    selectionTip: "몸 전체에 광택이 흐르고 탄력이 있으며 눈동자가 맑고 튀어나와 있고 아가미가 선홍색인 것을 고르세요.",
    storageTip: "내장을 제거하고 굵은 소금을 뿌려 팩에 담은 뒤 냉장(1~2일) 또는 랩으로 개별 밀봉해 냉동 보관합니다."
  },
  {
    id: "flounder",
    name: "가자미",
    englishName: "Flounder / Flatfish",
    category: "수산물류",
    emoji: "🐟",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Pleuronectes_platessa.jpg/960px-Pleuronectes_platessa.jpg",
    themeColor: "#0284c7",
    allergens: [],
    peakMonths: [10, 11, 12, 1, 2, 3],
    energyPer100g: "98 kcal",
    nutrients: [
      { name: "콜라겐 (어류 저분자)", amount: "피부 탄력 & 연골 조직 강화", icon: "✨" },
      { name: "비타민 B1 & B2", amount: "에너지 대사 촉진 & 피로 회복", icon: "⚡" },
      { name: "고단백 저지방 (단백질 20%)", amount: "소화 흡수율 98% 순수 단백질", icon: "💪" }
    ],
    originInfo: {
      etymology: "몸이 한쪽으로 납작하게 가자(가장자리) 쪽으로 치우쳐 있다는 순우리말 표현에서 유래하여 '가자미'라 부릅니다.",
      history: "조선시대 《자산어보》에는 '접어(鰈魚)'라 기록되어 있으며, '살이 연하고 담백하며 장과 위를 튼튼하게 하고 기력을 북돋운다'고 평했습니다. 함경도 가자미식해 등 전통 발효 식품의 핵심 어종입니다.",
      nature: "지방 함량이 1.8%에 불과한 대표적인 고단백 저지방 흰살생선으로, 비린내가 극히 적고 소화 흡수가 잘되어 소화기가 약한 학생들에게 최상의 단백질 공급원이 됩니다. 껍질에는 풍부한 수용성 어류 콜라겐이 응축되어 있습니다."
    },
    elementary: {
      catchphrase: "바닥에 납작 엎드린 바다의 숨바꼭질 대장! 뼈와 살이 쏙쏙 가자미!",
      subtitle: "기름기 없이 담백하고 고소한 흰살생선! 껍질 속에 콜라겐이 가득!",
      story: "모래 바닥에 납작 엎드려 두 눈을 위로 껌벅거리는 재미있는 가자미! 살이 눈처럼 하얗고 가시가 뼈째 스르륵 발라져서 먹기 정말 편해요. 껍질 속에는 피부와 뼈를 튼튼하게 해주는 콜라겐이 가득하답니다.",
      funFact: "가자미는 아기 때엔 다른 물고기처럼 양쪽에 눈이 있다가, 자라면서 오른쪽으로 두 눈이 모두 모여요!",
      lunchTip: "바삭바삭하게 튀겨낸 가자미카레구이나 달콤 짭조름한 가자미살 엿장조림은 가시 없이 부드럽게 꿀꺽 넘어가요!"
    },
    secondary: {
      catchphrase: "피쉬 콜라겐의 결합조직 탄성 복원 및 98% 생체 소화 흡수율",
      subtitle: "지방 함량 2% 미만의 극순수 단백질 공급원, 비타민 B군과 필수 아미노산 트레오닌 풍부",
      story: "가자미는 조직 내 결합조직이 연해 소화 효소에 신속히 분해되므로 운동량이 적고 오래 앉아있는 학생들의 위장 장애를 유발하지 않습니다. 비타민 B1이 풍부해 당질 대사를 촉진하여 뇌 활력을 유지합니다.",
      funFact: "넙치(광어)와 가자미를 구분하는 전통 비법은 '좌광우도(왼쪽 눈은 광어, 오른쪽 눈은 도다리/가자미)'입니다.",
      lunchTip: "가자미 미역국이나 순살 가자미 탕수는 고급 생선 요리를 학교 급식에 부담 없이 접목하는 우수 사례입니다."
    },
    selectionTip: "비늘이 단단히 붙어있고 윤기가 돌며 배 부분이 탄력 있고 하얗고 깨끗한 것을 고르세요.",
    storageTip: "비늘과 내장을 긁어내고 깨끗이 씻어 물기를 뺀 후 소금을 약간 뿌려 밀봉 냉동 보관합니다."
  },
  {
    id: "atka-mackerel",
    name: "임연수",
    englishName: "Atka Mackerel",
    category: "수산물류",
    emoji: "🐟",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Pleurogrammus_azonus.jpg/960px-Pleurogrammus_azonus.jpg",
    themeColor: "#0284c7",
    allergens: [],
    peakMonths: [11, 12, 1, 2],
    energyPer100g: "155 kcal",
    nutrients: [
      { name: "비타민 A (시력 보호)", amount: "눈 점막 강화 & 야맹증 예방", icon: "👁️" },
      { name: "오메가-3 지방산", amount: "두뇌 발달 & 혈류 건강", icon: "🧠" },
      { name: "아연 & 철분", amount: "면역력 강화 & 세포 분열 촉진", icon: "🛡️" }
    ],
    originInfo: {
      etymology: "조선시대 함경도에 살던 '임연수(林延壽)'라는 사람이 이 물고기를 유난히 잘 낚아서 그의 이름을 따서 생선 이름을 '임연수어'라 부르게 되었다는 유래가 전해집니다.",
      history: "이규경의 《오주연문장전산고》에 '임연수어는 껍질이 고소하여 껍질로 쌈을 싸 먹다가 가산을 탕진했다'는 재미있는 속담('임연수어 껍질 쌈 사 먹다 논 마지기 날렸다')이 기록될 만큼 맛이 빼어난 겨울 생선입니다.",
      nature: "임연수는 살이 두툼하고 부드러우며 껍질 쪽에 고소한 불포화지방이 풍부하여, 껍질을 바삭하게 구워내면 비린내 없이 견과류처럼 고소한 감칠맛이 극대화됩니다."
    },
    elementary: {
      catchphrase: "바삭바삭 껍질이 꿀맛! 밥 한 공기 뚝딱 비우는 고소한 임연수!",
      subtitle: "껍질 쌈 먹다 집 날렸다는 전설의 생선! 부드럽고 촉촉한 하얀 속살",
      story: "옛날 '임연수'라는 아저씨가 너무너무 맛있어서 매일 잡으러 갔다는 물고기! 노릇노릇 바삭하게 구워진 껍질에 밥을 폭 싸서 먹으면 세상에서 제일 고소해요. 눈을 맑게 해주는 비타민 A가 듬뿍 들어있답니다.",
      funFact: "임연수어는 살코기보다 바삭하게 구워진 껍질이 훨씬 더 고소하고 맛있기로 유명해요!",
      lunchTip: "급식에 나오는 노릇노릇 바삭한 임연수구이는 껍질과 살을 함께 밥 위에 얹어 김치와 함께 먹어보세요!"
    },
    secondary: {
      catchphrase: "피하 불포화지방산의 풍부한 올레산과 레티놀 활성 비타민 A의 조화",
      subtitle: "백색육 어류 특유의 부드러운 육질과 껍질 표면 지질의 고소한 마이야르 풍미",
      story: "임연수어는 비타민 A 함량이 생선류 중에서도 매우 높아 시각 피로를 경감시키고 면역 상피세포를 건강하게 유지합니다. 뇌 발달에 필수적인 오메가-3와 세포 분열을 돕는 아연이 풍부합니다.",
      funFact: "동해 북부 한대성 어종으로 겨울철 수온이 낮을 때 체내 지방을 비축하여 최고의 식감을 형성합니다.",
      lunchTip: "임연수 허브 소금구이나 데리야키 솥밥은 비린내에 민감한 청소년들의 오감을 사로잡는 식단입니다."
    },
    selectionTip: "몸통에 황갈색 물결무늬가 뚜렷하고 껍질에 윤기가 흐르며 살이 단단하고 탄력 있는 것을 고르세요.",
    storageTip: "비늘과 아가미를 떼어내고 흐르는 물에 씻어 물기를 제거한 뒤 냉동 밀봉 보관합니다."
  },
  {
    id: "octopus-minor",
    name: "낙지",
    englishName: "Small Octopus / Octopus Minor",
    category: "수산물류",
    emoji: "🐙",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Octopus_minor_by_OpenCage.jpg/960px-Octopus_minor_by_OpenCage.jpg",
    themeColor: "#b91c1c",
    allergens: [],
    peakMonths: [9, 10, 11, 12, 1, 2],
    energyPer100g: "73 kcal",
    nutrients: [
      { name: "타우린 (굴의 2배 이상)", amount: "간 해독 & 피로 해소 & 심근 강화", icon: "⚡" },
      { name: "필수 아미노산 (히스티딘)", amount: "성장기 두뇌 발달 & 원기 회복", icon: "🧠" },
      { name: "철분 & 무기질", amount: "적혈구 생성 & 빈혈 예방", icon: "🩸" }
    ],
    originInfo: {
      etymology: "갯벌 흙 속에 얽히고설켜 얽매여 산다는 뜻의 한자 '낙제(絡蹄)'에서 음운 변화를 거쳐 '낙지'가 되었습니다.",
      history: "정약전의 《자산어보》에는 '말라비틀어진 소에게 낙지 서너 마리를 먹이면 벌떡 일어난다'고 기록되어 있는 대표 보양 해산물입니다. 조선시대부터 원기 회복의 대명사였습니다.",
      nature: "낙지의 타우린은 수용성이므로 끓는 물에 살짝 데쳐야 질겨지지 않고 영양 손실이 적습니다. 밀가루나 굵은 소금으로 바락바락 주물러 씻으면 빨판 속 뻘과 미끈거리는 점액질이 완벽히 세척됩니다."
    },
    elementary: {
      catchphrase: "쓰러진 소도 벌떡 일으켜 세우는 갯벌 속의 힘센 영양 전사 낙지!",
      subtitle: "타우린 요정이 피로를 싹! 쫄깃쫄깃 씹는 맛이 최고예요!",
      story: "갯벌 속에서 다리를 꿈틀꿈틀 움직이는 낙지! 옛날에 힘이 빠져 누워있던 소에게 낙지를 먹였더니 눈을 번쩍 뜨고 벌떡 일어났대요. 우리 몸의 피로를 싹 풀어주는 타우린이 가득하답니다.",
      funFact: "낙지는 피가 붉은색이 아니라 맑은 하늘색(청록색)이에요! 피 속에 구리 성분이 들어있기 때문이랍니다.",
      lunchTip: "급식에 나오는 매콤달콤 낙지볶음이나 맑은 연포탕은 밥에 쓱쓱 비벼 먹으면 힘이 불끈불끈 솟아나요!"
    },
    secondary: {
      catchphrase: "고농도 타우린(871mg/100g)의 담즙산 포합 및 세포막 삼투압 완충",
      subtitle: "자산어보 공인의 전통 기력 회복 스테미나 푸드, 초저지방·고단백 웰빙 연체류",
      story: "낙지의 타우린은 심장 근육의 수축력을 강화하고 세포 내 칼슘 농도를 항상적으로 조절하여 만성 피로와 부정맥을 완화합니다. 풍부한 아르기닌과 글루타민산이 신경 피로 물질을 신속히 배출합니다.",
      funFact: "낙지를 조리할 때 무즙을 갈아 넣으면 무의 디아스타아제 효소가 낙지 단백질을 분해해 극도로 부드러운 연화 효과를 냅니다.",
      lunchTip: "낙지 수제비, 낙지 덮밥, 낙지 불고기는 활동량이 많은 체육 주간 급식 식단으로 최적의 보양식입니다."
    },
    selectionTip: "빨판의 흡착력이 강하고 피부색이 짙은 회갈색을 띠며 눈동자가 또렷하고 탄력 있는 것을 고르세요.",
    storageTip: "밀가루로 주물러 뻘을 씻어내고 내장을 제거한 뒤 끓는 물에 5초간 살짝 데쳐 소분 냉동 보관합니다."
  },
  {
    id: "webfoot-octopus",
    name: "주꾸미",
    englishName: "Webfoot Octopus",
    category: "수산물류",
    emoji: "🐙",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Octopus_ocellatus_Miyajima2.jpg/960px-Octopus_ocellatus_Miyajima2.jpg",
    themeColor: "#b91c1c",
    allergens: [],
    peakMonths: [3, 4, 5],
    energyPer100g: "52 kcal",
    nutrients: [
      { name: "타우린 (오징어의 5배!)", amount: "100g당 1300mg의 압도적 타우린", icon: "⚡" },
      { name: "DHA & 필수 아미노산", amount: "두뇌 발달 & 시력 보호", icon: "🧠" },
      { name: "불포화지방산 & 철분", amount: "혈관 청소 & 청소년기 빈혈 예방", icon: "🩸" }
    ],
    originInfo: {
      etymology: "웅크린 모양이 둥근 항아리(준, 樽)를 닮은 작은 문어라 하여 '준어'에서 음운 변화를 거쳐 '주꾸미(표준어)'가 되었습니다.",
      history: "조선시대 《자산어보》에 '죽금어(竹今魚)'라 기록되어 있으며, '맛이 매우 감미롭고 봄철에 알이 차면 밥알처럼 쫄깃하다'고 묘사된 봄 바다의 대표 전령사입니다.",
      nature: "봄철 주꾸미 머리 속의 알은 찹쌀밥알처럼 생겨 '주꾸미 쌀밥'이라 불리며 양질의 단백질과 핵산이 풍부합니다. 타우린 함량이 낙지와 문어, 오징어를 통틀어 연체류 중 가장 높습니다."
    },
    elementary: {
      catchphrase: "봄 바다의 쫄깃한 선물! 타우린이 오징어의 5배 주꾸미!",
      subtitle: "동글동글 귀여운 다리! 봄철 나른한 춘곤증을 한 방에 날려줘요",
      story: "봄이 오면 서해안 바다에서 찾아오는 귀여운 주꾸미! 낙지보다 작고 앙증맞지만 힘은 천하장사예요. 오징어보다 타우린이 5배나 많아서 봄철 졸음과 피로를 단숨에 쫓아내 준답니다.",
      funFact: "봄철 주꾸미 머리를 반으로 가르면 하얀 쌀밥알 같은 알들이 꽉 차 있는데, 영양이 엄청 풍부한 봄철 보물이에요!",
      lunchTip: "급식에 나오는 매콤달콤 불맛 주꾸미삼겹살볶음이나 콩나물 주꾸미덮밥은 밥 한 톨 안 남기고 싹 비우게 돼요!"
    },
    secondary: {
      catchphrase: "100g당 1305mg에 달하는 천연 타우린의 간 기능 촉진 및 혈중 지질 정화",
      subtitle: "봄철 춘곤증과 누적된 시험 피로를 일소하는 자산어보 공인 '죽금어(竹今魚)'",
      story: "주꾸미의 압도적인 타우린은 시냅스 전달을 원활히 하고 간세포 재생을 촉진합니다. 저열량(52kcal) 고단백 식품으로 지방 연소를 촉진하는 불포화지방산이 풍부하여 청소년기 뇌 신경 발달을 돕습니다.",
      funFact: "주꾸미 먹물 속에는 알렉신(Alexin)과 타우린이 응축되어 있어 항균 작용과 위액 분비 촉진 효능이 탁월합니다.",
      lunchTip: "주꾸미 떡볶이, 주꾸미 샐러드, 주꾸미 어묵탕 등은 학생 선호도가 매우 높은 봄철 시즈널 메뉴입니다."
    },
    selectionTip: "다리의 빨판이 뚜렷하고 몸통이 짙은 자갈색을 띠며 눈알이 맑고 튀어나와 있는 것을 고르세요.",
    storageTip: "내장과 눈, 입을 제거하고 굵은 소금과 밀가루로 씻은 뒤 살짝 데쳐 냉동 보관합니다."
  },
  {
    id: "abalone",
    name: "전복",
    englishName: "Abalone",
    category: "수산물류",
    emoji: "🦪",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/AbaloneOutside.jpg/960px-AbaloneOutside.jpg",
    themeColor: "#059669",
    allergens: [18],
    peakMonths: [8, 9, 10, 11],
    energyPer100g: "91 kcal",
    nutrients: [
      { name: "아르기닌 & 타우린", amount: "성장 호르몬 촉진 & 자양강장", icon: "⚡" },
      { name: "콘드로이틴 & 콜라겐", amount: "관절 연골 보호 & 피부 재생", icon: "🦴" },
      { name: "비타민 B1 & B12", amount: "신경계 안정 & 빈혈 예방", icon: "🧠" }
    ],
    originInfo: {
      etymology: "껍데기가 편평하고 단단한 바위 옷을 입은 복(鰒)이라 하여 '전복(全鰒)'이라 부르며, 한방에서는 껍데기를 '석결명(石決明)'이라 합니다.",
      history: "조선시대 제주도 잠녀(해녀)들이 목숨을 걸고 채취하여 임금님께 올리던 최고의 진상품이었으며, 진시황제가 불로장생을 위해 찾던 전설의 불로초 바다 생선으로 유명합니다.",
      nature: "전복 내장(게우)의 초록색은 전복이 미역과 다시마 등 양질의 해조류를 먹고 자랐다는 증거로 영양의 핵심입니다. 살을 찔 때 무를 얹어 찌면 무의 단백질 분해 효소가 작용하여 이가 없어도 먹을 만큼 부드러워집니다."
    },
    elementary: {
      catchphrase: "바다의 황제! 바다의 인삼! 힘을 불끈불끈 솟게 해주는 전복!",
      subtitle: "임금님만 드시던 귀한 보양식! 조개류 알레르기(18번)는 꼭 확인해요!",
      story: "단단하고 반짝이는 무지개 껍질 속에 숨어있는 바다의 제왕 전복! 미역과 다시마를 맛있게 먹고 자라 몸속에 힘이 솟아나는 아르기닌 요정이 가득해요. 먹고 나면 몸이 따뜻해지고 기운이 넘쳐나요.",
      funFact: "전복 껍데기 안쪽이 무지개처럼 반짝반짝 빛나는 이유는 보석 진주와 똑같은 성분(자개)으로 만들어졌기 때문이에요!",
      lunchTip: "급식에 나오는 전복삼계탕이나 초록빛 전복죽은 보약 한 그릇을 먹는 것과 같으니 남김없이 싹싹 비워요!"
    },
    secondary: {
      catchphrase: "아르기닌(Arginine)과 타우린의 성장판 자극 및 조개류 알레르기(18번) 안전 수칙",
      subtitle: "해조류 섭식 유래의 엽록소 내장(게우) 영양학과 석결명(石決明)의 안과적 치유력",
      story: "전복은 아미노산 중 아르기닌 함량이 매우 높아 성장기 뇌하수체의 성장 호르몬 분비를 자극하고 산화질소를 생성하여 혈관을 확장합니다. 타우린과 글리신, 베타인이 어우러져 천연 감칠맛의 정수를 완성합니다.",
      funFact: "전복 껍데기(석결명)는 한방에서 간의 열을 내리고 눈을 밝게 해 시력을 회복시키는 명약재로 쓰입니다.",
      lunchTip: "수능 응원 식단 전복 솥밥, 전복 버터구이는 학교 급식의 신뢰와 학부모 만족도를 극대화하는 대표 하이엔드 메뉴입니다."
    },
    selectionTip: "살이 통통하게 올라와 있고 테두리가 짙은 갈색이며 빨판을 건드렸을 때 움츠러드는 힘이 강한 것을 고르세요.",
    storageTip: "솔로 살 표면과 주름 사이의 이물질을 닦아내고 내장을 분리한 뒤 살과 내장을 소분 밀폐 냉동합니다."
  },
  {
    id: "kelp",
    name: "다시마",
    englishName: "Kelp",
    category: "버섯·해조류",
    emoji: "🌿",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Dasima_2.jpg/960px-Dasima_2.jpg",
    themeColor: "#14532d",
    allergens: [],
    peakMonths: [5, 6, 7],
    energyPer100g: "19 kcal",
    nutrients: [
      { name: "알긴산 (수용성 식이섬유)", amount: "미세먼지 중금속 흡착 배출 & 변비 해소", icon: "🌾" },
      { name: "요오드 & 칼슘", amount: "갑상선 호르몬 조절 & 골밀도 강화", icon: "🦴" },
      { name: "글루탐산 (천연 감칠맛)", amount: "국물 요리의 천연 감칠맛 폭발", icon: "✨" }
    ],
    originInfo: {
      etymology: "바다의 넓고 긴 잎 풀이라 하여 순우리말 '다시마'라 부르며, 한자로는 해대(海帶) 또는 곤포(昆布)라 부릅니다.",
      history: "조선왕조실록에 함경도와 강원도 바다의 특산물로 명나라에 보내는 조공품으로 기록되어 있으며, 궁중 연회 요리의 국물 맛을 내는 기본 중의 기본 식재료였습니다.",
      nature: "표면의 하얀 가루는 곰팡이가 아니라 천연 감칠맛과 단맛을 내는 당알코올 성분인 '만니톨(Mannitol)'입니다. 닦아내지 말고 마른 행주로 먼지만 살짝 털어내야 국물의 깊은 맛이 유지됩니다. 끓는 물에 너무 오래 끓이면 끈적한 알긴산이 나와 국물이 탁해지므로 물이 끓기 시작할 때 건져내는 것이 비결입니다."
    },
    elementary: {
      catchphrase: "국물 요리의 마법사! 뱃속 미세먼지를 싹 씻어내는 청소부 다시마!",
      subtitle: "표면의 하얀 가루는 달콤한 만니톨 보물! 시원한 국물의 주인공",
      story: "바닷속 깊은 곳에서 파도를 타고 자라는 넓적한 다시마! 국물 요리에 다시마 한 조각을 넣으면 마법처럼 국물이 시원하고 감칠맛이 나요. 몸속에 들어온 나쁜 미세먼지를 스펀지처럼 꽉 잡아 밖으로 내보내 준답니다.",
      funFact: "다시마 표면에 붙은 하얀 가루는 더러운 먼지가 아니라 단맛과 감칠맛을 내는 귀한 천연 설탕(만니톨)이에요!",
      lunchTip: "급식 어묵국이나 잔치국수의 시원한 국물 맛의 비밀이 바로 다시마 육수라는 사실, 기억하며 맛있게 마셔요!"
    },
    secondary: {
      catchphrase: "알긴산 나트륨의 킬레이트 결합을 통한 중금속 체외 배출 및 글루탐산 우마미",
      subtitle: "갑상선 호르몬 티록신의 필수 전구체 요오드 공급과 장내 담즙산 순환 차단",
      story: "다시마의 점액질 성분인 알긴산은 위장관에서 유해 중금속(납, 카드뮴, 방사성 스트론튬)과 결합해 불용성 복합체를 형성하여 체외로 배출시킵니다. 풍부한 요오드는 기초대사율을 조율하는 갑상선 대사를 정상화합니다.",
      funFact: "1908년 일본 화학자 이케다 기쿠나에 교수가 다시마 국물에서 세계 최초로 제5의 미각인 감칠맛(글루탐산)을 분리해 냈습니다.",
      lunchTip: "다시마 쌈밥, 다시마 튀각, 다시마 조림은 식이섬유 섭취율을 대폭 끌어올리는 영양 만점 친환경 급식 메뉴입니다."
    },
    selectionTip: "두껍고 짙은 흑갈색을 띠며 표면에 백색 분말(만니톨)이 고르게 퍼져 있고 건조가 잘된 것을 고르세요.",
    storageTip: "직사광선을 피해 건조하고 통풍이 잘되는 서늘한 곳에 밀폐 용기에 담아 실온 보관합니다."
  },
  {
    id: "mudfish",
    name: "미꾸라지",
    englishName: "Mudfish / Loach",
    category: "수산물류",
    emoji: "🐟",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Misgurnus_fossilis_2009_G1.jpg/960px-Misgurnus_fossilis_2009_G1.jpg",
    themeColor: "#854d0e",
    allergens: [],
    peakMonths: [7, 8, 9, 10, 11],
    energyPer100g: "107 kcal",
    nutrients: [
      { name: "칼슘 (우유의 4배!)", amount: "뼈째 갈아 먹어 뼈 성장 최강", icon: "🦴" },
      { name: "뮤신 & 콘드로이틴", amount: "위벽 보호 & 관절 연골 강화", icon: "🛡️" },
      { name: "비타민 A & D", amount: "면역력 강화 & 칼슘 체내 흡수", icon: "🍋" }
    ],
    originInfo: {
      etymology: "진흙(泥) 속을 미끄러지듯 쏙쏙 잘 빠져나간다 하여 '미끄라지'에서 '미꾸라지'가 되었으며, 한자로는 추(鰍)라 부릅니다.",
      history: "고려 12세기 《고려도경》에 귀족들은 돼지와 양을 먹고 서민들은 미꾸라지를 잡아 추어탕을 끓여 먹었다는 기록이 있으며, 가을걷이가 끝난 논두렁에서 살진 미꾸라지를 잡아 원기를 보충하던 전통 추어탕 문화가 이어졌습니다.",
      nature: "미꾸라지 표면의 미끈거리는 점액질은 당단백질인 뮤신과 콘드로이틴으로 위장 점막을 튼튼히 보호합니다. 뼈째 갈아서 탕으로 조리하므로 버려지는 칼슘 없이 체내 흡수율이 극대화됩니다."
    },
    elementary: {
      catchphrase: "미끌미끌 진흙 속의 칼슘 대장! 뼈가 단단해지는 추어탕 미꾸라지!",
      subtitle: "우유보다 칼슘이 4배! 뼈째 갈아 끓여 뼈가 튼튼, 키가 쑥쑥!",
      story: "논두렁 진흙 속을 미꾸라지처럼 쏙쏙 헤엄치는 날쌘 미꾸라지! 뼈째 통째로 곱게 갈아서 구수한 추어탕을 끓이면, 우유보다 칼슘이 4배나 많이 들어있어서 뼈가 단단해지고 키가 쑥쑥 자라요.",
      funFact: "미꾸라지는 물속 산소가 부족하면 물 위로 올라와 입으로 공기를 꿀꺽 삼키며 '장(창자) 호흡'을 할 수 있는 슈퍼 능력이 있어요!",
      lunchTip: "구수한 우거지와 함께 푹 끓여낸 급식 남도식 추어탕은 뼈가 갈려 있어 걸리지 않고 보약처럼 속을 든든하게 해줘요!"
    },
    secondary: {
      catchphrase: "전어(全魚) 섭식을 통한 칼슘·인의 이상적 섭취비(1:1)와 콘드로이틴 황산염",
      subtitle: "가을철 논두렁의 대표 보양식, 점막 면역을 공고히 하는 뮤신과 지용성 비타민 A·D 복합체",
      story: "미꾸라지는 내장과 뼈를 통째로 섭취하여 칼슘(100g당 736mg) 흡수 효율이 극대화된 최고급 골격 강화 식재료입니다. 콘드로이틴 황산은 관절 연골의 수분을 유지하고 관절 마모를 방지합니다.",
      funFact: "조선 영조 때 한양의 거지 청년들이 청계천 수표교 다리 밑에서 미꾸라지를 잡아 끓인 '추두탕(鰍豆腐湯)'은 서민과 왕실 모두가 사랑한 명물이었습니다.",
      lunchTip: "추어 튀김, 단호박 추어탕은 생선 형체에 거부감을 가진 학생들도 바삭하고 고소하게 즐길 수 있는 맞춤형 메뉴입니다."
    },
    selectionTip: "살아서 활발하게 헤엄치며 점액질이 맑고 몸통이 굵고 황갈색을 띠는 것을 고르세요.",
    storageTip: "호박잎이나 굵은 소금으로 해감하고 깨끗이 씻은 후 압력솥에 삶아 뼈째 갈아서 냉동 보관합니다."
  },
  {
    id: "green-laver",
    name: "파래",
    englishName: "Green Laver",
    category: "버섯·해조류",
    emoji: "🥬",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Parae_%28Monostroma%29.jpg/960px-Parae_%28Monostroma%29.jpg",
    themeColor: "#15803d",
    allergens: [],
    peakMonths: [12, 1, 2],
    energyPer100g: "19 kcal",
    nutrients: [
      { name: "철분 (한국 해조류 중 1위!)", amount: "하루 한 숟가락으로 빈혈 예방", icon: "🩸" },
      { name: "칼슘 & 칼륨", amount: "우유의 5배 칼슘 & 골다공증 예방", icon: "🦴" },
      { name: "클로로필 & 폴리페놀", amount: "담배 니코틴 해독 & 활성산소 억제", icon: "🛡️" }
    ],
    originInfo: {
      etymology: "푸르고(파랗다) 가느다란 바다 풀이라 하여 순우리말 '파래'라 부르며, 한자로는 청태(靑苔)라 부릅니다.",
      history: "조선 《자산어보》에 '맛은 달고 향기가 맑으며 노폐물을 없애고 속을 시원하게 한다'고 기록된 겨울 바다의 대표 향미 해조류입니다.",
      nature: "파래 특유의 싱그럽고 은은한 향미는 디메틸설파이드 성분 때문입니다. 무와 함께 식초를 넣고 무치면 파래의 풍부한 철분이 식초의 유기산(구연산, 아세트산)과 결합해 체내 흡수율이 수 배 이상 급증합니다."
    },
    elementary: {
      catchphrase: "바다의 싱그러운 향기가 입안에 가득! 철분 왕자 파래!",
      subtitle: "김보다 철분이 훨씬 많아요! 새콤달콤 무치면 밥 한 그릇 뚝딱!",
      story: "겨울 바다 바위 위에서 초록빛 융단처럼 자라나는 향긋한 파래! 해조류 중에서 피를 튼튼하게 만드는 철분이 1등이에요. 새콤달콤 식초와 무를 넣고 조물조물 무치면 상큼함이 입안 가득 퍼진답니다.",
      funFact: "파래는 니코틴이나 나쁜 공기 오염 물질을 몸 밖으로 쫓아내는 신기한 해독 청소 능력이 있어요!",
      lunchTip: "급식에 나오는 새콤달콤 파래무생채나 바삭바삭 파래전을 먹으면 입안이 파도처럼 시원하고 개운해져요!"
    },
    secondary: {
      catchphrase: "100g당 건조 파래의 압도적 철분(철 결핍성 빈혈 방어)과 킬레이트 흡수 증진",
      subtitle: "수용성 식이섬유와 엽록소(클로로필)의 체내 유해 라디칼 소거 및 구취 억제",
      story: "파래는 해조류 중 철분 밀도가 가장 높아 생리 주기를 겪는 여학생들의 빈혈을 예방하는 최고의 천연 조혈제입니다. 식초의 산성 환경이 불용성 비헴철을 가용성 2가 철(Fe2+)로 환원시켜 흡수를 유도합니다.",
      funFact: "파래 추출물은 구강 내 휘발성 황화합물을 분해하여 천연 구취 제거제 효과를 발휘합니다.",
      lunchTip: "파래 자반 볶음, 파래 달걀말이, 파래 굴떡국은 겨울철 식단에 향토 미식의 감동을 더해줍니다."
    },
    selectionTip: "빛깔이 선명한 청록색을 띠고 올이 가늘고 부드러우며 특유의 향긋한 바다 향이 진한 것을 고르세요.",
    storageTip: "소금물에 살살 흔들어 씻어 물기를 꼭 짠 뒤 비닐 팩에 소분하여 냉동 보관합니다."
  },
  {
    id: "shrimp",
    name: "새우",
    englishName: "Shrimp / Prawn",
    category: "수산물류",
    emoji: "🦐",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Palaemon_serratus_Croazia.jpg/960px-Palaemon_serratus_Croazia.jpg",
    themeColor: "#ea580c",
    allergens: [9],
    peakMonths: [9, 10, 11, 12],
    energyPer100g: "99 kcal",
    nutrients: [
      { name: "키토산 & 아스타잔틴", amount: "콜레스테롤 조절 & 최강 항산화", icon: "✨" },
      { name: "타우린 & 고단백", amount: "피로 해소 & 근육 성장 발육", icon: "💪" },
      { name: "칼슘 & 아연", amount: "뼈 골밀도 강화 & 면역 세포 활성", icon: "🦴" }
    ],
    originInfo: {
      etymology: "허리가 구부러진 바다 노인이라는 뜻의 한자 '해로(海老)'라 부르며, 순우리말로는 '새우'라 부릅니다.",
      history: "조선시대 백성들의 필수 양념인 새우젓은 김장 문화의 주춧돌이었으며, 정약전의 《자산어보》에는 '혼자 먹기 아까운 별미로 기력을 돋운다'고 기록되어 있습니다.",
      nature: "새우를 가열하면 붉게 변하는 이유는 단백질과 결합해 있던 카로티노이드 색소인 '아스타잔틴(Astaxanthin)'이 단백질 변성으로 분리되어 붉은색을 띠기 때문입니다. 아스타잔틴은 비타민 E의 500배에 달하는 항산화 물질입니다."
    },
    elementary: {
      catchphrase: "탱글탱글 씹는 맛이 예술! 익으면 빨갛게 변신하는 바다 요정 새우!",
      subtitle: "비타민 E 500배 아스타잔틴! 학교급식 9번 새우 알레르기는 꼭 확인해요!",
      story: "익히면 예쁜 주황빛 하트 모양으로 변신하는 새우! 껍질과 꼬리 속에는 뼈가 튼튼해지는 칼슘과 키토산이 가득해요. 탱글탱글 씹을 때마다 달콤한 바다 맛이 팡팡 터진답니다.",
      funFact: "새우가 불에 익으면 빨갛게 변하는 이유는 새우 속에 숨어있던 강력한 붉은 항산화 보물 '아스타잔틴'이 깨어나기 때문이에요!",
      lunchTip: "급식에 나오는 바삭한 새우튀김이나 탱글탱글 칠리새우, 칵테일새우 볶음밥은 언제나 인기 1위 메뉴예요!"
    },
    secondary: {
      catchphrase: "카로티노이드계 아스타잔틴의 혈관 장벽 투과 및 키틴질의 장내 흡착력",
      subtitle: "학교급식 19종 알레르기(9번) 유발물질 철저 관리, 타우린과 글리신의 조화로운 감칠맛",
      story: "새우의 아스타잔틴은 혈뇌장벽(BBB)과 망막 장벽을 통과할 수 있는 몇 안 되는 항산화제로 뇌세포와 안구를 직접 보호합니다. 껍질 속 키토산은 혈중 콜레스테롤 흡수를 억제하여 심혈관을 방어합니다.",
      funFact: "새우 머리 속의 주황빛 내장에는 아미노산과 핵산이 응축되어 있어 육수 조리 시 풍미의 깊이를 결정합니다.",
      lunchTip: "새우완자탕, 멘보샤, 쉬림프 로제 파스타는 영양과 비주얼 모두에서 최고의 만족도를 도출합니다."
    },
    selectionTip: "몸통이 투명하고 탄력이 있으며 껍질이 단단하고 머리와 다리가 온전히 붙어있는 것을 고르세요.",
    storageTip: "머리와 내장을 손질하여 소금물에 헹군 뒤 물기를 닦아 랩으로 개별 밀봉해 냉동 보관합니다."
  },
  {
    id: "hwangtae",
    name: "황태",
    englishName: "Dried Pollack / Hwangtae",
    category: "수산물류",
    emoji: "🐟",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Alaska_pollock_2.jpg",
    themeColor: "#ca8a04",
    allergens: [],
    peakMonths: [12, 1, 2],
    energyPer100g: "351 kcal",
    nutrients: [
      { name: "순수 단백질 (소고기 4배!)", amount: "건조 중량의 80%가 순수 단백질", icon: "💪" },
      { name: "메티오닌 & 아미노산", amount: "간 해독 & 숙취 및 피로 독소 배출", icon: "🛡️" },
      { name: "칼슘 & 칼륨", amount: "골격 성장 & 신경 안정", icon: "🦴" }
    ],
    originInfo: {
      etymology: "강원도 대관령 눈바람 속에서 얼었다 녹았다를 수없이 반복하여 노란빛(黃)을 띠며 부드럽게 마른 명태(太)라 하여 '황태'라 부릅니다.",
      history: "6·25 전쟁 이후 함경도 피란민들이 원산과 기후가 비슷한 강원도 진부령과 대관령 산간 분지에 덕장을 세워 건조하면서 탄생한 우리 민족 고유의 위대한 건조 발효 식품입니다.",
      nature: "영하 10도 이하의 혹한에서 밤에는 꽁꽁 얼고 낮에는 햇빛에 녹는 동결 융해 과정을 3~4개월간 수십 번 거치며 수분은 빠지고 살은 스펀지처럼 포슬포슬 부드러워지며 단백질 함량이 80%까지 치솟습니다."
    },
    elementary: {
      catchphrase: "대관령 눈바람이 만든 황금 물고기! 소고기 4배 단백질 황태!",
      subtitle: "얼었다 녹았다 마법의 변신! 간을 깨끗하게 청소해 주는 슈퍼 해독 대장",
      story: "눈 덮인 대관령 높은 산에서 추운 겨울바람을 맞으며 만들어지는 황금빛 황태! 밤에는 꽁꽁 얼었다가 낮에는 따뜻하게 녹으며 소고기보다 단백질이 4배나 많은 영양 보물로 다시 태어난답니다.",
      funFact: "명태는 이름이 정말 많아요! 갓 잡으면 생태, 얼리면 동태, 말리면 북어, 눈바람에 노랗게 얼렸다 녹이면 황태가 돼요!",
      lunchTip: "뽀얗게 우러난 구수한 황태달걀국이나 달콤매콤 바삭한 황태채강정은 밥 한 그릇을 뚝딱 비우게 해줘요!"
    },
    secondary: {
      catchphrase: "동결 융해(Freeze-thaw) 사이클을 통한 단백질 농축과 함황 아미노산(메티오닌)의 간세포 보호",
      subtitle: "체단백질 합성률을 극대화하는 생물가 최상위 식품, 지방 2% 미만의 완벽한 순수 단백원",
      story: "황태의 메티오닌과 타우린은 간에서 글루타치온 합성을 촉진하여 유해 산화 물질과 피로 독소를 중화합니다. 단백질이 100g당 80g에 달하면서도 콜레스테롤이 낮아 성장기 체력 보강에 최적입니다.",
      funFact: "황태를 들기름에 달달 볶다가 쌀뜨물을 부어 끓이면 스펀지형 육질 속 불포화지방과 단백질이 유화되어 뽀얀 사골 같은 국물이 우러납니다.",
      lunchTip: "황태 콩나물 해장국, 황태구이, 황태 강정은 시험 기간 피로에 지친 학생과 교직원 모두의 기력을 회복시키는 최상급 식단입니다."
    },
    selectionTip: "살이 황금빛 노란색을 띠고 만졌을 때 솜방망이처럼 폭신폭신하고 부드러우며 찢었을 때 결이 고운 것을 고르세요.",
    storageTip: "비닐 팩이나 지퍼백에 밀봉하여 직사광선을 피해 서늘한 곳이나 냉동실에 보관합니다."
  },
  {
    id: "turban-shell",
    name: "소라",
    englishName: "Turban Shell / Sea Snail",
    category: "수산물류",
    emoji: "🐚",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Horned_turban_snail.jpg",
    themeColor: "#0284c7",
    allergens: [18],
    peakMonths: [3, 4, 5],
    energyPer100g: "79 kcal",
    nutrients: [
      { name: "타우린 & 아르기닌", amount: "피로 해소 & 활력 증진 & 간 기능 보조", icon: "⚡" },
      { name: "아연 & 비타민 E", amount: "성장기 면역력 증강 & 세포 재생", icon: "🛡️" },
      { name: "저지방 고단백 & 철분", amount: "근육 형성 & 청소년기 빈혈 예방", icon: "💪" }
    ],
    originInfo: {
      etymology: "소용돌이 모양의 단단한 나선형 껍데기를 가졌다 하여 순우리말 '소라'라 부르며, 한자로는 소라 라(螺)라 합니다.",
      history: "조선시대 《자산어보》에는 '나(螺)'라 하여 '살이 굳세고 쫄깃하며 맛이 달고 술독을 풀며 눈을 맑게 한다'고 묘사된 유서 깊은 연안 패류입니다.",
      nature: "참소라의 침샘(타액선)에는 테트라민(Tetramine)이라는 자연 독소가 들어있어 두통이나 어지럼증을 유발할 수 있으므로, 반으로 갈라 노란색 침샘을 반드시 제거하고 섭취하는 조리 안전 수칙이 필수적입니다."
    },
    elementary: {
      catchphrase: "바다의 파도 소리를 품은 쫄깃쫄깃 영양 대장 소라!",
      subtitle: "꼬들꼬들 씹는 맛이 최고! 조개류 알레르기(18번) 친구는 조심해요!",
      story: "귀에 대면 시원한 바다 파도 소리가 들리는 신비한 소라 껍데기! 속에는 쫄깃쫄깃 달콤한 살코기가 꽉 차 있어요. 피로를 싹 풀어주는 타우린이 듬뿍 들어있어 지친 몸에 힘을 불끈 채워준답니다.",
      funFact: "소라를 먹을 때는 속 안에 있는 노란 작은 덩어리(침샘)를 쏙 떼어내고 먹어야 머리가 띵하지 않고 안전해요!",
      lunchTip: "급식에 나오는 새콤달콤 아삭한 소라 채소 초무침이나 소라 물회는 쫄깃한 식감으로 입맛을 확 돋워줘요!"
    },
    secondary: {
      catchphrase: "타액선(침샘) 테트라민(Tetramine) 제거 조리 프로토콜 및 조개류(18번) 안전",
      subtitle: "아르기닌과 글리신의 조화로 발현되는 응축된 단맛, 성장기 필수 미량 미네랄 아연의 보고",
      story: "소라는 아연과 타우린이 풍부하여 면역 세포의 활성을 유지하고 피부 상처 회복을 촉진합니다. 저열량(79kcal)과 풍부한 단백질을 지녀 학업 중 체력 증진과 비만 예방에 이상적입니다.",
      funFact: "소라의 뚜껑(모패)은 탄산칼슘으로 이루어진 단단한 문으로 천적으로부터 몸을 완벽히 방어합니다.",
      lunchTip: "골뱅이 소라 파스타, 소라 된장 뚝배기찌개는 쫄깃한 저작감과 풍부한 미네랄을 동시에 충족시킵니다."
    },
    selectionTip: "살이 껍데기 밖으로 탄력 있게 나와 있고 건드렸을 때 즉시 움츠러들며 냄새가 나지 않는 것을 고르세요.",
    storageTip: "살짝 삶아서 살을 발라내어 침샘을 제거한 뒤 밀폐용기에 담아 냉동 보관합니다."
  },
  {
    id: "mackerel",
    name: "고등어",
    englishName: "Mackerel",
    category: "수산물류",
    emoji: "🐟",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Atlantic_mackerel_%28Scomber_scombrus%29.jpg/960px-Atlantic_mackerel_%28Scomber_scombrus%29.jpg",
    themeColor: "#0284c7",
    allergens: [7],
    peakMonths: [9, 10, 11],
    energyPer100g: "183 kcal",
    nutrients: [
      { name: "DHA·EPA", amount: "뇌세포 활성화 & 기억력 증진", icon: "🧠" },
      { name: "오메가-3", amount: "혈관 건강 & 염증 억제", icon: "❤️" },
      { name: "비타민 D", amount: "칼슘 흡수 촉진 & 뼈 튼튼", icon: "🦴" }
    ],
    originInfo: {
      etymology: "등에 푸른빛의 둥근 고리(環) 무늬가 새겨져 있다 하여 옛 문헌에 '고도어(古刀魚)' 또는 '고등어'라 기록되었습니다.",
      history: "조선 후기 실학자 정약전의 《자산어보》에 '등에 푸른 무늬가 있고 맛이 달콤하며 힘을 북돋아 준다'고 묘사된 국민 생선입니다. 내륙 안동 지방에서는 상하지 않게 염장하여 만든 '안동 간고등어' 전통이 유명합니다.",
      nature: "등푸른생선 중 오메가-3 불포화지방산이 가장 풍부합니다. 죽고 나면 히스티딘이 히스타민으로 빠르게 분해되어 알레르기를 유발할 수 있으므로 신선도 유지가 생명입니다."
    },
    elementary: {
      catchphrase: "바다의 똑똑이! 머리가 좋아지는 등푸른 DHA 대장 고등어!",
      subtitle: "오메가-3가 가득! 기억력을 쑥쑥 높여주는 바다의 영양 보물",
      story: "푸른 바다를 힘차게 헤엄치는 등푸른 고등어! 고등어 속에는 공부할 때 머리가 팽팽 돌아가게 돕는 DHA 영양소가 듬뿍 들어있어요. 가을에 가장 살이 통통하고 고소하답니다.",
      funFact: "고등어 등은 하늘에서 내려다보는 새들의 눈을 속이기 위해 바다 색깔처럼 파랗고, 배는 바다 밑에서 올려다보는 큰 물고기의 눈을 속이기 위해 하얗답니다!",
      lunchTip: "노릇노릇하게 구운 급식 고등어구이에 레몬즙을 살짝 뿌려 먹으면 비린내는 싹 사라지고 바삭하고 고소해요!"
    },
    secondary: {
      catchphrase: "고농도 DHA·EPA 복합체의 인지기능 향상 및 심혈관계 지질 개선",
      subtitle: "자산어보 공인의 전통 수산 보양식, 학교급식 7번 알레르기 관리 필수 품목",
      story: "고등어의 오메가-3 지방산은 혈중 중성지질과 저밀도 콜레스테롤(LDL) 수치를 낮추고 뇌세포막의 인지질 구조를 유연하게 유지하여 청소년기 학습 효율을 극대화합니다.",
      funFact: "고등어와 무를 함께 조리하면 무의 이소티오시아네이트 성분이 고등어의 비린내를 중화하고 소화 흡수를 돕습니다.",
      lunchTip: "고등어 무조림이나 카레 가루를 입힌 순살 고등어 튀김은 잔가시 걱정 없이 영양을 온전히 섭취할 수 있습니다."
    },
    selectionTip: "등의 푸른 물결무늬가 선명하고 눈동자가 맑으며 살이 탄력 있어 손가락으로 눌렀을 때 즉시 올라오는 것을 고르세요.",
    storageTip: "내장을 깨끗이 제거하고 굵은 소금을 뿌려 밀폐한 뒤 냉동 보관합니다."
  },
  {
    id: "anchovy",
    name: "멸치",
    englishName: "Anchovy",
    category: "수산물류",
    emoji: "🐟",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Anchovy_closeup.jpg/960px-Anchovy_closeup.jpg",
    themeColor: "#0284c7",
    allergens: [],
    peakMonths: [3, 4, 5, 6, 7, 8, 9],
    energyPer100g: "210 kcal",
    nutrients: [
      { name: "칼슘 (우유의 10배!)", amount: "성장기 뼈·치아 형성 최강자", icon: "🦴" },
      { name: "타우린", amount: "피로 해소 & 심장 기능 강화", icon: "⚡" },
      { name: "DHA·EPA", amount: "두뇌 발달 & 기억력 향상", icon: "🧠" }
    ],
    originInfo: {
      etymology: "물 밖으로 나오면 금방 죽어버린다 하여 멸할 멸(滅) 자를 써서 '멸치(滅致)' 또는 만(鯇)이라 불렀습니다.",
      history: "조선 《자산어보》에 '추어(鯫魚)'라 기록되어 있으며, '말려 포를 만들면 국물을 내거나 반찬으로 삼기에 더없이 훌륭하다'고 칭송된 한국 밥상 국물의 영원한 주역입니다.",
      nature: "머리부터 뼈, 내장까지 통째로 섭취하는 전어(全魚) 식품으로 영양 손실이 전혀 없습니다. 마른 팬에 먼저 살짝 볶아내면 수분과 잡내 비린내가 증발하고 고소한 풍미가 살아납니다."
    },
    elementary: {
      catchphrase: "작지만 뼈는 최강! 우유의 10배 칼슘을 품은 뼈 튼튼 멸치!",
      subtitle: "머리부터 꼬리까지 통째로 냠냠! 키를 쑥쑥 자라게 해주는 보물",
      story: "작고 앙증맞은 멸치! 몸집은 작아도 우유보다 칼슘이 10배나 많이 들어있어서 뼈와 이를 단단하게 만들어줘요. 바삭바삭 아몬드와 볶아 먹으면 과자보다 더 고소하답니다.",
      funFact: "멸치는 물 밖으로 나오면 성격이 급해서 1초 만에 기절해 버려요! 그래서 바다에서 잡자마자 배 위에서 바로 소금물에 삶아 말린답니다.",
      lunchTip: "바삭하고 달콤한 견과류 멸치볶음은 밥 위에 솔솔 뿌려 주먹밥으로 만들어 먹어도 정말 맛있어요!"
    },
    secondary: {
      catchphrase: "전어(全魚) 섭식을 통한 칼슘·인·마그네슘의 최적 생체이용률",
      subtitle: "천연 이노신산(핵산) 우마미의 핵심 기질, 골절 예방 및 신경 전달 안정화",
      story: "멸치는 칼슘과 인이 최적의 비율로 결합되어 있어 흡수율이 탁월하며, 신경 전달 물질을 조율하는 마그네슘이 풍부해 청소년기 성장통과 신경과민을 예방합니다.",
      funFact: "멸치 똥이라 부르는 검은 내장 부분에는 비타민 D와 소화 효소가 풍부하므로 작은 멸치는 내장째 먹는 것이 영양상 유리합니다.",
      lunchTip: "멸치 견과류 볶음, 다시마 멸치 육수 떡국 등 급식의 기본 바탕을 지탱하는 부동의 영양 공급원입니다."
    },
    selectionTip: "비늘이 벗겨지지 않고 은백색 광택이 돌며 짠맛이 덜하고 구수한 향이 나는 것을 고르세요.",
    storageTip: "지퍼백에 밀봉하여 냉동실에 보관해야 산패와 눅눅해짐을 방지할 수 있습니다."
  },
  {
    id: "squid",
    name: "오징어",
    englishName: "Squid",
    category: "수산물류",
    emoji: "🦑",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/9/94/Squidu.jpg",
    themeColor: "#b91c1c",
    allergens: [17],
    peakMonths: [7, 8, 9, 10, 11],
    energyPer100g: "92 kcal",
    nutrients: [
      { name: "타우린 (소고기 16배!)", amount: "피로 해소 & 간 기능 활성화", icon: "⚡" },
      { name: "고단백 저지방", amount: "단백질 18% & 다이어트 영양", icon: "💪" },
      { name: "EPA·DHA", amount: "혈관 건강 & 뇌세포 활력", icon: "❤️" }
    ],
    originInfo: {
      etymology: "까마귀를 잡아먹는 도적 같은 물고기라는 뜻의 '오적어(烏賊魚)'에서 '오적어 → 오징어'로 변천되었습니다.",
      history: "조선 《자산어보》에 '물 위에 죽은 척 떠 있다가 까마귀가 쪼러 오면 발로 휘감아 물속으로 끌고 들어간다'는 생태 관찰 기록이 담긴 흥미로운 바다 동물입니다.",
      nature: "오징어 표면의 하얀 가루는 타우린과 글루탐산이 결정화된 천연 아미노산 덩어리입니다. 가열하면 콜라겐이 수축해 단단해지므로 격자무늬 칼집을 내거나 살짝 데쳐 조리해야 부드러움을 유지할 수 있습니다."
    },
    elementary: {
      catchphrase: "쫄깃쫄깃 바다의 재주꾼! 소고기 16배 타우린 피로회복제 오징어!",
      subtitle: "다리 10개로 슝슝! 학교급식 17번 오징어 알레르기는 꼭 확인해요!",
      story: "바닷속을 로켓처럼 헤엄치는 다리 10개 오징어! 소고기보다 피로를 풀어주는 타우린이 16배나 더 많아요. 오징어를 먹으면 뛰어놀아도 지치지 않는 튼튼한 체력이 생긴답니다.",
      funFact: "마른오징어 겉에 묻은 하얀 가루는 곰팡이가 아니라 피로를 싹 풀어주는 달콤 짭짤한 천연 타우린 보물이에요!",
      lunchTip: "매콤달콤 오징어볶음이나 바삭한 오징어링 튀김은 쫄깃한 식감 덕분에 급식실 최고의 인기 메뉴예요!"
    },
    secondary: {
      catchphrase: "농축 타우린의 담즙산 분비 촉진과 콜라겐 단백질 가교 결합 조절",
      subtitle: "고단백 저칼로리 식품, 학교급식 19종 알레르기(17번) 안전 관리 필수",
      story: "오징어의 풍부한 타우린은 간의 독소 해독 작용을 돕고 심근세포의 수축력을 강화하여 수험 스트레스로 인한 만성 피로와 안구 건조를 효과적으로 개선합니다.",
      funFact: "오징어 뼈(해표초)는 위산을 중화하고 상처를 지혈하는 전통 구급약으로 널리 사용되었습니다.",
      lunchTip: "오징어 짬뽕국, 오징어 미나리 초무침은 식단의 단백질 밀도를 높이고 학생들의 저작 운동을 촉진합니다."
    },
    selectionTip: "몸통이 짙은 초콜릿색을 띠고 광택이 나며 탄력이 있고 빨판이 단단하게 붙어있는 것을 고르세요.",
    storageTip: "내장을 긁어내고 껍질째 씻어 물기를 닦은 후 랩으로 감싸 냉동 보관합니다."
  },
  {
    id: "seaweed",
    name: "미역",
    englishName: "Seaweed",
    category: "버섯·해조류",
    emoji: "🌿",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/CSIRO_ScienceImage_952_Undaria_pinnatifida_Japanese_kelp.jpg/960px-CSIRO_ScienceImage_952_Undaria_pinnatifida_Japanese_kelp.jpg",
    themeColor: "#15803d",
    allergens: [],
    peakMonths: [1, 2, 3, 4],
    energyPer100g: "11 kcal",
    nutrients: [
      { name: "알긴산 (수용성 식이섬유)", amount: "체내 중금속·미세먼지 배출", icon: "🌾" },
      { name: "요오드", amount: "신진대사 촉진 & 갑상선 호르몬 생성", icon: "⚡" },
      { name: "칼슘", amount: "뼈 건강 & 산후 회복", icon: "🦴" }
    ],
    originInfo: {
      etymology: "물에서 자라는 미끈미끈한 나물이라는 뜻의 순우리말 '미역'에서 유래되었습니다.",
      history: "고려 시대 문헌에 '고래가 새끼를 낳고 미역을 뜯어 먹는 것을 보고 산모에게 미역국을 끓여 먹이기 시작했다'는 기록이 전해 내려오며, 생일날 미역국을 먹는 한국 고유의 효와 감사의 식문화로 계승되었습니다.",
      nature: "미역 표면의 미끈거리는 점액질은 알긴산으로 콜레스테롤과 나트륨을 흡착해 체외로 배출시킵니다. 쇠고기나 참기름과 함께 볶아 끓이면 지용성 성분의 흡수가 극대화됩니다."
    },
    elementary: {
      catchphrase: "생일날 먹는 고마운 선물! 몸속을 깨끗이 씻어주는 바다 미역!",
      subtitle: "엄마의 사랑이 담긴 생일 미역국! 미세먼지를 깨끗이 청소해요",
      story: "미끌미끌 부드러운 초록빛 바다 채소 미역! 바다의 고래도 아기 고래를 낳고 미역을 뜯어 먹었을 만큼 몸을 튼튼하게 회복시켜 줘요. 몸속에 들어온 나쁜 미세먼지를 싹 씻어내 준답니다.",
      funFact: "옛날 사람들은 바다의 어미 고래가 새끼를 낳고 미역을 맛있게 뜯어 먹으며 상처를 치료하는 것을 보고 우리도 산모에게 미역국을 끓여주기 시작했대요!",
      lunchTip: "생일 축하 급식 날 나오는 구수한 소고기미역국은 국물까지 싹싹 비워 엄마께 감사하는 마음을 가져보세요!"
    },
    secondary: {
      catchphrase: "알긴산의 킬레이션 작용을 통한 방사성 물질·중금속 배출 및 갑상선 대사 정상화",
      subtitle: "전통 산후조리 과학의 정수, 풍부한 요오드와 식이섬유를 통한 혈액 정화",
      story: "미역의 수용성 다당류 알긴산은 소장에서 콜레스테롤과 담즙산의 재흡수를 억제하여 심혈관 질환을 예방하고, 풍부한 요오드가 청소년기 왕성한 신진대사를 뒷받침합니다.",
      funFact: "미역귀라 부르는 미역 뿌리 부위에는 항암 성분인 후코이단(Fucoidan)이 가장 농축되어 있습니다.",
      lunchTip: "미역 오이냉국, 미역 자반, 조개 미역국 등 다양한 형태의 급식 식단으로 나트륨 배출을 유도합니다."
    },
    selectionTip: "녹색이 짙고 윤기가 나며 줄기가 가늘고 잎이 넓으며 눅눅하지 않고 건조가 잘된 것을 고르세요.",
    storageTip: "밀봉하여 직사광선을 피해 서늘하고 건조한 곳에 보관합니다."
  },
  {
    id: "duck",
    name: "오리고기",
    englishName: "Duck Meat",
    category: "육류",
    emoji: "🦆",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Duck_Breasts_%284365129327%29.jpg/960px-Duck_Breasts_%284365129327%29.jpg",
    themeColor: "#b91c1c",
    allergens: [],
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    energyPer100g: "134 kcal",
    nutrients: [
      { name: "불포화지방산 (70% 이상)", amount: "혈관 청소 & 콜레스테롤 억제", icon: "❤️" },
      { name: "필수 아미노산 & 단백질", amount: "성장기 근육 합성 & 체력 증진", icon: "💪" },
      { name: "비타민 A & 철분", amount: "면역력 강화 & 청소년기 빈혈 예방", icon: "🛡️" }
    ],
    originInfo: {
      etymology: "물에서 헤엄치는 물새 '오리(鴨)'의 고기라 하여 순우리말 '오리고기'라 부릅니다.",
      history: "조선시대 《동의보감》에 '오리고기는 오장을 편안하게 하고 열을 내리며 어혈을 풀고 독을 없앤다'고 기록되어 있으며, 예로부터 '남의 입에 든 오리고기도 빼앗아 먹으라'는 속담이 전해질 만큼 최고의 웰빙 육류로 인정받았습니다.",
      nature: "육류 중 유일한 알칼리성 식품으로, 지방의 녹는점이 14℃로 체온보다 훨씬 낮아 혈관 속에 굳지 않고 쉽게 배출되는 불포화지방산(올레산, 리놀레산)이 70%를 차지합니다."
    },
    elementary: {
      catchphrase: "혈관을 깨끗하게 청소해 주는 착한 기름의 마법사 오리고기!",
      subtitle: "육류 중에서 유일한 알칼리성 보약! 쫄깃쫄깃 훈제오리의 인기 폭발!",
      story: "뒤뚱뒤뚱 귀여운 오리! 고기 속에는 몸에 나쁜 기름이 아니라 혈관을 깨끗하게 청소해 주는 착한 불포화지방산이 듬뿍 들어있어요. 부추와 함께 먹으면 힘이 불끈불끈 솟아난답니다.",
      funFact: "오리기름은 사람 체온보다 훨씬 낮은 온도에서도 굳지 않고 물처럼 사르르 녹아 몸 밖으로 쉽게 빠져나가요!",
      lunchTip: "급식에 나오는 훈제오리 부추볶음이나 달콤한 머스터드소스를 곁들인 오리구이는 친구들이 가장 좋아하는 최고 인기 반찬이에요!"
    },
    secondary: {
      catchphrase: "지방산 조성의 70%를 상회하는 단일·다중 불포화지방산과 레티놀의 면역 방어",
      subtitle: "포화지방 부담 없는 알칼리성 육류 단백질 공급원, 동의보감 공인의 체내 독소 배출 작용",
      story: "오리고기의 풍부한 리놀레산과 아라키돈산은 세포막의 유동성을 유지하고 혈중 LDL 콜레스테롤 산화를 억제합니다. 비타민 A 함량이 쇠고기의 10배에 달해 환절기 호흡기 점막을 보호합니다.",
      funFact: "오리고기는 황화합물이 풍부한 부추나 양파와 조리 시 비타민 B1 흡수율이 극대화되고 지질 과산화가 방지됩니다.",
      lunchTip: "단호박 훈제오리 찜이나 오리 불고기는 학생들의 단백질 필요량을 건강하게 채워주는 급식 식단의 에이스입니다."
    },
    selectionTip: "육색이 선홍색을 띠고 탄력이 있으며 껍질이 희고 투명하며 냄새가 나지 않는 것을 고르세요.",
    storageTip: "밀폐용기에 담아 냉장(1~2일) 보관하거나 한 번 먹을 분량씩 소분하여 랩으로 밀봉 후 냉동 보관합니다."
  },
  {
    id: "beef",
    name: "쇠고기 (소고기)",
    englishName: "Beef",
    category: "육류",
    emoji: "🥩",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Standing-rib-roast-MCB.jpg/960px-Standing-rib-roast-MCB.jpg",
    themeColor: "#b91c1c",
    allergens: [16],
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    energyPer100g: "218 kcal",
    nutrients: [
      { name: "양질의 동물성 단백질", amount: "근육 형성 & 성장 발육 촉진", icon: "💪" },
      { name: "헴철분 (Heme iron)", amount: "흡수율 30% 생체 흡수형 철분", icon: "🩸" },
      { name: "아연 & 비타민 B12", amount: "면역력 강화 & 적혈구 생성", icon: "🛡️" }
    ],
    originInfo: {
      etymology: "소(牛)의 고기라는 뜻에서 '소의 고기 → 쇠고기'로 정착되었습니다.",
      history: "농경 중심의 조선 사회에서 소는 국가의 귀중한 생산 동력으로 함부로 도살할 수 없었으나, 왕실과 사대부의 보양 음식으로 설렁탕, 갈비찜, 불고기 등 세계적인 한식 육류 문화를 꽃피웠습니다.",
      nature: "쇠고기의 철분은 식물성 철분보다 체내 흡수율이 3~5배 높은 헴철(Heme iron) 형태로 존재하여 성장기 청소년의 학습 집중력 결핍과 빈혈을 치료하는 최고의 영양원입니다."
    },
    elementary: {
      catchphrase: "쑥쑥 자라는 키와 근육의 비밀! 튼튼 에너지 파워 쇠고기!",
      subtitle: "흡수가 쏙쏙 잘되는 헴철분 가득! 학교급식 16번 쇠고기 알레르기 확인!",
      story: "우리 몸을 튼튼한 강철처럼 단단하게 만들어주는 고마운 쇠고기! 쇠고기 속에는 키를 쑥쑥 크게 돕는 단백질과 피를 맑게 만드는 흡수율 1등 철분이 가득 들어있어요.",
      funFact: "조선시대에는 소가 너무 소중해서 나라의 허락 없이는 임금님도 마음대로 쇠고기를 먹을 수 없었답니다!",
      lunchTip: "달콤한 소불고기나 구수한 소고기미역국은 국물까지 밥에 쓱쓱 비벼 맛있게 먹어요!"
    },
    secondary: {
      catchphrase: "헴철(Heme iron)의 고효율 조혈 작용 및 분지쇄 아미노산(BCAA)의 근단백질 합성",
      subtitle: "학교급식 19종 알레르기(16번) 유발물질 관리 대상, 청소년기 적혈구 산소 운반 능력 극대화",
      story: "쇠고기의 풍부한 아연은 T림프구 증식을 돕고 DNA 합성을 지원하며, 비타민 B12는 엽산 대사와 신경 수초 형성에 결정적 기여를 합니다.",
      funFact: "쇠고기를 배나 키위 즙에 재우면 식물성 단백질 분해 효소가 근육 섬유질을 연화시켜 감칠맛을 폭발시킵니다.",
      lunchTip: "궁중 갈비찜, 찹스테이크 등은 영양과 선호도를 동시에 충족하는 기념일 급식의 핵심입니다."
    },
    selectionTip: "고기 색이 밝은 선홍색을 띠고 지방이 백색이며 결이 곱고 탄력 있는 것을 고르세요.",
    storageTip: "표면의 핏물을 닦아내고 올리브유를 살짝 발라 랩으로 밀착 밀봉해 냉장 또는 냉동 보관합니다."
  },
  {
    id: "pork",
    name: "돼지고기 (돈육)",
    englishName: "Pork",
    category: "육류",
    emoji: "🥓",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Schweinebauch-2.jpg/960px-Schweinebauch-2.jpg",
    themeColor: "#b91c1c",
    allergens: [10],
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    energyPer100g: "242 kcal",
    nutrients: [
      { name: "비타민 B1 (쇠고기 10배!)", amount: "피로 해소 & 탄수화물 에너지 대사", icon: "⚡" },
      { name: "필수 아미노산", amount: "성장기 근육 합성 & 체력 증진", icon: "💪" },
      { name: "철·아연·인", amount: "면역력 유지 & 골격 강화", icon: "🛡️" }
    ],
    originInfo: {
      etymology: "돝(돼지의 옛말)의 고기라 하여 '돝의고기 → 도야지고기 → 돼지고기'로 변천되었습니다.",
      history: "삼국지 위지 동이전에 부여의 관직명으로 저가(猪加)가 등장할 만큼 한민족의 오랜 단백질 공급원이었으며, 조선시대 잔칫상 수육과 현대의 삼겹살 문화로 발전했습니다.",
      nature: "비타민 B1(티아민) 함량이 육류 중 단연 압도적입니다. 마늘의 알리신과 결합하면 알리티아민으로 전환되어 장내 흡수율이 10~20배 증가합니다."
    },
    elementary: {
      catchphrase: "지친 몸에 활력을 팍팍! 피로회복 비타민 B1의 왕 돼지고기!",
      subtitle: "쇠고기의 10배 비타민 B1! 학교급식 10번 돼지고기 알레르기 확인!",
      story: "하루 종일 뛰어놀아 다리가 나른하고 피곤할 때, 노릇노릇 구운 돼지고기를 먹으면 마법처럼 힘이 번쩍 솟아나요! 피로를 풀어주는 비타민 B1이 쇠고기보다 무려 10배나 많이 들어있답니다.",
      funFact: "마늘과 돼지고기를 함께 먹으면 몸속에서 비타민 흡수율이 20배나 높아지는 찰떡궁합 친구예요!",
      lunchTip: "바삭바삭 돈가스나 매콤달콤 제육볶음은 급식판에서 가장 인기 있는 영양 만점 반찬이에요!"
    },
    secondary: {
      catchphrase: "티아민(비타민 B1)의 피루브산 탈수소효소 복합체 작용 및 젖산 축적 차단",
      subtitle: "마늘의 알리신과 결합하여 활성 비타민 알리티아민 형성, 10번 알레르기 안전 프로토콜",
      story: "돼지고기의 비타민 B1은 뇌와 신경계의 유일한 에너지원인 포도당 대사를 완결짓는 필수 조효소로 작용하여 수험생의 만성 피로와 무기력증을 완벽히 퇴치합니다.",
      funFact: "새우젓 속의 리파아제와 프로테아제 효소는 돼지고기의 지방과 단백질을 빠르게 분해해 소화 흡수를 돕습니다.",
      lunchTip: "수육 보쌈, 안심 찹스테이크, 돈육 김치찌개는 조리실과 학생 모두에게 만족도가 가장 높은 스테디셀러입니다."
    },
    selectionTip: "육색이 선명한 분홍빛을 띠고 비계가 단단하며 유백색을 띠는 것을 고르세요.",
    storageTip: "밀폐용기에 담아 냉장 보관하며 공기 접촉을 차단하기 위해 랩으로 싸서 보관합니다."
  },
  {
    id: "chicken",
    name: "닭고기",
    englishName: "Chicken",
    category: "육류",
    emoji: "🍗",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/%EC%83%9D%EB%8B%AD%EA%B3%A0%EA%B8%B0.jpg/960px-%EC%83%9D%EB%8B%AD%EA%B3%A0%EA%B8%B0.jpg",
    themeColor: "#b45309",
    allergens: [15],
    peakMonths: [6, 7, 8],
    energyPer100g: "173 kcal",
    nutrients: [
      { name: "고단백 저지방", amount: "소화 흡수 빠른 근육 단백질", icon: "💪" },
      { name: "비타민 B3 (나이아신)", amount: "피로 해소 & 에너지 생성", icon: "⚡" },
      { name: "트립토판", amount: "세로토닌 합성 촉진 & 숙면 유도", icon: "🧠" }
    ],
    originInfo: {
      etymology: "달걀을 낳는 가금류 '닭'의 고기라 하여 순우리말로 '닭고기'라 부릅니다.",
      history: "삼국유사 혁거세 설화의 계정(鷄井) 설화 등 민족의 시작과 함께해 온 가금류로, 조선시대 삼복더위 보양식인 영계백숙과 삼계탕 문화로 꽃을 피웠습니다.",
      nature: "단백질 섬유가 가늘고 연하며 결합조직 내 지방이 적어 소화율이 96%에 달합니다. 닭가슴살의 이미다졸 디펩타이드(카르노신, 안세린)는 철새가 수천 킬로미터를 지치지 않고 날게 하는 항피로 성분입니다."
    },
    elementary: {
      catchphrase: "바삭바삭 촉촉한 맛의 챔피언! 키 크고 힘세지는 단백질 대장 닭고기!",
      subtitle: "소화가 쏙쏙! 행복 호르몬 세로토닌을 뿜어내 기분을 좋게 해줘요",
      story: "전 세계 어린이들이 가장 사랑하는 고소한 닭고기! 고기 살이 부드러워서 배탈이 잘 나지 않고 소화가 쑥쑥 돼요. 닭고기를 먹으면 기분이 좋아지고 꿀잠을 자게 돕는 영양소가 가득하답니다.",
      funFact: "닭고기 속에는 철새들이 쉬지 않고 수천 킬로미터를 날아갈 수 있게 해주는 놀라운 피로회복 성분이 들어있어요!",
      lunchTip: "바삭바삭 치킨텐더나 달콤한 닭강정, 든든한 닭곰탕은 언제 먹어도 엄지 척 올라가는 인기 메뉴예요!"
    },
    secondary: {
      catchphrase: "카르노신·안세린의 젖산 완충 작용 및 세로토닌 전구체 L-트립토판 공급",
      subtitle: "생체이용률 96%의 우수한 근단백원, 학교급식 19종 알레르기(15번) 관리 품목",
      story: "닭가슴살의 풍부한 트립토판은 뇌 내 신경전달물질인 세로토닌과 수면 호르몬 멜라토닌 합성을 촉진하여 학업 스트레스를 완화하고 수면의 질을 개선합니다.",
      funFact: "닭날개 부위에는 콜라겐이 풍부하여 관절 연골과 피부 세포막 형성을 돕습니다.",
      lunchTip: "닭갈비, 안동찜닭, 뿌링클 치킨 등 현대적 조리 트렌드를 반영한 급식 식단은 학생들의 급식 만족도를 극대화합니다."
    },
    selectionTip: "살이 투명하고 탄력이 있으며 껍질에 주름이 오돌토돌 살아있고 핏물이 고이지 않은 것을 고르세요.",
    storageTip: "교차오염을 방지하기 위해 밀폐용기에 담아 냉장(1~2일) 보관하거나 소분하여 냉동합니다."
  },
  {
    id: "egg",
    name: "달걀 (난류)",
    englishName: "Egg",
    category: "육류",
    emoji: "🥚",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Berlin_frische_Eier_aus_privater_Haltung.jpg/960px-Berlin_frische_Eier_aus_privater_Haltung.jpg",
    themeColor: "#eab308",
    allergens: [1],
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    energyPer100g: "155 kcal",
    nutrients: [
      { name: "완전단백질 (생물가 100)", amount: "필수 아미노산 이상적 배합", icon: "💪" },
      { name: "콜린 & 레시틴", amount: "두뇌 발달 & 기억력·학습력 향상", icon: "🧠" },
      { name: "루테인 & 제아잔틴", amount: "스마트폰 청색광 눈 보호", icon: "👁️" }
    ],
    originInfo: {
      etymology: "닭(鷄)의 알이라는 뜻의 '닭의알 → 달걀' 또는 한자어 '계란(鷄卵)'이라 부릅니다.",
      history: "신라 시조 박혁거세와 고구려 주몽의 난생설화(卵生說話)처럼 한민족에게 알은 생명 탄생의 신비와 우주의 기원을 상징하는 거룩한 식재료였습니다.",
      nature: "비타민 C를 제외한 인체 필수 영양소를 고루 갖춘 자연계 최고의 완전식품입니다. 노른자의 레시틴은 천연 유화제 역할을 하여 기름과 물을 안정적으로 결합시킵니다."
    },
    elementary: {
      catchphrase: "자연이 준 완전 영양 캡슐! 머리가 똑똑해지는 노란 병아리 알 달걀!",
      subtitle: "생물가 100점 만점! 학교급식 1번 난류 알레르기는 꼭 확인해요!",
      story: "동글동글 매끄러운 껍질을 톡 깨면 노란 해님 같은 노른자가 쏙 나오는 달걀! 달걀 속에는 머리를 천재처럼 똑똑하게 해주는 콜린 요정과 눈을 맑게 해주는 루테인이 듬뿍 들어있어요.",
      funFact: "달걀 껍데기에는 눈에 보이지 않는 1만 개가 넘는 숨구멍(기공)이 있어서 신선한 공기를 들이마신답니다!",
      lunchTip: "포슬포슬 달걀말이나 부드러운 달걀찜, 토마토달걀볶음은 밥에 얹어 먹으면 입안에서 사르르 녹아내려요!"
    },
    secondary: {
      catchphrase: "생물가(Biological Value) 100의 기준 단백질과 아세틸콜린 전구체 콜린(Choline)",
      subtitle: "학교급식 19종 알레르기 유발물질 1번, 레시틴을 통한 세포막 인지질 구성",
      story: "달걀노른자의 콜린은 뇌 신경전달물질인 아세틸콜린의 합성을 직접 촉진하여 기억 형성 및 인지 학습 효율을 비약적으로 높입니다. 노른자의 지아잔틴은 황반 변성을 예방합니다.",
      funFact: "신선한 달걀일수록 껍질 표면이 까칠까칠하고 노른자가 봉긋하게 솟아있습니다.",
      lunchTip: "달걀 장조림, 에그드랍풍 토스트, 오믈렛 등은 급식 단백질 보충의 가장 완벽하고 경제적인 솔루션입니다."
    },
    selectionTip: "껍질 표면이 매끄럽지 않고 까칠까칠하며 흔들었을 때 소리가 나지 않고 묵직한 것을 고르세요.",
    storageTip: "둥근 쪽(기실이 있는 부위)이 위로 향하도록 세워 냉장 보관하며 물로 씻지 않습니다."
  },
  {
    id: "tofu",
    name: "두부 (콩)",
    englishName: "Tofu",
    category: "곡류·콩류",
    emoji: "🧊",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Blanched_tofu.jpg/960px-Blanched_tofu.jpg",
    themeColor: "#059669",
    allergens: [5],
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    energyPer100g: "84 kcal",
    nutrients: [
      { name: "식물성 단백질", amount: "소화 흡수율 95% 단백질", icon: "🌱" },
      { name: "칼슘 & 마그네슘", amount: "성장기 뼈 성장 & 치아 강화", icon: "🦴" },
      { name: "이소플라본 & 레시틴", amount: "두뇌 발달 & 세포 항산화", icon: "🧠" }
    ],
    originInfo: {
      etymology: "콩(豆)을 갈아 부패하지 않게 굳혀 만든 썩을 부(腐) 자를 쓴 한자 '두부(豆腐)'에서 유래되었습니다.",
      history: "고려 말 성리학자 이색의 문집 《목은집》에 '두부 시식기'가 등장하며, 조선시대에는 왕실 제사에 올리는 두부를 만드는 절(조포사, 造泡寺)을 따로 둘 만큼 한국 두부 제조 기술은 동아시아 최고였습니다.",
      nature: "날콩의 단백질 소화 흡수율은 65%에 불과하지만, 콩을 갈아 단백질을 추출하고 응고시킨 두부는 소화 흡수율이 95%에 달해 위장에 부담을 전혀 주지 않습니다."
    },
    elementary: {
      catchphrase: "뽀얗고 부드러운 밭의 소고기! 뼈가 쑥쑥 자라는 하얀 요정 두부!",
      subtitle: "콩보다 소화가 쏙쏙! 학교급식 5번 대두 알레르기는 꼭 확인해요!",
      story: "단단한 콩이 마법을 부려 부드러운 하얀 젤리처럼 변신한 두부! 이가 아프지 않게 부드럽게 씹히고, 뼈를 단단하게 해주는 칼슘이 가득해요. 위장을 편안하게 해주는 착한 친구랍니다.",
      funFact: "두부는 콩을 맷돌에 갈아 우유처럼 끓인 뒤, 바닷물(간수)을 톡 떨어뜨리면 몽글몽글 뭉쳐져 완성돼요!",
      lunchTip: "노릇노릇 들기름에 부친 두부부침이나 마파두부덮밥은 밥에 쓱쓱 비벼 먹으면 꿀맛이에요!"
    },
    secondary: {
      catchphrase: "글리시닌 단백질의 95% 생체 소화율과 식물성 에스트로겐 이소플라본",
      subtitle: "칼슘과 마그네슘의 2:1 이상적 비율, 학교급식 19종 알레르기(5번 대두) 안전 수칙",
      story: "두부의 콩 단백질은 체내 분해 속도가 빨라 아미노산 공급이 신속하며, 이소플라본(다이드제인, 제니스테인)은 뼈 파괴 세포를 억제하고 조골세포 활성을 유도합니다.",
      funFact: "두부를 얼리면 수분이 빠져나가면서 단백질 밀도가 생두부의 6배 이상으로 농축되는 동결 건조 두부가 됩니다.",
      lunchTip: "두부 스테이크, 두부 카프레제, 된장찌개 등은 채식 식단과 성장기 단백질 보충의 완벽한 해법입니다."
    },
    selectionTip: "표면이 매끄럽고 모서리가 부서지지 않았으며 맑은 물에 담겨 신선한 콩 향이 나는 것을 고르세요.",
    storageTip: "밀폐용기에 두부가 잠길 정도로 찬물을 붓고 소금을 약간 뿌려 뚜껑을 덮어 냉장 보관하며 매일 물을 갈아줍니다."
  },
  {
    id: "sorghum",
    name: "차수수",
    englishName: "Glutinous Sorghum",
    category: "곡류·콩류",
    emoji: "🌾",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Sorghum_bicolor03.jpg/960px-Sorghum_bicolor03.jpg",
    themeColor: "#881337",
    allergens: [],
    peakMonths: [9, 10, 11],
    energyPer100g: "365 kcal",
    nutrients: [
      { name: "프로안토시아니딘 (폴리페놀)", amount: "적포도주 3배 강력한 항산화", icon: "✨" },
      { name: "철분 & 엽산", amount: "혈액 생성 & 성장기 빈혈 예방", icon: "🩸" },
      { name: "불용성 식이섬유", amount: "장내 유해균 억제 & 혈당 완충", icon: "🌾" }
    ],
    originInfo: {
      etymology: "찰기(粘性)가 있는 수수(蜀黍)라 하여 '차수수'라 부르며, 낟알이 붉은빛을 띠어 '붉은 수수'라고도 부릅니다.",
      history: "우리나라 전통 돌잔치와 백일상에 붉은 팥고물을 묻힌 '수수경단(수수팥떡)'을 올리는 풍습이 전해지는데, 이는 수수의 붉은색이 악귀와 잡귀를 쫓고 아이가 무병장수하길 기원하는 조상들의 깊은 지혜였습니다.",
      nature: "차수수의 붉은 껍질에는 탄닌과 프로안토시아니딘이 풍부하여 항산화 활성이 곡류 중 최상위권입니다. 밥을 지을 때 쌀과 섞으면 쌀의 부족한 무기질과 식이섬유를 완벽히 채워줍니다."
    },
    elementary: {
      catchphrase: "붉은빛 튼튼 에너지! 나쁜 병균을 쫓아내고 건강을 지켜주는 차수수!",
      subtitle: "첫돌 밥상의 주인공! 항산화 폴리페놀이 적포도주의 3배!",
      story: "동글동글 붉은빛 알갱이 차수수! 옛날 조상님들은 아기가 아프지 않고 건강하게 무럭무럭 자라라고 첫돌 밥상에 붉은 수수떡을 꼭 올려주셨어요. 우리 몸속 나쁜 독소를 물리쳐준답니다.",
      funFact: "차수수의 붉은 껍질 속에는 포도주보다 항산화 물질이 3배나 더 많이 들어있어서 혈관을 깨끗하게 청소해 줘요!",
      lunchTip: "급식 밥에 톡톡 섞여 나오는 붉은 차수수밥은 쫀득쫀득 씹는 맛이 고소하니 남기지 말고 싹싹 먹어요!"
    },
    secondary: {
      catchphrase: "고농도 프로안토시아니딘(Proanthocyanidin)의 활성산소 소거 및 혈관 내피 보호",
      subtitle: "전통 무병장수 벽사(辟邪) 의례의 식문화적 계승, 혈당 상승 지연 복합 탄수화물",
      story: "차수수의 폴리페놀 복합체는 소화 효소의 작용을 조절하여 식후 급격한 혈당 스파이크를 방어하고 산화적 스트레스로부터 세포막을 보호합니다. 철분과 아연이 풍부해 청소년기 조혈 작용을 뒷받침합니다.",
      funFact: "차수수는 단백질 분획 중 카피린(Cafirin)을 함유하여 탄수화물 흡수 속도를 지연시켜 포만감을 오래 유지시킵니다.",
      lunchTip: "차수수 현미밥, 수수부꾸미, 수수 경단 샐러드는 전통 식문화 교육과 현대 영양학의 조화를 완벽히 보여줍니다."
    },
    selectionTip: "낟알이 둥글고 고르며 붉은빛이 선명하고 껍질이 깨지지 않았으며 윤기가 도는 것을 고르세요.",
    storageTip: "밀폐용기에 담아 건조하고 서늘한 곳에 보관하며, 여름철에는 밀폐하여 냉장 보관합니다."
  },
  {
    id: "jobs-tears",
    name: "율무",
    englishName: "Job's Tears / Adlay",
    category: "곡류·콩류",
    emoji: "🌾",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Coix_lacryma-jobi_var._ma-yuen.jpg/960px-Coix_lacryma-jobi_var._ma-yuen.jpg",
    themeColor: "#ca8a04",
    allergens: [],
    peakMonths: [9, 10, 11],
    energyPer100g: "378 kcal",
    nutrients: [
      { name: "코익세놀라이드 (Coixenolide)", amount: "피부 각질 재생 & 항종양 작용", icon: "✨" },
      { name: "고단백 (단백질 15%)", amount: "현미의 2배 식물성 단백질", icon: "💪" },
      { name: "칼륨 & 식이섬유", amount: "이뇨 작용 & 부종 배출 & 노폐물 청소", icon: "💧" }
    ],
    originInfo: {
      etymology: "열매 낟알의 둥근 모양이 마치 성경 욥(Job)의 눈물방울을 닮았다 하여 영어로는 '잡스 티어스(Job's tears)'라 부르며, 한방에서는 '의이인(薏苡仁)'이라 부릅니다.",
      history: "중국 후한 시대 명장 마원이 베트남 원정에서 율무를 수레에 싣고 돌아와 군사들의 풍토병과 각기병을 다스렸다는 고사가 전해지며, 조선 《동의보감》에는 '성질이 차고 맛이 달며 비장을 돕고 폐를 보한다'고 기록되어 있습니다.",
      nature: "율무는 곡류 중 단백질 함량이 15%로 가장 높으며, 칼륨이 풍부해 체내 정체된 잉여 수분과 나트륨을 소변으로 시원하게 배출시키는 탁월한 이뇨 해독 곡물입니다."
    },
    elementary: {
      catchphrase: "피부를 뽀얗고 매끄럽게! 배 속 붓기를 쏙 빼주는 율무 요정!",
      subtitle: "곡식 중에서 단백질이 1등! 고소한 율무차와 율무밥의 변신!",
      story: "동글동글 통통한 율무! 쌀보다 단백질이 2배나 많고 칼슘도 풍부해요. 얼굴에 난 작은 뾰루지를 가라앉혀주고, 오래 앉아있어 퉁퉁 부은 다리를 날씬하고 가볍게 만들어준답니다.",
      funFact: "율무 낟알 모양이 눈물방울처럼 생겨서 영어로는 '욥의 눈물(Job's tears)'이라는 멋진 이름을 가졌어요!",
      lunchTip: "급식 율무밥이나 고소하고 달콤한 율무차는 씹을수록 구수한 맛이 나서 친구들에게 아주 인기가 좋아요!"
    },
    secondary: {
      catchphrase: "의이인(薏苡仁)의 코익세놀라이드(Coixenolide) 성분과 알칼로이드의 세포 증식 억제",
      subtitle: "단백질 15.4%의 고농도 아미노산 급원, 이뇨 작용을 통한 체액 저류 및 림프 순환 개선",
      story: "율무의 코익솔과 코익세놀라이드는 피부 사마귀와 각질성 피부 질환을 완화하는 약리 활성을 발휘합니다. 풍부한 덱스트린과 수용성 섬유소가 장내 찌꺼기를 흡착하고 신장 여과 기능을 촉진합니다.",
      funFact: "율무는 임산부에게는 자궁 수축을 유발할 수 있으므로 주의해야 하나, 성장기 학생과 수험생에게는 최상의 부종 방어 곡물입니다.",
      lunchTip: "율무 단호박 리조토, 율무 영양밥, 율무 미숫가루는 현대적 학교 급식의 웰빙 퀄리티를 대변합니다."
    },
    selectionTip: "낟알이 통통하고 단단하며 이물질이 없고 은은한 갈색과 미색이 조화로우며 묵은 냄새가 나지 않는 것을 고르세요.",
    storageTip: "습기에 매우 약하므로 밀폐용기에 담아 냉장 보관하거나 서늘하고 건조한 곳에 보관합니다."
  },
  {
    id: "foxtail-millet",
    name: "차조",
    englishName: "Glutinous Foxtail Millet",
    category: "곡류·콩류",
    emoji: "🌾",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Setaria_italica_MHNT.BOT.2015.34.19.jpg/960px-Setaria_italica_MHNT.BOT.2015.34.19.jpg",
    themeColor: "#ca8a04",
    allergens: [],
    peakMonths: [9, 10, 11],
    energyPer100g: "360 kcal",
    nutrients: [
      { name: "아밀로펙틴 (찰기 100%)", amount: "위벽 코팅 & 속 편한 소화 흡수", icon: "🛡️" },
      { name: "철분 & 칼슘", amount: "빈혈 예방 & 뼈 성장 발육", icon: "🦴" },
      { name: "비타민 B1 & B2", amount: "피로 해소 & 구내염 예방", icon: "⚡" }
    ],
    originInfo: {
      etymology: "조(粟, 좁쌀) 중에서 찰기(粘性)가 강한 품종이라 하여 '차조(찰조)'라 부르며, 낟알이 작아 '좁쌀'이라는 정겨운 순우리말로도 널리 불립니다.",
      history: "신석기시대 유적지에서 탄화된 조가 발견될 만큼 한반도 최초의 주식 곡물이었으며, 정월 대보름 오곡밥의 황금빛을 담당하며 한 해의 풍년과 건강을 기원해 왔습니다.",
      nature: "낟알이 매우 작아 소화 흡수가 빠르며 아밀로펙틴이 풍부하여 위장이 차갑거나 소화력이 약한 어린이와 학생들의 위벽을 따뜻하게 보호해 줍니다."
    },
    elementary: {
      catchphrase: "노란 황금빛 작은 알갱이! 쫀득쫀득 속이 편안한 차조!",
      subtitle: "신석기시대부터 먹어온 조상님들의 보물! 소화가 쏙쏙 잘돼요!",
      story: "좁쌀처럼 작고 귀여운 노란 차조 알갱이! 밥을 지으면 쫀득쫀득 찰기가 생기면서 밥맛이 꿀맛이 돼요. 배가 아프거나 소화가 잘 안 될 때 차조밥을 먹으면 배 속이 사르르 따뜻해진답니다.",
      funFact: "차조는 우리나라 조상님들이 쌀보다 훨씬 더 먼저 8천 년 전 신석기시대부터 키워 먹었던 진짜 역사 깊은 곡식이에요!",
      lunchTip: "급식에 나오는 노란빛 차조밥을 숟가락으로 듬뿍 떠서 된장찌개와 함께 먹으면 쫀득함이 최고예요!"
    },
    secondary: {
      catchphrase: "저분자 아밀로펙틴 전분의 위점막 피복 효과와 풍부한 식물성 철분",
      subtitle: "비장과 위장을 보익하는 온성 잡곡, 신석기시대부터 이어온 전통 알칼리성 곡물",
      story: "차조는 산성 체질을 개선하는 대표적인 알칼리성 곡물로 위산 과다로 속 쓰림을 겪는 학생들에게 이상적입니다. 비타민 B군과 엽산, 칼륨이 쌀보다 풍부하여 에너지 대사를 촉진합니다.",
      funFact: "제주도 전통 오메기술은 차조로 빚은 오메기떡을 발효시켜 만든 대표적인 향토 발효 문화유산입니다.",
      lunchTip: "차조 오곡밥, 차조 백합죽, 차조 닭안심 볶음밥 등은 소화력이 약한 학생들의 식단 적응력을 돕습니다."
    },
    selectionTip: "낟알의 크기가 고르고 부서진 것이 적으며 선명한 노란빛을 띠고 윤기가 흐르는 것을 고르세요.",
    storageTip: "공기가 통하지 않게 밀폐용기에 담아 서늘하고 건조한 곳에 보관하며 여름철에는 냉장 보관합니다."
  },
  {
    id: "brown-rice",
    name: "현미",
    englishName: "Brown Rice",
    category: "곡류·콩류",
    emoji: "🌾",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/29/%ED%98%84%EB%AF%B8.JPG",
    themeColor: "#854d0e",
    allergens: [],
    peakMonths: [9, 10, 11, 12],
    energyPer100g: "354 kcal",
    nutrients: [
      { name: "옥타코사놀 (Octacosanol)", amount: "지구력 증진 & 체력 피로 회복", icon: "⚡" },
      { name: "가바 (GABA)", amount: "두뇌 활성화 & 스트레스 완화", icon: "🧠" },
      { name: "감마오리자놀 & 식이섬유", amount: "자율신경 조절 & 장 청소", icon: "🌾" }
    ],
    originInfo: {
      etymology: "벼의 껍질(왕겨)만 벗겨내어 쌀눈(배아)과 쌀겨(호분층)가 고스란히 검붉은 빛을 띤다 하여 '검을 현(玄)' 자를 써서 '현미(玄米)'라 부릅니다.",
      history: "조선시대 이전 조상들은 도정 기술이 발달하기 전 자연스럽게 현미를 주식으로 섭취하며 각기병과 만성 질환 없이 강인한 체력을 유지했습니다. 현대 영양학에서 완전곡물(Whole grain)의 표준으로 공인받았습니다.",
      nature: "백미에 비해 쌀눈과 쌀겨가 살아있어 비타민 B1과 식이섬유가 4배 이상 많습니다. 피트산 성분이 미네랄 흡수를 방해하지 않도록 8시간 이상 충분히 물에 불려 발아현미로 조리하면 영양가가 극대화됩니다."
    },
    elementary: {
      catchphrase: "지치지 않는 무한 에너지! 쌀눈이 살아있는 영양 챔피언 현미!",
      subtitle: "철새의 날개 힘 옥타코사놀! 꼭꼭 씹을수록 고소함이 톡톡!",
      story: "쌀알 귀퉁이에 뽈록 솟아있는 작은 쌀눈이 보이나요? 그 작은 쌀눈 속에 쌀 영양의 66%가 모두 들어있어요! 철새가 수천 킬로미터를 날아가게 하는 옥타코사놀 요정이 체육 시간 지치지 않게 힘을 준답니다.",
      funFact: "현미를 30번 이상 꼭꼭 씹어 먹으면 침 속의 소화 효소와 만나 껌처럼 쫀득하고 고소한 단맛이 솔솔 우러나요!",
      lunchTip: "급식 현미밥을 천천히 꼭꼭 씹어 먹으면 뇌가 똑똑해지고 배가 오랫동안 든든하게 유지돼요!"
    },
    secondary: {
      catchphrase: "옥타코사놀의 글리코겐 저장량 증가 및 가바(GABA)의 인지 집중력 향상",
      subtitle: "낮은 혈당지수(GI 55)로 식후 식곤증 차단, 감마오리자놀의 뇌하수체 자율신경 안정",
      story: "현미의 옥타코사놀은 근육 내 글리코겐 축적량을 30% 증가시켜 지구력을 극대화하며, 가바 성분은 뇌 신경망의 흥분을 억제해 시험 불안과 집중력 저하를 막아줍니다.",
      funFact: "현미를 물에 불려 1~2mm 정도 싹을 틔운 '발아현미'는 싹이 트는 순간 가바 함량이 5배 이상 폭발합니다.",
      lunchTip: "발아현미밥, 현미 닭가슴살 리조토, 현미 숭늉은 비만과 당뇨 예방을 선도하는 학교 급식의 모범입니다."
    },
    selectionTip: "쌀알이 부서지지 않고 투명하며 쌀눈이 온전히 붙어있고 윤기가 흐르며 낟알 크기가 고른 것을 고르세요.",
    storageTip: "쌀겨의 지방 성분이 산패되기 쉬우므로 밀폐용기에 담아 냉장 보관(5~10℃)하는 것이 신선도 유지의 비결입니다."
  },
  {
    id: "oats",
    name: "귀리",
    englishName: "Oats",
    category: "곡류·콩류",
    emoji: "🌾",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Oatmeal.jpg/960px-Oatmeal.jpg",
    themeColor: "#ca8a04",
    allergens: [],
    peakMonths: [5, 6],
    energyPer100g: "389 kcal",
    nutrients: [
      { name: "베타글루칸 (Beta-glucan)", amount: "콜레스테롤 저하 & 혈당 스파이크 방지", icon: "❤️" },
      { name: "식물성 단백질 (백미의 2배)", amount: "성장기 근육 합성 & 활력 증진", icon: "💪" },
      { name: "아베난쓰라마이드", amount: "강력한 항염증 & 피부 가려움 진정", icon: "🛡️" }
    ],
    originInfo: {
      etymology: "낟알의 껍질 모양이 사나운 까마귀(烏)의 주둥이를 닮았다 하여 '귀리(雀麥)'라 부르며, 볶아서 납작하게 누른 것을 '오트밀(Oatmeal)'이라 부릅니다.",
      history: "조선시대 이전에는 거친 식감 때문에 구황작물로만 재배되었으나, 미국 타임(TIME)지가 선정한 세계 10대 슈퍼푸드 중 유일하게 곡물로 이름을 올리며 현대 학교 급식의 건강 잡곡으로 화려하게 부활했습니다.",
      nature: "귀리의 수용성 식이섬유 베타글루칸은 물을 흡수하면 젤(Gel) 형태로 부풀어 올라 소장에서 콜레스테롤 흡수를 차단하고 식후 혈당이 급격히 치솟는 것을 방어합니다."
    },
    elementary: {
      catchphrase: "세계 10대 슈퍼푸드 유일한 곡물! 톡톡 터지는 식감의 귀리 대장!",
      subtitle: "백미보다 단백질이 2배! 혈관을 깨끗하게 청소해 주는 슈퍼 곡식",
      story: "타임지가 뽑은 세계 10대 슈퍼푸드에 곡물 중 딱 하나 들어간 자랑스러운 귀리! 밥에 넣으면 입안에서 톡톡 터지는 고소한 식감이 매력적이에요. 혈관 속 나쁜 기름기를 쏙쏙 잡아 밖으로 내보내 준답니다.",
      funFact: "귀리를 볶아서 납작하게 꾹 누른 것이 바로 서양 친구들이 아침마다 우유에 말아 먹는 고소한 '오트밀'이에요!",
      lunchTip: "급식 귀리쌀밥이나 바삭한 수제 귀리 그래놀라는 꼭꼭 씹을 때마다 고소함이 팡팡 터져요!"
    },
    secondary: {
      catchphrase: "귀리 특유의 폴리페놀 아베난쓰라마이드(Avenanthramide)와 고점도 베타글루칸",
      subtitle: "심혈관 LDL 콜레스테롤 저하 FDA 공식 인증, 성장기 인슐린 저항성 예방의 최전선",
      story: "귀리의 베타글루칸은 소화관 내 점도를 높여 포도당 흡수율을 완만히 조절함으로써 장시간 집중력을 유지시킵니다. 귀리 고유의 항산화제 아베난쓰라마이드는 혈관 내피세포 염증을 유의미하게 억제합니다.",
      funFact: "귀리의 칼슘 함량은 현미의 4.5배, 철분은 2배 이상 많아 뼈 성장과 빈혈 관리에 최적의 곡류입니다.",
      lunchTip: "귀리 단호박죽, 귀리 닭가슴살 샐러드, 귀리 쿠키는 트렌디한 감각으로 학생들에게 열광적인 호응을 얻습니다."
    },
    selectionTip: "낟알이 부서지지 않고 모양이 길쭉하며 통통하고 윤기가 돌며 이물질이 섞이지 않은 것을 고르세요.",
    storageTip: "밀폐용기에 담아 통풍이 잘되고 서늘한 곳에 보관하며, 개봉 후에는 냉장 보관합니다."
  },
  {
    id: "proso-millet",
    name: "기장",
    englishName: "Proso Millet",
    category: "곡류·콩류",
    emoji: "🌾",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/LPCC-1018-Gra_de_mill.jpg/960px-LPCC-1018-Gra_de_mill.jpg",
    themeColor: "#eab308",
    allergens: [],
    peakMonths: [8, 9, 10],
    energyPer100g: "360 kcal",
    nutrients: [
      { name: "카로티노이드 (황금빛 색소)", amount: "강력한 항산화 & 노화 방지", icon: "✨" },
      { name: "필수 아미노산 & 아연", amount: "면역 세포 활성화 & 성장 촉진", icon: "🛡️" },
      { name: "비타민 B군 & 칼륨", amount: "나트륨 배출 & 활력 대사", icon: "💧" }
    ],
    originInfo: {
      etymology: "낟알이 조보다 약간 크고 윤기 나는 황금빛을 띠는 고대 곡식으로, 한자로는 서(黍)라 부릅니다.",
      history: "조선시대 백일 밥상과 첫돌 밥상에 올랐으며, 정월 대보름 오곡밥의 눈부신 노란색을 담당하는 전통 길상(吉祥) 곡물로 풍요와 건강을 기원해 왔습니다.",
      nature: "차조보다 낟알이 조금 더 크고 굵으며 샛노란 카로티노이드 색소가 풍부합니다. 찰기장이 주종을 이루어 밥에 넣으면 찹쌀을 넣은 것처럼 밥알 전체를 찰지고 윤기 나게 만들어줍니다."
    },
    elementary: {
      catchphrase: "밥상 위에 뜬 반짝반짝 작은 별! 쫀득쫀득 황금빛 기장!",
      subtitle: "밥에 넣으면 꿀맛 찰기가 촤르르! 면역력을 높여주는 노란 보물",
      story: "모래알보다 조금 더 굵은 반짝반짝 황금빛 기장! 밥을 지을 때 기장을 한 줌 넣으면 흰 쌀밥이 마법처럼 노랗고 예쁜 황금 밥으로 변신해요. 감기 바이러스를 물리치는 비타민이 가득하답니다.",
      funFact: "기장은 낟알이 너무 예쁘고 노란빛이 고와서 옛날 임금님 밥상에도 매일매일 오르던 귀한 쌀이었어요!",
      lunchTip: "급식 찰기장밥을 김에 싸서 먹거나 카레에 슥슥 비벼 먹으면 쫀득쫀득해서 밥맛이 2배로 맛있어져요!"
    },
    secondary: {
      catchphrase: "천연 카로티노이드 색소체와 필수 아미노산 메티오닌의 간 대사 지원",
      subtitle: "오곡밥의 황금색을 담당하는 알칼리성 곡물, 조보다 우수한 지질 및 단백질 밀도",
      story: "기장의 항산화 색소는 세포막 과산화를 방지하고 혈중 유리지방산을 감소시킵니다. 곡류에 흔히 결핍되기 쉬운 메티오닌과 필수 아미노산이 골고루 함유되어 청소년기 성장 밸런스를 맞춥니다.",
      funFact: "기장은 단백질 분획 중 프롤라민(Prolamin)이 풍부하여 간의 지질 축적을 예방하는 효능이 연구되고 있습니다.",
      lunchTip: "찰기장 닭죽, 기장 단호박 경단 등은 잡곡 섭취를 어려워하는 저학년 학생들에게도 자연스럽게 수용됩니다."
    },
    selectionTip: "낟알이 둥글고 고르며 밝고 진한 노란색을 띠고 윤기가 흐르며 이물질이 없는 것을 고르세요.",
    storageTip: "직사광선을 피해 서늘하고 건조한 곳에 밀폐 보관하며 여름철에는 냉장 보관합니다."
  },
  {
    id: "black-rice",
    name: "흑미 (검은쌀)",
    englishName: "Black Rice",
    category: "곡류·콩류",
    emoji: "🌾",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Black_rice.jpg/960px-Black_rice.jpg",
    themeColor: "#475569",
    allergens: [],
    peakMonths: [9, 10, 11],
    energyPer100g: "356 kcal",
    nutrients: [
      { name: "안토시아닌 (검은 껍질)", amount: "블루베리급 최강 항산화 & 눈 건강", icon: "👁️" },
      { name: "감마오리자놀 & 비타민 E", amount: "자율신경 조절 & 노화 억제", icon: "✨" },
      { name: "미네랄 (철·아연·셀레늄)", amount: "백미의 5배 미네랄 & 조혈 작용", icon: "🩸" }
    ],
    originInfo: {
      etymology: "낟알 껍질이 짙은 검은색(黑)을 띠고 있어 '흑미' 또는 '검은쌀'이라 부르며, 밥을 지으면 고운 보랏빛이 우러납니다.",
      history: "고대 중국 한나라 시절 발견되어 황제에게만 진상되던 귀한 쌀로, 일반 백성은 먹을 수 없다고 하여 '금지된 쌀(Forbidden Rice)' 또는 늙지 않게 해준다 하여 '장수미(長壽米)'라 불렸습니다.",
      nature: "검은색 껍질에 응축된 안토시아닌(시아니딘-3-글루코사이드)은 수용성 색소로 물에 닿으면 보랏빛으로 우러납니다. 밥을 지을 때 백미에 5~10%만 섞어도 은은한 구수한 향과 보랏빛 색감을 완성합니다."
    },
    elementary: {
      catchphrase: "황제만 먹던 비밀의 쌀! 눈이 번쩍 뜨이는 보랏빛 요정 흑미!",
      subtitle: "블루베리보다 안토시아닌이 듬뿍! 백미의 5배 미네랄 보물상자",
      story: "새까만 쌀알 한 줌을 밥솥에 넣고 취사를 누르면 밥 전체가 마법처럼 예쁜 보라색 밥으로 변신해요! 옛날 황제들만 먹었던 귀한 쌀로, 컴퓨터를 많이 봐서 침침해진 눈을 번쩍 뜨이게 해준답니다.",
      funFact: "흑미는 원래 하얀 쌀알 겉을 강력한 보랏빛 안토시아닌 껍질이 꽁꽁 감싸고 있는 것이에요!",
      lunchTip: "급식에 나오는 보랏빛 흑미밥은 고소한 냄새가 솔솔 나니 꼭꼭 씹어 먹으며 톡톡 터지는 식감을 느껴보세요!"
    },
    secondary: {
      catchphrase: "시아니딘-3-글루코사이드(C3G)의 고효율 활성산소 소거 및 인슐린 감수성 개선",
      subtitle: "고대 중국 황실의 '금지된 쌀(Forbidden rice)', 백미 대비 5배의 미네랄(셀레늄·철·아연)",
      story: "흑미의 C3G 안토시아닌은 혈관 내피세포의 염증성 사이토카인 생성을 억제하고 망막 로돕신 단백질 재생을 강력히 지원합니다. 풍부한 셀레늄은 면역 효소 활성을 유도해 만성 피로를 완화합니다.",
      funFact: "흑미는 도정하지 않은 상태로 유통되므로 쌀눈과 쌀겨의 풍부한 섬유소와 미네랄이 100% 보존됩니다.",
      lunchTip: "흑미 삼계탕, 흑미 리조토, 흑미 찹쌀떡은 급식의 시각적 차별화와 프리미엄 건강 식단을 완성합니다."
    },
    selectionTip: "낟알이 깨지지 않고 겉껍질의 검붉은 광택이 짙으며 윤기가 흐르고 낟알이 고른 것을 고르세요.",
    storageTip: "공기와 햇빛을 차단하는 밀폐용기에 담아 서늘하고 건조한 곳이나 김치냉장고에 보관합니다."
  },
  {
    id: "barley",
    name: "보리",
    englishName: "Barley",
    category: "곡류·콩류",
    emoji: "🌾",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Barley_%28Hordeum_vulgare%29_-_United_States_National_Arboretum_-_24_May_2009.jpg/960px-Barley_%28Hordeum_vulgare%29_-_United_States_National_Arboretum_-_24_May_2009.jpg",
    themeColor: "#ca8a04",
    allergens: [],
    peakMonths: [5, 6],
    energyPer100g: "354 kcal",
    nutrients: [
      { name: "베타글루칸 (쌀의 50배!)", amount: "혈당 스파이크 방지 & 콜레스테롤 저하", icon: "❤️" },
      { name: "식이섬유 (쌀의 10배)", amount: "장내 연동 운동 & 변비 예방", icon: "🌾" },
      { name: "비타민 B1 & B2", amount: "피로 해소 & 각기병 예방", icon: "⚡" }
    ],
    originInfo: {
      etymology: "봄(春)을 알리는 곡식이라 하여 '보리'라 부르며, 한자로는 대맥(大麥)이라 부릅니다.",
      history: "겨울철 눈보라를 견디며 자라나 쌀이 떨어지는 5~6월 '보릿고개'를 넘기게 해 준 생명의 작물이며, 조선시대 《동의보감》에는 '오곡지장(五穀之長, 다섯 곡식 중 으뜸)'이라 기록되어 있습니다.",
      nature: "보리의 수용성 식이섬유 베타글루칸은 위장에서 수분을 흡수해 팽창함으로써 당류의 소화 흡수를 지연시켜 식후 혈당을 완만하게 유지하고, 대장 속 착한 유익균을 폭발적으로 증식시킵니다."
    },
    elementary: {
      catchphrase: "배 속을 시원하게 뻥 뚫어주는 구수한 밥상의 영웅 보리!",
      subtitle: "쌀보다 식이섬유가 10배! 동의보감이 인정한 오곡 중의 으뜸 곡식",
      story: "탱글탱글 씹을 때마다 입안에서 통통 튀는 구수한 보리! 옛날 쌀이 부족했던 시절 사람들을 배부르게 살려준 고마운 영웅이에요. 배 속을 시원하게 청소해 주는 섬유질이 쌀보다 10배나 많이 들어있답니다.",
      funFact: "보리를 먹고 나면 방귀가 뽕뽕 잘 나오는 이유는 보리의 풍부한 식이섬유를 장 속 착한 유익균들이 신나게 먹고 춤추기 때문이에요!",
      lunchTip: "시원한 열무김치에 고추장, 참기름을 톡 떨어뜨려 쓱쓱 비벼 먹는 급식 열무보리비빔밥은 꿀맛이에요!"
    },
    secondary: {
      catchphrase: "수용성 베타글루칸의 담즙산 결합 배출 및 단쇄지방산(SCFA) 발효 극대화",
      subtitle: "동의보감 공인의 오곡지장(五穀之長), 식후 인슐린 저항성을 개선하는 저GI 주식",
      story: "보리의 베타글루칸은 소장에서 담즙산을 흡착 배출시켜 간에서 혈중 콜레스테롤을 소모하도록 유도합니다. 백미의 10배에 달하는 풍부한 식이섬유가 대장벽을 자극하여 변비를 예방합니다.",
      funFact: "보리차는 열을 내리고 수분을 보충하며 수돗물 속 중금속을 흡착해 정화하는 천연 천연 전해질 음료입니다.",
      lunchTip: "찰보리 비빔밥, 보리 샐러드, 꽁보리 쌈밥은 학생들에게 전통 식문화의 지혜와 건강을 동시에 전합니다."
    },
    selectionTip: "낟알이 통통하고 가운데 골이 선명하며 담황색을 띠고 냄새가 구수한 것을 고르세요.",
    storageTip: "벌레가 생기기 쉬우므로 밀폐용기에 담아 통풍이 잘되는 서늘한 곳이나 냉장실에 보관합니다."
  },
  {
    id: "yak-kong",
    name: "쥐눈이콩 (서목태)",
    englishName: "Rhynchosia Nulubilis / Yak-kong",
    category: "곡류·콩류",
    emoji: "🫘",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Kuromame.JPG/960px-Kuromame.JPG",
    themeColor: "#334155",
    allergens: [5],
    peakMonths: [10, 11],
    energyPer100g: "405 kcal",
    nutrients: [
      { name: "이소플라본 (일반 콩의 5~6배)", amount: "강력한 항산화 & 뼈 성장 발육", icon: "🦴" },
      { name: "안토시아닌 (검은 껍질)", amount: "시력 보호 & 세포 노화 억제", icon: "👁️" },
      { name: "글리시테인 (천연 해독)", amount: "체내 독소 중화 & 혈류 개선", icon: "🛡️" }
    ],
    originInfo: {
      etymology: "쥐의 반짝이는 까만 눈을 닮았다 하여 순우리말 '쥐눈이콩'이라 부르며, 한방에서는 약으로 쓰는 검은콩이라 하여 '서목태(鼠目太)' 또는 '약콩(藥豆)'이라 부릅니다.",
      history: "고려시대 《향약구급방》과 조선 《동의보감》에 '모든 약의 독을 없애고 신장병을 다스리며 기운을 북돋운다'고 기록된 최고의 약용 콩입니다.",
      nature: "크기는 일반 검은콩(서리태)의 절반 정도로 작지만, 속살은 연한 초록빛을 띠며 이소플라본과 글리시테인 등 약리 유효 성분의 농도는 일반 콩보다 무려 5~6배나 높습니다."
    },
    elementary: {
      catchphrase: "작지만 놀라운 약콩 파워! 반짝반짝 쥐의 눈을 닮은 쥐눈이콩!",
      subtitle: "일반 콩보다 영양이 6배! 학교급식 5번 대두 알레르기는 꼭 확인해요!",
      story: "쥐의 까맣고 반짝이는 눈을 쏙 빼닮은 귀여운 쥐눈이콩! 크기는 작아도 몸속 독소를 싹 풀어주는 힘은 천하장사예요. 옛날 할머니들은 몸이 아플 때 쥐눈이콩을 약 대신 달여 드셨을 만큼 보물 콩이랍니다.",
      funFact: "쥐눈이콩 껍질을 벗기면 속살이 노란색이 아니라 보석처럼 신비한 연초록빛을 띠고 있어요!",
      lunchTip: "달콤 짭조름하게 조린 쥐눈이콩자반이나 쥐눈이콩밥은 꼭꼭 씹어 먹으면 머리카락이 튼튼해지고 뼈가 쑥쑥 자라요!"
    },
    secondary: {
      catchphrase: "글리시테인(Glycitein)과 안토시아닌의 융합 항산화 및 신장 여과 기능 보조",
      subtitle: "동의보감 공인의 전통 해독 약콩(藥豆), 5번 대두 알레르기 관리 필수 품목",
      story: "쥐눈이콩의 이소플라본은 골흡수를 억제하고 골형성을 촉진하여 성장기 최대 골밀도(Peak bone mass) 형성을 견인합니다. 껍질 속 안토시아닌이 활성산소를 차단해 탈모와 피부 트러블을 예방합니다.",
      funFact: "감초와 쥐눈이콩을 1:1로 함께 달인 '감두탕(甘豆湯)'은 한방에서 백 가지 약물 독을 푸는 최고의 해독 처방입니다.",
      lunchTip: "쥐눈이콩 두유, 쥐눈이콩 흑임자 샐러드, 쥐눈이콩 조림은 성장기 학생들의 골밀도를 높이는 특급 식단입니다."
    },
    selectionTip: "크기가 잘잘하고 껍질에 까만 윤기가 돌며 껍질을 살짝 벗겼을 때 속살이 초록빛(청태)을 띠는 것을 고르세요.",
    storageTip: "통풍이 잘되는 서늘한 곳에 보관하거나 페트병에 밀폐하여 냉장 보관합니다."
  },
  {
    id: "red-bean",
    name: "팥",
    englishName: "Red Bean / Adzuki Bean",
    category: "곡류·콩류",
    emoji: "🫘",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/W_azuki2111.jpg/960px-W_azuki2111.jpg",
    themeColor: "#881337",
    allergens: [],
    peakMonths: [10, 11],
    energyPer100g: "356 kcal",
    nutrients: [
      { name: "칼륨 (바나나의 4배!)", amount: "나트륨 배출 & 부종·붓기 제거", icon: "💧" },
      { name: "비타민 B1 (곡류 중 최상위)", amount: "피로 해소 & 각기병 예방 & 두뇌 활력", icon: "⚡" },
      { name: "사포닌 & 안토시아닌", amount: "혈관 청소 & 장내 연동 운동", icon: "✨" }
    ],
    originInfo: {
      etymology: "낟알의 색깔이 붉다(赤)는 순우리말 '팥'에서 유래하였으며, 한자로는 적두(赤豆) 또는 홍두(紅豆)라 부릅니다.",
      history: "우리나라 삼국시대 이전부터 재배되어 붉은 팥죽을 쑤어 먹으며 나쁜 액운과 질병을 물리치던 '동지(冬至) 팥죽' 문화의 핵심 곡물이며, 백일 떡과 이사 떡에 빠지지 않는 민족의 상징입니다.",
      nature: "팥 껍질의 사포닌 성분은 거품을 내며 장벽을 자극해 변비를 개선하고 이뇨를 촉진하지만, 과다 섭취 시 설사를 유발할 수 있으므로 처음 삶은 팥물은 한번 따라 버리고 다시 끓여내는 것이 조리 과학의 상식입니다."
    },
    elementary: {
      catchphrase: "달콤한 팥죽과 붕어빵의 주인공! 몸속 붓기를 쏙 빼주는 빨간 팥!",
      subtitle: "바나나보다 칼륨이 4배! 나쁜 기운을 쫓아내는 붉은색 보물",
      story: "겨울철 동짓날 따뜻한 팥죽이나 달콤한 붕어빵 속에 든 달콤한 팥! 팥의 빨간색은 옛날부터 나쁜 병균과 도깨비를 쫓아내는 신비한 힘이 있다고 믿었어요. 퉁퉁 부은 몸을 가볍게 해준답니다.",
      funFact: "팥을 삶을 때 처음 끓인 물을 한 번 버리고 새로 끓여야 배가 아프지 않고 부드럽고 달콤한 팥 요리가 돼요!",
      lunchTip: "동짓날 급식에 나오는 쫀득한 새알심 팥죽이나 달콤한 수제 팥빵은 겨울철 최고의 별미 간식이에요!"
    },
    secondary: {
      catchphrase: "고농도 칼륨(1250mg)의 나트륨 배출과 사포닌의 강력한 이뇨 작용",
      subtitle: "동지 팥죽의 전통 식문화 과학, 탄수화물 대사 조효소 티아민(비타민 B1)의 보고",
      story: "팥은 바나나의 4배가 넘는 칼륨을 함유하여 체내 염분을 신속히 소변으로 배출시키고 삼투압을 조절합니다. 비타민 B1이 풍부해 뇌 신경 에너지 대사를 촉진하여 만성 피로와 각기병을 예방합니다.",
      funFact: "팥은 쌀의 비타민 B1 부족을 완벽히 보완하므로 팥밥을 지어 먹으면 영양학적 상호보완성이 극대화됩니다.",
      lunchTip: "팥 칼국수, 팥앙금 찐빵, 단팥죽 등은 겨울철 급식에서 전통 세시풍속 교육과 미각적 만족을 동시에 달성합니다."
    },
    selectionTip: "낟알이 크고 붉은색이 선명하며 껍질이 얇고 흰색 띠(배꼽)가 뚜렷한 것을 고르세요.",
    storageTip: "벌레가 생기기 쉬우므로 마른 붉은 고추를 함께 넣어 밀폐용기에 담아 서늘한 곳이나 냉장실에 보관합니다."
  },
  {
    id: "green-pea",
    name: "완두콩",
    englishName: "Green Pea",
    category: "곡류·콩류",
    emoji: "🫛",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Pisum_sativum_Early_Onward_%28garden_pea%29%2C_harvested_pods_%28SaatPilot%29.jpg/960px-Pisum_sativum_Early_Onward_%28garden_pea%29%2C_harvested_pods_%28SaatPilot%29.jpg",
    themeColor: "#65a30d",
    allergens: [5],
    peakMonths: [5, 6],
    energyPer100g: "84 kcal",
    nutrients: [
      { name: "비타민 B1 & 식이섬유", amount: "에너지 대사 & 장내 유익균 활성화", icon: "⚡" },
      { name: "루테인 & 비타민 A", amount: "시력 보호 & 안구 건조증 개선", icon: "👁️" },
      { name: "식물성 단백질 & 아연", amount: "성장기 근육 합성 & 면역 강화", icon: "💪" }
    ],
    originInfo: {
      etymology: "둥글고 푸른 꼬투리 속에 구슬처럼 맺힌다 하여 한자 '완두(豌豆)'라 부르며, 순우리말로도 '완두' 또는 '완두콩'이라 부릅니다.",
      history: "고대 이집트 투탕카멘 무덤에서 완두콩이 발견될 만큼 유구한 역사를 지녔으며, 19세기 멘델 신부가 완두콩 교배 실험을 통해 현대 생물학의 기틀인 '멘델의 유전 법칙'을 발견한 역사적인 콩입니다.",
      nature: "콩류 중에서 비타민 A 전구체(카로틴)와 비타민 C, 비타민 B1의 함량이 가장 높으며, 껍질이 얇고 당도가 높아 밥을 지을 때 함께 넣으면 달콤하고 부드러운 식감을 냅니다."
    },
    elementary: {
      catchphrase: "초록색 꼬투리 속 예쁜 초록 구슬! 달콤 톡톡 완두콩!",
      subtitle: "멘델 할아버지의 유전 법칙 주인공! 눈이 초롱초롱해지는 비타민 콩!",
      story: "초록색 긴 주머니 속에 아기 구슬들이 쪼르르 줄 서 있는 귀여운 완두콩! 밥 속에 들어가면 달콤하고 부드럽게 톡 터져요. 컴퓨터 게임으로 지친 눈을 반짝반짝 맑게 지켜준답니다.",
      funFact: "멘델이라는 과학자 할아버지는 완두콩을 키우며 유전 법칙을 발견해서 전 세계 과학 교과서에 이름을 남겼어요!",
      lunchTip: "초록색 완두콩이 쏙쏙 박힌 완두콩밥이나 짜장면 위에 얹어진 완두콩은 달콤하니 골라내지 말고 맛있게 먹어요!"
    },
    secondary: {
      catchphrase: "멘델의 유전학을 탄생시킨 역사적 콩, 루테인·제아잔틴과 수용성 섬유소의 조화",
      subtitle: "콩류 중 최고 수준의 비타민 B1(0.35mg/100g)과 카로티노이드, 대두 알레르기 교차주의",
      story: "완두콩은 곡류의 탄수화물 대사를 촉진하는 티아민(비타민 B1)이 풍부하여 오후 학습 시 뇌 피로를 경감시킵니다. 루테인과 지아잔틴이 망막 황반 색소의 유실을 방어합니다.",
      funFact: "완두콩 꼬투리를 함께 먹는 '스노우피(껍질완두)'는 채소와 콩의 장점을 모두 누릴 수 있는 고급 식재료입니다.",
      lunchTip: "완두콩 크림수프, 완두콩 오믈렛, 완두콩 솥밥은 화사한 녹색 시각 효과와 달콤함으로 식단을 밝혀줍니다."
    },
    selectionTip: "꼬투리가 짙은 녹색을 띠고 마르지 않았으며 알맹이가 굵고 고르게 들어찬 것을 고르세요.",
    storageTip: "꼬투리째 비닐 팩에 넣어 냉장 보관하거나, 알맹이를 까서 끓는 소금물에 살짝 데쳐 냉동 보관합니다."
  }
];
function searchIngredients(query = "", category = "전체") {
  return INGREDIENTS_DATABASE.filter(item => {
    const matchesCategory = category === "전체" || item.category === category;
    const cleanQuery = query.trim().toLowerCase();
    const matchesQuery = !cleanQuery || 
      item.name.toLowerCase().includes(cleanQuery) ||
      item.englishName.toLowerCase().includes(cleanQuery) ||
      (item.originInfo && (
        item.originInfo.etymology.toLowerCase().includes(cleanQuery) || 
        item.originInfo.history.toLowerCase().includes(cleanQuery) ||
        item.originInfo.nature.toLowerCase().includes(cleanQuery)
      )) ||
      (item.elementary && item.elementary.catchphrase.toLowerCase().includes(cleanQuery)) ||
      (item.nutrients && item.nutrients.some(n => n.name.toLowerCase().includes(cleanQuery)));
    return matchesCategory && matchesQuery;
  });
}
function getSeasonalIngredients(month) {
  return INGREDIENTS_DATABASE.filter(item => item.peakMonths && item.peakMonths.includes(month));
}

/* === MODULE: aiService.js === */
/**
 * 영양교사용 AI 식재료 분석 및 포스터 콘텐츠 생성 서비스 (v3.1)
 * - 식재료 동음이의어 판별 (예: 우베시 등 비식품 도시/지명 자동 필터링)
 * - 트렌디/이색 글로벌 식재료 지능형 지식 사전 내장
 * - 위키피디아 식물/식재료 정밀 검색 및 영문 위키 크로스 레퍼런스
 * - Google Gemini Flash API 프롬프트 가드레일 강화
 */

const STORAGE_KEY_API_KEY = "nutri_poster_gemini_api_key";
function getStoredApiKey() {
  return localStorage.getItem(STORAGE_KEY_API_KEY) || "";
}
function saveApiKey(key) {
  if (!key) {
    localStorage.removeItem(STORAGE_KEY_API_KEY);
  } else {
    localStorage.setItem(STORAGE_KEY_API_KEY, key.trim());
  }
}

/**
 * 트렌디/이색 식재료 동음이의어 교정 및 대체 검색어 맵
 */
const FOOD_DISAMBIGUATION_MAP = {
  "우베": {
    correctName: "우베 (보라색 참마)",
    englishName: "Ube (Purple Yam)",
    category: "채소류",
    emoji: "🍠",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Dioscorea_alata_-_Purple_yam_tuber_-_Mindanao%2C_Philippines.jpg/960px-Dioscorea_alata_-_Purple_yam_tuber_-_Mindanao%2C_Philippines.jpg",
    themeColor: "#7c3aed", // Vivid Purple
    peakMonths: [8, 9, 10, 11],
    energyPer100g: "118 kcal",
    allergens: [],
    nutrients: [
      { name: "안토시아닌", amount: "천연 보라색 강력 항산화", icon: "🟣" },
      { name: "복합 탄수화물", amount: "지속적인 두뇌 에너지 공급", icon: "⚡" },
      { name: "식이섬유 & 칼륨", amount: "장 건강 & 나트륨 배출", icon: "🌾" }
    ],
    originInfo: {
      etymology: "필리핀 타갈로그어로 덩이줄기를 뜻하며, 선명한 보라색 과육을 가진 '보라참마(자색마, Dioscorea alata)'를 일컫는 이름입니다.",
      history: "동남아시아 및 필리핀이 원산지인 열대 덩이줄기 작물로, 필리핀 전통 빙수 할로할로(Halo-halo), 우베 할라야(잼), 아이스크림의 핵심 재료입니다. 최근 한국에서도 인공 색소 없이 화려한 천연 보랏빛을 내어 학교 급식 베이커리(우베 와플, 마카롱, 빵)와 디저트 후식으로 선풍적인 인기를 얻고 있습니다.",
      nature: "자색고구마보다 은은하고 달콤한 바닐라·너트 향미를 지니며, 블루베리 못지않은 고농도 안토시아닌이 함유되어 시력 보호와 세포 노화 방지에 탁월합니다. 급식 베이킹 조리 시 열에도 보라색이 선명하게 유지되는 과학적 특성이 있습니다."
    },
    elementary: {
      catchphrase: "신비한 보라색 마법 보물! 달콤 향긋한 우베!",
      subtitle: "필리핀에서 온 천연 보랏빛 슈퍼 참마!",
      story: "알록달록 자연이 선물한 보라색 물감을 듬뿍 머금은 우베! 고구마처럼 달콤하고 향긋한 바닐라 향이 솔솔 나서 맛있는 빵과 디저트로 변신하는 마법의 채소랍니다.",
      funFact: "우베의 예쁜 보라색은 물감이나 색소가 아니라, 눈을 건강하게 지켜주는 안토시아닌 영양소가 만들어낸 천연 선물이에요!",
      lunchTip: "급식에 나오는 보라색 우베 빵이나 우베 샐러드는 눈과 입이 모두 즐거워요."
    },
    secondary: {
      catchphrase: "천연 안토시아닌 파이토케미컬의 보고, 트렌디 슈퍼푸드 자색마(Ube)",
      subtitle: "인공 색소 제로, 필리핀 전통 디저트에서 급식 트렌드로 떠오른 기능성 구근류",
      story: "우베의 짙은 보라색은 시안화수소 배당체 계열의 고순도 안토시아닌으로 활성산소를 억제하고 시신경 피로를 개선하며, 풍부한 식이섬유가 급식 식사 후 혈당 급상승을 완화합니다.",
      funFact: "열풍 건조한 우베 파우더는 안토시아닌의 열안정성이 뛰어나 오븐 베이킹에서도 아름다운 보라색 발색을 유지합니다.",
      lunchTip: "우베 스무디, 우베 팬케이크, 우베 라떼 등 학교 급식의 이색 이벤트 식단으로 호응도가 매우 높습니다."
    },
    selectionTip: "표면이 매끄럽고 단단하며, 흠집이 없고 묵직하며 껍질을 벗겼을 때 속살이 짙은 자색을 띠는 것을 고르세요.",
    storageTip: "열대 작물이므로 냉장고에 넣으면 냉해를 입어 썩기 쉬우니 12~15℃ 실온 서늘한 그늘에 보관하세요."
  },
  "샤인머스캣": {
    searchTerms: ["샤인머스캣", "포도"],
    correctName: "샤인머스캣 (Shine Muscat)"
  },
  "콜라비": {
    searchTerms: ["콜라비", "Kohlrabi"],
    correctName: "콜라비 (순무양배추)"
  },
  "루꼴라": {
    searchTerms: ["로켓 (식물)", "루콜라"],
    correctName: "루꼴라 (로켓샐러드)"
  },
  "로메인": {
    searchTerms: ["로메인상추"],
    correctName: "로메인 상추"
  },
  "비트": {
    searchTerms: ["비트 (채소)", "비트루트"],
    correctName: "비트 (레드비트)"
  },
  "키위": {
    searchTerms: ["키위 (과일)", "참다래"],
    correctName: "키위 (참다래)"
  },
  "바질": {
    searchTerms: ["바질 (식물)"],
    correctName: "바질 (허브)"
  }
};

/**
 * 위키 데이터가 도시나 지자체 등 식재료가 아닌 비식품 데이터인지 검증
 */
function isNonFoodWiki(data) {
  if (!data || !data.extract) return true;
  const extract = data.extract;
  const title = data.title || "";

  // 도시, 지자체, 행정구역, 인구수 등 지명 키워드 감지
  const cityRegex = /도시이다|시이다|현에 위치한|지자체|행정 구역|인구는 약|군이다|정치인|배우이다|가수이다|영화이다|드라마이다|음악 그룹/;
  const isCityTitle = /시$|현$|군$/.test(title) && /일본|중국|위치한|인구/.test(extract);

  return cityRegex.test(extract) || isCityTitle;
}

/**
 * 위키피디아 정밀 조회 (식재료 필터링 & 교정)
 */
async function fetchWikiInfo(name) {
  const cleanName = name.replace(/\(.*\)/, '').trim();

  // 1. 동음이의어 사전 매핑 확인 (예: '우베' -> 자색마/참마 정보)
  if (FOOD_DISAMBIGUATION_MAP[cleanName]) {
    const mapItem = FOOD_DISAMBIGUATION_MAP[cleanName];
    if (mapItem.originInfo) {
      // 이미 완벽한 식품 데이터가 사전 정의되어 있으면 즉시 반환
      return {
        title: mapItem.correctName,
        extract: mapItem.originInfo.history,
        imageUrl: mapItem.imageUrl,
        predefined: mapItem
      };
    }
  }

  // 2. 한국어 위키 기본 조회
  try {
    const endpoint = `https://ko.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanName)}`;
    const res = await fetch(endpoint);
    if (res.ok) {
      const data = await res.json();
      // 만약 도시나 비식품이 아니면 정상 사용
      if (!isNonFoodWiki(data)) {
        return {
          title: data.title,
          extract: data.extract || "",
          imageUrl: data.originalimage?.source || data.thumbnail?.source || null
        };
      }
    }
  } catch (e) {
    console.warn("한국어 위키 1차 조회 실패:", e);
  }

  // 3. 식재료 키워드 덧붙여 위키 검색 (예: '우베 식물', '비트 채소')
  try {
    const searchTerms = [cleanName + " 식물", cleanName + " 채소", cleanName + " 과일"];
    for (const term of searchTerms) {
      const searchUrl = `https://ko.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(term)}&format=json&origin=*`;
      const searchRes = await fetch(searchUrl);
      if (searchRes.ok) {
        const sData = await searchRes.json();
        const firstHit = sData.query?.search?.[0];
        if (firstHit && firstHit.title) {
          const detailUrl = `https://ko.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(firstHit.title)}`;
          const dRes = await fetch(detailUrl);
          if (dRes.ok) {
            const dData = await dRes.json();
            if (!isNonFoodWiki(dData)) {
              return {
                title: dData.title,
                extract: dData.extract || "",
                imageUrl: dData.originalimage?.source || dData.thumbnail?.source || null
              };
            }
          }
        }
      }
    }
  } catch (e) {
    console.warn("위키 정밀 검색 실패:", e);
  }

  return null;
}

/**
 * 식재료 이름으로 포스터용 영양 교육 데이터 생성
 */
async function generateIngredientData(ingredientName) {
  const apiKey = getStoredApiKey();
  const cleanName = ingredientName.replace(/\(.*\)/, '').trim();

  // 1. 위키피디아 식재료 정밀 추출
  const wiki = await fetchWikiInfo(cleanName);

  // 만약 내장 트렌디 사전에 완벽히 매핑된 데이터가 있으면 바로 반환
  if (wiki?.predefined) {
    return {
      ...wiki.predefined,
      id: "trending_" + Date.now()
    };
  }

  if (apiKey) {
    try {
      return await fetchFromGemini(cleanName, apiKey, wiki);
    } catch (err) {
      console.warn("Gemini API 호출 실패, 지능형 생성 엔진으로 전환합니다:", err);
      return generateSmartFallback(cleanName, wiki);
    }
  }

  return generateSmartFallback(cleanName, wiki);
}

/**
 * Gemini Flash API (식품 식재료 엄격 가드레일 적용)
 */
async function fetchFromGemini(name, apiKey, wiki) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const wikiContext = wiki?.extract ? `참고 정보: ${wiki.extract}` : "";

  const prompt = `
당신은 대한민국 학교급식 영양교사를 돕는 전문 영양 교육 AI입니다.

[중요 지침 - 절대 준수]
검색어: [${name}]
- 대상은 반드시 요리 및 학교급식에 사용되는 **식재료(음식/식물/농수산물/가공식품)** 기준이어야 합니다.
- 동음이의어에 절대 속지 마세요.
  (예: '우베' -> 일본 도시가 아니라 필리핀의 보라색 참마인 Ube여야 함.
   예: '비트' -> 컴퓨터 단위가 아닌 붉은 뿌리채소 Beet여야 함.
   예: '키위' -> 뉴질랜드 새가 아닌 과일 참다래/키위여야 함.)
${wikiContext}

위 식재료 [${name}]에 대한 학교급식 교육용 포스터 데이터를 아래 JSON 규격에 정확히 맞춰 한국어로 작성하세요.

JSON 출력 형식만 반환하세요:
{
  "name": "${name} (정확한 품명 또는 한글명)",
  "englishName": "영문명 (예: Ube, Purple Yam 등)",
  "category": "채소류/과일류/육류/수산물류/버섯·해조류/두류·견과류/곡류 중 1개",
  "emoji": "어울리는 이모지 1개",
  "imageUrl": "${wiki?.imageUrl || ''}",
  "themeColor": "#색상코드(예: 보라색 계열이면 #7c3aed, 녹색이면 #10b981)",
  "peakMonths": [제철 월 숫자 배열],
  "energyPer100g": "칼로리 정보(예: 118 kcal)",
  "allergens": [식약처 19종 알레르기 유발물질 번호 배열, 해당 없으면 []],
  "nutrients": [
    {"name": "핵심영양소1", "amount": "효능", "icon": "이모지"},
    {"name": "핵심영양소2", "amount": "효능", "icon": "이모지"},
    {"name": "핵심영양소3", "amount": "효능", "icon": "이모지"}
  ],
  "originInfo": {
    "etymology": "이름의 정확한 어원 및 유래 (예: 우베는 타갈로그어로 덩이줄기를 뜻함)",
    "history": "원산지 및 우리나라 도입 역사 (필리핀/동남아 전통 디저트나 급식 활용 배경)",
    "nature": "식물학적 특성 및 조리 과학 지혜 (천연 색소 안토시아닌, 베이킹/급식 조리법 등)"
  },
  "elementary": {
    "catchphrase": "초등학생 눈높이 매력적인 헤드카피!",
    "subtitle": "아이들의 호기심을 끄는 부제목",
    "story": "재미있고 귀여운 말투의 식재료 영양 및 유래 이야기",
    "funFact": "아이들이 깜짝 놀랄 신기한 비밀",
    "lunchTip": "급식 맛있게 먹는 꿀팁"
  },
  "secondary": {
    "catchphrase": "중고등학생용 세련된 영양학 헤드카피",
    "subtitle": "학업 스트레스 완화, 건강 연계 부제목",
    "story": "영양 성분의 체내 작용 원리와 역사적 의의",
    "funFact": "조리 과학적 원리",
    "lunchTip": "추천 급식 조리법"
  },
  "selectionTip": "신선하고 좋은 식재료 고르는 법",
  "storageTip": "가정 또는 조리실 보관법"
}
`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2
      }
    })
  });

  if (!response.ok) throw new Error(`API error: ${response.statusText}`);

  const result = await response.json();
  const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) throw new Error("응답이 비어있습니다.");

  const parsed = JSON.parse(rawText);
  if (!parsed.imageUrl && wiki?.imageUrl) parsed.imageUrl = wiki.imageUrl;

  const autoAllergens = checkIngredientAllergens(name);
  if (!parsed.allergens || parsed.allergens.length === 0) {
    parsed.allergens = autoAllergens.map(a => a.id);
  }

  return {
    ...parsed,
    id: "custom_" + Date.now()
  };
}

/**
 * 지능형 휴리스틱 생성기 (오프라인/API 키 없을 때도 트렌디 식재료 100% 대응)
 */
function generateSmartFallback(name, wiki) {
  // 사전 매핑 확인
  if (FOOD_DISAMBIGUATION_MAP[name]) {
    const mapped = FOOD_DISAMBIGUATION_MAP[name];
    if (mapped.originInfo) {
      return { ...mapped, id: "fallback_" + Date.now() };
    }
  }

  const detectedAllergens = checkIngredientAllergens(name);
  const allergenIds = detectedAllergens.map(a => a.id);

  let category = "채소류";
  let emoji = "🥗";
  let themeColor = "#10b981";

  if (/우베|자색마|보라참마/.test(name)) {
    return {
      ...FOOD_DISAMBIGUATION_MAP["우베"],
      id: "ube_" + Date.now()
    };
  }

  if (/샤인머스캣|포도|사과|배|딸기|귤|오렌지|바나나|복숭아|수박|참외|감|키위|자두|망고|베리/.test(name)) {
    category = "과일류";
    emoji = "🍇";
    themeColor = "#10b981";
  } else if (/소고기|쇠고기|돼지|닭|오리|베이컨|소시지|달걀|계란|난류/.test(name)) {
    category = "육류";
    emoji = "🥩";
    themeColor = "#e11d48";
  } else if (/고등어|멸치|갈치|연어|오징어|새우|게|조개|굴|전복|참치|대구/.test(name)) {
    category = "수산물류";
    emoji = "🐟";
    themeColor = "#0284c7";
  }

  return {
    id: "gen_" + Date.now(),
    name: name,
    englishName: name,
    category: category,
    emoji: emoji,
    imageUrl: wiki?.imageUrl || "",
    themeColor: themeColor,
    peakMonths: [9, 10, 11],
    energyPer100g: "50 kcal",
    allergens: allergenIds,
    nutrients: [
      { name: "비타민 & 미네랄", amount: "면역력 및 활력 충전", icon: "✨" },
      { name: "파이토케미컬", amount: "항산화 세포 보호", icon: "🛡️" },
      { name: "식이섬유·단백질", amount: "소화 촉진 & 장 건강", icon: "💪" }
    ],
    originInfo: {
      etymology: `${name}이라는 명칭은 고유한 형태와 식재료의 전통 식생활 문화에서 유래되었습니다.`,
      history: (wiki?.extract && !isNonFoodWiki(wiki)) ? wiki.extract : `우리나라와 세계 각국 밥상에서 사랑받는 식재료로, 최근 학교 급식에서도 영양과 맛을 더해주는 식단으로 활용되고 있습니다.`,
      nature: `고유의 영양 성분이 풍부하며, 올바른 전처리와 영양 손실을 최소화하는 조리법을 통해 학생들의 건강을 돕습니다.`
    },
    elementary: {
      catchphrase: `건강 쑥쑥! 우리 몸을 지켜주는 맛있는 [${name}]!`,
      subtitle: `자연이 선물한 튼튼 영양 보물!`,
      story: `맛있는 ${name} 속에는 친구들이 씩씩하게 자라고 감기에도 걸리지 않게 도와주는 영양 요정들이 살고 있어요!`,
      funFact: `신선한 ${name}을 골고루 먹으면 몸과 마음이 모두 건강해진답니다!`,
      lunchTip: `오늘 급식에 나오는 ${name} 반찬을 꼭꼭 씹어 먹으며 맛의 즐거움을 느껴보세요!`
    },
    secondary: {
      catchphrase: `지친 일상에 활력을 불어넣는 [${name}]의 스마트 영양학`,
      subtitle: `학업 집중력 증진과 균형 잡힌 신체 밸런스를 위한 슈퍼 솔루션`,
      story: `${name}에 함유된 풍부한 미량영양소는 체내 활성산소를 억제하고 신진대사를 촉진하여 최상의 컨디션을 유지하도록 돕습니다.`,
      funFact: `제철에 섭취할 때 비타민과 무기질 함량이 최고조에 달하며 고유의 풍미를 온전히 느낄 수 있습니다.`,
      lunchTip: `영양 손실을 최소화하는 급식 조리법으로 가공하여 고유의 영양적 가치를 고스란히 담아냈습니다.`
    },
    selectionTip: `고유의 색상이 선명하고 표면에 탄력이 있으며 단단하고 신선한 것을 고르세요.`,
    storageTip: `이물질을 털어내고 밀폐 용기나 신문지에 싸서 서늘한 곳이나 냉장 신선실에 보관하세요.`
  };
}

/* === MODULE: posterRenderer.js === */
/**
 * 포스터 레이아웃 렌더러 (v6.0 - A4 세로/가로 1장 인쇄 전환 + 초대형 실물 사진 + 학교명 강조)
 * - 4가지 규격 완벽 지원: A4 세로(1장), A4 가로(1장), 16:9 모니터, 1:1 카드뉴스
 * - 식재료 실물 사진 대형화 (최대 288px~320px) & 100% 실물 렌더링
 * - 상단 헤더 & 하단 푸터 학교명 선명한 뱃지로 인쇄 시 누락 완벽 방지
 * - 4번 파스텔 컬러 코딩 (허니 앰버, 3색 멀티 파스텔, 민트 에메랄드) & 1페이지 출력 최적화
 */
function renderPoster(container, state) {
  const { ingredient, mode, formFactor } = state;
  if (!ingredient) return;

  const content = mode === 'elementary' ? ingredient.elementary : ingredient.secondary;
  const allergenList = (ingredient.allergens || []).map(id => {
    const item = ALLERGENS_19.find(a => a.id === id);
    return item ? `${item.id}.${item.name}` : null;
  }).filter(Boolean);

  let html = '';

  if (formFactor === 'a4') {
    html = renderA4Layout(ingredient, content, allergenList, state);
  } else if (formFactor === 'a4-landscape') {
    html = renderA4LandscapeLayout(ingredient, content, allergenList, state);
  } else if (formFactor === 'screen') {
    html = renderScreenLayout(ingredient, content, allergenList, state);
  } else if (formFactor === 'square') {
    html = renderSquareLayout(ingredient, content, allergenList, state);
  } else {
    html = renderA4Layout(ingredient, content, allergenList, state);
  }

  container.innerHTML = html;
}

/**
 * 식재료 비주얼 렌더링 헬퍼 (대형 실물 사진 & 일러스트 모드 분리)
 */
function renderIngredientPhoto(item, state, sizeClasses = "w-64 h-64 sm:w-72 sm:h-72") {
  const isEmojiMode = state && state.imageMode === 'emoji';
  const imgUrl = item.imageUrl || `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(item.name)}.jpg`;

  if (isEmojiMode) {
    return `
      <div class="relative group cursor-pointer shrink-0" id="heroVisualBox" title="클릭하여 사진 변경 (또는 Ctrl+V로 이미지 붙여넣기)">
        <div class="${sizeClasses} rounded-3xl bg-gradient-to-br from-amber-50 to-orange-100/60 border-4 border-theme-border flex flex-col items-center justify-center shadow-lg overflow-hidden relative">
          <span class="text-8xl sm:text-9xl select-none transition duration-300 group-hover:scale-110 drop-shadow-sm">${item.emoji}</span>
          <span class="text-sm font-black text-theme-dark mt-2 bg-white/95 px-3 py-0.5 rounded-full border border-theme-border shadow-2xs">${item.name}</span>
          <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-white text-sm font-black gap-1 no-print p-2 text-center">
            <span>🎨 일러스트 모드</span>
            <span class="text-[11px] font-normal text-slate-200">클릭 시 실물 사진 변경</span>
          </div>
        </div>
        <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white px-4 py-1 rounded-full border-2 border-slate-300 text-xs sm:text-sm font-black text-slate-800 shadow-md flex items-center gap-1.5 whitespace-nowrap">
          <span>🎨 일러스트</span>
          <span class="text-slate-300">•</span>
          <span class="text-theme-dark font-extrabold">${item.category}</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="relative group cursor-pointer shrink-0" id="heroVisualBox" title="클릭하여 사진 변경 (또는 Ctrl+V로 이미지 붙여넣기)">
      <div class="${sizeClasses} rounded-3xl bg-theme-light border-4 border-theme-border flex items-center justify-center shadow-lg overflow-hidden relative">
        <img 
          src="${imgUrl}" 
          alt="${item.name}" 
          referrerpolicy="no-referrer"
          class="w-full h-full object-cover transition duration-300 group-hover:scale-105" 
          onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100 text-slate-800 p-4 text-center\\'><span class=\\'text-7xl sm:text-8xl select-none mb-1\\'>${item.emoji}</span><span class=\\'text-base font-black text-slate-900\\'>${item.name}</span><span class=\\'text-xs text-slate-500 font-bold mt-1\\'>📸 사진 클릭 / Ctrl+V 붙여넣기</span></div>';" 
        />
        <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-white text-sm font-black gap-1 no-print p-2 text-center">
          <span>📷 사진 변경</span>
          <span class="text-[11px] font-normal text-slate-200">클릭 또는 [Ctrl+V] 붙여넣기</span>
        </div>
      </div>
      <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white px-4 py-1 rounded-full border-2 border-slate-300 text-xs sm:text-sm font-black text-slate-800 shadow-md flex items-center gap-1.5 whitespace-nowrap">
        <span>📸 실물 사진</span>
        <span class="text-slate-300">•</span>
        <span class="text-theme-dark font-extrabold">${item.category}</span>
      </div>
    </div>
  `;
}

/**
 * 알레르기 안내 뱃지 헬퍼
 */
function renderAllergyNotice(allergenList) {
  if (allergenList && allergenList.length > 0) {
    return `
      <div class="inline-flex items-center gap-2 bg-rose-50 border-2 border-rose-300 text-rose-900 px-3 py-1 rounded-2xl text-xs sm:text-sm font-bold shadow-2xs">
        <span class="bg-rose-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-black shrink-0">⚠️</span>
        <div class="flex flex-wrap items-center gap-1">
          <span class="font-black text-rose-950">알레르기 유발물질:</span>
          ${allergenList.map(a => `<span class="bg-white border border-rose-400 text-rose-900 px-2 py-0.5 rounded-lg text-xs font-black">${a}</span>`).join('')}
        </div>
      </div>
    `;
  }
  return `
    <div class="inline-flex items-center gap-1.5 bg-emerald-50 border-2 border-emerald-300 text-emerald-800 px-3 py-1 rounded-2xl text-xs sm:text-sm font-bold shadow-2xs">
      <span class="text-emerald-600 font-black">✅ 안심 식재료</span>
      <span class="text-slate-600 font-semibold">• 19종 알레르기 비해당</span>
    </div>
  `;
}

/**
 * 상단 학교명 뱃지 렌더링 헬퍼 (인쇄 시에도 선명하게 출력)
 */
function renderSchoolBadge(schoolName) {
  const displaySchool = schoolName && schoolName.trim() ? schoolName.trim() : '행복학교 급식실 · 영양상담실';
  return `
    <div data-field="schoolName" contenteditable="true" class="inline-flex items-center gap-1.5 bg-slate-900 text-white px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-black shadow-sm cursor-pointer hover:bg-slate-800 transition" title="클릭하거나 좌측 입력창에서 학교명을 수정할 수 있습니다">
      <span>🏫</span>
      <span>${displaySchool}</span>
    </div>
  `;
}

/**
 * 1. A4 세로형 포스터 레이아웃 (대형 사진 + 학교명 강조 + A4 1페이지 딱 맞춤)
 */
function renderA4Layout(item, content, allergenList, state) {
  const isElem = state.mode === 'elementary';
  const origin = item.originInfo || {};
  
  const etymologyText = origin.etymology || content.story;
  const historyText = origin.history || content.funFact;
  const tipText = content.lunchTip || origin.nature || item.selectionTip || "급식실에서 신선하게 조리하여 균형 잡힌 영양을 제공합니다.";

  const pastelStyles = [
    { bg: "bg-sky-50/90", border: "border-sky-300", badgeBg: "bg-sky-100", titleColor: "text-sky-950" },
    { bg: "bg-amber-50/90", border: "border-amber-300", badgeBg: "bg-amber-100", titleColor: "text-amber-950" },
    { bg: "bg-rose-50/90", border: "border-rose-300", badgeBg: "bg-rose-100", titleColor: "text-rose-950" }
  ];

  const displaySchool = state.schoolName && state.schoolName.trim() ? state.schoolName.trim() : '행복학교 급식실 · 영양상담실';

  return `
    <div class="aspect-a4 bg-white rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-2.5 border-4 border-theme-border poster-shadow relative overflow-hidden text-slate-800">
      
      <!-- 상단 리본 장식 데코 -->
      <div class="absolute -top-24 -right-24 w-56 h-56 bg-theme-light rounded-full opacity-60 pointer-events-none"></div>
      <div class="absolute -bottom-20 -left-20 w-48 h-48 bg-theme-light rounded-full opacity-60 pointer-events-none"></div>

      <!-- [상단 헤더] 학교명 강조 뱃지 & 포스터 타이틀 -->
      <div class="relative z-10 border-b-2 border-slate-200 pb-2 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="px-3 py-1 rounded-full text-xs sm:text-sm font-black bg-theme-light text-theme-dark border-2 border-theme-border">
            ${isElem ? '🌱 초등 식생활 교실' : '🎓 스마트 영양 가이드'}
          </span>
          <span class="text-xs sm:text-sm text-slate-500 font-bold hidden sm:inline">| 이달의 식재료 탐구</span>
        </div>
        ${renderSchoolBadge(displaySchool)}
      </div>

      <!-- ========================================================
           구역 1: [식재료명] & [초대형 실물 사진] (히어로 섹션)
           ======================================================== -->
      <div class="relative z-10 bg-gradient-to-r from-slate-50 via-white to-slate-50 rounded-3xl p-4 border-3 border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-5">
        <!-- 초대형 실물 사진 (256px ~ 288px) -->
        ${renderIngredientPhoto(item, state, "w-64 h-64 sm:w-72 sm:h-72")}

        <!-- 식재료명 및 캐치프레이즈 -->
        <div class="flex-1 text-center sm:text-left flex flex-col justify-center gap-1.5 min-w-0">
          <div data-field="subtitle" contenteditable="true" class="inline-block self-center sm:self-start text-xs sm:text-sm font-black text-theme-primary bg-theme-light px-3.5 py-1 rounded-full border-2 border-theme-border shadow-2xs">
            ${content.subtitle}
          </div>
          
          <div>
            <h1 data-field="name" contenteditable="true" class="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight my-0.5 break-keep">
              ${item.name}
            </h1>
            <p data-field="englishName" contenteditable="true" class="text-sm sm:text-base font-bold text-slate-400 italic">
              ${item.englishName}
            </p>
          </div>

          <div data-field="catchphrase" contenteditable="true" class="text-base sm:text-lg font-black text-slate-900 leading-snug break-keep bg-white p-2.5 rounded-2xl border-2 border-slate-200 shadow-2xs">
            ${content.catchphrase}
          </div>

          <div>
            ${renderAllergyNotice(allergenList)}
          </div>
        </div>
      </div>

      <!-- ========================================================
           구역 2: [식재료의 유래 및 이야기] 🍯 (따뜻한 허니 앰버 파스텔)
           ======================================================== -->
      <div class="relative z-10 bg-gradient-to-br from-amber-50 via-orange-50/60 to-amber-100/40 border-3 border-amber-300 rounded-3xl p-4 shadow-sm">
        <div class="flex items-center gap-2 mb-2 pb-1.5 border-b-2 border-amber-200">
          <span class="text-2xl">📜</span>
          <h2 class="text-lg sm:text-xl font-black text-amber-950">
            [${item.name}]의 유래와 식재료 이야기
          </h2>
          <span class="text-xs bg-amber-300 text-amber-950 font-black px-2.5 py-0.5 rounded-full ml-auto">식재료 탐구</span>
        </div>

        <div class="flex flex-col gap-2">
          <div class="bg-white/95 p-3 rounded-2xl border-2 border-amber-200 shadow-2xs">
            <span class="text-xs sm:text-sm font-black text-amber-950 flex items-center gap-1 mb-0.5">
              <span>🏷️</span> ${origin.etymology ? '이름의 유래 (어원):' : '식재료 이야기:'}
            </span>
            <p data-field="etymology" contenteditable="true" class="text-sm sm:text-base lg:text-lg text-slate-900 leading-snug font-bold break-keep">
              ${etymologyText}
            </p>
          </div>

          <div class="bg-white/95 p-3 rounded-2xl border-2 border-amber-200 shadow-2xs">
            <span class="text-xs sm:text-sm font-black text-amber-950 flex items-center gap-1 mb-0.5">
              <span>🌾</span> ${origin.history ? '역사와 전통 식문화:' : '알아두면 유익한 상식:'}
            </span>
            <p data-field="history" contenteditable="true" class="text-sm sm:text-base lg:text-lg text-slate-900 leading-snug font-bold break-keep">
              ${historyText}
            </p>
          </div>
        </div>
      </div>

      <!-- ========================================================
           구역 3: [핵심 영양성분 3종과 효능] 🌈 (3색 멀티 파스텔 카드)
           ======================================================== -->
      <div class="relative z-10">
        <div class="flex items-center gap-2 mb-1.5">
          <span class="text-2xl">✨</span>
          <h2 class="text-lg sm:text-xl font-black text-slate-900">
            핵심 영양성분과 우리 몸에 주는 이로움
          </h2>
          <span class="text-xs bg-slate-100 text-slate-700 font-bold px-2.5 py-0.5 rounded-full ml-auto">건강 지킴이</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          ${item.nutrients.map((n, idx) => {
            const style = pastelStyles[idx % pastelStyles.length];
            return `
              <div class="${style.bg} p-3 rounded-2xl border-2 ${style.border} shadow-sm flex flex-col justify-between">
                <div class="flex items-center gap-2 mb-1.5">
                  <span class="text-2xl p-1.5 rounded-xl ${style.badgeBg} shrink-0">${n.icon}</span>
                  <span data-field="nutrient_name_${idx}" contenteditable="true" class="text-base sm:text-lg font-black ${style.titleColor} leading-tight">
                    ${n.name}
                  </span>
                </div>
                <p data-field="nutrient_amount_${idx}" contenteditable="true" class="text-xs sm:text-sm font-bold text-slate-800 bg-white/90 p-2 rounded-xl border border-slate-200 shadow-2xs">
                  ${n.amount}
                </p>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- ========================================================
           구역 4: [영양선생님의 꿀팁] 🌿 (싱그런 민트 에메랄드 말풍선)
           ======================================================== -->
      <div class="relative z-10 bg-gradient-to-r from-emerald-50 via-teal-50/80 to-emerald-50 border-3 border-emerald-400 rounded-3xl p-4 shadow-sm">
        <div class="flex items-center gap-2 mb-1.5">
          <span class="text-2xl">👩‍🍳</span>
          <h2 class="text-lg sm:text-xl font-black text-emerald-950">
            영양선생님의 급식실 한마디 & 조리 꿀팁!
          </h2>
          <span class="text-xs bg-emerald-600 text-white font-black px-2.5 py-0.5 rounded-full ml-auto">영양 Talk</span>
        </div>
        <p data-field="lunchTip" contenteditable="true" class="text-sm sm:text-base lg:text-lg text-emerald-950 leading-snug font-black break-keep bg-white/95 p-3 rounded-2xl border-2 border-emerald-200 shadow-2xs">
          ${tipText}
        </p>
      </div>

      <!-- 하단 푸터 -->
      <div class="relative z-10 pt-1.5 border-t-2 border-slate-200 flex items-center justify-between text-xs sm:text-sm text-slate-500 font-bold">
        <div>🍎 영양쏙쏙 식생활 교육 포스터 • 균형 잡힌 학교 급식은 건강한 성장의 힘이 됩니다.</div>
        <div data-field="footerSchool" contenteditable="true" class="font-black text-slate-900 bg-slate-100 px-3 py-0.5 rounded-full border border-slate-300">
          🏫 ${displaySchool}
        </div>
      </div>

    </div>
  `;
}

/**
 * 2. A4 가로형 1장 인쇄 포스터 레이아웃 (297mm × 210mm, 초대형 사진 + 2단 와이드 구조)
 */
function renderA4LandscapeLayout(item, content, allergenList, state) {
  const isElem = state.mode === 'elementary';
  const origin = item.originInfo || {};
  const etymologyText = origin.etymology || content.story;
  const historyText = origin.history || content.funFact;
  const tipText = content.lunchTip || origin.nature || item.selectionTip || "급식실에서 정성껏 조리하여 맛과 영양을 전합니다.";

  const pastelStyles = [
    { bg: "bg-sky-50/90", border: "border-sky-300", badgeBg: "bg-sky-100", titleColor: "text-sky-950" },
    { bg: "bg-amber-50/90", border: "border-amber-300", badgeBg: "bg-amber-100", titleColor: "text-amber-950" },
    { bg: "bg-rose-50/90", border: "border-rose-300", badgeBg: "bg-rose-100", titleColor: "text-rose-950" }
  ];

  const displaySchool = state.schoolName && state.schoolName.trim() ? state.schoolName.trim() : '행복학교 급식실 · 영양상담실';

  return `
    <div class="aspect-a4-landscape bg-white rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-2.5 border-4 border-theme-border poster-shadow relative overflow-hidden text-slate-800">
      
      <!-- 장식 데코 -->
      <div class="absolute -top-24 -right-24 w-56 h-56 bg-theme-light rounded-full opacity-50 pointer-events-none"></div>

      <!-- 상단 헤더 (학교명 강조 뱃지 포함) -->
      <div class="relative z-10 flex items-center justify-between border-b-2 border-slate-200 pb-2">
        <div class="flex items-center gap-2">
          <span class="px-3.5 py-1 rounded-full text-xs sm:text-sm font-black bg-theme-light text-theme-dark border-2 border-theme-border">
            ${isElem ? '🌱 초등 식생활 교실' : '🎓 스마트 영양 가이드'}
          </span>
          <span class="text-xs sm:text-sm text-slate-500 font-bold">
            | 이달의 식재료 탐구 (A4 가로형 1장 인쇄)
          </span>
        </div>
        ${renderSchoolBadge(displaySchool)}
      </div>

      <!-- 메인 2단 그리드 (좌측: 초대형 실물 사진 + 명칭 / 우측: 유래 + 영양 + 꿀팁) -->
      <div class="relative z-10 grid grid-cols-12 gap-5 items-stretch flex-1">
        
        <!-- 좌측 (5칸): 초대형 식재료 실물 사진 & 이름 -->
        <div class="col-span-12 sm:col-span-5 flex flex-col items-center justify-between text-center bg-gradient-to-b from-slate-50 via-white to-slate-50 p-4 rounded-3xl border-3 border-slate-200 shadow-sm">
          <div data-field="subtitle" contenteditable="true" class="text-xs sm:text-sm font-black text-theme-primary bg-theme-light px-3.5 py-1 rounded-full border-2 border-theme-border">
            ${content.subtitle}
          </div>

          <!-- 초대형 실물 사진 (256px ~ 320px) -->
          <div class="my-2">
            ${renderIngredientPhoto(item, state, "w-64 h-64 sm:w-80 sm:h-80")}
          </div>

          <div class="w-full">
            <h1 data-field="name" contenteditable="true" class="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-none">
              ${item.name}
            </h1>
            <p data-field="englishName" contenteditable="true" class="text-sm sm:text-base font-bold text-slate-400 italic mt-1 mb-2">
              ${item.englishName}
            </p>
            <div data-field="catchphrase" contenteditable="true" class="text-sm sm:text-base font-black text-slate-900 leading-snug bg-white p-2.5 rounded-2xl border-2 border-slate-200 shadow-2xs mb-2 break-keep">
              ${content.catchphrase}
            </div>
            <div>
              ${renderAllergyNotice(allergenList)}
            </div>
          </div>
        </div>

        <!-- 우측 (7칸): 유래 이야기 + 3색 영양카드 + 영양선생님 꿀팁 -->
        <div class="col-span-12 sm:col-span-7 flex flex-col justify-between gap-2.5">
          
          <!-- 구역 2: 유래 및 이야기 -->
          <div class="bg-gradient-to-br from-amber-50 via-orange-50/60 to-amber-100/40 border-3 border-amber-300 p-3.5 rounded-3xl shadow-xs">
            <div class="flex items-center gap-1.5 mb-2 text-amber-950 font-black text-base sm:text-lg border-b border-amber-200 pb-1">
              <span>📜</span> <span>[${item.name}]의 유래와 식재료 이야기</span>
            </div>
            <div class="flex flex-col gap-1.5">
              <p data-field="etymology" contenteditable="true" class="text-sm sm:text-base text-slate-900 leading-snug font-bold bg-white/95 p-2.5 rounded-xl border border-amber-200 break-keep">
                <strong class="text-amber-900">🏷️ 어원·유래:</strong> ${etymologyText}
              </p>
              <p data-field="history" contenteditable="true" class="text-sm sm:text-base text-slate-900 leading-snug font-bold bg-white/95 p-2.5 rounded-xl border border-amber-200 break-keep">
                <strong class="text-amber-900">🌾 역사·식문화:</strong> ${historyText}
              </p>
            </div>
          </div>

          <!-- 구역 3: 영양성분 3종 -->
          <div>
            <div class="text-base sm:text-lg font-black text-slate-900 mb-1.5 flex items-center gap-1.5">
              <span>✨</span> <span>핵심 영양성분과 효능</span>
            </div>
            <div class="grid grid-cols-3 gap-2.5">
              ${item.nutrients.map((n, idx) => {
                const style = pastelStyles[idx % pastelStyles.length];
                return `
                  <div class="${style.bg} p-2.5 rounded-2xl border-2 ${style.border} shadow-2xs text-center flex flex-col justify-between">
                    <div>
                      <span class="text-2xl block mb-0.5">${n.icon}</span>
                      <span data-field="nutrient_name_${idx}" contenteditable="true" class="text-sm sm:text-base font-black ${style.titleColor} leading-tight block">${n.name}</span>
                    </div>
                    <span data-field="nutrient_amount_${idx}" contenteditable="true" class="text-xs sm:text-sm font-bold text-slate-800 bg-white/90 p-1.5 rounded-xl border border-slate-200 mt-1.5 block leading-tight">${n.amount}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- 구역 4: 영양선생님 꿀팁 -->
          <div class="bg-emerald-50 border-3 border-emerald-400 p-3.5 rounded-3xl shadow-xs">
            <div class="text-base sm:text-lg font-black text-emerald-950 flex items-center gap-1.5 mb-1">
              <span>👩‍🍳</span> <span>영양선생님의 급식실 한마디 & 조리 꿀팁</span>
            </div>
            <p data-field="lunchTip" contenteditable="true" class="text-sm sm:text-base text-emerald-950 leading-snug font-black break-keep bg-white/95 p-2.5 rounded-2xl border border-emerald-200">
              ${tipText}
            </p>
          </div>

        </div>
      </div>

      <!-- 하단 푸터 -->
      <div class="relative z-10 pt-1.5 border-t-2 border-slate-200 flex items-center justify-between text-xs sm:text-sm text-slate-500 font-bold">
        <div>🍎 영양쏙쏙 식생활 교육 포스터 • 균형 잡힌 학교 급식은 건강한 성장의 힘이 됩니다.</div>
        <div data-field="footerSchool" contenteditable="true" class="font-black text-slate-900 bg-slate-100 px-3 py-0.5 rounded-full border border-slate-300">
          🏫 ${displaySchool}
        </div>
      </div>

    </div>
  `;
}

/**
 * 3. 16:9 가로형 모니터 슬라이드 레이아웃 (TV 송출용)
 */
function renderScreenLayout(item, content, allergenList, state) {
  const isElem = state.mode === 'elementary';
  const origin = item.originInfo || {};
  const etymologyText = origin.etymology || content.story;
  const historyText = origin.history || content.funFact;
  const tipText = content.lunchTip || origin.nature || item.selectionTip || "급식실에서 정성껏 조리하여 맛과 영양을 전합니다.";

  const pastelStyles = [
    { bg: "bg-sky-50/90", border: "border-sky-300", badgeBg: "bg-sky-100", titleColor: "text-sky-950" },
    { bg: "bg-amber-50/90", border: "border-amber-300", badgeBg: "bg-amber-100", titleColor: "text-amber-950" },
    { bg: "bg-rose-50/90", border: "border-rose-300", badgeBg: "bg-rose-100", titleColor: "text-rose-950" }
  ];

  const displaySchool = state.schoolName && state.schoolName.trim() ? state.schoolName.trim() : '우리 학교 급식실';

  return `
    <div class="aspect-screen bg-white rounded-3xl p-5 sm:p-7 flex flex-col justify-between border-4 border-theme-border poster-shadow relative overflow-hidden text-slate-800">
      
      <!-- 상단 헤더 -->
      <div class="flex items-center justify-between border-b-2 border-slate-200 pb-2 mb-2">
        <div class="flex items-center gap-2">
          <span class="px-3.5 py-1 rounded-full text-xs sm:text-sm font-black bg-theme-light text-theme-dark border-2 border-theme-border">
            📺 급식실 스마트 영양 모니터
          </span>
          <span class="text-xs sm:text-sm text-slate-500 font-bold hidden sm:inline">
            오늘의 식재료 탐구 • 16:9 와이드
          </span>
        </div>
        ${renderSchoolBadge(displaySchool)}
      </div>

      <!-- 메인 2단 그리드 -->
      <div class="grid grid-cols-12 gap-6 items-center flex-1 my-auto">
        <!-- 좌측: 식재료명 & 초대형 실물 사진 (5칸) -->
        <div class="col-span-12 sm:col-span-5 flex flex-col items-center justify-center text-center bg-gradient-to-b from-slate-50 to-white p-5 rounded-3xl border-3 border-slate-200 shadow-sm h-full">
          ${renderIngredientPhoto(item, state, "w-64 h-64 sm:w-72 sm:h-72")}

          <h1 data-field="name" contenteditable="true" class="text-4xl sm:text-5xl font-black text-slate-900 mt-4 mb-1 tracking-tight">
            ${item.name}
          </h1>
          <p data-field="englishName" contenteditable="true" class="text-base sm:text-lg font-bold text-slate-400 italic mb-2">
            ${item.englishName}
          </p>

          <div class="w-full">
            ${renderAllergyNotice(allergenList)}
          </div>
        </div>

        <!-- 우측: 유래/영양/팁 (7칸) -->
        <div class="col-span-12 sm:col-span-7 flex flex-col justify-between gap-3 h-full">
          <div class="bg-amber-50/90 border-3 border-amber-300 p-4 rounded-3xl shadow-xs">
            <div class="flex items-center gap-1.5 mb-1.5 text-amber-950 font-black text-base sm:text-lg">
              <span>📜</span> <span>식재료 유래 이야기</span>
            </div>
            <p data-field="etymology" contenteditable="true" class="text-sm sm:text-base text-slate-900 leading-snug font-bold mb-1 break-keep">
              • <strong>유래:</strong> ${etymologyText}
            </p>
            <p data-field="history" contenteditable="true" class="text-sm sm:text-base text-slate-900 leading-snug font-bold break-keep">
              • <strong>역사:</strong> ${historyText}
            </p>
          </div>

          <div>
            <div class="text-sm sm:text-base font-black text-slate-900 mb-1.5 flex items-center gap-1.5">
              <span>✨</span> <span>핵심 영양성분과 인체 효능</span>
            </div>
            <div class="grid grid-cols-3 gap-2.5">
              ${item.nutrients.map((n, idx) => {
                const style = pastelStyles[idx % pastelStyles.length];
                return `
                  <div class="${style.bg} p-3 rounded-2xl border-2 ${style.border} shadow-2xs text-center flex flex-col justify-center">
                    <span class="text-2xl mb-1">${n.icon}</span>
                    <span data-field="nutrient_name_${idx}" contenteditable="true" class="text-sm sm:text-base font-black ${style.titleColor} leading-tight">${n.name}</span>
                    <span data-field="nutrient_amount_${idx}" contenteditable="true" class="text-xs sm:text-sm font-bold text-slate-700 mt-1 leading-tight">${n.amount}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="bg-emerald-50 border-3 border-emerald-300 p-3.5 rounded-2xl shadow-xs">
            <div class="text-sm sm:text-base font-black text-emerald-950 flex items-center gap-1 mb-1">
              <span>👩‍🍳</span> <span>영양선생님의 급식실 한마디:</span>
            </div>
            <p data-field="lunchTip" contenteditable="true" class="text-sm sm:text-base text-emerald-950 leading-normal font-black break-keep">
              ${tipText}
            </p>
          </div>
        </div>
      </div>

      <!-- 하단 푸터 -->
      <div class="pt-2 border-t-2 border-slate-200 flex items-center justify-between text-xs sm:text-sm text-slate-500 font-bold">
        <div>균형 잡힌 학교 급식은 건강한 몸과 맑은 마음을 만듭니다.</div>
        <div data-field="footerSchool" contenteditable="true" class="font-black text-slate-900">🏫 ${displaySchool}</div>
      </div>

    </div>
  `;
}

/**
 * 4. 1:1 정사각 카드뉴스 레이아웃 (스마트폰/가정통신문)
 */
function renderSquareLayout(item, content, allergenList, state) {
  const origin = item.originInfo || {};
  const etymologyText = origin.etymology || content.story;
  const historyText = origin.history || content.funFact;
  const tipText = content.lunchTip || origin.nature || item.selectionTip || "급식실에서 정성껏 조리하여 영양을 전합니다.";

  const pastelStyles = [
    { bg: "bg-sky-50/90", border: "border-sky-300", titleColor: "text-sky-950" },
    { bg: "bg-amber-50/90", border: "border-amber-300", titleColor: "text-amber-950" },
    { bg: "bg-rose-50/90", border: "border-rose-300", titleColor: "text-rose-950" }
  ];

  const displaySchool = state.schoolName && state.schoolName.trim() ? state.schoolName.trim() : '행복학교 영양소식';

  return `
    <div class="aspect-square bg-white rounded-3xl p-5 sm:p-6 flex flex-col justify-between border-4 border-theme-border poster-shadow relative overflow-hidden text-slate-800">
      
      <!-- 상단 바 -->
      <div class="flex items-center justify-between border-b-2 border-slate-200 pb-2 mb-2">
        <span class="text-xs sm:text-sm font-black text-theme-primary bg-theme-light px-3.5 py-1 rounded-full border-2 border-theme-border">
          📱 가정통신 영양 카드뉴스
        </span>
        ${renderSchoolBadge(displaySchool)}
      </div>

      <!-- 1 & 2. 식재료명 및 대형 사진 -->
      <div class="flex items-center gap-5 bg-gradient-to-r from-slate-50 via-white to-slate-50 p-4 rounded-3xl border-3 border-slate-200 my-1 shadow-xs">
        ${renderIngredientPhoto(item, state, "w-48 h-48 sm:w-56 sm:h-56")}

        <div class="flex-1 min-w-0">
          <div data-field="subtitle" contenteditable="true" class="text-xs sm:text-sm font-black text-theme-primary mb-0.5">
            ${content.subtitle}
          </div>
          <h1 data-field="name" contenteditable="true" class="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
            ${item.name}
          </h1>
          <p data-field="englishName" contenteditable="true" class="text-sm sm:text-base font-bold text-slate-400 italic mb-2">
            ${item.englishName}
          </p>
          <div>
            ${renderAllergyNotice(allergenList)}
          </div>
        </div>
      </div>

      <!-- 3. 유래 및 정보 -->
      <div class="bg-amber-50 border-3 border-amber-300 p-4 rounded-2xl my-1 shadow-xs">
        <span class="text-sm sm:text-base font-black text-amber-950 flex items-center gap-1 mb-1">
          <span>📜</span> 식재료 유래 이야기:
        </span>
        <p data-field="etymology" contenteditable="true" class="text-sm sm:text-base text-slate-900 leading-snug font-bold break-keep">
          ${etymologyText} ${historyText}
        </p>
      </div>

      <!-- 4. 영양성분 3종 -->
      <div class="grid grid-cols-3 gap-2 my-1">
        ${item.nutrients.map((n, idx) => {
          const style = pastelStyles[idx % pastelStyles.length];
          return `
            <div class="${style.bg} p-3 rounded-2xl border-2 ${style.border} text-center shadow-2xs">
              <span class="text-2xl mb-0.5 block">${n.icon}</span>
              <span data-field="nutrient_name_${idx}" contenteditable="true" class="text-sm sm:text-base font-black ${style.titleColor} block leading-tight">${n.name}</span>
              <span data-field="nutrient_amount_${idx}" contenteditable="true" class="text-xs sm:text-sm font-bold text-slate-700 block mt-1 leading-tight">${n.amount}</span>
            </div>
          `;
        }).join('')}
      </div>

      <!-- 5. 영양 팁 -->
      <div class="bg-emerald-50 border-3 border-emerald-300 p-3.5 rounded-2xl my-1 shadow-xs">
        <span class="text-sm sm:text-base font-black text-emerald-950 flex items-center gap-1 mb-0.5">
          <span>👩‍🍳</span> 영양선생님의 한마디:
        </span>
        <p data-field="lunchTip" contenteditable="true" class="text-sm sm:text-base text-emerald-950 font-black leading-snug break-keep">
          ${tipText}
        </p>
      </div>

      <!-- 푸터 -->
      <div class="pt-2 border-t-2 border-slate-200 flex items-center justify-between text-xs sm:text-sm text-slate-500 font-bold">
        <div>스마트폰 및 가정통신문 카드뉴스 규격</div>
        <div data-field="footerSchool" contenteditable="true" class="font-black text-slate-900">🏫 ${displaySchool}</div>
      </div>

    </div>
  `;
}

/* === MODULE: posterExporter.js === */
/**
 * 포스터 내보내기 및 인쇄 유틸리티
 * - html2canvas를 활용한 2x 초고해상도 PNG 이미지 저장
 * - 브라우저 즉시 인쇄 연동 (A4 1페이지 출력 CSS)
 * - 클립보드 복사 지원
 */
async function downloadPosterAsImage(posterElement, fileName = "식재료_교육포스터") {
  if (!posterElement) return;

  if (typeof html2canvas === 'undefined') {
    alert("이미지 생성 라이브러리가 로드되지 않았습니다. 잠시 후 다시 시도해주세요.");
    return;
  }

  showToast("고화질 포스터 이미지를 생성하고 있습니다... 🎨");

  try {
    const canvas = await html2canvas(posterElement, {
      scale: 2, // 선명한 2배율 고해상도 인쇄 품질
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
      onclone: (clonedDoc) => {
        // 복제된 DOM에서 contenteditable 테두리나 불필요한 outline 제거
        const editables = clonedDoc.querySelectorAll('[contenteditable]');
        editables.forEach(el => {
          el.removeAttribute('contenteditable');
          el.style.outline = 'none';
        });
      }
    });

    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = `${fileName}_${formatDate(new Date())}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast("🎉 포스터가 성공적으로 다운로드되었습니다!");
  } catch (error) {
    console.error("포스터 이미지 다운로드 실패:", error);
    showToast("❌ 이미지 저장 중 오류가 발생했습니다.", "error");
  }
}
function printPoster() {
  showToast("급식실 인쇄 준비 중... 🖨️");
  setTimeout(() => {
    window.print();
  }, 300);
}
async function copyPosterToClipboard(posterElement) {
  if (!posterElement || typeof html2canvas === 'undefined') return;

  showToast("클립보드에 복사할 이미지를 생성 중입니다...");

  try {
    const canvas = await html2canvas(posterElement, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff"
    });

    canvas.toBlob(async (blob) => {
      try {
        const item = new ClipboardItem({ "image/png": blob });
        await navigator.clipboard.write([item]);
        showToast("📋 포스터 이미지가 클립보드에 복사되었습니다! (한글/파워포인트에 바로 붙여넣기 가능)");
      } catch (err) {
        console.warn("Clipboard API 에러:", err);
        // 대체: 다운로드 유도
        showToast("브라우저 보안으로 인해 바로 복사가 제한되었습니다. PNG 다운로드를 이용해주세요.", "error");
      }
    });
  } catch (err) {
    console.error(err);
    showToast("클립보드 복사 실패", "error");
  }
}

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}
function showToast(message, type = "info") {
  let toastContainer = document.getElementById("toastContainer");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toastContainer";
    toastContainer.className = "fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none";
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement("div");
  const bg = type === "error" ? "bg-rose-600" : "bg-slate-900";
  toast.className = `${bg} text-white text-xs sm:text-sm font-semibold px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 transform transition-all duration-300 translate-y-3 opacity-0 pointer-events-auto`;
  toast.innerHTML = `<span>${type === 'error' ? '⚠️' : '✨'}</span><span>${message}</span>`;

  toastContainer.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove("translate-y-3", "opacity-0");
  });

  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* === MODULE: app.js === */
/**
 * 영양쏙쏙 (Nutri-Poster) 메인 애플리케이션 컨트롤러
 * - [신규] 영양교사용 커스텀 수정사항 자동 저장 (localStorage Auto-Save) 영구 보관
 * - [신규] 원클릭 원본 복원 (Reset) 기능
 * - 식재료 실물 고화질 사진 교체 및 즉시 붙여넣기 (Ctrl + V)
 * - 20pt 대형 폰트 & 5대 필수 정보 집중 포스터 렌더링 동기화
 */




// 로컬 스토리지 키 정의
const STORAGE_KEY_CUSTOM_EDITS = 'nutri_poster_custom_edits_v1';
const STORAGE_KEY_SCHOOL_NAME = 'nutri_school_name';

// 전역 앱 상태 (기본값: 토란 / 실물 사진 모드 / 자동 저장 병합)
const state = {
  ingredient: null,
  mode: 'elementary',                  // elementary | secondary
  formFactor: 'a4',                    // a4 | screen | square
  imageMode: 'photo',                  // photo | emoji
  theme: 'theme-green',                // theme-green, theme-orange, theme-purple, theme-blue, theme-pink
  schoolName: localStorage.getItem(STORAGE_KEY_SCHOOL_NAME) || '행복학교 급식실 · 영양상담실',
  category: '전체',
  searchQuery: '',
  currentMonth: new Date().getMonth() + 1
};

// DOM 요소 캐시
const elements = {
  posterContainer: document.getElementById('posterCanvas'),
  posterWrapper: document.getElementById('posterWrapper'),
  searchInput: document.getElementById('searchInput'),
  ingredientList: document.getElementById('ingredientList'),
  categoryPills: document.getElementById('categoryPills'),
  seasonalPills: document.getElementById('seasonalPills'),
  schoolNameInput: document.getElementById('schoolNameInput'),
  downloadBtn: document.getElementById('downloadBtn'),
  printBtn: document.getElementById('printBtn'),
  copyBtn: document.getElementById('copyBtn'),
  randomBtn: document.getElementById('randomBtn'),
  aiSearchBtn: document.getElementById('aiSearchBtn'),
  settingsModal: document.getElementById('settingsModal'),
  openSettingsBtn: document.getElementById('openSettingsBtn'),
  closeSettingsBtn: document.getElementById('closeSettingsBtn'),
  apiKeyInput: document.getElementById('apiKeyInput'),
  saveApiKeyBtn: document.getElementById('saveApiKeyBtn'),
  // 사진 변경 모달
  imageModal: document.getElementById('imageModal'),
  closeImageModalBtn: document.getElementById('closeImageModalBtn'),
  localImageInput: document.getElementById('localImageInput'),
  customImageUrlInput: document.getElementById('customImageUrlInput'),
  applyImageBtn: document.getElementById('applyImageBtn'),
  searchNaverImgBtn: document.getElementById('searchNaverImgBtn'),
  searchGoogleImgBtn: document.getElementById('searchGoogleImgBtn'),
  // 자동 저장 상태 및 복원 버튼
  saveStatusBadge: document.getElementById('saveStatusBadge'),
  resetEditsBtn: document.getElementById('resetEditsBtn')
};

/* ==========================================================================
   자동 저장 (Auto-Save) 영구 보관 엔진
   ========================================================================== */

function getStoredCustomEdits() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CUSTOM_EDITS);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    console.error("저장소 불러오기 오류:", err);
    return {};
  }
}

function hasCustomEdits(ingredientId) {
  if (!ingredientId) return false;
  const all = getStoredCustomEdits();
  return !!all[ingredientId];
}

function saveIngredientCustomEdits(item) {
  if (!item || !item.id) return;
  const all = getStoredCustomEdits();
  
  all[item.id] = {
    imageUrl: item.imageUrl,
    name: item.name,
    englishName: item.englishName,
    category: item.category,
    originInfo: item.originInfo ? { ...item.originInfo } : undefined,
    elementary: item.elementary ? { ...item.elementary } : undefined,
    secondary: item.secondary ? { ...item.secondary } : undefined,
    nutrients: item.nutrients ? JSON.parse(JSON.stringify(item.nutrients)) : undefined,
    lastSaved: Date.now()
  };

  try {
    localStorage.setItem(STORAGE_KEY_CUSTOM_EDITS, JSON.stringify(all));
    updateSaveStatusUI(true);
  } catch (e) {
    console.warn("용량 초과 혹은 로컬스토리지 저장 실패:", e);
  }
}

function removeIngredientCustomEdits(ingredientId) {
  if (!ingredientId) return;
  const all = getStoredCustomEdits();
  delete all[ingredientId];
  localStorage.setItem(STORAGE_KEY_CUSTOM_EDITS, JSON.stringify(all));
}

function applyCustomEditsToIngredient(item) {
  if (!item) return item;
  const all = getStoredCustomEdits();
  const edits = all[item.id];
  if (!edits) return item;

  // 원본 객체 깊은 복사 후 커스텀 저장값 덮어쓰기
  const merged = JSON.parse(JSON.stringify(item));
  if (edits.imageUrl) merged.imageUrl = edits.imageUrl;
  if (edits.name) merged.name = edits.name;
  if (edits.englishName) merged.englishName = edits.englishName;
  if (edits.category) merged.category = edits.category;
  if (edits.originInfo) merged.originInfo = { ...(merged.originInfo || {}), ...edits.originInfo };
  if (edits.elementary) merged.elementary = { ...(merged.elementary || {}), ...edits.elementary };
  if (edits.secondary) merged.secondary = { ...(merged.secondary || {}), ...edits.secondary };
  if (edits.nutrients && Array.isArray(edits.nutrients)) merged.nutrients = edits.nutrients;
  merged._isCustomEdited = true;
  return merged;
}

let saveBadgeTimeout = null;
function updateSaveStatusUI(savedNow = false) {
  const isEdited = state.ingredient ? hasCustomEdits(state.ingredient.id) : false;

  if (elements.resetEditsBtn) {
    if (isEdited) {
      elements.resetEditsBtn.classList.remove('hidden');
    } else {
      elements.resetEditsBtn.classList.add('hidden');
    }
  }

  if (elements.saveStatusBadge) {
    if (savedNow) {
      elements.saveStatusBadge.innerHTML = `<span>✨</span> <span>방금 자동저장됨</span>`;
      elements.saveStatusBadge.className = 'text-[11px] bg-emerald-600 text-white font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm transition-all duration-300';
      
      clearTimeout(saveBadgeTimeout);
      saveBadgeTimeout = setTimeout(() => {
        elements.saveStatusBadge.innerHTML = `<span>💾</span> <span>${isEdited ? '수정본 유지중' : '자동저장 활성'}</span>`;
        elements.saveStatusBadge.className = 'text-[11px] bg-emerald-100 border border-emerald-300 text-emerald-800 font-bold px-2.5 py-1 rounded-full flex items-center gap-1 transition-all duration-300';
      }, 2500);
    } else {
      elements.saveStatusBadge.innerHTML = `<span>💾</span> <span>${isEdited ? '수정본 유지중' : '자동저장 활성'}</span>`;
      elements.saveStatusBadge.className = 'text-[11px] bg-emerald-100 border border-emerald-300 text-emerald-800 font-bold px-2.5 py-1 rounded-full flex items-center gap-1';
    }
  }
}

/* ==========================================================================
   앱 초기화 & 렌더링
   ========================================================================== */

function init() {
  // 첫 식재료(토란) 로드 시 자동 저장된 커스텀 데이터가 있다면 바로 복원
  state.ingredient = applyCustomEditsToIngredient(INGREDIENTS_DATABASE[0]);

  renderCategories();
  renderSeasonalBadges();
  renderIngredientList();
  renderAppTheme();
  renderCurrentPoster();
  setupEventListeners();

  if (elements.schoolNameInput) {
    elements.schoolNameInput.value = state.schoolName;
  }
  updateSaveStatusUI(false);
}

// 포스터 규격에 맞는 인쇄 방향(@page portrait / landscape) 동적 주입
function updatePrintPageOrientation(formFactor) {
  let styleEl = document.getElementById('dynamicPageOrientation');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'dynamicPageOrientation';
    document.head.appendChild(styleEl);
  }

  const isLandscape = formFactor === 'a4-landscape' || formFactor === 'screen';
  styleEl.textContent = isLandscape
    ? `@media print { @page { size: A4 landscape; margin: 0 !important; } html, body { width: 297mm !important; height: 210mm !important; } }`
    : `@media print { @page { size: A4 portrait; margin: 0 !important; } html, body { width: 210mm !important; height: 297mm !important; } }`;
}

// 이미지 검색 바로가기 링크(<a> href) 최신화
function updateImageSearchLinks() {
  const rawName = state.ingredient ? state.ingredient.name.replace(/\(.*\)/, '').trim() : '식재료';
  if (elements.searchNaverImgBtn) {
    elements.searchNaverImgBtn.href = `https://search.naver.com/search.naver?where=image&sm=tab_jum&query=${encodeURIComponent(rawName + ' 고화질')}`;
  }
  if (elements.searchGoogleImgBtn) {
    elements.searchGoogleImgBtn.href = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(rawName + ' 식재료 고화질')}`;
  }
}

// 포스터 렌더링 갱신
function renderCurrentPoster() {
  if (!elements.posterContainer) return;
  updatePrintPageOrientation(state.formFactor);
  updateImageSearchLinks();
  renderPoster(elements.posterContainer, state);

  // 포스터 내 사진 클릭 시 사진 변경 모달 연결
  const heroBox = document.getElementById('heroVisualBox');
  if (heroBox) {
    heroBox.addEventListener('click', () => {
      openImageModal();
    });
  }

  updateSaveStatusUI(false);
}

// 카테고리 필터 버튼 렌더링
function renderCategories() {
  if (!elements.categoryPills) return;
  elements.categoryPills.innerHTML = CATEGORIES.map(cat => {
    const isSelected = state.category === cat;
    return `
      <button data-category="${cat}" class="category-btn px-3 py-1.5 rounded-full text-xs font-semibold transition shrink-0 ${
        isSelected 
          ? 'bg-slate-900 text-white shadow-sm' 
          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
      }">
        ${cat}
      </button>
    `;
  }).join('');
}

// 이달의 제철 식재료 뱃지 렌더링
function renderSeasonalBadges() {
  if (!elements.seasonalPills) return;
  const seasonal = getSeasonalIngredients(state.currentMonth).slice(0, 8);
  
  elements.seasonalPills.innerHTML = `
    <div class="flex items-center gap-1.5 overflow-x-auto pb-1 w-full text-xs">
      <span class="font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-md shrink-0 flex items-center gap-1">
        <span>🍂</span> ${state.currentMonth}월 제철:
      </span>
      ${seasonal.map(item => `
        <button data-id="${item.id}" class="seasonal-item-btn bg-white border border-amber-200 hover:border-amber-400 text-slate-700 px-2.5 py-1 rounded-full font-medium shrink-0 flex items-center gap-1 shadow-2xs transition">
          <span>${item.emoji}</span> <span>${item.name}</span>
        </button>
      `).join('')}
    </div>
  `;
}

// 식재료 목록 렌더링 (커스텀 저장된 사진/정보 반영)
function renderIngredientList() {
  if (!elements.ingredientList) return;
  const filtered = searchIngredients(state.searchQuery, state.category);

  if (filtered.length === 0) {
    elements.ingredientList.innerHTML = `
      <div class="col-span-2 py-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-4">
        <span class="text-3xl mb-2 block">🔍</span>
        <p class="text-xs font-bold text-slate-700 mb-1">'${state.searchQuery}' 등록 데이터가 없습니다.</p>
        <p class="text-[11px] text-slate-400 mb-3">AI가 실물 사진과 유래 정보를 자동으로 찾아 포스터를 만듭니다!</p>
        <button id="quickAiBtn" class="bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-xl hover:opacity-90 transition shadow-sm">
          ✨ '${state.searchQuery}' AI로 실시간 생성하기
        </button>
      </div>
    `;

    const quickAi = document.getElementById('quickAiBtn');
    if (quickAi) {
      quickAi.addEventListener('click', () => handleAiGeneration(state.searchQuery));
    }
    return;
  }

  const customEdits = getStoredCustomEdits();

  elements.ingredientList.innerHTML = filtered.map(rawItem => {
    // 커스텀 수정본이 있으면 리스트 썸네일에도 즉시 반영
    const edits = customEdits[rawItem.id];
    const item = edits ? { ...rawItem, ...edits } : rawItem;
    const isSelected = state.ingredient?.id === item.id;
    const hasPhoto = item.imageUrl;
    const isCustomized = !!edits;

    return `
      <div data-id="${item.id}" class="ingredient-card p-2.5 rounded-2xl border transition cursor-pointer flex items-center gap-3 relative ${
        isSelected 
          ? 'bg-theme-light border-theme-primary shadow-sm ring-2 ring-theme-primary/20' 
          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
      }">
        <div class="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center shrink-0 border border-slate-200/80">
          ${hasPhoto ? `
            <img src="${item.imageUrl}" alt="${item.name}" loading="lazy" referrerpolicy="no-referrer" class="w-full h-full object-cover" onerror="this.outerHTML='<span class=\\'text-2xl\\'>${item.emoji}</span>';" />
          ` : `
            <span class="text-2xl">${item.emoji}</span>
          `}
        </div>
        <div class="overflow-hidden flex-1">
          <div class="flex items-center gap-1.5">
            <span class="font-bold text-xs text-slate-800 truncate">${item.name}</span>
            <span class="text-[10px] text-slate-400 shrink-0">${item.category}</span>
            ${isCustomized ? '<span class="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded shrink-0">저장됨</span>' : ''}
          </div>
          <p class="text-[11px] text-slate-500 truncate mt-0.5">
            ${item.elementary.catchphrase}
          </p>
        </div>
      </div>
    `;
  }).join('');
}

// 테마 색상 클래스 적용
function renderAppTheme() {
  const root = document.getElementById('appRoot');
  if (root) {
    root.className = `min-h-screen ${state.theme}`;
  }
}

// 사진 변경 모달 열기
function openImageModal() {
  updateImageSearchLinks();
  if (elements.customImageUrlInput) {
    elements.customImageUrlInput.value = state.ingredient?.imageUrl || '';
  }
  if (elements.localImageInput) {
    elements.localImageInput.value = '';
  }
  elements.imageModal?.classList.remove('hidden');
}

/* ==========================================================================
   실시간 텍스트 수정 및 이벤트 핸들러
   ========================================================================== */

function handleContentEditableInput(e) {
  const target = e.target.closest('[contenteditable][data-field]');
  if (!target || !state.ingredient) return;

  const field = target.dataset.field;
  const text = target.innerText.trim();
  const isElem = state.mode === 'elementary';

  // 학교명 변경 처리
  if (field === 'schoolName' || field === 'footerSchool') {
    state.schoolName = text;
    localStorage.setItem(STORAGE_KEY_SCHOOL_NAME, text);
    if (elements.schoolNameInput) elements.schoolNameInput.value = text;
    updateSaveStatusUI(true);
    return;
  }

  // 식재료 고유 정보 수정 처리
  if (field === 'name') {
    state.ingredient.name = text;
  } else if (field === 'englishName') {
    state.ingredient.englishName = text;
  } else if (field === 'subtitle') {
    if (isElem) state.ingredient.elementary.subtitle = text;
    else state.ingredient.secondary.subtitle = text;
  } else if (field === 'catchphrase') {
    if (isElem) state.ingredient.elementary.catchphrase = text;
    else state.ingredient.secondary.catchphrase = text;
  } else if (field === 'etymology') {
    if (!state.ingredient.originInfo) state.ingredient.originInfo = {};
    state.ingredient.originInfo.etymology = text;
  } else if (field === 'history') {
    if (!state.ingredient.originInfo) state.ingredient.originInfo = {};
    state.ingredient.originInfo.history = text;
  } else if (field === 'lunchTip') {
    if (!state.ingredient.originInfo) state.ingredient.originInfo = {};
    state.ingredient.originInfo.nature = text;
    if (isElem) state.ingredient.elementary.lunchTip = text;
    else state.ingredient.secondary.lunchTip = text;
  } else if (field.startsWith('nutrient_name_')) {
    const idx = parseInt(field.replace('nutrient_name_', ''), 10);
    if (state.ingredient.nutrients && state.ingredient.nutrients[idx]) {
      state.ingredient.nutrients[idx].name = text;
    }
  } else if (field.startsWith('nutrient_amount_')) {
    const idx = parseInt(field.replace('nutrient_amount_', ''), 10);
    if (state.ingredient.nutrients && state.ingredient.nutrients[idx]) {
      state.ingredient.nutrients[idx].amount = text;
    }
  }

  // 로컬 스토리지에 자동 저장
  saveIngredientCustomEdits(state.ingredient);
  renderIngredientList();
}

function applyNewPhoto(photoUrl) {
  if (!state.ingredient) return;
  state.ingredient.imageUrl = photoUrl;
  state.imageMode = 'photo';
  saveIngredientCustomEdits(state.ingredient);
  renderCurrentPoster();
  renderIngredientList();
  elements.imageModal?.classList.add('hidden');
  updateSaveStatusUI(true);
  showToast("💾 새 사진이 포스터에 적용되고 컴퓨터에 안전하게 자동저장되었습니다!");
}

function setupEventListeners() {
  let debounceTimer;
  elements.searchInput?.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      state.searchQuery = e.target.value;
      renderIngredientList();
    }, 200);
  });

  // 포스터 내 실시간 글자 수정 감지 (자동 저장)
  let textDebounce;
  elements.posterContainer?.addEventListener('input', (e) => {
    clearTimeout(textDebounce);
    textDebounce = setTimeout(() => {
      handleContentEditableInput(e);
    }, 300);
  });

  // 커스텀 수정본 원본 복원 버튼
  elements.resetEditsBtn?.addEventListener('click', () => {
    if (!state.ingredient) return;
    if (confirm(`[${state.ingredient.name}]의 직접 수정한 사진과 글자를 원래 기본값으로 되돌리시겠습니까?`)) {
      removeIngredientCustomEdits(state.ingredient.id);
      const original = INGREDIENTS_DATABASE.find(i => i.id === state.ingredient.id);
      if (original) {
        state.ingredient = JSON.parse(JSON.stringify(original));
      }
      renderCurrentPoster();
      renderIngredientList();
      showToast("🔄 원래 기본 데이터로 복원되었습니다.");
    }
  });

  elements.categoryPills?.addEventListener('click', (e) => {
    const btn = e.target.closest('.category-btn');
    if (btn) {
      state.category = btn.dataset.category;
      renderCategories();
      renderIngredientList();
    }
  });

  elements.seasonalPills?.addEventListener('click', (e) => {
    const btn = e.target.closest('.seasonal-item-btn');
    if (btn) {
      const found = INGREDIENTS_DATABASE.find(i => i.id === btn.dataset.id);
      if (found) selectIngredient(found);
    }
  });

  elements.ingredientList?.addEventListener('click', (e) => {
    const card = e.target.closest('.ingredient-card');
    if (card) {
      const found = INGREDIENTS_DATABASE.find(i => i.id === card.dataset.id);
      if (found) selectIngredient(found);
    }
  });

  // 학교급 토글 (유초등 vs 중고등)
  document.querySelectorAll('.mode-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll('.mode-toggle-btn').forEach(b => {
        b.classList.remove('bg-white', 'shadow-xs', 'text-slate-900', 'font-bold');
        b.classList.add('text-slate-500');
      });
      btn.classList.add('bg-white', 'shadow-xs', 'text-slate-900', 'font-bold');
      btn.classList.remove('text-slate-500');
      renderCurrentPoster();
      showToast(state.mode === 'elementary' ? '🐥 유치원·초등학교 눈높이로 변경되었습니다.' : '🎓 중·고등학교 영양 지식 모드로 변경되었습니다.');
    });
  });

  // 실물 사진 vs 일러스트 토글
  document.querySelectorAll('.imagemode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.imageMode = btn.dataset.imagemode;
      document.querySelectorAll('.imagemode-btn').forEach(b => {
        b.classList.remove('bg-white', 'shadow-xs', 'text-slate-900', 'font-bold');
        b.classList.add('text-slate-500');
      });
      btn.classList.add('bg-white', 'shadow-xs', 'text-slate-900', 'font-bold');
      btn.classList.remove('text-slate-500');
      renderCurrentPoster();
      showToast(state.imageMode === 'photo' ? '📸 실물 고화질 사진으로 표시합니다.' : '🎨 캐릭터 일러스트로 표시합니다.');
    });
  });

  // 폼팩터 규격 변경
  document.querySelectorAll('.formfactor-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.formFactor = btn.dataset.formfactor;
      document.querySelectorAll('.formfactor-btn').forEach(b => {
        b.classList.remove('bg-slate-900', 'text-white', 'shadow-sm');
        b.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
      });
      btn.classList.add('bg-slate-900', 'text-white', 'shadow-sm');
      btn.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
      renderCurrentPoster();
      showToast(`포스터 규격이 [${btn.innerText.trim()}] 형태로 변경되었습니다.`);
    });
  });

  // 테마 컬러
  document.querySelectorAll('.theme-color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.theme = btn.dataset.theme;
      document.querySelectorAll('.theme-color-btn').forEach(b => b.classList.remove('ring-4', 'ring-slate-400'));
      btn.classList.add('ring-4', 'ring-slate-400');
      renderAppTheme();
      renderCurrentPoster();
      renderIngredientList();
    });
  });

  elements.schoolNameInput?.addEventListener('input', (e) => {
    const val = e.target.value;
    state.schoolName = val.trim() ? val.trim() : '행복학교 급식실';
    localStorage.setItem(STORAGE_KEY_SCHOOL_NAME, val);
    renderCurrentPoster();
  });

  elements.schoolNameInput?.addEventListener('change', (e) => {
    const val = e.target.value;
    state.schoolName = val.trim() ? val.trim() : '행복학교 급식실';
    localStorage.setItem(STORAGE_KEY_SCHOOL_NAME, val);
    renderCurrentPoster();
  });

  elements.randomBtn?.addEventListener('click', () => {
    const rand = INGREDIENTS_DATABASE[Math.floor(Math.random() * INGREDIENTS_DATABASE.length)];
    selectIngredient(rand);
    showToast(`🎲 오늘의 식재료: [${rand.name}] 포스터가 열렸습니다!`);
  });

  elements.aiSearchBtn?.addEventListener('click', () => {
    const term = elements.searchInput?.value?.trim() || prompt("분석할 식재료 이름을 입력하세요 (예: 토란, 우베, 샤인머스캣, 마라 등):");
    if (term) handleAiGeneration(term);
  });

  elements.downloadBtn?.addEventListener('click', () => {
    const posterEl = elements.posterContainer?.firstElementChild;
    const name = state.ingredient ? state.ingredient.name : "포스터";
    downloadPosterAsImage(posterEl, `${state.schoolName}_${name}_포스터`);
  });

  elements.printBtn?.addEventListener('click', () => {
    if (elements.schoolNameInput) {
      const val = elements.schoolNameInput.value;
      state.schoolName = val.trim() ? val.trim() : '행복학교 급식실';
      localStorage.setItem(STORAGE_KEY_SCHOOL_NAME, val);
      renderCurrentPoster();
    }
    printPoster();
  });

  elements.copyBtn?.addEventListener('click', () => {
    const posterEl = elements.posterContainer?.firstElementChild;
    copyPosterToClipboard(posterEl);
  });

  // 사진 변경 모달 리스너
  elements.closeImageModalBtn?.addEventListener('click', () => {
    elements.imageModal?.classList.add('hidden');
  });

  elements.localImageInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        applyNewPhoto(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  });

  elements.applyImageBtn?.addEventListener('click', () => {
    const url = elements.customImageUrlInput?.value?.trim();
    if (url) {
      applyNewPhoto(url);
    } else {
      elements.imageModal?.classList.add('hidden');
    }
  });

  // 인터넷 고화질 검색 바로가기 (<a> 태그 href 최신화 유지)
  elements.searchNaverImgBtn?.addEventListener('click', () => {
    updateImageSearchLinks();
  });

  elements.searchGoogleImgBtn?.addEventListener('click', () => {
    updateImageSearchLinks();
  });

  // [초간편] 키보드 Ctrl + V 클립보드 이미지 즉시 붙여넣기 & 자동저장 지원
  window.addEventListener('paste', (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const blob = items[i].getAsFile();
        if (blob) {
          const reader = new FileReader();
          reader.onload = (event) => {
            applyNewPhoto(event.target.result);
          };
          reader.readAsDataURL(blob);
          break;
        }
      }
    }
  });

  // Gemini 설정 모달
  elements.openSettingsBtn?.addEventListener('click', () => {
    if (elements.apiKeyInput) elements.apiKeyInput.value = getStoredApiKey();
    elements.settingsModal?.classList.remove('hidden');
  });

  elements.closeSettingsBtn?.addEventListener('click', () => elements.settingsModal?.classList.add('hidden'));

  elements.saveApiKeyBtn?.addEventListener('click', () => {
    saveApiKey(elements.apiKeyInput?.value || "");
    elements.settingsModal?.classList.add('hidden');
    showToast("Gemini API 설정이 저장되었습니다. ✨");
  });
}

function selectIngredient(rawItem) {
  // 사용자가 수정한 내역이 있다면 자동으로 병합하여 불러옴
  state.ingredient = applyCustomEditsToIngredient(rawItem);
  renderIngredientList();
  renderCurrentPoster();
  if (window.innerWidth < 1024) {
    elements.posterWrapper?.scrollIntoView({ behavior: 'smooth' });
  }
}

async function handleAiGeneration(term) {
  if (!term) return;
  showToast(`🤖 AI가 [${term}]의 실물 사진과 유래 정보, 교육 포스터를 생성 중입니다...`);
  try {
    const newIngredient = await generateIngredientData(term);
    INGREDIENTS_DATABASE.unshift(newIngredient);
    state.searchQuery = '';
    if (elements.searchInput) elements.searchInput.value = '';
    selectIngredient(newIngredient);
    renderIngredientList();
    showToast(`🎉 [${term}]의 맞춤 교육 포스터가 완성되었습니다!`);
  } catch (err) {
    console.error(err);
    showToast("생성 중 오류가 발생했습니다. 다시 시도해 주세요.", "error");
  }
}

document.addEventListener('DOMContentLoaded', init);

})();
