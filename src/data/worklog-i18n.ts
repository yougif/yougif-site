/**
 * 공개 작업 로그(/worklog/) 문구 (KO / EN / JA).
 *
 * 페이지 구조는 `components/yougif/YougifWorklog.astro` 하나이고,
 * 언어별 문구만 여기서 갈아 끼운다. 이미지는 `public/assets/media/worklog/`.
 *
 * 규칙: 이름·계정·로컬 경로·아바타 ID·스트림 키는 이 파일에 넣지 않는다.
 * 수치는 다시 쓸 수 있는 값이라 반올림하지 않는다.
 */
import type { Locale } from "./yougif-i18n";

export type LogTone = "done" | "partial" | "wip";

export type LogFigure = {
  src: string;
  alt: string;
  tag: string;
  caption: string;
};

export type LogEntry = {
  id: string;
  no: string;
  category: string;
  date: string;
  title: string;
  lead: string;
  statusLabel: string;
  tone: LogTone;
  points: { title: string; body: string }[];
  specs: { label: string; value: string }[];
  figures?: LogFigure[];
};

export type WorklogCopy = {
  title: string;
  description: string;
  eyebrow: string;
  h1Latin: string;
  h1Korean: string;
  lead: string;
  chips: string[];
  navAria: string;
  nav: { no: string; label: string; href: string }[];
  langSwitchAria: string;
  homeLabel: string;
  index: { kicker: string; title: string; lead: string; aria: string };
  labels: { points: string; specs: string; status: string; total: string };
  entries: LogEntry[];
  chart: {
    kicker: string;
    title: string;
    lead: string;
    unit: string;
    aria: string;
    rows: { label: string; value: number; note: string }[];
    foot: string;
  };
  /** Only while an item is still running. Omitted once every entry is closed. */
  progress?: LogEntry;
  principles: { kicker: string; title: string; lead: string; items: { title: string; body: string }[] };
  footer: { note: string; home: string; relay: string; youtube: string; x: string };
};

const media = "assets/media/worklog/";

/* ------------------------------------------------------------------ 한국어 */

