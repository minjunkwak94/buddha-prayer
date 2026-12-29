const CHAT_API_URL = window.BUDDHA_CHAT_API_URL ?? "";
const STORAGE_KEY = "buddha-prayer-v1";
const BEADS = 108;
const SHOWN_BEADS = 18;

const MANTRAS = [
  { id: "amitabha", label: "아미타불", line: "나무아미타불", call: "나무 서방정토 극락교주 대자대비 아미타불" },
  { id: "avalokitesvara", label: "관세음보살", line: "나무관세음보살", call: "나무 보문시현 원력홍심 대자대비 구고구난 관세음보살" },
  { id: "ksitigarbha", label: "지장보살", line: "나무지장보살", call: "나무 남방화주 유명교주 대원본존 지장보살" },
  { id: "sakyamuni", label: "석가모니불", line: "나무석가모니불", call: "나무 영산불멸 학수쌍존 시아본사 석가모니불" },
  { id: "bhaisajya", label: "약사여래", line: "나무약사여래", call: "나무 동방유리광 세계의 대의왕 약사여래" },
];

const PRESETS = ["가족의 건강과 평안", "마음의 고요", "업장 소멸", "모든 생명의 안녕"];

const VERSES = [
  { text: "한 생각이 고요해지면, 세계도 한결 부드러워집니다.", source: "마음 살피기" },
  { text: "향이 타듯, 집착도 재가 되어 흩어집니다.", source: "내려놓기" },
  { text: "오늘 한 번 합장하는 마음이 곧 기도입니다.", source: "합장" },
  { text: "남의 괴로움을 내 일처럼 여기는 자리가 자비입니다.", source: "자비" },
  { text: "숨이 들어오고 나가는 사이, 부처님은 이미 함께 계십니다.", source: "호흡" },
  { text: "잘잘못을 헤아리기보다, 지금 이 마음을 밝히십시오.", source: "정진" },
  { text: "베푼 마음은 사라지지 않고, 향기처럼 남습니다.", source: "보시" },
];

const TEMPOS = [
  { ms: 0, label: "직접" },
  { ms: 1400, label: "느리게" },
  { ms: 900, label: "고르게" },
  { ms: 550, label: "빠르게" },
];

const REFUGE = [
  ["귀의불", "거룩한 부처님께 귀의합니다"],
  ["귀의법", "거룩한 가르침에 귀의합니다"],
  ["귀의승", "거룩한 스님들께 귀의합니다"],
];

const GREAT_VOWS = [
  ["중생무변서원도", "중생을 다 건지오리다"],
  ["번뇌무진서원단", "번뇌를 다 끊으리다"],
  ["법문무량서원학", "법문을 다 배우리다"],
  ["불도무상서원성", "불도를 이루리다"],
];

const PITCH = { C: 261.63, D: 293.66, E: 329.63, G: 392, A: 440, c: 523.25 };

const CHANTS = {
  refuge: [
    ["거룩한 부처님께 귀의합니다", "G A G . E G A G . D E G A D~"],
    ["거룩한 가르침에 귀의합니다", "G A G . D E G E . D C D E C~"],
    ["거룩한 스님들께 귀의합니다", "E G A . D E G D . C D E D C~"],
  ],
  vows: [
    ["중생무변서원도 중생을 다 건지오리다", "G A G E D E D . E G A . G . E D C D E~"],
    ["번뇌무진서원단 번뇌를 다 끊으리다", "A G E D E G A . G A E . D . C D E D~"],
    ["법문무량서원학 법문을 다 배우리다", "G A G E D C D . E G A . G . D C D E~"],
    ["불도무상서원성 불도를 이루리다", "G E D C D E C . E D C . D E C D~"],
  ],
};

const SUTRA = [
  "관자재보살 행심반야바라밀다시 조견오온개공 도일체고액",
  "사리자 색불이공 공불이색 색즉시공 공즉시색",
  "수상행식 역부여시",
  "사리자 시제법공상 불생불멸 불구부정 부증불감",
  "시고 공중무색 무수상행식 무안이비설신의",
  "무색성향미촉법 무안계 내지 무의식계",
  "무무명 역무무명진 내지 무노사 역무노사진",
  "무고집멸도 무지역무득",
  "이무소득고 보리살타 의반야바라밀다고 심무가애",
  "무가애고 무유공포 원리전도몽상 구경열반",
  "삼세제불 의반야바라밀다고 득아눅다라삼막삼보리",
  "고지반야바라밀다 시대신주 시대명주 시무상주 시무등등주",
  "능제일체고 진실불허",
  "고설반야바라밀다주 즉설주왈",
  "아제아제 바라아제 바라승아제 모지 사바하",
];

const PURE_MOUTH = "수리수리 마하수리 수수리 사바하";

const OPENING_VERSE = [
  "무상심심미묘법 백천만겁난조우",
  "아금문견득수지 원해여래진실의",
];

const DHARANI = [
  "나모라 다나다라 야야 나막알약 바로기제 새바라야",
  "모지사다바야 마하사다바야 마하가로 니가야",
  "옴 살바 바예수 다라나 가라야 다사명 나막 가리다바 이맘알야",
  "바로기제 새바라 다바 니라간타 나막하리나야 마발다",
  "이사미 살발타 사다남 수반아예염 살바보다남 바바말아",
  "미수다감 다냐타 옴 아로계 아로가 마지로가 지가란제",
  "혜혜하례 마하모지 사다바 사마라 사마라 하리나야",
  "구로구로 갈마 사다야 사다야 도로도로 미연제 마하미연제",
  "다라다라 다린나례 새바라 자라자라 마라 미마라 아마라",
  "몰제 예혜혜 로계 새바라 라아 미사미 나사야 나베 사미사미",
  "나사야 모하자라 미사미 나사야 호로호로 마라호로 하례",
  "바나마 나바 사라사라 시리시리 소로소로 못자못자 모다야 모다야",
  "매다리야 니라간타 가마사 날사남 바라 하라나야",
  "마낙 사바하 싯다야 사바하 마하싯다야 사바하",
  "싯다유예 새바라야 사바하 니라간타야 사바하",
  "바라하 목카싱하 목카야 사바하 바나마 하따야 사바하",
  "자가라 욕다야 사바하 상카섭나네 모다나야 사바하 마하라",
  "구타다라야 사바하 바마사간타 니사시체다",
  "가릿나 이나야 사바하 먀가라 잘마 이바 사나야 사바하",
];

const DHARANI_CLOSE = "나모라 다나다라 야야 나막알야 바로기제 새바라야 사바하";

const REPENTANCE = [
  "아석소조제악업 개유무시탐진치",
  "종신구의지소생 일체아금개참회",
];

const TEN_EVILS = [
  "살생중죄금일참회",
  "투도중죄금일참회",
  "사음중죄금일참회",
  "망어중죄금일참회",
  "기어중죄금일참회",
  "양설중죄금일참회",
  "악구중죄금일참회",
  "탐애중죄금일참회",
  "진애중죄금일참회",
  "치암중죄금일참회",
];

const DEDICATION = [
  "원이차공덕 보급어일체",
  "아등여중생 개공성불도",
];

const PRECEPTS = [
  ["life", "살생하지 않겠습니다"],
  ["steal", "주지 않는 것을 가지지 않겠습니다"],
  ["conduct", "삿된 음행을 하지 않겠습니다"],
  ["speech", "거짓말을 하지 않겠습니다"],
  ["intoxicant", "술과 정신을 흐리는 것을 멀리하겠습니다"],
];

const FASTING = [
  ["seat", "높고 넓은 자리를 쓰지 않겠습니다"],
  ["adorn", "노래와 춤, 치장을 멀리하겠습니다"],
  ["noon", "정오가 지난 뒤에는 음식을 들지 않겠습니다"],
];

const MONTHLY_FASTS = {
  1: "초하루 · 정광재일",
  8: "약사재일",
  14: "현겁천불재일",
  15: "보름 · 아미타재일",
  18: "지장재일",
  23: "대세지보살재일",
  24: "관음재일",
  28: "비로자나불재일",
  29: "약왕보살재일",
  30: "석가모니불재일",
};

const YEARLY_FASTS = {
  "2-8": "출가재일",
  "2-15": "열반재일",
  "4-8": "부처님오신날",
  "7-15": "백중 · 우란분재",
  "12-8": "성도재일",
};

const DAY_MANTRA = {
  8: "bhaisajya",
  15: "amitabha",
  18: "ksitigarbha",
  24: "avalokitesvara",
};

