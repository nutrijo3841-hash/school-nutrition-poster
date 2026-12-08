/**
 * 포스터 레이아웃 렌더러 (v6.0 - A4 세로/가로 1장 인쇄 전환 + 초대형 실물 사진 + 학교명 강조)
 * - 4가지 규격 완벽 지원: A4 세로(1장), A4 가로(1장), 16:9 모니터, 1:1 카드뉴스
 * - 식재료 실물 사진 대형화 (최대 288px~320px) & 100% 실물 렌더링
 * - 상단 헤더 & 하단 푸터 학교명 선명한 뱃지로 인쇄 시 누락 완벽 방지
 * - 4번 파스텔 컬러 코딩 (허니 앰버, 3색 멀티 파스텔, 민트 에메랄드) & 1페이지 출력 최적화
 */

import { ALLERGENS_19 } from './allergyData.js';

export function renderPoster(container, state) {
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