const ko: WorklogCopy = {
  title: "공개 작업 로그 | 유기프 YOUGIF",
  description:
    "유기프 아바타 세팅, NDMF 최적화, 송출 자동화 실험을 수치와 검증 상태로 남기는 공개 작업 로그.",
  eyebrow: "WORKLOG / PUBLIC BUILD LOG",
  h1Latin: "WORKLOG",
  h1Korean: "세팅은 기록으로 남는다",
  lead: "링 위에서 쓰는 아바타와 송출 환경을 어떻게 만들었는지, 어떤 수치를 넣었고 어디까지 확인했는지 남깁니다. 확인된 것과 아직 모르는 것을 나눠 적고, 계정·경로·키는 싣지 않습니다.",
  chips: ["최근 갱신 2026-12-18", "기록 7건", "수치와 검증 상태 표기"],
  navAria: "작업 로그 목차",
  nav: [
    { no: "01", label: "키 170cm", href: "#log-170" },
    { no: "02", label: "밝기 통일", href: "#log-llc" },
    { no: "03", label: "최적화 QA", href: "#log-ndmf" },
    { no: "04", label: "단독 송출", href: "#log-obs" },
    { no: "05", label: "트래킹 로그", href: "#log-tracking" },
    { no: "06", label: "대회 준비", href: "#log-rbc3" },
    { no: "07", label: "Doorman 통합", href: "#log-doorman" }
  ],
  langSwitchAria: "언어 선택",
  homeLabel: "홈",
  index: {
    kicker: "Index",
    title: "일곱 개의 기록",
    lead: "아바타 세팅 두 건, 최적화 기준, 송출과 트래킹, 대회 준비 파이프라인, 그리고 Doorman 트래커 통합. 아래로 내려가면 수치와 근거까지 붙어 있습니다.",
    aria: "기록 목록"
  },
  labels: { points: "한 일과 배운 것", specs: "수치", status: "상태", total: "기록" },
  entries: [
    {
      id: "log-170",
      no: "01",
      category: "AVATAR · SCALE",
      date: "2026-12-17",
      title: "170cm 실측 비율과 눈높이 시점",
      lead: "아바타 키가 작으면 링 위에서 상대와 눈이 맞지 않고 촬영 시점도 어긋납니다. 균등 스케일로 정수리 170.02cm를 맞추고, 그 키에 맞춰 ViewPosition을 다시 계산했습니다.",
      statusLabel: "완료 · 인게임 확인 대기",
      tone: "done",
      points: [
        {
          title: "스케일은 한 번에, 균등하게",
          body: "Pumkin's Avatar Tools의 균등 스케일 1.329를 적용해 원본 127.93cm를 170.02cm로 올렸습니다. x·y·z를 따로 만지면 실루엣이 찌그러지므로 균등 배율 하나만 씁니다."
        },
        {
          title: "시점은 눈높이 기준으로",
          body: "키만 키우면 카메라가 발밑을 보게 됩니다. 눈높이 150.75cm를 기준으로 ViewPosition을 (0, 1.5075, 0.068)로 다시 잡아, 눈과 카메라가 같은 높이에 오도록 했습니다."
        },
        {
          title: "PC와 Android에 같은 값",
          body: "스케일과 시점이 빌드마다 달라지면 대회에서 어긋나므로, PC·Android 빌드에 같은 값을 넣고 업로드된 번들에서도 scale 1.329 · VP (0, 1.5075, 0.068)를 다시 확인했습니다."
        },
        {
          title: "전신으로 확인한다",
          body: "상반신만 보면 소매·손목·신발에서 어긋난 것을 놓칩니다. 앞·옆 전신 렌더를 남겨 두고 다음 작업의 기준으로 씁니다."
        }
      ],
      specs: [
        { label: "원본 키", value: "127.93cm (scale 1.0)" },
        { label: "적용 스케일", value: "1.329 · 균등" },
        { label: "정수리", value: "170.02cm" },
        { label: "눈높이", value: "150.75cm" },
        { label: "ViewPosition", value: "(0, 1.5075, 0.068)" },
        { label: "빌드", value: "PC · Android 동일 값" }
      ],
      figures: [
        {
          src: `${media}manuka-170-before.webp`,
          alt: "170cm 적용 전 아바타 정면 전신",
          tag: "BEFORE · scale 1.0",
          caption: "적용 전. 같은 화면에서 아바타가 작게 잡힙니다."
        },
        {
          src: `${media}manuka-170-front.webp`,
          alt: "170cm 적용 후 아바타 정면 전신",
          tag: "AFTER · scale 1.329",
          caption: "적용 후 정면. 정수리 170.02cm, 눈높이 150.75cm."
        },
        {
          src: `${media}manuka-170-side.webp`,
          alt: "170cm 적용 후 아바타 측면 전신",
          tag: "AFTER · side",
          caption: "측면에서도 소매·허리·발 높이가 함께 올라간 것을 확인합니다."
        }
      ]
    },
    {
      id: "log-llc",
      no: "02",
      category: "AVATAR · LIGHT",
      date: "2026-12-17",
      title: "월드마다 다른 밝기, 아바타 파라미터로 통일",
      lead: "월드 조명에 따라 얼굴이 타거나 어둡게 죽는 문제를 아바타 파라미터로 잡았습니다. 원본을 건드리지 않도록 복제본에만 적용하고, 파라미터는 16bit 압축으로 묶었습니다.",
      statusLabel: "적용·업로드 완료 · 인게임 확인 대기",
      tone: "done",
      points: [
        {
          title: "원본은 그대로, 복제본에만",
          body: "원본 아바타를 복제해 블루프린트를 Detach하고 새 아바타로 업로드했습니다. 작업 전후 원본의 이름·갱신 시각·이미지·플랫폼 정보가 같은 것을 API로 대조했습니다."
        },
        {
          title: "16bit로 묶는 파라미터 압축",
          body: "Light Limit Changer v2(2.14.0)의 파라미터 압축을 켜서 동기화 비트를 202 → 218/256으로 정리했습니다. 파라미터 수는 112 → 157로 늘었지만 동기화 비용은 16bit 한 쌍(Index Int + Value Float)으로 묶입니다."
        },
        {
          title: "앵커와 바운드 통일",
          body: "MeshSettings 오버라이드를 켜서 앵커를 Chest, root bone을 Hips, bounds를 2×2×2로 통일했습니다. 병합 과정에서 빌드 렌더러가 6 → 5로 줄었고 메시·셰이프키 합은 그대로였습니다."
        },
        {
          title: "압축의 대가",
          body: "압축 모드에서는 값을 바꿔도 다른 사람 화면에 조금 늦게 반영될 수 있습니다. 그래서 메뉴 동작과 동기화는 아직 '확인 대기'로 표시합니다."
        }
      ],
      specs: [
        { label: "패키지", value: "Light Limit Changer v2 · 2.14.0" },
        { label: "파라미터", value: "112 → 157" },
        { label: "동기화 비트", value: "202 → 218 / 256" },
        { label: "압축", value: "16bit · Index Int + Value Float" },
        { label: "앵커 / 바운드", value: "Chest · Hips / 2×2×2" },
        { label: "빌드 렌더러", value: "6 → 5 (메시 병합)" }
      ]
    },
    {
      id: "log-ndmf",
      no: "03",
      category: "AVATAR · QA",
      date: "2026-12",
      title: "NDMF 비파괴 최적화와 검수 기준",
      lead: "아바타를 직접 깎지 않고 빌드 시점에만 정리합니다. 대신 무엇을 줄이고 무엇을 남길지 기준을 먼저 정해 두고, 매 빌드마다 같은 순서로 확인합니다.",
      statusLabel: "기준 확정 · 계속 적용",
      tone: "partial",
      points: [
        {
          title: "얼굴 메시는 감량하지 않는다",
          body: "자동 감량은 표정 쉐이프키와 눈·눈썹을 먼저 망칩니다. 얼굴 메시는 손대지 않고 몸·의상 위주로 줄입니다."
        },
        {
          title: "씬은 그대로, 빌드만 가볍게",
          body: "Modular Avatar와 AAO의 TraceAndOptimize·RemoveMeshInBox를 써서 씬은 손대지 않고 빌드 결과만 정리합니다. 원본 FBX와 머티리얼을 남겨 두어 언제든 되돌릴 수 있습니다."
        },
        {
          title: "Android는 셰이더부터",
          body: "퀘스트 빌드는 lilToon이 통째로 막힙니다. 활성 렌더러만 모바일 셰이더로 바꾸는 방식은 비활성 오브젝트의 lilToon 때문에 실패하는 것을 실측으로 확인했고, 그래서 Android는 셰이더 교체를 먼저 끝내고 최적화를 겁니다."
        },
        {
          title: "검수 체크리스트",
          body: "전후 전신 렌더(앞·옆), 쉐이프키 목록, 표정 8종, 복싱 포즈(잽·스트레이트·리커버리), 손·손목·소매·신발, 빌드 에러 0과 경고 목록. 이 순서를 매번 그대로 돌립니다."
        }
      ],
      specs: [
        { label: "얼굴 메시 감량", value: "0" },
        { label: "빌드 에러", value: "0 · 경고는 목록으로 따로 기록" },
        { label: "검수 렌더", value: "앞 · 옆 전신" },
        { label: "표정 검수", value: "8종 + 복싱 포즈" }
      ]
    },
    {
      id: "log-obs",
      no: "04",
      category: "BROADCAST · OBS",
      date: "2026-12-17",
      title: "SOOP 단독 송출 프로필과 채팅 수신 트러블슈팅",
      lead: "대회 규정이 단독 송출이라, 멀티송출 구성에서 SOOP만 나가도록 프로필을 새로 만들었습니다. 이어서 채팅 오버레이(Social Stream Ninja)가 방송 채팅을 받지 못하는 문제를 추적했습니다.",
      statusLabel: "설정 완료 · 수신 미확인",
      tone: "partial",
      points: [
        {
          title: "메인 출력부터 바꿔야 한다",
          body: "원래 프로필의 메인 출력은 멀티송출 플러그인과 묶여 있어서, 플러그인만 지우면 '방송 시작'이 다른 곳으로 나갑니다. 그래서 메인 출력을 SOOP RTMP로 옮기고 멀티송출 타깃을 정리한 복제 프로필을 만들었습니다."
        },
        {
          title: "인코더는 규정 값으로",
          body: "CBR 6000kbps, 키프레임 2초, AAC 160kbps로 맞췄습니다. 원본 프로필과 씬은 손대지 않고 파일 해시로 확인했습니다."
        },
        {
          title: "첫 가설은 틀렸다",
          body: "처음엔 비밀번호 방이라 채팅이 막힌다고 봤습니다. 그런데 공개 방송 페이지에 #chat_area · #chatbox · .chatting-list-item · #write_area가 모두 있고 수집기 선택자와 일치했습니다. 방 설정 문제가 아니었습니다."
        },
        {
          title: "진짜 원인은 소스 카드",
          body: "수집기 화면에서 같은 목록의 다른 플랫폼 카드는 'WebSocket connected'가 떠 있는데 SOOP 카드만 연결 상태 줄이 없었고, Reload·Activate가 눌려도 반응이 없었습니다. 로그 검색도 soop 0건이었습니다. 방이 막은 게 아니라 소스가 활성화되지 않은 상태였습니다."
        },
        {
          title: "남은 검증",
          body: "공개 방송을 짧게 켜서 SOOP 카드를 새로 추가하고, dock을 먼저 열어 둔 상태로 채팅이 실제로 뜨는지 확인하는 단계가 남았습니다. 방송 키와 세션 주소는 기록하지 않습니다."
        }
      ],
      specs: [
        { label: "출력", value: "SOOP RTMP · rtmp_custom" },
        { label: "영상", value: "CBR 6000 · keyint 2초" },
        { label: "오디오", value: "AAC 160kbps" },
        { label: "멀티송출 타깃", value: "프로필에서 제거" },
        { label: "채팅 수집", value: "Social Stream Ninja 소스 카드" }
      ]
    },
    {
      id: "log-tracking",
      no: "05",
      category: "TRACKING · LOGS",
      date: "2026-12-17",
      title: "로그로 트래커 튐을 좁히는 방법",
      lead: "증상은 '가끔 튄다'였고, 로그에는 그 순간이 초 단위로 남아 있습니다. 상실 이벤트를 트래커별로 세고 유형을 나누자, 네 개 중 하나에 문제가 몰려 있는 것이 보였습니다.",
      statusLabel: "분석 완료 · 원인 미확정",
      tone: "partial",
      points: [
        {
          title: "먼저 세고, 나중에 해석",
          body: "추적 상실(coasting → lost) 이벤트를 분 단위로 집계하고 트래커별 합계를 냈습니다. 총 상실 52건 중 33건이 한 대였고, 자세 불일치 재획득 22건 중 18건도 같은 트래커였습니다."
        },
        {
          title: "유형을 나눠야 원인이 보인다",
          body: "'2초 이상 빛 없음', '자세 불일치로 재획득', '10cm·2° 초과로 프레임 버림'으로 나눠 셉니다. 이번엔 그 트래커만 기준 스케일 보정을 못 받은 흔적(similar CAD but scale mismatch)이 남아 있었습니다."
        },
        {
          title: "배제도 증거다",
          body: "USB 끊김·수신기 탈락·드라이버 크래시는 로그에 흔적이 없었고, 같은 시간대 Windows 장치 이벤트도 0건이었습니다. '없다'를 확인하는 것도 절반입니다."
        },
        {
          title: "로그는 상관관계까지",
          body: "배터리·착용 위치·가림은 로그에 남지 않습니다. 그래서 다음 세션은 트래커 위치를 바꿔 A/B로 확인하고, 튄 시각을 직접 적어 표와 대조하는 순서로 잡았습니다."
        },
        {
          title: "가장 싼 계측기",
          body: "튄 시각을 한 줄 적어 두면 위 표와 바로 대조됩니다. 장비를 바꾸기 전에 시각 기록부터."
        }
      ],
      specs: [
        { label: "분석 구간", value: "약 80분 · 세션 1회" },
        { label: "총 추적 상실", value: "52건" },
        { label: "최다 트래커", value: "33건 · 자세 불일치 18건" },
        { label: "USB · 수신기 이벤트", value: "0건" },
        { label: "판정", value: "상관관계까지 · 원인 미확정" }
      ]
    },
    {
      id: "log-rbc3",
      no: "06",
      category: "CONTEST · PIPELINE",
      date: "2026-12-17",
      title: "RBC 대회 아바타 두 종과 자동 QA 파이프라인",
      lead: "대회 규정은 아바타 성능 등급과 송출 조건을 숫자로 요구합니다. 규정 확인·아바타 준비·송출 프로필 생성을 한 흐름으로 묶고, 빌드마다 같은 검사를 도는 자동 QA까지 붙였습니다.",
      statusLabel: "완료 · 키르슈 정밀 피팅 2차 진행",
      tone: "done",
      points: [
        {
          title: "등급은 숫자로 맞춘다",
          body: "대회용 사본에서 마누카는 63,330 트라이·슬롯 13으로 PC Medium(70,000 트라이·16 슬롯) 안에 들어왔고, 키르슈는 69,988 트라이·슬롯 15로 한도까지 12 트라이를 남겼습니다. 둘 다 업로드 뒤 API에서 등급과 파일 크기를 다시 읽어 확인했습니다. 꼬리 토글(RBC_Tail)은 기본 OFF로 두고 가슴·엉덩이 PhysBone은 대회복 위에서 끄고 빌드했습니다."
        },
        {
          title: "스폰서는 레이어로 얹고 레이어로 뗀다",
          body: "스폰서 로고 3종을 PSD 레이어(본체·로고·합성)로 나눠 올렸고, 되돌리기 메뉴 한 번으로 로고만 떼어낼 수 있게 했습니다. 원본 텍스처는 SHA-256으로 무변경을 확인했습니다."
        },
        {
          title: "키르슈는 무료 공식복으로",
          body: "구매나 외부 피팅 툴 없이 무료 공식복 프리팹을 Modular Avatar의 Setup Outfit으로 입히고 손목 띠·이너·부츠 장식을 걷어냈습니다. 4K 투명 PNG 두 장(두상 4096×4096, 전신 2160×3840)도 같은 씬에서 렌더했습니다."
        },
        {
          title: "남은 흠은 숨기지 않는다",
          body: "키르슈 전신 렌더에서 상의 어깨끈이 뜨고 트렁크 허리밴드가 몸에서 벌어지는 것이 보였습니다. 이미 가진 변환 툴과 무료 밀착 툴로 2차 정밀 피팅을 진행 중이고, 끝나기 전에는 완료로 적지 않습니다."
        },
        {
          title: "QA는 렌더 12장까지 자동으로",
          body: "백업 → 비파괴 수정 → 자동 QA 순서로 도는 스크립트를 만들었습니다. QA는 트라이·슬롯·머티리얼·동기화 비트(203/256)·표정·viseme 15/15·렌더 12장을 한 번에 확인합니다."
        },
        {
          title: "FAIL이면 되돌리고 업로드를 막는다",
          body: "기준선과 비교해 어긋나면 자동으로 원복하고 업로드 단계로 넘어가지 않습니다. 기준선이 없을 때 FAIL(123초), 직전 결과와 비교할 때 PASS(119초)로 회귀 테스트를 실제로 돌려 확인했습니다."
        },
        {
          title: "스텝은 실시간으로 남는다",
          body: "단계마다 상태 파일과 작업 큐 행(현재 스텝·진행률·마지막 갱신·요약)이 갱신됩니다. 외부 기록이 실패해도 파이프라인은 멈추지 않게 했습니다."
        },
        {
          title: "아직 안 되는 것",
          body: "Android Medium 한도는 15,000 트라이라 이 형태로는 4분의 1로 줄일 수 없습니다. Quest에서는 아바타 표시로 보이게 하고, 빌드 QA와 머티리얼 변환은 아직 툴에 넣지 않았습니다. 업로드 경로도 드라이런까지만 돌려 봤습니다."
        }
      ],
      specs: [
        { label: "마누카 PC", value: "Medium · 63,330 트라이 / 13 슬롯" },
        { label: "키르슈 PC", value: "Medium · 69,988 트라이 / 15 슬롯" },
        { label: "동기화 비트", value: "203 / 256" },
        { label: "표정 · viseme", value: "4종 · 15 / 15" },
        { label: "QA 렌더", value: "12장" },
        { label: "회귀 테스트", value: "FAIL 123초 · PASS 119초" },
        { label: "4K PNG", value: "4096×4096 · 2160×3840" },
        { label: "Android", value: "Very Poor · 표시용" }
      ]
    },
    {
      id: "log-doorman",
      no: "07",
      category: "TRACKING · DOORMAN",
      date: "2026-12-18",
      title: "Doorman 4대 유선 플래싱과 단일 모듈 통합 페어링",
      lead: "VIVE 트래커 4대를 Doorman 펌웨어로 유선 플래싱하고 무선으로 페어링했습니다. 처음에는 4개 모듈에 한 대씩 붙여 손실률이 17.3%까지 올라갔지만, 한 모듈에 4대를 몰아 붙이자 1.7%로 내려왔습니다.",
      statusLabel: "페어링 완료 · 인게임 확인 대기",
      tone: "done",
      points: [
        {
          title: "주황불은 충전 중일 뿐, 전원이 아니다",
          body: "USB에 꽂혀 주황불이 들어와 있어도 트래커 전원이 꺼져 있으면 Windows PnP 장치로 열거되지 않아 유선 플래싱 목록에 올라오지 않습니다. 케이블을 빼고 전원 버튼을 눌러 파란불(전원 ON) 상태로 만든 뒤 다시 꽂아야 플래싱 대상으로 잡힙니다."
        },
        {
          title: "4개 모듈에 1대씩 → 한 모듈에 4대",
          body: "처음에는 4대를 서로 다른 무선 모듈 1~4에 하나씩 붙였습니다. 네 대 모두 '연결됨 · 키 정상'인데도 전체 무선 손실(재전송)률은 17.3%, 개별로는 10.5~17.5%였습니다. 페어링을 풀고 무선 모듈 1의 슬롯 0~3에 4대를 다시 몰아 붙이자 전체 1.7%(50.7 kB/s), 슬롯별 0.7~2.9%로 떨어졌습니다."
        },
        {
          title: "아직 확인 중인 것",
          body: "남는 빈 라디오 모듈 6개의 비활성화 전후 비교와, 기존 Space Calibrator 대신 OpenVR-SpaceSync로 전환할지는 별도 확인 단계입니다. 실제 플레이 중 손실률도 아직 측정 전입니다."
        }
      ],
      specs: [
        { label: "트래커", value: "VIVE Tracker 3.0 × 4" },
        { label: "유선 플래싱", value: "Doorman · 4대 완료" },
        { label: "모듈 분산 (1대씩)", value: "17.3% · 개별 10.5~17.5%" },
        { label: "모듈 1 집중 (슬롯 0~3)", value: "1.7% · 슬롯별 0.7~2.9%" },
        { label: "대역폭", value: "50.7 kB/s" },
        { label: "연결 상태", value: "4 / 4 · 키 정상" },
        { label: "인게임 손실률", value: "미측정 · 대기" }
      ]
    }
  ],
  chart: {
    kicker: "Log tally",
    title: "트래커별 추적 상실",
    lead: "같은 세션, 같은 베이스 스테이션에서 80분간 집계한 값입니다. 식별자는 익명으로 바꿨습니다.",
    unit: "건",
    aria: "트래커별 추적 상실 건수 막대 그래프",
    rows: [
      { label: "트래커 A", value: 0, note: "머리 · 기준 트래커" },
      { label: "트래커 B", value: 10, note: "세션 시작부터 참여" },
      { label: "트래커 C", value: 9, note: "세션 시작부터 참여 · 01:07 연결 끊김" },
      { label: "트래커 D", value: 33, note: "늦게 합류 · 스케일 보정 누락" }
    ],
    foot: "막대는 그 세션의 추적 상실 건수입니다."
  },
  principles: {
    kicker: "Ground rules",
    title: "기록하는 방식",
    lead: "작업 로그를 공개로 두는 대신 지키는 선이 있습니다.",
    items: [
      {
        title: "확인한 것만 완료로",
        body: "빌드가 끝났다고 동작이 확인된 것은 아닙니다. '적용 완료 · 인게임 확인 대기'처럼 어디까지 확인했는지 함께 적습니다."
      },
      {
        title: "수치는 그대로",
        body: "스케일·비트·파라미터처럼 다시 쓸 수 있는 값은 반올림하지 않고 적습니다. 다음에 같은 값을 다시 찾지 않도록."
      },
      {
        title: "계정과 경로는 빼고",
        body: "이름·계정·로컬 경로·아바타 ID·스트림 키는 기록에 넣지 않습니다. 남는 것은 방법과 수치입니다."
      },
      {
        title: "틀리면 고친다",
        body: "원인을 잘못 짚었으면 그 가설과 반증을 같이 남깁니다. 다음에 같은 길을 가지 않도록."
      }
    ]
  },
  footer: {
    note: "유기프 · YOUGIF — 방송과 VRC 복싱의 기록",
    home: "홈으로",
    relay: "Relay Vanguard",
    youtube: "YouTube",
    x: "X"
  }
};