const RITE_STEPS = [
  { id: "offer", title: "공양", hint: "향과 등, 꽃과 차를 올립니다." },
  { id: "bow-in", title: "삼배", hint: "부처님께 세 번 절합니다.", bows: 3 },
  { id: "pure", title: "정구업진언", hint: "입을 맑히는 진언을 세 번 외웁니다." },
  { id: "refuge", title: "삼귀의", hint: "부처님과 가르침과 스님들께 귀의합니다." },
  { id: "open", title: "개경게", hint: "경전을 펴며 부처님의 뜻을 받듭니다." },
  { id: "sutra", title: "반야심경", hint: "반야심경을 독송합니다." },
  { id: "darani", title: "신묘장구대다라니", hint: "관세음보살의 대비주를 독송합니다." },
  { id: "repent", title: "참회", hint: "지은 허물을 뉘우칩니다." },
  { id: "jeonggeun", title: "정근", hint: "오늘의 염불을 스물한 번 올립니다.", beads: 21 },
  { id: "vows", title: "사홍서원", hint: "네 가지 큰 서원을 세웁니다." },
  { id: "dedicate", title: "회향", hint: "닦은 공덕을 모든 존재에게 돌립니다." },
  { id: "bow-out", title: "회향 삼배", hint: "예불을 마치며 세 번 절합니다.", bows: 3 },
];

const TITLES = {
  sanctuary: "법당",
  chant: "염불",
  vow: "축원",
  sit: "참선",
  practice: "정진",
  bath: "목욕",
  chat: "대화",
  rite: "예불",
};

const view = document.querySelector("#view");
const title = document.querySelector("#title");
const greeting = document.querySelector("#greeting");
const glow = document.querySelector("#glow");
const dockButtons = [...document.querySelectorAll("[data-nav]")];

const saved = loadSaved();
const state = {
  screen: "sanctuary",
  offerings: { incense: false, candle: false, flower: false, tea: false, ...saved.offerings },
  mantraId: saved.mantraId ?? "amitabha",
  count: saved.count ?? 0,
  rounds: saved.rounds ?? 0,
  vows: saved.vows ?? [],
  draft: "",
  minutes: saved.minutes ?? 10,
  remaining: (saved.minutes ?? 10) * 60,
  sitting: false,
  breath: "들이쉬기",
  guide: false,
  sutraLine: 0,
  reading: false,
  bows: saved.bows ?? 0,
  bowRounds: saved.bowRounds ?? 0,
  justBowed: false,
  days: saved.days ?? {},
  sound: saved.sound !== false,
  tempo: 0,
  midBell: saved.midBell !== false,
  dirt: 68,
  wet: false,
  soapy: false,
  pouring: false,
  sparkling: false,
  chantSong: null,
  chantLine: -1,
  riteStep: 0,
  riteBows: 0,
  riteBeads: 0,
  ritePure: 0,
  daraniOpen: false,
  daraniLine: 0,
  precepts: saved.preceptDate === todayKey() ? (saved.precepts ?? {}) : {},
  chatMessages: [],
  chatPending: false,
  chatRequestId: 0,
};

let sitTimer = null;
let breathTimer = null;
let tempoTimer = null;
let readTimer = null;
let audioCtx = null;
let chantTimers = [];
let chantNodes = [];

greeting.textContent = greetingFor(new Date());

document.querySelector(".dock").addEventListener("click", (event) => {
  const button = event.target.closest("[data-nav]");
  if (!button) return;
  show(button.dataset.nav);
});

view.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  runAction(target.dataset.action, target);
});

view.addEventListener("input", (event) => {
  if (event.target.id === "vow-draft") state.draft = event.target.value;
});

view.addEventListener("change", (event) => {
  if (event.target.matches(".backup-file") && event.target.files?.[0]) {
    restoreBackup(event.target.files[0]);
    event.target.value = "";
  }
});

view.addEventListener("submit", (event) => {
  if (!event.target.matches("#chat-form")) return;
  event.preventDefault();
  sendChat();
});

function show(screen) {
  if (screen !== "chant") {
    stopTempo();
    stopReading();
  }
  const chantHome = { refuge: "practice", vows: "practice", sutra: "chant" };
  if (chantHome[state.chantSong] && chantHome[state.chantSong] !== screen) stopChant();
  state.screen = screen;
  render();
}

function render() {
  title.textContent = TITLES[state.screen];
  dockButtons.forEach((button) => {
    const home = state.screen === "rite" ? "sanctuary" : state.screen;
    button.classList.toggle("is-active", button.dataset.nav === home);
  });
  const offeringCount = Object.values(state.offerings).filter(Boolean).length;
  glow.classList.toggle("is-bright", offeringCount > 0 || state.sitting);
  view.innerHTML = views[state.screen]();
}

