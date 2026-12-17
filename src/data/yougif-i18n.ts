/**
 * 유기프 홈 페이지 문구 (KO / EN / JA).
 *
 * 페이지 구조는 `components/yougif/YougifHome.astro` 하나이고,
 * 언어별 문구만 여기서 갈아 끼운다. 이미지·링크는 `yougif-home.ts`.
 */
export type Locale = "ko" | "en" | "ja";

export const locales: Locale[] = ["ko", "en", "ja"];

export const localeMeta: Record<
  Locale,
  { label: string; htmlLang: string; ogLocale: string; path: string; switchLabel: string }
> = {
  ko: { label: "KO", htmlLang: "ko", ogLocale: "ko_KR", path: "", switchLabel: "한국어" },
  en: { label: "EN", htmlLang: "en", ogLocale: "en_US", path: "en/", switchLabel: "English" },
  ja: { label: "JA", htmlLang: "ja", ogLocale: "ja_JP", path: "ja/", switchLabel: "日本語" }
};

type TrackCopy = {
  kicker: string;
  title: string;
  titleEn: string;
  imageNote: string;
  imageAlt: string;
  lead: string;
  points: { title: string; body: string }[];
  primary: string;
  secondary: string[];
};

export type HomeCopy = {
  title: string;
  description: string;
  langSwitchAria: string;
  nav: { href: string; label: string; no: string }[];
  navAria: string;
  headerCta: string;
  headerCtaShort: string;
  hero: {
    eyebrow: string;
    region: string;
    korean: string;
    latin: string;
    role: string;
    line: { pre: string; ember: string; mid: string; ice: string; post: string };
    lead: string;
    simulcastLabel: string;
    simulcastAria: string;
    ctaYoutube: string;
    ctaX: string;
    ctaXHandle: string;
    trackPillsAria: string;
    teamPillLabel: string;
    teamPillValue: string;
    agendaNote: string;
    monitorRes: string;
    imageAlt: string;
    a11y: { creatorName: string };
  };
  facts: { label: string; value: string; note: string }[];
  tracks: {
    kicker: string;
    titleA: string;
    titleB: string;
    lead: string;
    detail: string;
    items: TrackCopy[];
  };
  clips: {
    kicker: string;
    titleA: string;
    titleB: string;
    lead: string;
    foot: string;
    all: string;
    items: { title: string; meta: string }[];
    linkAria: (title: string) => string;
  };
  gallery: {
    kicker: string;
    titleA: string;
    titleB: string;
    lead: string;
    items: { alt: string; label: string; note: string }[];
  };
  routine: {
    kicker: string;
    titleA: string;
    titleB: string;
    lead: string;
    steps: { no: string; title: string; body: string }[];
  };
  channels: {
    kicker: string;
    titleA: string;
    titleB: string;
    lead: string;
    items: { name: string; note: string }[];
    team: {
      kicker: string;
      title: string;
      body: string;
      primary: string;
      secondary: string;
      imageAlt: string;
    };
  };
  footer: {
    copyright: string;
    note: string;
    navAria: string;
    links: {
      channels: string;
      relay: string;
      workflow: string;
      buildLog: string;
      twitch: string;
      instagram: string;
    };
  };
  lightbox: { aria: string; close: string };
};