/* ------------------------------------------------------------------ English */

const en: WorklogCopy = {
  title: "Public Worklog | YOUGIF",
  description:
    "A public build log of Yougif's avatar setup, NDMF optimization and broadcast automation, with the numbers and what was actually verified.",
  eyebrow: "WORKLOG / PUBLIC BUILD LOG",
  h1Latin: "WORKLOG",
  h1Korean: "Setup becomes a record",
  lead: "How the avatar and the broadcast rig for the ring were built, which numbers went in, and how far each step was verified. What is confirmed and what is still open are kept apart, and accounts, local paths and keys stay out.",
  chips: ["Last update 2026-12-18", "7 entries", "Numbers and verification state"],
  navAria: "Worklog index",
  nav: [
    { no: "01", label: "170cm", href: "#log-170" },
    { no: "02", label: "Lighting", href: "#log-llc" },
    { no: "03", label: "Optimize QA", href: "#log-ndmf" },
    { no: "04", label: "Solo stream", href: "#log-obs" },
    { no: "05", label: "Tracking logs", href: "#log-tracking" },
    { no: "06", label: "Contest kit", href: "#log-rbc3" },
    { no: "07", label: "Doorman pairing", href: "#log-doorman" }
  ],
  langSwitchAria: "Language",
  homeLabel: "Home",
  index: {
    kicker: "Index",
    title: "Seven records",
    lead: "Two avatar setups, one QA baseline, one broadcast rig, one tracking investigation, one contest pipeline and one Doorman tracker setup. Scroll on for the numbers and the evidence.",
    aria: "Entry list"
  },
  labels: { points: "What was done and learned", specs: "Numbers", status: "Status", total: "Entries" },
  entries: [
    {
      id: "log-170",
      no: "01",
      category: "AVATAR · SCALE",
      date: "2026-12-17",
      title: "A measured 170cm and a matching eye-height view",
      lead: "A short avatar does not meet anyone's eyes on the ring, and the capture angle drifts with it. Uniform scaling brought the crown to 170.02cm, and the ViewPosition was recalculated for that height.",
      statusLabel: "Done · in-game check pending",
      tone: "done",
      points: [
        {
          title: "Scale once, uniformly",
          body: "Pumkin's Avatar Tools uniform scale of 1.329 took the original 127.93cm to 170.02cm. Editing x, y and z separately distorts the silhouette, so only the uniform factor is used."
        },
        {
          title: "View from eye height",
          body: "Scaling alone leaves the camera looking at the feet. ViewPosition was reset to (0, 1.5075, 0.068) from a 150.75cm eye height so the eyes and the camera sit at the same level."
        },
        {
          title: "Same values on PC and Android",
          body: "Scale and view must not drift between builds, so both PC and Android carry the same values, and the uploaded bundle was read back for scale 1.329 and ViewPosition (0, 1.5075, 0.068)."
        },
        {
          title: "Check the whole body",
          body: "Looking at the upper body alone hides sleeve, wrist and shoe errors. Front and side full-body renders are kept as the baseline for the next job."
        }
      ],
      specs: [
        { label: "Original height", value: "127.93cm (scale 1.0)" },
        { label: "Applied scale", value: "1.329 · uniform" },
        { label: "Crown", value: "170.02cm" },
        { label: "Eye height", value: "150.75cm" },
        { label: "ViewPosition", value: "(0, 1.5075, 0.068)" },
        { label: "Builds", value: "PC · Android, same values" }
      ],
      figures: [
        {
          src: `${media}manuka-170-before.webp`,
          alt: "Avatar full body from the front before the 170cm change",
          tag: "BEFORE · scale 1.0",
          caption: "Before. In the same frame the avatar sits small."
        },
        {
          src: `${media}manuka-170-front.webp`,
          alt: "Avatar full body from the front after the 170cm change",
          tag: "AFTER · scale 1.329",
          caption: "After, from the front. Crown 170.02cm, eye height 150.75cm."
        },
        {
          src: `${media}manuka-170-side.webp`,
          alt: "Avatar full body from the side after the 170cm change",
          tag: "AFTER · side",
          caption: "From the side, sleeve, waist and foot heights rise together."
        }
      ]
    },
    {
      id: "log-llc",
      no: "02",
      category: "AVATAR · LIGHT",
      date: "2026-12-17",
      title: "Matching brightness across worlds with avatar parameters",
      lead: "Faces that blow out or go dark depending on world lighting are handled with avatar parameters. Only a duplicate was touched, and the parameters were packed into a 16-bit compression.",
      statusLabel: "Applied and uploaded · in-game check pending",
      tone: "done",
      points: [
        {
          title: "Duplicate only, original untouched",
          body: "The original avatar was duplicated, its blueprint detached, and the copy uploaded as a new avatar. Before and after, the original's name, update time, image and platforms were compared through the API and matched."
        },
        {
          title: "Packed into 16 bits",
          body: "Parameter compression in Light Limit Changer v2 (2.14.0) brought synced bits to 202 → 218/256. Parameter count grew 112 → 157, but the sync cost stays at one 16-bit pair (Index Int + Value Float)."
        },
        {
          title: "One anchor for everything",
          body: "MeshSettings override was enabled with the anchor at Chest, root bone at Hips and bounds at 2×2×2. Merging cut build renderers from 6 to 5 while mesh and shape-key totals stayed the same."
        },
        {
          title: "The cost of compression",
          body: "In compressed mode a change can reach other viewers a moment later. Menu behaviour and sync are therefore still marked as pending verification."
        }
      ],
      specs: [
        { label: "Package", value: "Light Limit Changer v2 · 2.14.0" },
        { label: "Parameters", value: "112 → 157" },
        { label: "Synced bits", value: "202 → 218 / 256" },
        { label: "Compression", value: "16-bit · Index Int + Value Float" },
        { label: "Anchor / bounds", value: "Chest · Hips / 2×2×2" },
        { label: "Build renderers", value: "6 → 5 (mesh merge)" }
      ]
    },
    {
      id: "log-ndmf",
      no: "03",
      category: "AVATAR · QA",
      date: "2026-12",
      title: "Non-destructive NDMF optimization and a QA baseline",
      lead: "Nothing is carved out of the avatar itself; cleanup happens at build time. What to cut and what to keep is decided first, then checked in the same order on every build.",
      statusLabel: "Baseline settled · in use",
      tone: "partial",
      points: [
        {
          title: "Never reduce the face mesh",
          body: "Automatic reduction damages expression shape keys, eyes and brows first. The face mesh is left alone and the body and clothing carry the reduction."
        },
        {
          title: "Scene untouched, build lighter",
          body: "Modular Avatar and AAO's TraceAndOptimize and RemoveMeshInBox trim only the build result. The original FBX and materials stay, so any step can be reverted."
        },
        {
          title: "Android starts with shaders",
          body: "Quest builds reject lilToon outright. Swapping only active renderers to a mobile shader fails because lilToon on inactive objects still counts, which was confirmed on a real build. Android therefore finishes the shader swap before optimization."
        },
        {
          title: "QA checklist",
          body: "Before and after full-body renders (front, side), shape-key list, eight expressions, boxing poses (jab, straight, recovery), hands, wrists, sleeves and shoes, plus build errors at 0 with warnings listed separately. The same order every time."
        }
      ],
      specs: [
        { label: "Face mesh reduction", value: "0" },
        { label: "Build errors", value: "0 · warnings listed separately" },
        { label: "QA renders", value: "front · side, full body" },
        { label: "Expression check", value: "8 expressions + boxing poses" }
      ]
    },
    {
      id: "log-obs",
      no: "04",
      category: "BROADCAST · OBS",
      date: "2026-12-17",
      title: "A SOOP-only stream profile, and why chat would not arrive",
      lead: "The contest requires a single-platform stream, so a profile was built that sends only to SOOP out of a multi-stream setup. Then the chat overlay (Social Stream Ninja) failed to pick up chat, and the cause was tracked down.",
      statusLabel: "Profile done · receive unverified",
      tone: "partial",
      points: [
        {
          title: "The main output has to move first",
          body: "The original profile's main output was tied to the multi-stream plugin, so deleting the plugin alone would send 'Start streaming' somewhere else. The main output was moved to SOOP RTMP and the multi-stream targets cleared in a duplicate profile."
        },
        {
          title: "Encoder values from the rules",
          body: "CBR 6000kbps, 2-second keyframe, AAC 160kbps. The original profile and scenes were left alone, which was confirmed by file hashes."
        },
        {
          title: "The first theory was wrong",
          body: "The first guess was that the password-protected room blocked chat. The public broadcast page, however, exposed #chat_area, #chatbox, .chatting-list-item and #write_area, matching the collector's selectors. Room settings were not the problem."
        },
        {
          title: "The source card was",
          body: "In the collector, a card for another platform in the same list showed 'WebSocket connected', while the SOOP card had no connection line at all and its Reload and Activate clicks did nothing. The logs held zero 'soop' lines. The room was not blocking anything; the source had never activated."
        },
        {
          title: "What is left",
          body: "Go live briefly, add the SOOP card fresh, keep the dock open first, and confirm chat actually appears. Stream keys and session URLs are never recorded."
        }
      ],
      specs: [
        { label: "Output", value: "SOOP RTMP · rtmp_custom" },
        { label: "Video", value: "CBR 6000 · keyframe 2s" },
        { label: "Audio", value: "AAC 160kbps" },
        { label: "Multi-stream targets", value: "removed from profile" },
        { label: "Chat collector", value: "Social Stream Ninja source card" }
      ]
    },
    {
      id: "log-tracking",
      no: "05",
      category: "TRACKING · LOGS",
      date: "2026-12-17",
      title: "Narrowing tracker jitter with logs",
      lead: "The symptom was 'it jumps sometimes', and the log keeps that moment to the second. Counting tracking-loss events per tracker and splitting them by type showed that one of four carried the problem.",
      statusLabel: "Analysis done · cause unconfirmed",
      tone: "partial",
      points: [
        {
          title: "Count first, interpret later",
          body: "Tracking-loss events (coasting → lost) were tallied per minute and summed per tracker. Of 52 losses, 33 came from one unit, and 18 of the 22 re-acquisitions rejected for pose mismatch came from the same one."
        },
        {
          title: "Separate the types",
          body: "Counting 'no light for over 2 seconds', 'reacquired with pose mismatch' and 'frames rejected beyond 10cm / 2°' keeps causes from blurring. This time that tracker was the only one logged with 'similar CAD but scale mismatch'."
        },
        {
          title: "Ruling things out is evidence",
          body: "There was no USB drop, receiver loss or driver crash in the logs, and Windows device events were zero for the same window. Showing what did not happen is half the work."
        },
        {
          title: "Logs only reach correlation",
          body: "Battery level, strap position and occlusion never reach the log. The next session swaps tracker positions as an A/B test and writes down the moment of each jump to compare against the table."
        },
        {
          title: "The cheapest instrument",
          body: "One line with the time of the jump compares directly against that table. Note the time before replacing hardware."
        }
      ],
      specs: [
        { label: "Window", value: "about 80 minutes · one session" },
        { label: "Total losses", value: "52" },
        { label: "Worst tracker", value: "33 losses · 18 pose mismatches" },
        { label: "USB · receiver events", value: "0" },
        { label: "Verdict", value: "correlation only · cause unconfirmed" }
      ]
    },
    {
      id: "log-rbc3",
      no: "06",
      category: "CONTEST · PIPELINE",
      date: "2026-12-17",
      title: "Two contest avatars and an automatic QA pipeline",
      lead: "The contest rules put avatar performance rank and stream conditions in numbers. Rule checks, avatar prep and the stream profile now run as one flow, with an automatic QA pass that runs the same checks on every build.",
      statusLabel: "Done · Kirsch refit in progress",
      tone: "done",
      points: [
        {
          title: "Ranks, matched in numbers",
          body: "On the contest copies, Manuka comes in at 63,330 tris and 13 slots inside PC Medium (70,000 tris, 16 slots), and Kirsch at 69,988 tris and 15 slots, twelve tris under the line. Both ranks and file sizes were read back from the API after upload. The tail toggle (RBC_Tail) stays off by default and the chest and hip PhysBones are disabled on the contest outfit before the build."
        },
        {
          title: "Sponsors as layers, removable in one menu",
          body: "Three sponsor logos were composited from layered PSDs (base, logo, composite), and one revert menu strips the logos again. The source textures were confirmed unchanged by SHA-256."
        },
        {
          title: "Kirsch on the free official uniform",
          body: "The free uniform prefab was fitted with Modular Avatar Setup Outfit, with no purchase and no external fitting tool, and the wrist band, inner layer and boot eyelets were removed. The two 4K transparent PNGs (head 4096×4096, full body 2160×3840) were rendered from the same scene."
        },
        {
          title: "What is still off stays visible",
          body: "The Kirsch full-body render shows the shoulder straps floating and the trunk waistband standing away from the body. A second precision fit is running with a converter already owned plus a free fitting tool, and this entry does not call it done until that lands."
        },
        {
          title: "QA, down to twelve renders",
          body: "A script runs backup, non-destructive fixes and QA in that order. QA checks tris, slots, materials, synced bits (203/256), expressions, viseme 15/15 and twelve renders in one pass."
        },
        {
          title: "On FAIL it reverts and blocks the upload",
          body: "Any mismatch against the baseline reverts the build and stops before upload. The regression test was run for real: FAIL with no baseline (123s), PASS against the previous result (119s)."
        },
        {
          title: "Every step leaves a trail",
          body: "Status files and the work-queue row (current step, progress, last update, summary) update per step, and a failing external record does not stop the pipeline."
        },
        {
          title: "What it does not do yet",
          body: "Android Medium allows 15,000 tris, a quarter of what this shape needs, so Quest shows the avatar as a display model. Build QA and material conversion are not in the tool yet, and the upload path has only been exercised as a dry run."
        }
      ],
      specs: [
        { label: "Manuka PC", value: "Medium · 63,330 tris / 13 slots" },
        { label: "Kirsch PC", value: "Medium · 69,988 tris / 15 slots" },
        { label: "Synced bits", value: "203 / 256" },
        { label: "Expressions · viseme", value: "4 · 15 / 15" },
        { label: "QA renders", value: "12" },
        { label: "Regression test", value: "FAIL 123s · PASS 119s" },
        { label: "4K PNG", value: "4096×4096 · 2160×3840" },
        { label: "Android", value: "Very Poor · display only" }
      ]
    },
    {
      id: "log-doorman",
      no: "07",
      category: "TRACKING · DOORMAN",
      date: "2026-12-18",
      title: "Four Doorman trackers flashed over USB and paired on one module",
      lead: "Four VIVE trackers were flashed to Doorman firmware over USB and paired wirelessly. Split one per module across four modules first, overall loss climbed to 17.3%; piled onto a single module, it fell to 1.7%.",
      statusLabel: "Paired · in-game check pending",
      tone: "done",
      points: [
        {
          title: "An orange light means charging, not power",
          body: "With a tracker plugged into USB and showing orange, a powered-off unit is not enumerated as a Windows PnP device and never appears in the wired flash list. Unplug it, press the power button until it shows blue (power on), then plug it back in and the flasher sees it."
        },
        {
          title: "One per module, then all four on one",
          body: "At first the four trackers sat one each on wireless modules 1–4. All four showed connected with keys healthy, yet overall wireless loss (retransmits) was 17.3%, with 10.5–17.5% per tracker. After unpairing and pairing all four onto slots 0–3 of wireless module 1, overall loss dropped to 1.7% (50.7 kB/s), and 0.7–2.9% per slot."
        },
        {
          title: "Still being checked",
          body: "Measuring loss with the six unused radio modules disabled, and whether to switch from Space Calibrator to OpenVR-SpaceSync, are separate steps. Loss during actual play has not been measured yet."
        }
      ],
      specs: [
        { label: "Trackers", value: "VIVE Tracker 3.0 × 4" },
        { label: "Wired flashing", value: "Doorman · 4 done" },
        { label: "Split across modules", value: "17.3% · 10.5–17.5% each" },
        { label: "Module 1 (slots 0–3)", value: "1.7% · 0.7–2.9% per slot" },
        { label: "Throughput", value: "50.7 kB/s" },
        { label: "Link state", value: "4 / 4 · keys healthy" },
        { label: "In-game loss", value: "not measured · pending" }
      ]
    }
  ],
  chart: {
    kicker: "Log tally",
    title: "Tracking losses per tracker",
    lead: "Counted over 80 minutes in one session with the same base stations. Identifiers are anonymized.",
    unit: "events",
    aria: "Bar chart of tracking losses per tracker",
    rows: [
      { label: "Tracker A", value: 0, note: "head · reference tracker" },
      { label: "Tracker B", value: 10, note: "present from the start" },
      { label: "Tracker C", value: 9, note: "present from the start · disconnected 01:07" },
      { label: "Tracker D", value: 33, note: "joined late · scale correction missing" }
    ],
    foot: "Bars are tracking-loss counts for that session."
  },
  principles: {
    kicker: "Ground rules",
    title: "How this log is written",
    lead: "Publishing the log comes with a few lines that hold.",
    items: [
      {
        title: "Only verified counts as done",
        body: "A finished build is not a working avatar. Labels say how far it was checked, such as 'applied and uploaded · in-game check pending'."
      },
      {
        title: "Numbers stay as they are",
        body: "Scale, bits and parameter counts are recorded without rounding, so nobody has to find them again."
      },
      {
        title: "No accounts, no paths",
        body: "Names, accounts, local paths, avatar IDs and stream keys are not part of the record. What remains is method and numbers."
      },
      {
        title: "Wrong stays visible",
        body: "When a cause was guessed wrong, the guess and its refutation stay together, so the same road is not taken twice."
      }
    ]
  },
  footer: {
    note: "YOUGIF — broadcasting and VRC boxing, kept as a record",
    home: "Home",
    relay: "Relay Vanguard",
    youtube: "YouTube",
    x: "X"
  }
};