const views = {
  sanctuary() {
    const verse = VERSES[dayIndex() % VERSES.length];
    return `
      ${calendarCard()}
      <section class="altar">
        ${buddhaSvg()}
        <div class="offerings">
          ${offeringButton("incense", "향", `<div class="incense"><div class="smoke"></div></div>`, "향을 사릅니다")}
          ${offeringButton("candle", "등", `<div class="candle"><div class="flame"></div></div>`, "등을 밝힙니다")}
          ${offeringButton("flower", "꽃", `<div class="flower"><div class="lotus-mini">❀</div></div>`, "꽃을 올립니다")}
          ${offeringButton("tea", "차", `<div class="tea"><div class="steam"></div></div>`, "차를 올립니다")}
        </div>
      </section>
      <div class="actions">
        <button type="button" class="solid" data-action="start-rite">${dayLog().rites ? "예불 다시 드리기" : "예불 드리기"}</button>
      </div>
      <article class="verse">
        <p>${verse.text}</p>
        <span>${verse.source}</span>
      </article>
      ${todayLine()}
    `;
  },
  rite() {
    return riteView();
  },
  chant() {
    const mantra = currentMantra();
    const beads = Array.from({ length: SHOWN_BEADS }, (_, index) => {
      const lit = index < Math.round((state.count / BEADS) * SHOWN_BEADS);
      const angle = (index / SHOWN_BEADS) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * 108;
      const y = Math.sin(angle) * 108;
      return `<i class="bead${lit ? " is-lit" : ""}" style="transform: translate(${x}px, ${y}px)"></i>`;
    }).join("");
    return `
      <section class="panel">
        <div class="mantras">
          ${MANTRAS.map(
            (item) =>
              `<button type="button" class="chip${item.id === state.mantraId ? " is-on" : ""}" data-action="mantra" data-mantra="${item.id}">${item.label}</button>`,
          ).join("")}
        </div>
        <div class="mala-wrap">
          <button type="button" class="mala" data-action="bead" aria-label="${mantra.line} 한 번 염불">
            ${beads}
            <span class="mala-core">
              <strong>${state.count}</strong>
              <em>/ ${BEADS}</em>
            </span>
          </button>
        </div>
        <p class="call-line">${mantra.call}</p>
        <p class="mantra-line">${mantra.line}</p>
        <p class="rounds">염주 ${state.rounds} 바퀴</p>
        <div class="mantras">
          ${TEMPOS.map(
            (tempo) =>
              `<button type="button" class="chip${tempo.ms === state.tempo ? " is-on" : ""}" data-action="tempo" data-tempo="${tempo.ms}">${tempo.label}</button>`,
          ).join("")}
        </div>
        <div class="actions">
          <button type="button" class="ghost" data-action="moktak">목탁</button>
          <button type="button" class="ghost" data-action="bell">종</button>
          <button type="button" class="ghost" data-action="reset-count">처음부터</button>
        </div>
        <div class="actions">
          <button type="button" class="ghost" data-action="guide">${state.guide ? "독경 접기" : "따라 읽기"}</button>
          <button type="button" class="ghost" data-action="sing" data-song="sutra">${state.chantSong === "sutra" ? "멈추기" : "반야심경 노래"}</button>
        </div>
        ${reader()}
        <div class="actions">
          <button type="button" class="ghost" data-action="darani">${state.daraniOpen ? "다라니 접기" : "신묘장구대다라니"}</button>
        </div>
        ${daraniReader()}
      </section>
    `;
  },
  vow() {
    const items = state.vows
      .map(
        (vow) => `
          <li>
            <div>
              <p>${escapeHtml(vow.text)}</p>
              <time>${formatWhen(vow.createdAt)}</time>
            </div>
            <button type="button" class="icon-btn" data-action="remove-vow" data-id="${vow.id}">지움</button>
          </li>`,
      )
      .join("");
    return `
      <section class="panel">
        <p class="hint">두 손 모아, 올리고 싶은 마음을 적습니다.</p>
        <div class="presets">
          ${PRESETS.map((text) => `<button type="button" class="chip" data-action="preset" data-text="${text}">${text}</button>`).join("")}
        </div>
        <textarea id="vow-draft" class="field" maxlength="280" placeholder="부처님께 올리는 마음">${escapeHtml(state.draft)}</textarea>
        <div class="actions">
          <button type="button" class="solid" data-action="save-vow">합장하고 올리기</button>
        </div>
        ${
          state.vows.length
            ? `<ul class="vow-list">${items}</ul>`
            : `<p class="empty">아직 올린 축원이 없습니다.<br />짧은 한 줄이어도 좋습니다.</p>`
        }
      </section>
    `;
  },
  sit() {
    return `
      <section class="panel">
        <div class="minutes">
          ${[5, 10, 20, 30]
            .map(
              (minutes) =>
                `<button type="button" class="minute${minutes === state.minutes ? " is-on" : ""}" data-action="minutes" data-minutes="${minutes}" ${state.sitting ? "disabled" : ""}>${minutes}분</button>`,
            )
            .join("")}
        </div>
        <p class="timer">${formatClock(state.remaining)}</p>
        <div class="breath${state.breath === "들이쉬기" ? " is-in" : ""}" id="breath">${state.sitting ? state.breath : "숨"}</div>
        <p class="hint">${state.sitting ? "숨에만 마음을 둡니다." : "등을 세우고, 눈은 살짝 내려 둡니다."}</p>
        <div class="actions">
          <button type="button" class="solid" data-action="toggle-sit">${state.sitting ? "마치기" : "참선 시작"}</button>
          <button type="button" class="ghost" data-action="bell">종</button>
          <button type="button" class="ghost" data-action="mid-bell" aria-pressed="${state.midBell}">${state.midBell ? "중간 종 켜짐" : "중간 종 꺼짐"}</button>
        </div>
      </section>
    `;
  },
  practice() {
    const days = recentDays();
    const log = dayLog();
    return `
      <section class="panel">
        <p class="hint">이어진 정진 ${streakCount()}일</p>
        ${todayStats()}
        <p class="section-label">보름</p>
        <div class="days days-head">${["일", "월", "화", "수", "목", "금", "토"].map((name) => `<span>${name}</span>`).join("")}</div>
        <div class="days">
          ${days
            .map((day) =>
              day
                ? `<span class="day${day.on ? " is-on" : ""}${day.today ? " is-today" : ""}">${day.label}</span>`
                : `<span class="day is-empty"></span>`,
            )
            .join("")}
        </div>
        <p class="section-label">108배</p>
        <button type="button" class="bow-ring${state.justBowed ? " is-bowing" : ""}" data-action="bow" aria-label="절 한 배">
          <strong>${state.bows}</strong>
          <em>/ ${BEADS}</em>
        </button>
        <p class="rounds">절 ${state.bowRounds} 바퀴${log.bows ? ` · 오늘 ${log.bows}배` : ""}</p>
        ${liturgyBlock("refuge", "삼귀의", REFUGE)}
        ${liturgyBlock("vows", "사홍서원", GREAT_VOWS)}
        ${verseBlock("참회게", REPENTANCE)}
        ${verseBlock("십악참회", TEN_EVILS)}
        ${verseBlock("회향게", DEDICATION)}
        ${preceptBlock()}
        <div class="actions">
          <button type="button" class="ghost" data-action="sound">${state.sound ? "소리 켜짐" : "소리 꺼짐"}</button>
          <button type="button" class="ghost" data-action="reset-bows">절 처음부터</button>
        </div>
        <p class="section-label">신행 기록 보관</p>
        <p class="hint">염불·절·참선 기록과 축원문을 이 기기에 보관합니다. 파일로 백업해 두면 기기를 바꿔도 이어갈 수 있습니다.</p>
        <div class="actions backup-actions">
          <button type="button" class="ghost" data-action="backup-export">기록 백업</button>
          <label class="ghost backup-label">백업 불러오기
            <input class="backup-file" type="file" accept="application/json,.json" aria-label="신행 기록 백업 파일 선택" />
          </label>
        </div>
      </section>
    `;
  },
  chat() {
    const messages = state.chatMessages.length
      ? state.chatMessages
          .map(
            (message) => `<article class="chat-message ${message.role === "user" ? "is-user" : "is-guide"}"><span>${message.role === "user" ? "나" : "성찰 도우미"}</span><p>${escapeHtml(message.text)}</p></article>`,
          )
          .join("")
      : `<article class="chat-message is-guide"><span>성찰 도우미</span><p>지금 마음에 걸리는 일을 편하게 적어 주세요. 불교의 가르침을 하나의 관점으로 함께 살펴보겠습니다.</p></article>`;
    return `
      <section class="panel chat-panel">
        <div class="chat-note">이 대화는 부처님의 실제 응답이 아닌 AI 성찰 도우미입니다. 불교 종파와 가르침에는 여러 해석이 있을 수 있습니다.</div>
        <p class="chat-status">${CHAT_API_URL ? "AI 연결됨 · 질문은 AI 제공업체로 전송됩니다. 이 사이트는 대화를 저장하지 않습니다." : "AI 서버 연결 전입니다. 연결 후 자유로운 대화가 가능합니다."}</p>
        <div class="chat-log" role="log" aria-live="polite" aria-label="대화 내용">${messages}${state.chatPending ? `<article class="chat-message is-guide"><span>성찰 도우미</span><p>생각을 정리하고 있습니다…</p></article>` : ""}</div>
        <p class="section-label">어떤 마음을 살펴볼까요</p>
        <div class="chat-prompts">
          <button type="button" class="chip" data-action="chat-prompt" data-text="요즘 마음이 불안하고 복잡해요." ${state.chatPending ? "disabled" : ""}>불안한 마음</button>
          <button type="button" class="chip" data-action="chat-prompt" data-text="누군가에게 화가 나서 마음이 힘들어요." ${state.chatPending ? "disabled" : ""}>화와 관계</button>
          <button type="button" class="chip" data-action="chat-prompt" data-text="후회되는 일을 어떻게 받아들여야 할까요?" ${state.chatPending ? "disabled" : ""}>후회와 참회</button>
          <button type="button" class="chip" data-action="chat-prompt" data-text="어떤 선택을 해야 할지 모르겠어요." ${state.chatPending ? "disabled" : ""}>선택의 고민</button>
        </div>
        <form id="chat-form" class="chat-form">
          <textarea id="chat-input" class="field" maxlength="1000" aria-label="마음에 걸리는 일을 적어 주세요" placeholder="마음에 걸리는 일을 적어 주세요" ${state.chatPending ? "disabled" : ""}></textarea>
          <div class="actions">
            <button type="submit" class="solid" ${state.chatPending ? "disabled" : ""}>${state.chatPending ? "응답 기다리는 중" : "마음 나누기"}</button>
            <button type="button" class="ghost" data-action="chat-clear" ${state.chatPending ? "disabled" : ""}>대화 비우기</button>
          </div>
        </form>
      </section>
    `;
  },
  bath() {
    const sceneClass = [
      "bath-scene",
      state.wet ? "is-wet" : "",
      state.soapy ? "is-soapy" : "",
      state.pouring ? "is-pouring" : "",
      state.sparkling ? "is-clean" : "",
    ]
      .filter(Boolean)
      .join(" ");
    return `
      <section class="panel">
        <p class="hint">${bathHint()}</p>
        <button type="button" class="${sceneClass}" data-action="scrub" aria-label="동자승을 살살 닦기">
          ${noviceSvg()}
        </button>
        <p class="rounds">남은 때 ${state.dirt} · 오늘 ${dayLog().baths}번</p>
        <div class="actions">
          <button type="button" class="ghost${state.wet ? " is-on" : ""}" data-action="pour">물</button>
          <button type="button" class="ghost${state.soapy ? " is-on" : ""}" data-action="soap">비누</button>
          <button type="button" class="ghost" data-action="scrub">닦기</button>
          <button type="button" class="ghost" data-action="towel">수건</button>
        </div>
        ${
          state.sparkling
            ? `<div class="actions"><button type="button" class="solid" data-action="bath-again">다시 씻기기</button></div>`
            : ""
        }
      </section>
    `;
  },
};

render();