const ko: HomeCopy = {
  title: "유기프 | YOUGIF — PUBG · VRC 복싱",
  description:
    "유기프(Yougif) 공식 페이지. 배틀그라운드 스쿼드 방송과 VRChat 복싱(Relay Vanguard) 두 트랙의 라이브, 하이라이트, 숏츠, 채널 링크를 한 곳에.",
  langSwitchAria: "언어 선택",
  navAria: "페이지 섹션",
  headerCta: "생방송 · 동시송출",
  headerCtaShort: "생방송",
  nav: [
    { no: "01", label: "배그", href: "#track-pubg" },
    { no: "02", label: "복싱", href: "#track-vrc" },
    { no: "03", label: "클립", href: "#automation" },
    { no: "04", label: "스틸", href: "#gallery" },
    { no: "05", label: "채널", href: "#links" },
    { no: "06", label: "로그", href: "worklog/" }
  ],
  hero: {
    eyebrow: "VRChat · PUBG · VRC Boxing",
    region: "KOR",
    korean: "유기프",
    latin: "YOUGIF",
    role: "버튜버 · 스트리머",
    line: { pre: "배그는 ", ember: "화력", mid: ", 복싱은 ", ice: "리듬", post: "." },
    lead: "스쿼드로 뜨는 배틀그라운드, 링 위에서 치고 받는 VRChat 복싱. 성격이 다른 두 방송을 같은 채널에서 이어 갑니다.",
    simulcastLabel: "동시 송출",
    simulcastAria: "동시 송출 플랫폼 — 같은 방송을 네 곳에서",
    ctaYoutube: "YouTube",
    ctaX: "X",
    ctaXHandle: "@vrc_yougif",
    trackPillsAria: "트랙 바로가기",
    teamPillLabel: "TEAM",
    teamPillValue: "Relay Vanguard",
    agendaNote: "PUBG · 방송 대기화면",
    monitorRes: "16:9",
    imageAlt: "유기프 PUBG 방송 대기화면",
    a11y: { creatorName: "유기프" }
  },
  facts: [
    { label: "TWO TRACKS", value: "PUBG · VRC 복싱", note: "성격은 달라도 채널은 하나" },
    { label: "LIVE", value: "치지직 · SOOP · 씨미 · 트위치", note: "네 곳 동시 송출" },
    { label: "CLIPS", value: "YouTube · X", note: "하이라이트는 숏츠로" }
  ],
  tracks: {
    kicker: "Two Tracks",
    titleA: "두 개의 트랙,",
    titleB: "하나의 채널",
    lead: "총 쏘는 방송과 링 위의 방송은 준비하는 것도, 보는 맛도 다릅니다. 그래서 트랙을 나눠서, 각각 제대로.",
    detail: "자세히 보기",
    items: [
      {
        kicker: "Track 01 / Battlegrounds",
        title: "배틀그라운드",
        titleEn: "PUBG",
        imageNote: "16:9 · 방송 대기화면",
        imageAlt: "불꽃 스웨터 아바타가 나오는 유기프 배그 방송 대기화면",
        lead: "스쿼드로 뜨고, 붙고, 다시 일어나는 방송. 교전 판단과 웃음이 같이 나오는 판을 오래 갑니다.",
        points: [
          { title: "스쿼드 시참", body: "디스코드에 먼저 들어와 배그 닉을 남기면 같이 뜹니다. 초보도 환영." },
          { title: "교전 하이라이트", body: "살아남는 판, 칼만 들고 뛰는 판 — 그날 터진 장면이 그대로 숏츠로." },
          { title: "대기화면부터 유기프", body: "불꽃 스웨터 아바타로 방송 시작 전부터 분위기를 깔아 둡니다." }
        ],
        primary: "치지직 라이브",
        secondary: ["SOOP 다시보기", "YouTube 숏츠"]
      },
      {
        kicker: "Track 02 / VRC Boxing",
        title: "VRC 복싱",
        titleEn: "VRChat Boxing",
        imageNote: "16:9 · 복싱 방송 대기화면",
        imageAlt: "Relay Vanguard 링 위에서 글러브를 든 유기프 복싱 대기화면",
        lead: "VRChat 안에서 실제로 몸을 쓰는 복싱. 잽과 리커버리부터 스파링까지, 링 위에서 벌어지는 걸 그대로 방송합니다.",
        points: [
          {
            title: "Relay Vanguard",
            body: "방송 친화형 VRC 복싱 팀 리드. 정기 연습은 매주 토 21:00(KST), 그룹 코드 RLYVG.8352."
          },
          { title: "풀트래킹 복싱", body: "FBT로 링 위의 스텝과 펀치를 그대로. 훈련과 스파링을 나눠서 보여줍니다." },
          { title: "스파링 클립", body: "카운터, 리커버리, 한 방 — 훈련 장면이 그날의 숏츠가 됩니다." }
        ],
        primary: "Relay Vanguard 팀 페이지",
        secondary: ["팀 YouTube", "팀 X"]
      }
    ]
  },
  clips: {
    kicker: "Clips",
    titleA: "방송이 끝나면",
    titleB: "남는 장면",
    lead: "긴 방송에서 진짜 터진 순간만 세로로 잘라 둡니다. 배그 교전, 링 위 스파링, 그리고 웃음.",
    foot: "세로 9:16 · YouTube Shorts · X",
    all: "숏츠 전체 보기",
    items: [
      { title: "11명 생존, 완벽한 각인 줄 알았는데", meta: "Shorts · 배그" },
      { title: "초반에 총이 없어서 칼 던졌는데 이게 맞아?!", meta: "Shorts · 배그" },
      { title: "짧게 치고 복귀", meta: "Relay Vanguard · 훈련" },
      { title: "뒷손 어퍼컷은 발을 옆으로 빼면서", meta: "Shorts · 복싱 팁" }
    ],
    linkAria: (title) => `${title} — YouTube에서 보기`
  },
  gallery: {
    kicker: "Stills",
    titleA: "방송 화면과",
    titleB: "링 위의 기록",
    lead: "대기화면, 아바타, 연습회 사진까지. 이미지를 누르면 크게 열립니다.",
    items: [
      { alt: "유기프 배그 방송 대기화면 — 불꽃 스웨터 아바타와 밤의 배틀그라운드", label: "배그 대기화면", note: "PUBG · 16:9" },
      { alt: "Relay Vanguard 링 위에서 글러브를 든 유기프 복싱 방송 대기화면", label: "복싱 대기화면", note: "VRC Boxing · 16:9" },
      { alt: "불꽃 스웨터와 뿔을 단 유기프 아바타 전신", label: "아바타", note: "Yougif · FBT" },
      { alt: "Relay Vanguard 정기 연습회 단체 사진", label: "연습회 단체", note: "2026.06.02" },
      { alt: "Relay Vanguard A4 비율 모집 포스터", label: "팀 포스터", note: "Relay Vanguard" },
      { alt: "복싱 포즈가 들어간 Relay Vanguard 방송 썸네일", label: "방송 썸네일", note: "팀 썸네일" }
    ]
  },
  routine: {
    kicker: "Routine",
    titleA: "한 번의 방송이",
    titleB: "남는 방식",
    lead: "공지로 시작해서 클립으로 끝납니다. 다음 방송은 그 클립에서 다시 이어집니다.",
    steps: [
      { no: "01", title: "공지", body: "오늘 뭐 하는지는 X에 먼저. 배그인지, 링 위인지." },
      { no: "02", title: "라이브", body: "치지직·SOOP·씨미·트위치로 동시 송출. 끝난 방송은 다시보기로 남습니다." },
      { no: "03", title: "하이라이트", body: "녹화본에서 그날 터진 장면만 골라냅니다." },
      { no: "04", title: "클립", body: "세로로 잘라 YouTube 숏츠와 X로. 다음 방송 전에 한 번 더." }
    ]
  },
  channels: {
    kicker: "Live & Channels",
    titleA: "어디서 보면",
    titleB: "되는지",
    lead: "라이브는 치지직·SOOP·씨미·트위치 네 곳에 동시에 나갑니다. 짧은 건 YouTube와 X에 올라옵니다.",
    items: [
      { name: "치지직", note: "한국 시청자 라이브" },
      { name: "SOOP", note: "라이브와 다시보기" },
      { name: "씨미", note: "동시 송출 라이브" },
      { name: "트위치", note: "해외 시청자 라이브" },
      { name: "YouTube", note: "영상과 숏츠" },
      { name: "X", note: "방송 공지와 업데이트" },
      { name: "Discord", note: "배그 시참은 디스코드로" }
    ],
    team: {
      kicker: "VRC Boxing Team",
      title: "복싱은 혼자 하지 않습니다",
      body: "유기프가 리드하는 방송 친화형 VRC 복싱 팀, Relay Vanguard. 정기 연습 일정과 참가 방법, 팀 하이라이트는 팀 페이지에 정리해 두었습니다.",
      primary: "Relay Vanguard 팀 페이지",
      secondary: "팀 디스코드",
      imageAlt: "Relay Vanguard 정기 연습회 단체 사진"
    }
  },
  footer: {
    copyright: "© 2026 유기프 · Yougif",
    note: "이미지와 영상은 유기프 채널의 방송 화면입니다.",
    navAria: "그 외 링크",
    links: {
      channels: "채널",
      relay: "Relay Vanguard",
      workflow: "작업기",
      buildLog: "공개 로그",
      twitch: "Twitch",
      instagram: "Instagram"
    }
  },
  lightbox: { aria: "이미지 미리보기", close: "이미지 닫기" }
};