/* ----------------------------------------------------------------- Japanese */

const ja: WorklogCopy = {
  title: "公開ワークログ | YOUGIF",
  description:
    "ユギプのアバター設定、NDMF最適化、配信自動化の実験を数値と検証状態で残す公開ワークログ。",
  eyebrow: "WORKLOG / PUBLIC BUILD LOG",
  h1Latin: "WORKLOG",
  h1Korean: "セッティングは記録に残る",
  lead: "リングで使うアバターと配信環境をどう作り、どの数値を入れ、どこまで確認したのかを残します。確認できたことと未確認のことを分けて書き、アカウント・パス・キーは載せません。",
  chips: ["最終更新 2026-12-18", "記録7件", "数値と検証状態を明記"],
  navAria: "ワークログ目次",
  nav: [
    { no: "01", label: "170cm", href: "#log-170" },
    { no: "02", label: "明るさ", href: "#log-llc" },
    { no: "03", label: "最適化QA", href: "#log-ndmf" },
    { no: "04", label: "単独配信", href: "#log-obs" },
    { no: "05", label: "トラッキング", href: "#log-tracking" },
    { no: "06", label: "大会準備", href: "#log-rbc3" },
    { no: "07", label: "Doorman統合", href: "#log-doorman" }
  ],
  langSwitchAria: "言語",
  homeLabel: "ホーム",
  index: {
    kicker: "Index",
    title: "7つの記録",
    lead: "アバター設定が2件、最適化の基準、配信とトラッキング、大会準備のパイプライン、そしてDoormanトラッカーの統合。スクロールすると数値と根拠まで続きます。",
    aria: "記録一覧"
  },
  labels: { points: "やったこと・学んだこと", specs: "数値", status: "状態", total: "記録" },
  entries: [
    {
      id: "log-170",
      no: "01",
      category: "AVATAR · SCALE",
      date: "2026-12-17",
      title: "実測170cmの比率と目線の高さ",
      lead: "アバターが小さいとリング上で相手と目が合わず、撮影の視点もずれます。均等スケールで頭頂170.02cmに合わせ、その身長に合わせてViewPositionを計算し直しました。",
      statusLabel: "完了 · ゲーム内確認待ち",
      tone: "done",
      points: [
        {
          title: "スケールは一度に、均等に",
          body: "Pumkin's Avatar Toolsの均等スケール1.329で、元の127.93cmを170.02cmにしました。x・y・zを別々に触るとシルエットが歪むので、均等倍率だけを使います。"
        },
        {
          title: "視点は目線基準で",
          body: "身長だけ伸ばすとカメラが足元を向きます。目線150.75cmを基準にViewPositionを(0, 1.5075, 0.068)へ置き直し、目とカメラが同じ高さになるようにしました。"
        },
        {
          title: "PCとAndroidに同じ値",
          body: "スケールと視点がビルドごとに違うと大会上でずれるため、PC・Androidに同じ値を入れ、アップロード済みのバンドルでもscale 1.329・VP (0, 1.5075, 0.068)を再確認しました。"
        },
        {
          title: "全身で確認する",
          body: "上半身だけ見ると袖・手首・靴のずれを見落とします。正面と側面の全身レンダーを残し、次の作業の基準にします。"
        }
      ],
      specs: [
        { label: "元の身長", value: "127.93cm (scale 1.0)" },
        { label: "適用スケール", value: "1.329 · 均等" },
        { label: "頭頂", value: "170.02cm" },
        { label: "目線", value: "150.75cm" },
        { label: "ViewPosition", value: "(0, 1.5075, 0.068)" },
        { label: "ビルド", value: "PC · Android 同一値" }
      ],
      figures: [
        {
          src: `${media}manuka-170-before.webp`,
          alt: "170cm適用前のアバター正面全身",
          tag: "BEFORE · scale 1.0",
          caption: "適用前。同じ画面では小さく写ります。"
        },
        {
          src: `${media}manuka-170-front.webp`,
          alt: "170cm適用後のアバター正面全身",
          tag: "AFTER · scale 1.329",
          caption: "適用後の正面。頭頂170.02cm、目線150.75cm。"
        },
        {
          src: `${media}manuka-170-side.webp`,
          alt: "170cm適用後のアバター側面全身",
          tag: "AFTER · side",
          caption: "側面でも袖・腰・足の高さが揃って上がっているのを確認します。"
        }
      ]
    },
    {
      id: "log-llc",
      no: "02",
      category: "AVATAR · LIGHT",
      date: "2026-12-17",
      title: "ワールドごとに違う明るさをパラメータで揃える",
      lead: "ワールドの照明で顔が飛んだり暗く沈んだりする問題を、アバターのパラメータで扱います。元アバターには触れず複製側だけに適用し、パラメータは16bit圧縮にまとめました。",
      statusLabel: "適用・アップロード完了 · ゲーム内確認待ち",
      tone: "done",
      points: [
        {
          title: "元はそのまま、複製だけ",
          body: "元アバターを複製してブループリントをDetachし、新しいアバターとしてアップロードしました。作業前後で元の名前・更新時刻・画像・プラットフォームが同じことをAPIで照合しています。"
        },
        {
          title: "16bitにまとめる圧縮",
          body: "Light Limit Changer v2(2.14.0)の圧縮を有効にし、同期ビットを202 → 218/256に整理しました。パラメータ数は112 → 157に増えましたが、同期コストは16bit一対(Index Int + Value Float)に収まります。"
        },
        {
          title: "アンカーとバウンズを統一",
          body: "MeshSettingsオーバーライドを有効にし、アンカーをChest、root boneをHips、boundsを2×2×2に揃えました。統合でビルドレンダラーは6 → 5に減り、メッシュとシェイプキーの合計は変わりません。"
        },
        {
          title: "圧縮の代償",
          body: "圧縮モードでは値を変えても相手の画面への反映が少し遅れることがあります。そのためメニュー動作と同期は「確認待ち」のままにしています。"
        }
      ],
      specs: [
        { label: "パッケージ", value: "Light Limit Changer v2 · 2.14.0" },
        { label: "パラメータ", value: "112 → 157" },
        { label: "同期ビット", value: "202 → 218 / 256" },
        { label: "圧縮", value: "16bit · Index Int + Value Float" },
        { label: "アンカー / バウンズ", value: "Chest · Hips / 2×2×2" },
        { label: "ビルドレンダラー", value: "6 → 5 (メッシュ統合)" }
      ]
    },
    {
      id: "log-ndmf",
      no: "03",
      category: "AVATAR · QA",
      date: "2026-12",
      title: "NDMFの非破壊最適化と検収基準",
      lead: "アバター本体は削らず、ビルド時だけ整えます。代わりに何を減らし何を残すかを先に決め、ビルドのたびに同じ順番で確認します。",
      statusLabel: "基準確定 · 継続適用",
      tone: "partial",
      points: [
        {
          title: "顔メッシュは減らさない",
          body: "自動削減は表情シェイプキーや目・眉を先に壊します。顔メッシュは触らず、体と衣装側で減らします。"
        },
        {
          title: "シーンはそのまま、ビルドだけ軽く",
          body: "Modular AvatarとAAOのTraceAndOptimize・RemoveMeshInBoxを使い、シーンには触れずビルド結果だけを整えます。元のFBXとマテリアルは残すので、いつでも戻せます。"
        },
        {
          title: "Androidはシェーダーから",
          body: "QuestビルドはlilToonが丸ごと弾かれます。アクティブなレンダラーだけモバイルシェーダーに変える方法は、非アクティブ側のlilToonで失敗することを実測で確認しました。そのためAndroidはシェーダー置換を先に終えてから最適化をかけます。"
        },
        {
          title: "検収チェックリスト",
          body: "前後の全身レンダー(正面・側面)、シェイプキー一覧、表情8種、ボクシングポーズ(ジャブ・ストレート・リカバリー)、手・手首・袖・靴、ビルドエラー0と警告一覧。この順番を毎回そのまま回します。"
        }
      ],
      specs: [
        { label: "顔メッシュ削減", value: "0" },
        { label: "ビルドエラー", value: "0 · 警告は別途記録" },
        { label: "検収レンダー", value: "正面 · 側面の全身" },
        { label: "表情検収", value: "8種 + ボクシングポーズ" }
      ]
    },
    {
      id: "log-obs",
      no: "04",
      category: "BROADCAST · OBS",
      date: "2026-12-17",
      title: "SOOP単独配信プロファイルとチャット受信の切り分け",
      lead: "大会規定が単独配信のため、マルチ配信構成からSOOPだけが出るプロファイルを新しく作りました。続けてチャットオーバーレイ(Social Stream Ninja)がチャットを受け取らない問題を追いました。",
      statusLabel: "設定完了 · 受信未確認",
      tone: "partial",
      points: [
        {
          title: "メイン出力から変える",
          body: "元プロファイルのメイン出力はマルチ配信プラグインと結びついており、プラグインだけ消すと「配信開始」が別の場所へ出ます。メイン出力をSOOP RTMPへ移し、マルチ配信ターゲットを整理した複製プロファイルを作りました。"
        },
        {
          title: "エンコーダは規定値に",
          body: "CBR 6000kbps、キーフレーム2秒、AAC 160kbpsに合わせました。元プロファイルとシーンは触らず、ファイルハッシュで確認しています。"
        },
        {
          title: "最初の仮説は外れ",
          body: "最初はパスワード付きの部屋がチャットを塞いでいると思いました。しかし公開配信ページに #chat_area・#chatbox・.chatting-list-item・#write_area がすべてあり、収集側のセレクタと一致しました。部屋の設定の問題ではありませんでした。"
        },
        {
          title: "原因はソースカード",
          body: "収集画面では同じ一覧の別プラットフォームのカードには「WebSocket connected」が出ているのに、SOOPのカードだけ接続状態の行がなく、Reload・Activateを押しても反応しませんでした。ログ検索もsoop 0件。部屋が塞いだのではなく、ソースが有効化されていませんでした。"
        },
        {
          title: "残る検証",
          body: "公開配信を短く点け、SOOPカードを新しく追加し、dockを先に開いた状態でチャットが実際に出るか確認する段階が残っています。配信キーとセッションURLは記録しません。"
        }
      ],
      specs: [
        { label: "出力", value: "SOOP RTMP · rtmp_custom" },
        { label: "映像", value: "CBR 6000 · keyint 2秒" },
        { label: "音声", value: "AAC 160kbps" },
        { label: "マルチ配信ターゲット", value: "プロファイルから削除" },
        { label: "チャット収集", value: "Social Stream Ninja ソースカード" }
      ]
    },
    {
      id: "log-tracking",
      no: "05",
      category: "TRACKING · LOGS",
      date: "2026-12-17",
      title: "ログでトラッカーの飛びを絞り込む",
      lead: "症状は「たまに飛ぶ」で、ログにはその瞬間が秒単位で残っています。追跡喪失をトラッカー別に数え、種類で分けると、4台中1台に問題が寄っているのが見えました。",
      statusLabel: "分析完了 · 原因未確定",
      tone: "partial",
      points: [
        {
          title: "まず数え、後で解釈する",
          body: "追跡喪失(coasting → lost)を分単位で集計し、トラッカー別に合計しました。喪失52件のうち33件が1台、姿勢不一致での再取得22件のうち18件も同じ1台でした。"
        },
        {
          title: "種類を分ける",
          body: "「2秒以上の無光」「姿勢不一致で再取得」「10cm・2°超過でフレーム破棄」に分けて数えると原因が隠れません。今回はそのトラッカーだけ基準スケール補正を受けていない痕跡(similar CAD but scale mismatch)が残っていました。"
        },
        {
          title: "除外も証拠",
          body: "USB切断・受信機脱落・ドライバクラッシュはログに痕跡がなく、同じ時間帯のWindowsデバイスイベントも0件でした。「ない」を確かめることも半分です。"
        },
        {
          title: "ログは相関まで",
          body: "バッテリー・装着位置・遮蔽はログに残りません。次のセッションはトラッカーの位置を入れ替えてA/Bで確かめ、飛んだ時刻を書き留めて表と照合する順にしました。"
        },
        {
          title: "一番安い計測器",
          body: "飛んだ時刻を一行書いておけば、表とすぐ照合できます。機材を替える前に時刻の記録から。"
        }
      ],
      specs: [
        { label: "分析区間", value: "約80分 · 1セッション" },
        { label: "追跡喪失の合計", value: "52件" },
        { label: "最多のトラッカー", value: "33件 · 姿勢不一致18件" },
        { label: "USB · 受信機イベント", value: "0件" },
        { label: "判定", value: "相関まで · 原因未確定" }
      ]
    },
    {
      id: "log-rbc3",
      no: "06",
      category: "CONTEST · PIPELINE",
      date: "2026-12-17",
      title: "RBC大会アバター2体と自動QAパイプライン",
      lead: "大会規定はアバターの性能ランクと配信条件を数値で求めます。規定確認・アバター準備・配信プロファイル生成を一つの流れにまとめ、ビルドのたびに同じ検査を回す自動QAまで付けました。",
      statusLabel: "完了 · キルシュ精密フィッティング2次進行中",
      tone: "done",
      points: [
        {
          title: "ランクは数値で合わせる",
          body: "大会用コピーで、マヌカは63,330トライ・13スロットでPC Medium(70,000トライ・16スロット)に収まり、キルシュは69,988トライ・15スロットで残り12トライまで詰めました。どちらもアップロード後にAPIでランクとファイルサイズを読み直して確認しています。尻尾トグル(RBC_Tail)は既定OFF、胸と腰のPhysBoneは大会衣装の上で切ってビルドしました。"
        },
        {
          title: "スポンサーはレイヤーで載せ、レイヤーで外す",
          body: "スポンサーのロゴ3種をPSDレイヤー(本体・ロゴ・合成)に分けて合成し、戻すメニュー一回でロゴだけを外せるようにしました。元のテクスチャはSHA-256で無変更を確認しています。"
        },
        {
          title: "キルシュは無料の公式衣装で",
          body: "購入も外部フィッティングツールもなしに、無料の公式衣装プレハブへModular AvatarのSetup Outfitで着せ、手首バンド・インナー・ブーツのアイレットを外しました。4K透過PNG2枚(頭部4096×4096、全身2160×3840)も同じシーンでレンダーしました。"
        },
        {
          title: "残った難は隠さない",
          body: "キルシュの全身レンダーで、トップスの肩紐が浮き、トランクスの腰バンドが体から離れて見えました。すでに所持している変換ツールと無料の密着ツールで2次の精密フィッティング中で、終わるまでは完了とは書きません。"
        },
        {
          title: "QAはレンダー12枚まで自動",
          body: "バックアップ → 非破壊修正 → 自動QAの順に回すスクリプトを作りました。QAはトライ・スロット・マテリアル・同期ビット(203/256)・表情・viseme 15/15・レンダー12枚を一度に確認します。"
        },
        {
          title: "FAILなら戻してアップロードを止める",
          body: "基準線と比べてずれていれば自動で元に戻し、アップロード段階へ進みません。基準線がないときはFAIL(123秒)、直前の結果と比べるとPASS(119秒)になることを、実際の回帰テストで確かめました。"
        },
        {
          title: "ステップはリアルタイムに残る",
          body: "段階ごとに状態ファイルと作業キューの行(現在のステップ・進捗・最終更新・要約)が更新され、外部の記録が失敗してもパイプラインは止まりません。"
        },
        {
          title: "まだできないこと",
          body: "Android Mediumの上限は15,000トライで、この形のまま4分の1にはできません。Questではアバター表示として見せ、ビルドQAとマテリアル変換はまだツールに入れていません。アップロードもドライランまでです。"
        }
      ],
      specs: [
        { label: "マヌカ PC", value: "Medium · 63,330トライ / 13スロット" },
        { label: "キルシュ PC", value: "Medium · 69,988トライ / 15スロット" },
        { label: "同期ビット", value: "203 / 256" },
        { label: "表情 · viseme", value: "4種 · 15 / 15" },
        { label: "QAレンダー", value: "12枚" },
        { label: "回帰テスト", value: "FAIL 123秒 · PASS 119秒" },
        { label: "4K PNG", value: "4096×4096 · 2160×3840" },
        { label: "Android", value: "Very Poor · 表示用" }
      ]
    },
    {
      id: "log-doorman",
      no: "07",
      category: "TRACKING · DOORMAN",
      date: "2026-12-18",
      title: "Doorman 4台の有線フラッシュと単一モジュール統合ペアリング",
      lead: "VIVEトラッカー4台をDoormanファームウェアへ有線フラッシュし、無線でペアリングしました。最初は4つのモジュールに1台ずつ付けて損失率が17.3%まで上がりましたが、1つのモジュールに4台を集めると1.7%まで下がりました。",
      statusLabel: "ペアリング完了 · ゲーム内確認待ち",
      tone: "done",
      points: [
        {
          title: "オレンジの点灯は充電中で、電源ではない",
          body: "USBに挿してオレンジが点いていても、トラッカーの電源が切れているとWindowsのPnPデバイスとして列挙されず、有線フラッシュの一覧に出てきません。ケーブルを抜き、電源ボタンを押して青(電源ON)にしてから挿し直すとフラッシュ対象になります。"
        },
        {
          title: "4モジュールに1台ずつ → 1モジュールに4台",
          body: "最初は4台を別々の無線モジュール1〜4に1台ずつ付けました。4台とも「接続済み・キー正常」なのに、全体の無線損失(再送)率は17.3%、個別では10.5〜17.5%でした。ペアリングを解除し、無線モジュール1のスロット0〜3に4台をまとめて付け直すと、全体1.7%(50.7 kB/s)、スロット別0.7〜2.9%まで下がりました。"
        },
        {
          title: "まだ確認中のこと",
          body: "残りの空きラジオモジュール6個を無効化した前後の比較と、Space CalibratorからOpenVR-SpaceSyncへ切り替えるかは別の確認段階です。実際のプレイ中の損失率もまだ未計測です。"
        }
      ],
      specs: [
        { label: "トラッカー", value: "VIVE Tracker 3.0 × 4" },
        { label: "有線フラッシュ", value: "Doorman · 4台完了" },
        { label: "モジュール分散 (1台ずつ)", value: "17.3% · 個別10.5〜17.5%" },
        { label: "モジュール1集約 (スロット0〜3)", value: "1.7% · スロット別0.7〜2.9%" },
        { label: "帯域", value: "50.7 kB/s" },
        { label: "接続状態", value: "4 / 4 · キー正常" },
        { label: "ゲーム内損失率", value: "未計測 · 待ち" }
      ]
    }
  ],
  chart: {
    kicker: "Log tally",
    title: "トラッカー別の追跡喪失",
    lead: "同じセッション、同じベースステーションで80分間の集計です。識別子は匿名化しました。",
    unit: "件",
    aria: "トラッカー別の追跡喪失件数の棒グラフ",
    rows: [
      { label: "トラッカー A", value: 0, note: "頭 · 基準トラッカー" },
      { label: "トラッカー B", value: 10, note: "セッション開始から参加" },
      { label: "トラッカー C", value: 9, note: "開始から参加 · 01:07に切断" },
      { label: "トラッカー D", value: 33, note: "遅れて参加 · スケール補正なし" }
    ],
    foot: "棒はそのセッションの追跡喪失件数です。"
  },
  principles: {
    kicker: "Ground rules",
    title: "記録の書き方",
    lead: "作業ログを公開する代わりに守っている線があります。",
    items: [
      {
        title: "確認したものだけ完了",
        body: "ビルドが終わっても動作が確認できたわけではありません。「適用完了 · ゲーム内確認待ち」のように、どこまで見たかを並べます。"
      },
      {
        title: "数値はそのまま",
        body: "スケール・ビット・パラメータ数など再利用できる値は丸めずに書きます。次に同じ値を探さなくて済むように。"
      },
      {
        title: "アカウントとパスは載せない",
        body: "名前・アカウント・ローカルパス・アバターID・配信キーは記録に入れません。残るのは方法と数値です。"
      },
      {
        title: "間違えたら直す",
        body: "原因を読み違えたら、その仮説と反証を一緒に残します。次に同じ道を歩かないように。"
      }
    ]
  },
  footer: {
    note: "YOUGIF — 配信とVRCボクシングの記録",
    home: "ホームへ",
    relay: "Relay Vanguard",
    youtube: "YouTube",
    x: "X"
  }
};

export const worklogCopy: Record<Locale, WorklogCopy> = { ko, en, ja };