function runAction(action, target) {
  const commands = {
    offer: () => toggleOffering(target.dataset.offer),
    mantra: () => selectMantra(target.dataset.mantra),
    bead: () => tapBead(),
    moktak: () => playMoktak(),
    bell: () => playBell(),
    "reset-count": () => resetCount(),
    guide: () => toggleGuide(),
    "sutra-prev": () => moveSutra(-1),
    "sutra-next": () => moveSutra(1),
    "read-auto": () => toggleReading(),
    tempo: () => setTempo(Number(target.dataset.tempo)),
    preset: () => {
      state.draft = target.dataset.text;
      render();
    },
    "save-vow": () => saveVow(),
    "remove-vow": () => removeVow(target.dataset.id),
    minutes: () => setMinutes(Number(target.dataset.minutes)),
    "toggle-sit": () => toggleSit(),
    "mid-bell": () => toggleMidBell(),
    bow: () => tapBow(),
    "reset-bows": () => resetBows(),
    sound: () => toggleSound(),
    "backup-export": () => exportBackup(),
    "chat-prompt": () => sendChat(target.dataset.text),
    "chat-clear": () => clearChat(),
    pour: () => pourWater(),
    soap: () => addSoap(),
    scrub: () => scrubNovice(),
    towel: () => towelNovice(),
    "bath-again": () => bathAgain(),
    sing: () => playChant(target.dataset.song),
    "start-rite": () => startRite(),
    "rite-next": () => moveRite(1),
    "rite-prev": () => moveRite(-1),
    "rite-bow": () => tapRiteBow(),
    "rite-pure": () => tapRitePure(),
    "rite-bead": () => tapRiteBead(),
    "rite-offer": () => toggleOffering(target.dataset.offer),
    "leave-rite": () => show("sanctuary"),
    darani: () => toggleDarani(),
    "darani-prev": () => moveDarani(-1),
    "darani-next": () => moveDarani(1),
    precept: () => togglePrecept(target.dataset.precept),
  };
  commands[action]?.();
}

function reader() {
  if (!state.guide) return "";
  const atEnd = state.sutraLine >= SUTRA.length - 1;
  return `
    <article class="reader">
      <p class="rounds">반야심경 ${state.sutraLine + 1} / ${SUTRA.length}</p>
      <p class="reader-line" id="reader-line">${SUTRA[state.sutraLine]}</p>
      <div class="actions">
        <button type="button" class="ghost" data-action="sutra-prev">이전</button>
        <button type="button" class="ghost" data-action="sutra-next">${atEnd ? "마치기" : "다음"}</button>
        <button type="button" class="ghost" data-action="read-auto">${state.reading ? "읽는 중" : "들려 주기"}</button>
      </div>
    </article>
  `;
}

function todayLine() {
  const log = dayLog();
  const parts = [
    log.beads ? `염불 ${log.beads}` : "",
    log.bows ? `절 ${log.bows}` : "",
    log.sit ? `참선 ${formatSpan(log.sit)}` : "",
    log.reads ? `독경 ${log.reads}` : "",
    log.darani ? `다라니 ${log.darani}` : "",
    log.rites ? `예불 ${log.rites}` : "",
    log.baths ? `목욕 ${log.baths}` : "",
  ].filter(Boolean);
  if (!parts.length) return `<p class="hint">오늘의 정진은 예불, 염불, 절, 참선, 독경에서 쌓입니다.</p>`;
  return `<p class="hint">오늘 ${parts.join(" · ")}</p>`;
}

function todayStats() {
  const log = dayLog();
  const cells = [
    ["염불", String(log.beads)],
    ["절", String(log.bows)],
    ["참선", formatSpan(log.sit)],
    ["독경", String(log.reads)],
    ["예불", String(log.rites)],
    ["다라니", String(log.darani)],
  ];
  return `<div class="today">${cells.map(([label, value]) => `<span>${label}<strong>${value}</strong></span>`).join("")}</div>`;
}

function calendarCard() {
  const lunar = lunarDate();
  const marks = observances(lunar);
  const mantra = currentMantraById(suggestedMantraId(lunar));
  const leap = lunar.leap ? "윤" : "";
  return `
    <article class="calendar">
      <p class="lunar">음력 ${leap}${lunar.month}월 ${lunar.day}일</p>
      <p class="observance">${marks.length ? marks.join(" · ") : "평일 정진"}</p>
      <p class="hint">${marks.length ? "오늘은 몸과 마음을 맑히고 계를 살피는 날입니다." : "매일의 예불과 염불이 곧 수행입니다."}</p>
      <p class="hint">오늘의 정근 · ${mantra.call}</p>
    </article>
  `;
}

function verseBlock(title, lines) {
  return `
    <p class="section-label">${title}</p>
    <div class="sutra rite-text">
      ${lines.map((line) => `<p>${line}</p>`).join("")}
    </div>
  `;
}

function preceptBlock() {
  const lunar = lunarDate();
  const fasting = observances(lunar).length > 0;
  const rows = fasting ? [...PRECEPTS, ...FASTING] : PRECEPTS;
  return `
    <p class="section-label">${fasting ? "재일 팔관재" : "오계"}</p>
    <p class="hint">${fasting ? "재일에는 오계에 세 가지를 더해 하루를 맑게 지냅니다." : "하루를 시작하며 지킬 계를 마음에 새깁니다."}</p>
    <ul class="precepts">
      ${rows
        .map(
          ([id, line]) => `
            <li>
              <button type="button" class="precept${state.precepts[id] ? " is-on" : ""}" data-action="precept" data-precept="${id}" aria-pressed="${Boolean(state.precepts[id])}">
                ${line}
              </button>
            </li>`,
        )
        .join("")}
    </ul>
  `;
}

function riteView() {
  const step = RITE_STEPS[state.riteStep];
  return `
    <section class="panel">
      <p class="rounds">예불 ${state.riteStep + 1} / ${RITE_STEPS.length}</p>
      <p class="section-label">${step.title}</p>
      <p class="hint">${step.hint}</p>
      ${riteBody(step)}
      <div class="actions">
        <button type="button" class="ghost" data-action="rite-prev"${state.riteStep === 0 ? " disabled" : ""}>이전</button>
        <button type="button" class="solid" data-action="rite-next">${state.riteStep === RITE_STEPS.length - 1 ? "회향하고 마치기" : "다음"}</button>
      </div>
      <div class="actions">
        <button type="button" class="ghost" data-action="leave-rite">법당으로</button>
      </div>
    </section>
  `;
}

function riteBody(step) {
  if (step.id === "offer") {
    return `
      <div class="offerings rite-offerings">
        ${offeringButton("incense", "향", `<div class="incense"><div class="smoke"></div></div>`, "향을 사릅니다")}
        ${offeringButton("candle", "등", `<div class="candle"><div class="flame"></div></div>`, "등을 밝힙니다")}
        ${offeringButton("flower", "꽃", `<div class="flower"><div class="lotus-mini">❀</div></div>`, "꽃을 올립니다")}
        ${offeringButton("tea", "차", `<div class="tea"><div class="steam"></div></div>`, "차를 올립니다")}
      </div>
    `;
  }
  if (step.bows) {
    return `
      <button type="button" class="bow-ring${state.justBowed ? " is-bowing" : ""}" data-action="rite-bow" aria-label="절 한 배">
        <strong>${state.riteBows}</strong>
        <em>/ ${step.bows}</em>
      </button>
    `;
  }
  if (step.id === "pure") {
    return `
      <div class="sutra rite-text"><p>${PURE_MOUTH}</p></div>
      <button type="button" class="bow-ring" data-action="rite-pure" aria-label="정구업진언 한 번">
        <strong>${state.ritePure}</strong>
        <em>/ 3</em>
      </button>
    `;
  }
  if (step.id === "refuge") return liturgyBlock("refuge", "삼귀의", REFUGE);
  if (step.id === "open") return `<div class="sutra rite-text">${OPENING_VERSE.map((line) => `<p>${line}</p>`).join("")}</div>`;
  if (step.id === "sutra") return `<div class="sutra rite-text">${SUTRA.map((line) => `<p>${line}</p>`).join("")}</div>`;
  if (step.id === "darani") {
    return `
      <div class="sutra rite-text">
        ${DHARANI.map((line) => `<p>${line}</p>`).join("")}
        <p>『${DHARANI_CLOSE}』 세 번</p>
      </div>
    `;
  }
  if (step.id === "repent") {
    return `
      <div class="sutra rite-text">
        ${REPENTANCE.map((line) => `<p>${line}</p>`).join("")}
        ${TEN_EVILS.map((line) => `<p>${line}</p>`).join("")}
      </div>
    `;
  }
  if (step.id === "jeonggeun") {
    const mantra = currentMantraById(suggestedMantraId());
    return `
      <p class="call-line">${mantra.call}</p>
      <p class="mantra-line">${mantra.line}</p>
      <button type="button" class="bow-ring" data-action="rite-bead" aria-label="${mantra.line} 한 번">
        <strong>${state.riteBeads}</strong>
        <em>/ ${step.beads}</em>
      </button>
    `;
  }
  if (step.id === "vows") return liturgyBlock("vows", "사홍서원", GREAT_VOWS);
  if (step.id === "dedicate") return `<div class="sutra rite-text">${DEDICATION.map((line) => `<p>${line}</p>`).join("")}</div>`;
  return "";
}