const en: HomeCopy = {
  title: "Yougif — PUBG & VRC Boxing streamer",
  description:
    "The official Yougif page: PUBG squad streams and VRChat boxing with Relay Vanguard. Live channels, highlights, Shorts and every link in one place.",
  langSwitchAria: "Choose language",
  navAria: "Page sections",
  headerCta: "Live · Simulcast",
  headerCtaShort: "Live",
  nav: [
    { no: "01", label: "PUBG", href: "#track-pubg" },
    { no: "02", label: "Boxing", href: "#track-vrc" },
    { no: "03", label: "Clips", href: "#automation" },
    { no: "04", label: "Stills", href: "#gallery" },
    { no: "05", label: "Channels", href: "#links" },
    { no: "06", label: "Log", href: "worklog/" }
  ],
  hero: {
    eyebrow: "VRChat · PUBG · VRC Boxing",
    region: "KOR",
    korean: "유기프",
    latin: "YOUGIF",
    role: "VTuber · Streamer",
    line: { pre: "PUBG is ", ember: "firepower", mid: ". Boxing is ", ice: "rhythm", post: "." },
    lead: "Squad drops in Battlegrounds, trading punches on a VRChat ring. Two very different shows, carried on one channel.",
    simulcastLabel: "Simulcast",
    simulcastAria: "Simulcast platforms — one stream, four places",
    ctaYoutube: "YouTube",
    ctaX: "X",
    ctaXHandle: "@vrc_yougif",
    trackPillsAria: "Jump to a track",
    teamPillLabel: "TEAM",
    teamPillValue: "Relay Vanguard",
    agendaNote: "PUBG · standby screen",
    monitorRes: "16:9",
    imageAlt: "Yougif PUBG stream standby screen",
    a11y: { creatorName: "Yougif" }
  },
  facts: [
    { label: "TWO TRACKS", value: "PUBG · VRC Boxing", note: "different moods, one channel" },
    { label: "LIVE", value: "CHZZK · SOOP · CIME · Twitch", note: "simulcast on four platforms" },
    { label: "CLIPS", value: "YouTube · X", note: "highlights become Shorts" }
  ],
  tracks: {
    kicker: "Two Tracks",
    titleA: "Two tracks,",
    titleB: "one channel",
    lead: "A shooter stream and a ring stream are built differently and watched differently. So we keep them apart — and do each properly.",
    detail: "Learn more",
    items: [
      {
        kicker: "Track 01 / Battlegrounds",
        title: "Battlegrounds",
        titleEn: "PUBG",
        imageNote: "16:9 · standby screen",
        imageAlt: "Yougif PUBG standby screen with the flame-sweater avatar",
        lead: "Drop in with a squad, get into fights, get back up. The rounds where calls and laughs happen together are the ones we keep going back to.",
        points: [
          { title: "Squad play-along", body: "Join the Discord first and leave your PUBG nick, then we drop together. Beginners welcome." },
          { title: "Fight highlights", body: "Rounds we survive, rounds we run in with only a knife — whatever popped that night becomes a Short." },
          { title: "Yougif from standby", body: "The flame-sweater avatar sets the tone before the stream even starts." }
        ],
        primary: "CHZZK live",
        secondary: ["SOOP replays", "YouTube Shorts"]
      },
      {
        kicker: "Track 02 / VRC Boxing",
        title: "VRC Boxing",
        titleEn: "VRChat Boxing",
        imageNote: "16:9 · boxing standby screen",
        imageAlt: "Yougif in gloves on the Relay Vanguard ring",
        lead: "Boxing you actually move your body for, inside VRChat. From jabs and recovery to sparring — we stream the ring as it happens.",
        points: [
          {
            title: "Relay Vanguard",
            body: "Leading a broadcast-friendly VRC boxing team. Practice every Saturday 21:00 KST, group code RLYVG.8352."
          },
          { title: "Full-body tracking", body: "FBT keeps every step and punch on the ring. Drills and sparring are shown apart." },
          { title: "Sparring clips", body: "Counters, recovery, the one big shot — training becomes that night's Short." }
        ],
        primary: "Relay Vanguard team page",
        secondary: ["Team YouTube", "Team X"]
      }
    ]
  },
  clips: {
    kicker: "Clips",
    titleA: "When the stream ends,",
    titleB: "the moments stay",
    lead: "We cut only the moments that actually landed into vertical clips. PUBG firefights, ring sparring, and the laughs.",
    foot: "Vertical 9:16 · YouTube Shorts · X",
    all: "All Shorts",
    items: [
      { title: "11 alive — thought it was a perfect angle", meta: "Shorts · PUBG" },
      { title: "No gun at the start, so I threw a knife", meta: "Shorts · PUBG" },
      { title: "Punch short, get back", meta: "Relay Vanguard · drill" },
      { title: "Back-hand uppercut: step out first", meta: "Shorts · boxing tip" }
    ],
    linkAria: (title) => `${title} — watch on YouTube`
  },
  gallery: {
    kicker: "Stills",
    titleA: "Screens and",
    titleB: "ring records",
    lead: "Standby screens, the avatar, practice photos. Tap an image to open it large.",
    items: [
      { alt: "Yougif PUBG standby screen — flame-sweater avatar over a night Battlegrounds map", label: "PUBG standby", note: "PUBG · 16:9" },
      { alt: "Yougif in gloves on the Relay Vanguard ring", label: "Boxing standby", note: "VRC Boxing · 16:9" },
      { alt: "Full-body Yougif avatar with horns and the flame sweater", label: "Avatar", note: "Yougif · FBT" },
      { alt: "Relay Vanguard regular practice group photo", label: "Practice group", note: "2026.06.02" },
      { alt: "Relay Vanguard A4 recruitment poster", label: "Team poster", note: "Relay Vanguard" },
      { alt: "Relay Vanguard stream thumbnail with a boxing pose", label: "Stream thumbnail", note: "Team thumbnail" }
    ]
  },
  routine: {
    kicker: "Routine",
    titleA: "How one stream",
    titleB: "leaves a mark",
    lead: "It starts with a post and ends as a clip. The next stream picks up from that clip.",
    steps: [
      { no: "01", title: "Notice", body: "What we're playing goes to X first. Battlegrounds, or the ring." },
      { no: "02", title: "Live", body: "Straight to CHZZK, SOOP, CIME and Twitch at once. What is finished stays as a replay." },
      { no: "03", title: "Highlights", body: "From the recording, only the moments that actually landed." },
      { no: "04", title: "Clips", body: "Cut vertical for YouTube Shorts and X. Once more before the next stream." }
    ]
  },
  channels: {
    kicker: "Live & Channels",
    titleA: "Where to",
    titleB: "watch",
    lead: "Live goes out on CHZZK, SOOP, CIME and Twitch at the same time. The short stuff lands on YouTube and X.",
    items: [
      { name: "CHZZK", note: "Korean live audience" },
      { name: "SOOP", note: "live and replays" },
      { name: "CIME", note: "simulcast live" },
      { name: "Twitch", note: "international live audience" },
      { name: "YouTube", note: "videos and Shorts" },
      { name: "X", note: "notices and updates" },
      { name: "Discord", note: "PUBG play-along via Discord" }
    ],
    team: {
      kicker: "VRC Boxing Team",
      title: "You don't box alone",
      body: "Relay Vanguard is the broadcast-friendly VRC boxing team Yougif leads. Practice schedule, how to join and team highlights are on the team page.",
      primary: "Relay Vanguard team page",
      secondary: "Team Discord",
      imageAlt: "Relay Vanguard practice group photo"
    }
  },
  footer: {
    copyright: "© 2026 Yougif",
    note: "Images and video come from Yougif's own streams.",
    navAria: "Other links",
    links: {
      channels: "Channels",
      relay: "Relay Vanguard",
      workflow: "Worklog",
      buildLog: "Build log",
      twitch: "Twitch",
      instagram: "Instagram"
    }
  },
  lightbox: { aria: "Image preview", close: "Close image" }
};