function daraniReader() {
  if (!state.daraniOpen) return "";
  const atEnd = state.daraniLine >= DHARANI.length;
  const line = atEnd ? `『${DHARANI_CLOSE}』 세 번` : DHARANI[state.daraniLine];
  return `
    <article class="reader">
      <p class="rounds">신묘장구대다라니 ${Math.min(state.daraniLine + 1, DHARANI.length + 1)} / ${DHARANI.length + 1}</p>
      <p class="reader-line">${line}</p>
      <div class="actions">
        <button type="button" class="ghost" data-action="darani-prev">이전</button>
        <button type="button" class="ghost" data-action="darani-next">${atEnd ? "마치기" : "다음"}</button>
      </div>
    </article>
  `;
}

function offeringButton(id, label, art, hint) {
  const on = state.offerings[id];
  return `
    <button type="button" class="offer${on ? " is-on" : ""}" data-action="offer" data-offer="${id}" aria-pressed="${on}">
      ${art}
      ${label}
      <small>${on ? "올렸습니다" : hint}</small>
    </button>
  `;
}

function buddhaSvg() {
  return `
    <svg class="buddha" viewBox="0 0 280 260" role="img" aria-label="연꽃 위의 부처">
      <circle class="halo" cx="140" cy="74" r="58" fill="none" stroke="#e7c98a" stroke-opacity="0.28"/>
      <circle cx="140" cy="74" r="46" fill="none" stroke="#e7c98a" stroke-opacity="0.14"/>
      <ellipse cx="140" cy="46" rx="11" ry="8" fill="none" stroke="#e7c98a" stroke-width="1.3"/>
      <circle cx="140" cy="72" r="26" fill="none" stroke="#f3e6cf" stroke-width="1.4"/>
      <path d="M116 74c2 8 6 12 10 12M164 74c-2 8-6 12-10 12" fill="none" stroke="#e7c98a" stroke-width="1.2"/>
      <path d="M128 68h8M144 68h8" stroke="#f3e6cf" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M136 80c2 3 6 3 8 0" fill="none" stroke="#e7c98a" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M112 96c8 10 48 10 56 0" fill="none" stroke="#f3e6cf" stroke-width="1.2"/>
      <path d="M132 98v16M148 98v16" stroke="#e7c98a" stroke-opacity="0.7"/>
      <path d="M86 132c16-22 92-22 108 0 10 34-8 62-54 68-46-6-64-34-54-68z" fill="none" stroke="#f3e6cf" stroke-width="1.4"/>
      <path d="M108 150c10 16 54 16 64 0" fill="none" stroke="#e7c98a" stroke-width="1.2"/>
      <ellipse cx="140" cy="168" rx="16" ry="8" fill="none" stroke="#e7c98a"/>
      <path d="M78 196c18 18 106 18 124 0" fill="none" stroke="#f3e6cf" stroke-width="1.3"/>
      <path d="M62 214c8 14 22 18 34 8M218 214c-8 14-22 18-34 8" fill="none" stroke="#e7c98a" stroke-width="1.2"/>
      <path d="M48 232c22-20 52-24 92-24s70 4 92 24" fill="none" stroke="#e7c98a"/>
      <path d="M70 240c18-12 40-14 70-14s52 2 70 14" fill="none" stroke="#a68445"/>
      <path d="M96 246c14-8 28-8 44-8s30 0 44 8" fill="none" stroke="#f3e6cf" stroke-opacity="0.8"/>
    </svg>
  `;
}

function toggleOffering(id) {
  state.offerings = { ...state.offerings, [id]: !state.offerings[id] };
  if (state.offerings[id] && id !== "flower") playBell(0.25);
  persist();
  render();
}

function startRite() {
  stopTempo();
  stopReading();
  stopChant();
  state.riteStep = 0;
  state.riteBows = 0;
  state.riteBeads = 0;
  state.ritePure = 0;
  state.screen = "rite";
  playBell(0.28);
  render();
}

function moveRite(step) {
  const next = state.riteStep + step;
  if (next >= RITE_STEPS.length) {
    finishRite();
    return;
  }
  state.riteStep = Math.max(0, next);
  state.riteBows = 0;
  state.riteBeads = 0;
  state.ritePure = 0;
  if (step > 0) playMoktak(0.28);
  render();
}

function finishRite() {
  addPractice({ rites: 1, reads: 1, darani: 1 });
  playBell();
  persist();
  toast("예불을 회향합니다");
  state.screen = "sanctuary";
  render();
}

function tapRiteBow() {
  const goal = RITE_STEPS[state.riteStep].bows ?? 3;
  if (state.riteBows >= goal) return;
  playMoktak(0.4);
  navigator.vibrate?.(18);
  state.riteBows += 1;
  state.justBowed = true;
  addPractice({ bows: 1 });
  persist();
  render();
  state.justBowed = false;
}

function tapRitePure() {
  if (state.ritePure >= 3) return;
  playMoktak(0.32);
  state.ritePure += 1;
  persist();
  render();
}

function tapRiteBead() {
  const goal = RITE_STEPS[state.riteStep].beads ?? 21;
  if (state.riteBeads >= goal) return;
  playMoktak(0.5);
  navigator.vibrate?.(12);
  state.riteBeads += 1;
  addPractice({ beads: 1 });
  persist();
  render();
}

function toggleDarani() {
  state.daraniOpen = !state.daraniOpen;
  if (state.daraniOpen) state.daraniLine = 0;
  render();
}

function moveDarani(step) {
  const next = state.daraniLine + step;
  if (next > DHARANI.length) {
    state.daraniLine = 0;
    state.daraniOpen = false;
    addPractice({ darani: 1, reads: 1 });
    playBell(0.3);
    persist();
    toast("다라니를 회향합니다");
    render();
    return;
  }
  state.daraniLine = Math.max(0, next);
  if (step > 0) playMoktak(0.28);
  render();
}

function togglePrecept(id) {
  state.precepts = { ...state.precepts, [id]: !state.precepts[id] };
  persist();
  render();
}

function lunarDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-u-ca-chinese", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);
  const monthRaw = parts.find((part) => part.type === "month")?.value ?? "1";
  return {
    year: Number(parts.find((part) => part.type === "relatedYear")?.value ?? parts.find((part) => part.type === "year")?.value),
    month: Number.parseInt(monthRaw, 10),
    day: Number(parts.find((part) => part.type === "day")?.value),
    leap: /bis|leap/i.test(monthRaw),
  };
}

function observances(lunar = lunarDate()) {
  const marks = [];
  if (MONTHLY_FASTS[lunar.day]) marks.push(MONTHLY_FASTS[lunar.day]);
  const yearly = YEARLY_FASTS[`${lunar.month}-${lunar.day}`];
  if (yearly && !lunar.leap) marks.push(yearly);
  return marks;
}

function suggestedMantraId(lunar = lunarDate()) {
  if (!lunar.leap && ["2-8", "2-15", "4-8", "12-8"].includes(`${lunar.month}-${lunar.day}`)) return "sakyamuni";
  return DAY_MANTRA[lunar.day] ?? state.mantraId;
}

function currentMantraById(id) {
  return MANTRAS.find((item) => item.id === id) ?? MANTRAS[0];
}

function selectMantra(id) {
  state.mantraId = id;
  persist();
  render();
}

function tapBead() {
  playMoktak(0.55);
  navigator.vibrate?.(12);
  state.count += 1;
  addPractice({ beads: 1 });
  if (state.count >= BEADS) {
    state.count = 0;
    state.rounds += 1;
    playBell();
    toast("염주 한 바퀴를 회향합니다");
  }
  persist();
  render();
}

function tapBow() {
  playMoktak(0.4);
  navigator.vibrate?.(18);
  state.bows += 1;
  state.justBowed = true;
  addPractice({ bows: 1 });
  if (state.bows >= BEADS) {
    state.bows = 0;
    state.bowRounds += 1;
    playBell();
    toast("108배를 회향합니다");
  }
  persist();
  render();
  state.justBowed = false;
}

function resetBows() {
  state.bows = 0;
  persist();
  render();
}

function toggleSound() {
  state.sound = !state.sound;
  if (!state.sound) stopChant();
  persist();
  render();
}

function liturgyBlock(songId, title, rows) {
  const playing = state.chantSong === songId;
  return `
    <p class="section-label">${title}</p>
    <ul class="liturgy" data-song="${songId}">
      ${rows
        .map(
          ([name, line], index) =>
            `<li class="${playing && state.chantLine === index ? "is-singing" : ""}"><b>${name}</b><span>${line}</span></li>`,
        )
        .join("")}
    </ul>
    <div class="actions">
      <button type="button" class="ghost" data-action="sing" data-song="${songId}">${playing ? "멈추기" : `${title} 노래`}</button>
    </div>
  `;
}

function phrase(spec) {
  return spec.split(/\s+/).map((token) => {
    if (token === ".") return [0, 0.42];
    const held = token.endsWith("~");
    const name = held ? token.slice(0, -1) : token;
    return [PITCH[name], held ? 1.55 : 0.78];
  });
}

function chantNotes(text) {
  const pattern = ["G", "A", "G", "E", "D", "E", "G", "D"];
  const groups = text.split(/\s+/).filter(Boolean);
  const notes = [];
  groups.forEach((group, groupIndex) => {
    [...group].forEach((_, index) => {
      const pitch = PITCH[pattern[(groupIndex + index) % pattern.length]];
      const last = index === group.length - 1;
      notes.push([pitch, last ? 0.92 : 0.44]);
    });
    if (groupIndex < groups.length - 1) notes.push([0, 0.24]);
  });
  return notes;
}

function chantLines(songId) {
  if (songId === "sutra") return SUTRA.map((line) => [line, chantNotes(line)]);
  return (CHANTS[songId] ?? []).map(([lyric, spec]) => [lyric, phrase(spec)]);
}

function playChant(songId) {
  if (!state.sound) {
    toast("소리를 켜 주세요");
    return;
  }
  if (state.chantSong === songId) {
    stopChant();
    render();
    return;
  }
  stopChant();
  const lines = chantLines(songId);
  if (!lines.length) return;
  if (songId === "sutra") {
    stopTempo();
    stopReading();
    state.guide = true;
    state.sutraLine = 0;
  }
  state.chantSong = songId;
  state.chantLine = 0;
  const ctx = context();
  let at = ctx.currentTime + 0.08;
  lines.forEach(([lyric, notes], lineIndex) => {
    const sung = notes.filter(([freq]) => freq > 0).length;
    if (sung !== [...lyric.replaceAll(" ", "")].length) return;
    const lineStart = at;
    chantTimers.push(
      setTimeout(() => {
        state.chantLine = lineIndex;
        if (songId === "sutra") state.sutraLine = lineIndex;
        paintChant();
      }, Math.max(0, (lineStart - ctx.currentTime) * 1000)),
    );
    notes.forEach(([freq, beats]) => {
      if (freq) singNote(ctx, freq, at, beats);
      at += beats;
    });
    at += songId === "sutra" ? 0.35 : 0.55;
  });
  chantTimers.push(
    setTimeout(() => {
      const finished = songId;
      stopChant();
      if (finished === "sutra") {
        addPractice({ reads: 1 });
        persist();
        toast("독경을 마쳤습니다");
      }
      if (state.screen === "practice" || state.screen === "chant" || state.screen === "rite") render();
    }, Math.max(0, (at - ctx.currentTime) * 1000)),
  );
  render();
}

function stopChant() {
  chantTimers.forEach((id) => clearTimeout(id));
  chantTimers = [];
  chantNodes.forEach((node) => {
    try {
      node.stop();
    } catch {
      /* 이미 끝난 소리 */
    }
  });
  chantNodes = [];
  state.chantSong = null;
  state.chantLine = -1;
}

function paintChant() {
  document.querySelectorAll(".liturgy").forEach((list) => {
    const song = list.dataset.song;
    [...list.children].forEach((item, index) => {
      item.classList.toggle("is-singing", state.chantSong === song && state.chantLine === index);
    });
  });
  document.querySelectorAll("[data-action='sing']").forEach((button) => {
    const playing = state.chantSong === button.dataset.song;
    const titles = { refuge: "삼귀의", vows: "사홍서원", sutra: "반야심경" };
    const title = titles[button.dataset.song] ?? "노래";
    button.textContent = playing ? "멈추기" : `${title} 노래`;
  });
  if (state.chantSong === "sutra") {
    const line = document.querySelector("#reader-line");
    const progress = document.querySelector(".reader .rounds");
    if (line) line.textContent = SUTRA[state.sutraLine] ?? "";
    if (progress) progress.textContent = `반야심경 ${state.sutraLine + 1} / ${SUTRA.length}`;
  }
}

function singNote(ctx, freq, when, duration) {
  const osc = ctx.createOscillator();
  const breath = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = "sine";
  breath.type = "triangle";
  osc.frequency.value = freq;
  breath.frequency.value = freq * 2;
  lfo.frequency.value = 4.2;
  lfoGain.gain.value = 3.5;
  lfo.connect(lfoGain).connect(osc.frequency);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(900, when);
  filter.frequency.exponentialRampToValueAtTime(1400, when + Math.min(0.12, duration / 2));
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.16, when + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(0.12, duration - 0.04));
  const breathGain = ctx.createGain();
  breathGain.gain.value = 0.25;
  osc.connect(filter);
  breath.connect(breathGain).connect(filter);
  filter.connect(gain).connect(ctx.destination);
  osc.start(when);
  breath.start(when);
  lfo.start(when);
  const end = when + duration;
  osc.stop(end);
  breath.stop(end);
  lfo.stop(end);
  chantNodes.push(osc, breath, lfo);
}

function bathHint() {
  if (state.sparkling && state.dirt === 0) return "동자승이 환하게 웃습니다.";
  if (!state.wet) return "마당에서 놀다 흙을 묻히고 왔습니다.";
  if (state.dirt === 0) return "수건으로 물기를 닦아 주세요.";
  if (!state.soapy) return "비누를 묻히면 더 잘 씻깁니다.";
  return "살살 닦아 주세요.";
}

function pourWater() {
  state.wet = true;
  state.pouring = true;
  state.sparkling = false;
  playWater();
  render();
  setTimeout(() => {
    state.pouring = false;
    if (state.screen === "bath") render();
  }, 700);
}

function addSoap() {
  if (!state.wet) {
    toast("먼저 따뜻한 물을 부어 주세요");
    return;
  }
  state.soapy = true;
  state.sparkling = false;
  render();
}

function scrubNovice() {
  if (!state.wet) {
    toast("물이 있어야 닦을 수 있습니다");
    return;
  }
  if (state.dirt === 0) {
    toast("때는 이미 씻겼습니다");
    return;
  }
  state.dirt = Math.max(0, state.dirt - (state.soapy ? 22 : 10));
  state.sparkling = false;
  playWater(0.16);
  if (state.dirt === 0) toast("때가 말끔합니다. 수건을 건네 주세요");
  render();
}

function towelNovice() {
  if (state.dirt > 0) {
    toast("아직 흙이 남아 있습니다");
    return;
  }
  if (state.sparkling) return;
  state.wet = false;
  state.soapy = false;
  state.sparkling = true;
  addPractice({ baths: 1 });
  playBell(0.28);
  persist();
  toast("동자승이 깨끗해졌습니다");
  render();
}

function bathAgain() {
  state.dirt = 68;
  state.wet = false;
  state.soapy = false;
  state.pouring = false;
  state.sparkling = false;
  render();
}

function noviceSvg() {
  const dirt = (state.dirt / 100).toFixed(2);
  return `
    <svg class="novice" viewBox="0 0 280 240" aria-hidden="true">
      <path class="stream" d="M214 18c6 28 2 52-8 78" fill="none" stroke="#f3e6cf" stroke-width="3" stroke-linecap="round"/>
      <path d="M78 168c18-36 106-36 124 0v28c-20 18-104 18-124 0z" fill="#1c1611" stroke="#f3e6cf" stroke-width="1.4"/>
      <path d="M118 150c8 16 36 16 44 0" fill="none" stroke="#e7c98a" stroke-width="1.2"/>
      <ellipse cx="140" cy="176" rx="18" ry="7" fill="none" stroke="#e7c98a"/>
      <circle cx="140" cy="108" r="30" fill="#1c1611" stroke="#f3e6cf" stroke-width="1.5"/>
      <path d="M112 108c2 10 4 14 8 14M168 108c-2 10-4 14-8 14" fill="none" stroke="#e7c98a" stroke-width="1.2"/>
      <path d="M124 104h10M146 104h10" stroke="#e7c98a" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M130 120c5 5 15 5 20 0" fill="none" stroke="#e7c98a" stroke-width="1.3" stroke-linecap="round"/>
      <ellipse class="dirt" cx="116" cy="118" rx="8" ry="5" opacity="${dirt}"/>
      <ellipse class="dirt" cx="96" cy="176" rx="12" ry="6" opacity="${dirt}"/>
      <ellipse class="dirt" cx="186" cy="170" rx="11" ry="5" opacity="${dirt}"/>
      <ellipse cx="140" cy="198" rx="100" ry="24" fill="#e7c98a" fill-opacity="${state.wet ? "0.18" : "0.05"}" stroke="#e7c98a" stroke-width="1.5"/>
      <path d="M48 196c12 30 172 30 184 0" fill="none" stroke="#a68445" stroke-width="1.4"/>
      <circle class="bubble" cx="188" cy="146" r="6" fill="none" stroke="#f3e6cf"/>
      <circle class="bubble" cx="204" cy="160" r="4" fill="none" stroke="#f3e6cf"/>
      <circle class="bubble" cx="78" cy="154" r="5" fill="none" stroke="#f3e6cf"/>
      <path class="spark" d="M70 78l4 9 4-9-4-9zM206 64l3 7 3-7-3-7z" fill="#e7c98a"/>
    </svg>
  `;
}