const ja: HomeCopy = {
  title: "Yougif（ユギフ）— PUBG・VRCボクシング配信者",
  description:
    "Yougif公式ページ。PUBGのスクワッド配信とVRChatボクシング（Relay Vanguard）のライブ、ハイライト、Shorts、各チャンネルへのリンクをまとめています。",
  langSwitchAria: "言語を選択",
  navAria: "ページセクション",
  headerCta: "ライブ・同時配信",
  headerCtaShort: "ライブ",
  nav: [
    { no: "01", label: "PUBG", href: "#track-pubg" },
    { no: "02", label: "ボクシング", href: "#track-vrc" },
    { no: "03", label: "クリップ", href: "#automation" },
    { no: "04", label: "スチル", href: "#gallery" },
    { no: "05", label: "チャンネル", href: "#links" },
    { no: "06", label: "ログ", href: "worklog/" }
  ],
  hero: {
    eyebrow: "VRChat · PUBG · VRC Boxing",
    region: "KOR",
    korean: "유기프",
    latin: "YOUGIF",
    role: "VTuber · ストリーマー",
    line: { pre: "PUBGは", ember: "火力", mid: "、ボクシングは", ice: "リズム", post: "。" },
    lead: "スクワッドで降りるPUBG、リングで打ち合うVRChatボクシング。性格の違う二つの配信を、同じチャンネルで続けています。",
    simulcastLabel: "同時配信",
    simulcastAria: "同時配信プラットフォーム — 同じ配信を4か所で",
    ctaYoutube: "YouTube",
    ctaX: "X",
    ctaXHandle: "@vrc_yougif",
    trackPillsAria: "トラックへ移動",
    teamPillLabel: "TEAM",
    teamPillValue: "Relay Vanguard",
    agendaNote: "PUBG · 配信待機画面",
    monitorRes: "16:9",
    imageAlt: "YougifのPUBG配信待機画面",
    a11y: { creatorName: "ユギフ" }
  },
  facts: [
    { label: "TWO TRACKS", value: "PUBG · VRCボクシング", note: "性格は違ってもチャンネルは一つ" },
    { label: "LIVE", value: "CHZZK · SOOP · CIME · Twitch", note: "4か所で同時配信" },
    { label: "CLIPS", value: "YouTube · X", note: "ハイライトはShortsに" }
  ],
  tracks: {
    kicker: "Two Tracks",
    titleA: "二つのトラック、",
    titleB: "一つのチャンネル",
    lead: "銃の配信とリングの配信は、準備も見どころも違います。だからトラックを分けて、それぞれきちんと。",
    detail: "詳細を見る",
    items: [
      {
        kicker: "Track 01 / Battlegrounds",
        title: "バトルグラウンド",
        titleEn: "PUBG",
        imageNote: "16:9 · 配信待機画面",
        imageAlt: "炎のセーターのアバターが映るYougifのPUBG配信待機画面",
        lead: "スクワッドで降りて、撃ち合って、また立ち上がる配信。判断と笑いが同時に起きる試合を長く見せます。",
        points: [
          { title: "スクワッド参加", body: "先にDiscordへ入ってPUBGのニックネームを残せば一緒に降ります。初心者も歓迎。" },
          { title: "交戦ハイライト", body: "生き残る試合、ナイフだけで突っ込む試合——その日の一本がそのままShortsに。" },
          { title: "待機画面からYougif", body: "炎のセーターのアバターで、配信前から空気を作ります。" }
        ],
        primary: "CHZZKライブ",
        secondary: ["SOOPアーカイブ", "YouTubeショート"]
      },
      {
        kicker: "Track 02 / VRC Boxing",
        title: "VRCボクシング",
        titleEn: "VRChat Boxing",
        imageNote: "16:9 · ボクシング配信待機画面",
        imageAlt: "Relay Vanguardのリングでグローブを構えるYougif",
        lead: "VRChatの中で実際に体を動かすボクシング。ジャブとリカバリーからスパーリングまで、リングで起きていることをそのまま配信します。",
        points: [
          {
            title: "Relay Vanguard",
            body: "配信フレンドリーなVRCボクシングチームのリード。定期練習は毎週土曜21:00（KST）、グループコードRLYVG.8352。"
          },
          { title: "フルトラッキング", body: "FBTでリング上のステップとパンチをそのまま。練習とスパーを分けて見せます。" },
          { title: "スパークリップ", body: "カウンター、リカバリー、一発——練習の場面がその日のShortsに。" }
        ],
        primary: "Relay Vanguard チームページ",
        secondary: ["チームYouTube", "チームX"]
      }
    ]
  },
  clips: {
    kicker: "Clips",
    titleA: "配信が終わっても",
    titleB: "残る場面",
    lead: "長い配信から本当に決まった瞬間だけを縦に切ります。PUBGの撃ち合い、リングのスパー、そして笑い。",
    foot: "縦9:16 · YouTube Shorts · X",
    all: "Shortsをすべて見る",
    items: [
      { title: "11人生存、完璧な角度かと思ったら…", meta: "Shorts · PUBG" },
      { title: "序盤に銃がなくてナイフを投げたら", meta: "Shorts · PUBG" },
      { title: "短く打って戻る", meta: "Relay Vanguard · 練習" },
      { title: "バックハンドアッパーは足を横に", meta: "Shorts · ボクシングのコツ" }
    ],
    linkAria: (title) => `${title} — YouTubeで見る`
  },
  gallery: {
    kicker: "Stills",
    titleA: "配信画面と",
    titleB: "リングの記録",
    lead: "待機画面、アバター、練習会の写真まで。画像を押すと大きく開きます。",
    items: [
      { alt: "YougifのPUBG配信待機画面 — 炎のセーターのアバターと夜のバトルグラウンド", label: "PUBG待機画面", note: "PUBG · 16:9" },
      { alt: "Relay Vanguardのリングでグローブを掲げるYougifの配信待機画面", label: "ボクシング待機画面", note: "VRC Boxing · 16:9" },
      { alt: "角と炎のセーターをまとったYougifアバターの全身", label: "アバター", note: "Yougif · FBT" },
      { alt: "Relay Vanguardの定期練習会の集合写真", label: "練習会の集合", note: "2026.06.02" },
      { alt: "Relay VanguardのA4募集ポスター", label: "チームポスター", note: "Relay Vanguard" },
      { alt: "ボクシングのポーズが入ったRelay Vanguardの配信サムネイル", label: "配信サムネ", note: "チームサムネ" }
    ]
  },
  routine: {
    kicker: "Routine",
    titleA: "一度の配信が",
    titleB: "残る仕組み",
    lead: "告知から始まってクリップで終わります。次の配信はそのクリップからまた続きます。",
    steps: [
      { no: "01", title: "告知", body: "今日やることはまずXで。PUBGか、リングか。" },
      { no: "02", title: "配信", body: "CHZZK・SOOP・CIME・Twitchへ同時配信。終わった配信はアーカイブに残ります。" },
      { no: "03", title: "ハイライト", body: "録画から、その日決まった場面だけを選びます。" },
      { no: "04", title: "クリップ", body: "縦に切ってYouTube ShortsとXへ。次の配信の前にもう一度。" }
    ]
  },
  channels: {
    kicker: "Live & Channels",
    titleA: "どこで",
    titleB: "見るか",
    lead: "ライブはCHZZK・SOOP・CIME・Twitchの4か所で同時配信。短いものはYouTubeとXに上がります。",
    items: [
      { name: "CHZZK", note: "韓国のライブ視聴者向け" },
      { name: "SOOP", note: "ライブとアーカイブ" },
      { name: "CIME", note: "同時配信ライブ" },
      { name: "Twitch", note: "海外のライブ視聴者向け" },
      { name: "YouTube", note: "動画とShorts" },
      { name: "X", note: "告知と更新" },
      { name: "Discord", note: "PUBG参加はDiscordで" }
    ],
    team: {
      kicker: "VRC Boxing Team",
      title: "ボクシングは一人でしない",
      body: "Yougifがリードする配信フレンドリーなVRCボクシングチーム、Relay Vanguard。定期練習の日程、参加方法、チームのハイライトはチームページにまとめています。",
      primary: "Relay Vanguard チームページ",
      secondary: "チームDiscord",
      imageAlt: "Relay Vanguardの定期練習会の集合写真"
    }
  },
  footer: {
    copyright: "© 2026 Yougif",
    note: "画像と映像はYougifの配信画面です。",
    navAria: "その他のリンク",
    links: {
      channels: "チャンネル",
      relay: "Relay Vanguard",
      workflow: "作業ログ",
      buildLog: "ビルドログ",
      twitch: "Twitch",
      instagram: "Instagram"
    }
  },
  lightbox: { aria: "画像プレビュー", close: "画像を閉じる" }
};

export const copy: Record<Locale, HomeCopy> = { ko, en, ja };