function toggleMidBell() {
  state.midBell = !state.midBell;
  persist();
  render();
}

function toggleGuide() {
  state.guide = !state.guide;
  if (!state.guide) {
    stopReading();
    if (state.chantSong === "sutra") stopChant();
  }
  render();
}

function moveSutra(step) {
  const next = state.sutraLine + step;
  if (next >= SUTRA.length) {
    finishSutra();
    return;
  }
  state.sutraLine = Math.max(0, next);
  if (step > 0) playMoktak(0.28);
  paintReader();
}

function finishSutra() {
  stopReading();
  state.sutraLine = 0;
  addPractice({ reads: 1 });
  playBell(0.3);
  persist();
  toast("독경을 마쳤습니다");
  render();
}

function toggleReading() {
  if (state.reading) {
    stopReading();
    render();
    return;
  }
  stopTempo();
  state.guide = true;
  state.reading = true;
  readTimer = setInterval(() => moveSutra(1), 4500);
  render();
}

function stopReading() {
  clearInterval(readTimer);
  readTimer = null;
  state.reading = false;
}

function setTempo(ms) {
  stopTempo();
  if (ms > 0) {
    stopReading();
    if (state.chantSong === "sutra") stopChant();
    state.tempo = ms;
    tempoTimer = setInterval(() => tapBead(), ms);
  }
  render();
}

function stopTempo() {
  clearInterval(tempoTimer);
  tempoTimer = null;
  state.tempo = 0;
}

function paintReader() {
  const line = view.querySelector("#reader-line");
  const progress = view.querySelector(".reader .rounds");
  const next = view.querySelector("[data-action='sutra-next']");
  if (!line || state.screen !== "chant") {
    render();
    return;
  }
  line.textContent = SUTRA[state.sutraLine];
  if (progress) progress.textContent = `반야심경 ${state.sutraLine + 1} / ${SUTRA.length}`;
  if (next) next.textContent = state.sutraLine >= SUTRA.length - 1 ? "마치기" : "다음";
}

function resetCount() {
  state.count = 0;
  persist();
  render();
}

function saveVow() {
  const text = state.draft.trim();
  if (!text) {
    toast("마음을 한 줄 적어 주십시오");
    return;
  }
  state.vows = [{ id: createId(), text, createdAt: new Date().toISOString() }, ...state.vows].slice(0, 30);
  state.draft = "";
  playBell(0.3);
  persist();
  toast("축원을 올렸습니다");
  render();
}

function removeVow(id) {
  state.vows = state.vows.filter((vow) => vow.id !== id);
  persist();
  render();
}

function setMinutes(minutes) {
  if (state.sitting) return;
  state.minutes = minutes;
  state.remaining = minutes * 60;
  persist();
  render();
}

function toggleSit() {
  if (state.sitting) {
    stopSit(false);
    return;
  }
  state.sitting = true;
  state.remaining = state.minutes * 60;
  state.breath = "들이쉬기";
  playBell(0.35);
  sitTimer = setInterval(() => {
    state.remaining -= 1;
    const half = Math.floor((state.minutes * 60) / 2);
    if (state.midBell && state.remaining === half) playBell(0.22);
    if (state.remaining <= 0) {
      state.remaining = 0;
      stopSit(true);
      return;
    }
    paintSit();
  }, 1000);
  breathTimer = setInterval(() => {
    state.breath = state.breath === "들이쉬기" ? "내쉬기" : "들이쉬기";
    paintSit();
  }, 4000);
  render();
}

function stopSit(finished) {
  clearInterval(sitTimer);
  clearInterval(breathTimer);
  const elapsed = finished ? state.minutes * 60 : state.minutes * 60 - state.remaining;
  if (elapsed > 0) addPractice({ sit: elapsed });
  state.sitting = false;
  state.breath = "들이쉬기";
  if (finished) {
    playBell();
    toast("참선을 회향합니다");
  }
  state.remaining = state.minutes * 60;
  persist();
  render();
}

function paintSit() {
  if (state.screen !== "sit") return;
  const clock = view.querySelector(".timer");
  const breath = view.querySelector("#breath");
  if (clock) clock.textContent = formatClock(state.remaining);
  if (breath) {
    breath.textContent = state.breath;
    breath.classList.toggle("is-in", state.breath === "들이쉬기");
  }
}

function currentMantra() {
  return currentMantraById(state.mantraId);
}

function greetingFor(date) {
  const hour = date.getHours();
  if (hour < 5) return "깊은 밤";
  if (hour < 7) return "새벽 예불";
  if (hour < 11) return "아침 기도";
  if (hour < 17) return "낮 기도";
  if (hour < 21) return "저녁 예불";
  return "밤 기도";
}

function dayIndex() {
  const now = new Date();
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

function formatClock(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function formatWhen(iso) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
}

function todayKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function emptyLog() {
  return { beads: 0, bows: 0, sit: 0, reads: 0, baths: 0, rites: 0, darani: 0 };
}

function dayLog(key = todayKey()) {
  return { ...emptyLog(), ...state.days[key] };
}

function addPractice(partial) {
  const key = todayKey();
  const current = dayLog(key);
  state.days = {
    ...state.days,
    [key]: {
      beads: current.beads + (partial.beads ?? 0),
      bows: current.bows + (partial.bows ?? 0),
      sit: current.sit + (partial.sit ?? 0),
      reads: current.reads + (partial.reads ?? 0),
      baths: current.baths + (partial.baths ?? 0),
      rites: current.rites + (partial.rites ?? 0),
      darani: current.darani + (partial.darani ?? 0),
    },
  };
}

function practiced(log) {
  if (!log) return false;
  return log.beads + log.bows + log.sit + (log.reads ?? 0) + (log.baths ?? 0) + (log.rites ?? 0) + (log.darani ?? 0) > 0;
}

function streakCount() {
  let count = 0;
  const cursor = new Date();
  if (!practiced(state.days[todayKey(cursor)])) cursor.setDate(cursor.getDate() - 1);
  while (practiced(state.days[todayKey(cursor)])) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function recentDays(length = 14) {
  const dates = Array.from({ length }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (length - 1 - index));
    const key = todayKey(date);
    return { key, label: date.getDate(), on: practiced(state.days[key]), today: key === todayKey() };
  });
  const leading = new Date(`${dates[0].key}T00:00:00`).getDay();
  return [...Array.from({ length: leading }, () => null), ...dates];
}

function pruneDays(days) {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 90);
  const min = todayKey(cutoff);
  return Object.fromEntries(Object.entries(days).filter(([key]) => key >= min));
}

function formatSpan(seconds) {
  const total = seconds ?? 0;
  if (total < 60) return `${total}초`;
  return `${Math.round(total / 60)}분`;
}

function persist() {
  const { offerings, mantraId, count, rounds, vows, minutes, bows, bowRounds, sound, midBell, precepts } = state;
  const days = pruneDays(state.days);
  state.days = days;
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      offerings,
      mantraId,
      count,
      rounds,
      vows,
      minutes,
      bows,
      bowRounds,
      days,
      sound,
      midBell,
      precepts,
      preceptDate: todayKey(),
    }),
  );
}

async function sendChat(prompt) {
  if (state.chatPending) return;
  const input = view.querySelector("#chat-input");
  const text = String(prompt ?? input?.value ?? "").trim();
  if (!text) return;
  state.chatMessages.push({ role: "user", text: text.slice(0, 1000) });

  if (!CHAT_API_URL) {
    state.chatMessages.push({ role: "guide", text: reflectOn(text) });
    render();
    const log = view.querySelector(".chat-log");
    if (log) log.scrollTop = log.scrollHeight;
    return;
  }

  state.chatPending = true;
  const requestId = ++state.chatRequestId;
  render();
  const log = view.querySelector(".chat-log");
  if (log) log.scrollTop = log.scrollHeight;
  try {
    const response = await fetch(CHAT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: state.chatMessages.slice(-12).map((message) => ({
          role: message.role === "guide" ? "assistant" : "user",
          content: message.text,
        })),
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "응답을 가져오지 못했습니다.");
    if (requestId !== state.chatRequestId) return;
    state.chatMessages.push({ role: "guide", text: String(result.reply ?? "").slice(0, 5000) || "답변이 비어 있습니다. 다시 질문해 주세요." });
  } catch {
    if (requestId === state.chatRequestId) state.chatMessages.push({ role: "guide", text: "AI 연결에 실패했습니다. 잠시 뒤 다시 시도해 주세요." });
  } finally {
    if (requestId === state.chatRequestId) {
      state.chatPending = false;
      render();
      const currentLog = view.querySelector(".chat-log");
      if (currentLog) currentLog.scrollTop = currentLog.scrollHeight;
    }
  }
}

function clearChat() {
  state.chatRequestId += 1;
  state.chatPending = false;
  state.chatMessages = [];
  render();
}

function reflectOn(text) {
  if (/(죽|상실|그리워|떠나보|장례)/.test(text)) {
    return "소중한 이를 잃은 마음 앞에서는 서둘러 뜻을 찾지 않아도 됩니다. 불교의 무상은 슬픔을 없애라는 말이 아니라, 지금의 슬픔도 있는 그대로 살피라는 가르침으로 받아들일 수 있습니다. 오늘은 그 사람에게 전하고 싶은 마음을 한 문장 적거나, 믿을 만한 사람과 함께 있어도 좋겠습니다. 어떤 점이 가장 그리우신가요?";
  }
  if (/(불안|걱정|두렵|초조|잠이 안)/.test(text)) {
    return "불안한 마음을 밀어내려 하기보다, 먼저 '지금 걱정이 일어났구나' 하고 알아차려 보세요. 호흡이 들어오고 나가는 것을 몇 번 살핀 뒤, 지금 확인할 수 있는 사실과 아직 오지 않은 상상을 나누어 보는 것도 도움이 됩니다. 당장 할 수 있는 작은 한 걸음은 무엇일까요?";
  }
  if (/(화가|분노|미워|원망|다툼)/.test(text)) {
    return "화가 난 마음도 살펴볼 만한 마음입니다. 바로 말하거나 행동하기 전에 잠시 멈추고, 내 안의 어떤 바람이나 상처가 건드려졌는지 살펴보세요. 자비는 잘못을 모른 척하는 것이 아니라, 해를 줄이는 방식으로 경계를 세우는 일도 포함합니다. 지금 필요한 것은 거리 두기일까요, 차분한 대화일까요?";
  }
  if (/(후회|잘못|죄책|참회|미안)/.test(text)) {
    return "후회를 알아차리는 일은 이미 돌아봄의 시작입니다. 자신을 벌주는 데 머무르기보다, 누구에게 어떤 영향이 있었는지 살피고 가능한 사과나 바로잡음을 실천해 보세요. 다음에는 무엇을 다르게 할지 작게 정하는 것도 정진이 될 수 있습니다. 지금 할 수 있는 회복의 한 걸음은 무엇인가요?";
  }
  if (/(선택|결정|어떻게 해야|고민|갈림길)/.test(text)) {
    return "답을 급히 정하기 전에 선택마다 따르는 조건과 영향을 차분히 살펴보세요. 불교의 연기 관점은 일이 혼자 생기지 않고 여러 조건에 기대어 일어난다고 봅니다. 나와 주변 사람에게 해를 줄이는 방향, 지금 지킬 수 있는 원칙을 기준으로 두 선택을 적어 보면 어떨까요?";
  }
  if (/(수행|정진|염불|참선|계율|불교|부처님|경전)/.test(text)) {
    return "수행은 특별한 순간에만 있는 일이 아니라, 마음과 행동을 꾸준히 살피는 데서 시작할 수 있습니다. 염불·참선·독경 가운데 지금 생활에 무리 없이 이어갈 한 가지를 정하고, 자비와 해치지 않음을 일상에서 실천해 보세요. 어떤 수행을 더 알아보고 싶으신가요?";
  }
  return "말씀해 주신 마음을 조금 더 천천히 살펴볼게요. 불교의 가르침을 빌리면, 경험을 있는 그대로 알아차리고 그 마음이 나와 다른 사람에게 어떤 영향을 주는지 보는 것이 출발점이 될 수 있습니다. 지금 가장 힘든 부분이나 바라는 점을 한 가지 더 들려주실래요?";
}

function exportBackup() {
  const backup = {
    format: "buddha-prayer-backup",
    version: 1,
    exportedAt: new Date().toISOString(),
    data: {
      days: pruneDays(state.days),
      vows: state.vows,
      count: state.count,
      rounds: state.rounds,
      bows: state.bows,
      bowRounds: state.bowRounds,
    },
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `불교_신행기록_${todayKey()}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("신행 기록을 백업했습니다");
}

async function restoreBackup(file) {
  try {
    const backup = JSON.parse(await file.text());
    if (backup?.format !== "buddha-prayer-backup" || backup?.version !== 1 || !backup.data || typeof backup.data !== "object") {
      throw new Error("이 앱의 신행 백업 파일이 아닙니다");
    }

    const importedDays = Object.fromEntries(
      Object.entries(backup.data.days ?? {})
        .filter(([key, log]) => /^\\d{4}-\\d{2}-\\d{2}$/.test(key) && log && typeof log === "object")
        .map(([key, log]) => [
          key,
          Object.fromEntries(
            ["beads", "bows", "sit", "reads", "baths", "rites", "darani"].map((name) => [
              name,
              Math.max(0, Number.isFinite(Number(log[name])) ? Math.floor(Number(log[name])) : 0),
            ]),
          ),
        ]),
    );
    const mergedDays = { ...state.days };
    for (const [key, incoming] of Object.entries(importedDays)) {
      const current = { ...emptyLog(), ...mergedDays[key] };
      mergedDays[key] = Object.fromEntries(
        Object.keys(emptyLog()).map((name) => [name, Math.max(current[name], incoming[name])]),
      );
    }

    const importedVows = Array.isArray(backup.data.vows)
      ? backup.data.vows
          .filter((vow) => vow && typeof vow.text === "string" && vow.text.trim())
          .map((vow) => ({
            id: typeof vow.id === "string" ? vow.id : createId(),
            text: vow.text.trim().slice(0, 280),
            createdAt: Number.isFinite(Date.parse(vow.createdAt)) ? vow.createdAt : new Date().toISOString(),
          }))
      : [];
    const vowsById = new Map([...state.vows, ...importedVows].map((vow) => [vow.id, vow]));
    state.days = pruneDays(mergedDays);
    state.vows = [...vowsById.values()].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)).slice(0, 30);
    state.count = Math.max(state.count, safeCounter(backup.data.count));
    state.rounds = Math.max(state.rounds, safeCounter(backup.data.rounds));
    state.bows = Math.max(state.bows, safeCounter(backup.data.bows));
    state.bowRounds = Math.max(state.bowRounds, safeCounter(backup.data.bowRounds));
    persist();
    render();
    toast("백업 기록을 기존 기록에 합쳤습니다");
  } catch (error) {
    toast(error instanceof Error ? error.message : "백업 파일을 읽지 못했습니다");
  }
}

function safeCounter(value) {
  return Math.max(0, Number.isFinite(Number(value)) ? Math.floor(Number(value)) : 0);
}

function toast(message) {
  document.querySelector(".toast")?.remove();
  const node = document.createElement("p");
  node.className = "toast";
  node.textContent = message;
  document.body.append(node);
  setTimeout(() => node.remove(), 2200);
}

function createId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `vow-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function context() {
  audioCtx ??= new AudioContext();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playMoktak(volume = 0.7) {
  if (!state.sound) return;
  const ctx = context();
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(210, now);
  osc.frequency.exponentialRampToValueAtTime(70, now + 0.09);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const noise = ctx.createBufferSource();
  const band = ctx.createBiquadFilter();
  const noiseGain = ctx.createGain();
  noise.buffer = noiseBuffer;
  band.type = "bandpass";
  band.frequency.value = 900;
  noiseGain.gain.value = volume * 0.35;
  noise.connect(band).connect(noiseGain).connect(ctx.destination);
  noise.start(now);
}

function playWater(volume = 0.28) {
  if (!state.sound) return;
  const ctx = context();
  const now = ctx.currentTime;
  const frames = Math.floor(ctx.sampleRate * 0.35);
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    const fade = 1 - i / data.length;
    data[i] = (Math.random() * 2 - 1) * fade * fade;
  }
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = 1400;
  filter.Q.value = 0.6;
  gain.gain.value = volume;
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(now);
}

function playBell(volume = 0.45) {
  if (!state.sound) return;
  const ctx = context();
  const now = ctx.currentTime;
  [392, 588, 784].forEach((frequency, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = frequency;
    const level = volume / (index + 1.4);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(level, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 2.7);
  });
}
