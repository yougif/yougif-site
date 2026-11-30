/**
 * Relay Vanguard 페이지 콘텐츠.
 *
 * 이 파일과 `src/pages/relay-vanguard.astro`, `src/components/relay/*`,
 * `public/assets/media/relay-vanguard/*` 만으로 페이지가 동작하도록 유지한다.
 * (별도 Cloudflare Pages 프로젝트 루트로 옮겨도 그대로 배포 가능해야 한다.)
 */

const base = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const media = (path: string) => `${base}assets/media/relay-vanguard/${path}`;

export const site = {
  name: "Relay Vanguard",
  korean: "릴레이 뱅가드",
  tagline: "Signal is ON. The Ring is Yours.",
  slogan: "모든 펀치는 전파를 타고 흐릅니다",
  motto: "One Ring, Many Voices.",
  kicker: "VRC Boxing Broadcast Team",
  description:
    "Relay Vanguard는 VRChat 복싱(VRC Boxing)을 방송 가능한 오픈 스튜디오처럼 운영하는 한국어 팀입니다. 정기 연습은 1월 초까지 매주 토요일 21:00 Group+ 인스턴스에서 열립니다.",
  groupCode: "RLYVG.8352",
  scheduleText: "매주 토 21:00 (KST)",
  scheduleNote: "1월 초까지 토요일 집중 운영",
  scheduleAfter: "2027년 1월부터 월·토 21:00 병행 예정",
  officialSince: "2026.05.11 VRC BOXING 공식팀",
  contact: "Discord yougif · REBINOA",
  studioLine: "방송 친화형 오픈 스튜디오"
};

export const links = {
  group: "https://vrchat.com/home/group/grp_1cf18497-a232-4847-ba68-eea5b168a56e",
  groupMembers: "https://vrchat.com/home/group/grp_1cf18497-a232-4847-ba68-eea5b168a56e/members",
  groupShort: "https://vrc.group/RLYVG.8352",
  yougifVrchat: "https://vrchat.com/home/user/usr_7d6ccbbb-95d3-4416-8e1d-8c5c1f8374d6",
  rebinoaVrchat: "https://vrchat.com/home/user/usr_91d006cb-f8f3-4acd-a914-3e027f63fadf",
  yougifChzzk: "https://chzzk.naver.com/9b3c8f69447bed843261721afb6a96f4",
  yougifX: "https://x.com/vrc_yougif",
  cime: "https://ci.me/@yougif",
  relayX: "https://x.com/relay_vanguard",
  relayYoutube: "https://www.youtube.com/@RelayVanguard",
  instagram: "https://www.instagram.com/vrc_yougif/",
  discord: "https://discord.com/users/yougif",
  katinorChzzk: "https://chzzk.naver.com/live/b84b8caa552b148c4386229fdeb76e7d",
  leedoraChzzk: "https://chzzk.naver.com/703ac32bfe9fa3200bda5a2477ef20a2",
  rapiyaChzzk: "https://chzzk.naver.com/3d3aeb6baff8270c257053c5993648fd"
};

export const images = {
  hero: media("hero-ring.webp"),
  emblem: media("emblem.webp"),
  banner: media("brand-banner.webp"),
  avatar: media("yougif-avatar.webp"),
  glove: media("glove-onair.webp"),
  gloveTexture: media("glove-texture.webp"),
  uniform: media("team-uniform.webp"),
  practice: media("practice-20260602.webp"),
  character: media("character.webp"),
  og: media("og-relay-vanguard.jpg")
};

/* ---------------------------------------------------------------- 일정 */

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const SESSION_HOUR_KST = 21;
const SESSION_MINUTES = 120;

/**
 * 2026-11-05 공지 이후 일정 운영 방식.
 * 1월 초까지는 토요일 21:00만, 그 뒤로는 월·토 21:00 병행.
 */
export const scheduleRule = {
  saturdayOnlyUntil: "2027-01-04T00:00:00+09:00",
  saturdayOnlyLabel: "매주 토 21:00",
  saturdayOnlyNote: "1월 초까지 토요일 집중 운영",
  afterLabel: "매주 월·토 21:00",
  afterNote: "2027년 1월부터 월·토 병행 예정"
};

const SATURDAY_ONLY_CUTOVER_MS = Date.parse(scheduleRule.saturdayOnlyUntil);

export function isPracticeDay(utcWeekday: number, dayMs: number): boolean {
  if (dayMs < SATURDAY_ONLY_CUTOVER_MS) return utcWeekday === 6;
  return utcWeekday === 1 || utcWeekday === 6;
}

export type Session = {
  /** ISO 문자열 (UTC) */
  startIso: string;
  /** 2026-12-05 */
  dateKey: string;
  /** 12.05 (토) */
  label: string;
  weekday: string;
};

function formatKst(date: Date): Session {
  const kst = new Date(date.getTime() + KST_OFFSET_MS);
  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
  const month = String(kst.getUTCMonth() + 1).padStart(2, "0");
  const day = String(kst.getUTCDate()).padStart(2, "0");
  return {
    startIso: date.toISOString(),
    dateKey: `${kst.getUTCFullYear()}-${month}-${day}`,
    label: `${kst.getUTCMonth() + 1}월 ${kst.getUTCDate()}일 (${weekdays[kst.getUTCDay()]})`,
    weekday: weekdays[kst.getUTCDay()]
  };
}

/** KST 기준 정기 연습 다음 회차를 계산한다(1월 초까지 토요일, 이후 월·토). */
export function upcomingSessions(from: Date = new Date(), count = 3): Session[] {
  const sessions: Session[] = [];
  const day = new Date(from.getTime() + KST_OFFSET_MS);
  day.setUTCHours(0, 0, 0, 0);
  for (let i = -1; i < count + 8 && sessions.length < count + 1; i += 1) {
    const cursor = new Date(day.getTime() + i * 24 * 60 * 60 * 1000);
    const weekday = cursor.getUTCDay();
    if (!isPracticeDay(weekday, cursor.getTime())) continue;
    // KST 21:00 = UTC 12:00 (같은 날짜)
    const start = new Date(cursor.getTime() + 12 * 60 * 60 * 1000);
    const end = new Date(start.getTime() + SESSION_MINUTES * 60 * 1000);
    const session = formatKst(start);
    if (end.getTime() <= from.getTime()) continue;
    sessions.push(session);
    if (sessions.length === count) break;
  }
  return sessions;
}

export const nextSession = upcomingSessions(new Date(), 2)[0];
export const followingSessions = upcomingSessions(new Date(), 3).slice(1);

/* ---------------------------------------------------------------- 로스터 */

export type Member = {
  id: string;
  role: string;
  name: string;
  alias?: string;
  body: string;
  href: string;
  cta: string;
  avatar?: string;
  avatarPosition?: string;
  initials: string;
  streamHref?: string;
  streamCta?: string;
  extraLinks?: [string, string][];
  badges: string[];
  lead?: boolean;
};

export const members: Member[] = [
  {
    id: "yougif",
    role: "팀장",
    name: "유 기 프",
    alias: "yougif",
    body:
      "Relay Vanguard 팀장. 팀 운영 전반, 방송 세팅, 녹화본 관리, Shorts/Reels 검수 흐름을 총괄한다. 훈련 장면이 그대로 콘텐츠로 이어지도록 링과 방송 화면을 함께 설계한다.",
    href: links.yougifVrchat,
    cta: "VRChat",
    avatar: images.avatar,
    avatarPosition: "center 20%",
    initials: "YG",
    streamHref: links.yougifChzzk,
    streamCta: "치지직",
    extraLinks: [
      ["X", links.yougifX],
      ["CIME", links.cime]
    ],
    badges: ["Leader", "Operation", "Coach"],
    lead: true
  },
  {
    id: "yeonmuzi",
    role: "부팀장",
    name: "yeonmuzi_연무지",
    alias: "연무지",
    body:
      "부팀장이자 팀 비주얼 리드. 포스터와 팀 이미지의 방향을 잡고, 처음 오는 사람이 부담 없이 들어올 수 있는 연습 분위기와 코칭 흐름을 만든다.",
    href: links.relayX,
    cta: "팀 X",
    avatar: media("member-yeonmuzi.webp"),
    avatarPosition: "center 30%",
    initials: "YM",
    badges: ["Vice Leader", "Visual", "Coach"]
  },
  {
    id: "katinor",
    role: "운영·코치",
    name: "Katinor",
    alias: "카티노르",
    body:
      "버츄얼 아티스트이자 스트리머. Relay Vanguard 운영팀과 코치진으로 훈련 피드백과 팀 활동을 이끈다. 방송으로 훈련을 보여주는 일에 익숙하다.",
    href: "https://x.com/KatinorRayner",
    cta: "X",
    avatar: media("member-katinor.webp"),
    avatarPosition: "72% center",
    initials: "KA",
    streamHref: links.katinorChzzk,
    streamCta: "치지직",
    badges: ["Streamer", "Operation", "Coach"]
  },
  {
    id: "sandy",
    role: "운영팀",
    name: "sandy_it",
    alias: "샌디",
    body:
      "네트워크 운영을 업으로 하는 엔지니어. 커뮤니티가 끊기지 않게 디스코드와 서버 흐름을 관리하고, 팀 운영의 뒷단을 단단하게 받친다.",
    href: "https://x.com/sandy_it05",
    cta: "X",
    avatar: media("sandy-network.svg"),
    initials: "SD",
    streamHref: "https://snrd.net",
    streamCta: "SNRD",
    extraLinks: [["VSTYLE X LINK", "https://vstylelink.com"]],
    badges: ["Operation", "Network", "Discord"]
  },
  {
    id: "binyang",
    role: "팀원",
    name: "☞★빈남입니다☆☜",
    alias: "빈냥",
    body:
      "훈련과 팀 활동에 꾸준히 함께하는 멤버. 링 위에서의 기록을 개인 채널로도 이어가며 팀 분위기를 밝게 만든다.",
    href: "https://x.com/vrcBinMaen",
    cta: "X",
    avatar: media("member-binyang.webp"),
    avatarPosition: "center 24%",
    initials: "BN",
    badges: ["Player"]
  },
  {
    id: "siro",
    role: "팀원",
    name: "시로",
    alias: "aosorasiho",
    body:
      "훈련과 팀 활동에 함께하는 멤버. 팀 공지와 활동 흐름은 Relay Vanguard X와 개인 X에서 이어서 확인할 수 있다.",
    href: "https://x.com/aosorasiho",
    cta: "X",
    avatar: "https://unavatar.io/x/aosorasiho?fallback=false",
    initials: "SR",
    badges: ["Player"]
  },
  {
    id: "rebinoa",
    role: "팀원",
    name: "レビノア",
    alias: "레비노아",
    body:
      "Relay Vanguard 팀 활동과 VRC Boxing 흐름에 함께하는 멤버. X 게시글로 실제 활동 기록을 남긴다.",
    href: links.rebinoaVrchat,
    cta: "VRChat",
    avatar: media("member-rebinoa.webp"),
    avatarPosition: "64% center",
    initials: "RN",
    extraLinks: [["X", "https://x.com/Rebinoa_Phesyu"]],
    badges: ["Player"]
  },
  {
    id: "leedora",
    role: "팀원",
    name: "LEEDORA",
    alias: "이도라",
    body:
      "마작·테이블탑 방송을 하는 스트리머. 복싱이 처음인 사람에게도 편하게 말을 거는 진행자로, 팀 방송의 온도를 맞춘다.",
    href: "https://x.com/IngMajag",
    cta: "X",
    avatar: "https://unavatar.io/x/IngMajag?fallback=false",
    initials: "LD",
    streamHref: links.leedoraChzzk,
    streamCta: "치지직",
    badges: ["Player", "Streamer"]
  },
  {
    id: "rapiya",
    role: "운영·코치",
    name: "Rapiya",
    alias: "라피야",
    body:
      "VRC Main과 Boxing을 중심으로 활동하는 스트리머. 스파링 감각과 훈련 방향을 함께 잡고, 실전에서 통하는 움직임을 만든다.",
    href: "https://x.com/Rape_ya",
    cta: "X",
    avatar: "https://unavatar.io/x/Rape_ya?fallback=false",
    initials: "RA",
    streamHref: links.rapiyaChzzk,
    streamCta: "치지직",
    badges: ["Streamer", "Operation", "Coach"]
  }
];

/* ---------------------------------------------------------------- 언어 안내 */

export type LanguageGuide = {
  id: "ko" | "en" | "ja";
  label: string;
  name: string;
  title: string;
  body: string;
  points: string[];
  cta: string;
  lang: string;
};

export const languageGuides: LanguageGuide[] = [
  {
    id: "ko",
    label: "KO",
    name: "한국어",
    lang: "ko",
    title: "하나의 링, 여러 목소리",
    body:
      "누구나 쉽게 시작하고 오래 즐기는 VR 복싱 문화를 만듭니다. 실력의 우열보다 꾸준함과 스포츠맨십을 중요하게 여기고, 시행착오와 작은 깨달음을 함께 나누는 오픈 스튜디오를 지향합니다.",
    points: [
      "정기 연습은 1월 초까지 매주 토요일 21:00, VRChat Group+ 인스턴스에서 열립니다.",
      "방송·녹화·클립 공개에 동의하면 누구나 참여할 수 있습니다.",
      "가입 문의와 최종 승인은 Discord yougif로 받습니다."
    ],
    cta: "VRChat 그룹 참가"
  },
  {
    id: "en",
    label: "EN",
    name: "English",
    lang: "en",
    title: "One Ring, Many Voices",
    body:
      "A broadcast-friendly open studio for VRC Boxing. We value consistency and sportsmanship over raw skill, and we grow together through trial and error — the small realizations matter as much as the wins.",
    points: [
      "Regular practice runs every Saturday at 21:00 KST in a Group+ instance until early January.",
      "Anyone may join as long as you agree to being streamed, recorded and clipped.",
      "Membership questions and final approval go through Discord yougif."
    ],
    cta: "Join the VRChat group"
  },
  {
    id: "ja",
    label: "JA",
    name: "日本語",
    lang: "ja",
    title: "一つのリング、多くの声",
    body:
      "誰もが気軽に始められ、長く楽しめるVRボクシング文化を目指します。実力より継続とスポーツマンシップを重視し、試行錯誤と小さな気づきを分かち合いながら一緒に成長するオープンスタジオです。",
    points: [
      "定期練習は1月初旬まで毎週土曜の21時（KST）、VRChatのGroup+インスタンスで開催します。",
      "配信・録画・クリップ公開に同意いただければ、どなたでも参加できます。",
      "参加のご相談と最終承認はDiscord yougifまでお願いします。"
    ],
    cta: "VRChatグループに参加"
  }
];

/* ---------------------------------------------------------------- 훈련 · 안내 */

export const vrcBoxingPoints = [
  "잽과 스트레이트의 차이, 카운터 타이밍, 바디 블로우까지 기본기에서 실전 기술로 이어서 다룹니다.",
  "공격 후 즉시 가드로 돌아오는 리커버리와 링을 넓게 쓰는 U자 스텝을 기초 훈련의 핵심으로 삼습니다.",
  "샌드백 치기, 거리 조절, 상대 움직임 읽기처럼 링 위에서 바로 쓰이는 감각을 함께 익힙니다."
];

export const operatingLoop: [string, string, string][] = [
  ["01", "공지", "X(@relay_vanguard)로 정기 연습 일정과 그날의 훈련 테마를 알립니다."],
  ["02", "입장", "VRChat Group+ 인스턴스에 들어와 방송 동의와 훈련 수칙을 확인합니다."],
  ["03", "기초", "잽, 스트레이트, 리커버리, U자 스텝을 반복해서 몸에 붙입니다."],
  ["04", "응용", "샌드백, 거리 조절, 카운터 타이밍을 피드백과 함께 맞춰 봅니다."],
  ["05", "기록", "훈련 하이라이트를 Shorts와 X 아카이브로 남겨 다음 연습의 기준으로 삼습니다."]
];

export const rules = [
  "그룹 규칙은 한국어 소통과 연습회 참석입니다. 그룹 전용 인스턴스에서 만납니다.",
  "인스턴스는 상시 방송·녹화·클립 송출이 허용되는 방송 친화형 오픈 스튜디오입니다.",
  "정식 팀원은 실력보다 꾸준함, 소통, 스포츠맨십을 우선으로 선발합니다.",
  "스트리머가 아니거나 다른 팀 소속이어도, 방송 송출에 동의하면 정기 연습에 참여할 수 있습니다.",
  "과도한 친목보다 운동과 실력 향상에 집중합니다. 모두가 소외되지 않는 분위기를 지킵니다.",
  "참가자는 방송·녹화·클립 공개에 동의한 것으로 봅니다.",
  "방송·녹화 중인 연습회에 들어올 때는 팀장에게 직접 말해 주세요. 그 자리에서 안내합니다.",
  "월드 소개가 필요하면 미리 요청해 주세요. 연습 전후로 짧게 안내합니다."
];

/** 11월 2일 Discord 공지 원문에서 정리한 운영 방식. */
export const coachingNotes = [
  {
    kicker: "1:1 Coaching",
    title: "링 위에서 한 사람씩",
    body:
      "단체 강의가 필요한 날에는 함께 하지만, 대부분은 링 위에서 1:1로 실력에 맞춰 코칭합니다. 무엇을 왜 그렇게 하는지까지 짚고 넘어갑니다."
  },
  {
    kicker: "Newcomer",
    title: "처음이면 더 자세히",
    body:
      "원투·훅·어퍼의 원리, 스텝과 자세가 왜 그렇게 되는지까지 설명합니다. 링 위에서 \"뉴비\"라고 한 번만 말해 주세요."
  },
  {
    kicker: "Open Studio",
    title: "누구나 주는 피드백",
    body:
      "팀 소속과 상관없이 각자의 시선으로 편하게 피드백을 주고받습니다. 배우는 사람도 가르치는 사람도 같은 링 위에 있습니다."
  }
];

/* ---------------------------------------------------------------- 갤러리 */

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  title: string;
  meta: string;
  caption: string;
  kind: "poster" | "field" | "gear";
  span?: boolean;
};

export const posters: GalleryItem[] = [
  {
    id: "poster-1112",
    src: media("poster-2026-11-07-notice.webp"),
    alt: "Relay Vanguard 2026년 11월 7일 팀원 모집 공지 포스터",
    title: "팀원 모집 공지",
    meta: "2026.11.07",
    caption:
      "정기 연습 시간과 방송 노출 동의, 문의 경로를 한 장에 담은 11월 공지 포스터. 2026-11-05 공지로 연습 일정은 1월 초까지 토요일 21시로 바뀌었습니다.",
    kind: "poster",
    span: true
  },
  {
    id: "poster-1031",
    src: media("poster-2026-10-31.webp"),
    alt: "Relay Vanguard 10월 31일에서 11월 2일 자유 방송 안내 포스터",
    title: "우리 그룹은 자유 방송",
    meta: "2026.10.31 – 11.02",
    caption:
      "그룹 인스턴스에서 자유롭게 방송할 수 있다는 점을 앞세운 버전. 연습·문의 시간이 카드로 나뉘어 있다.",
    kind: "poster"
  },
  {
    id: "poster-1017",
    src: media("poster-2026-10-17.webp"),
    alt: "Relay Vanguard 10월 17일에서 24일 팀원 모집 포스터",
    title: "첫 리뉴얼 포스터",
    meta: "2026.10.17 – 10.24",
    caption:
      "팀 컬러를 무광 블랙과 레드 네온으로 정리하고, 모집 문구를 한눈에 보이게 바꾼 첫 버전.",
    kind: "poster"
  },
  {
    id: "poster-a4",
    src: media("poster-a4.webp"),
    alt: "Relay Vanguard A4 비율 대표 포스터",
    title: "대표 A4 포스터",
    meta: "A4 · 864 × 1232",
    caption: "팀 소개와 참가 동선을 인쇄용 비율로 정리한 대표 포스터.",
    kind: "poster"
  }
];

export const fieldShots: GalleryItem[] = [
  {
    id: "field-practice",
    src: images.practice,
    alt: "Relay Vanguard 연습회 단체 사진",
    title: "연습회 단체",
    meta: "2026.06.02",
    caption:
      "링 위에 모인 팀원들. 훈련이 끝나면 이렇게 한 장씩 남겨 팀의 시간을 쌓는다.",
    kind: "field",
    span: true
  },
  {
    id: "field-rabbit",
    src: media("yeonmuzi-rabbit.webp"),
    alt: "연무지 토끼폼 아바타와 링 비주얼",
    title: "토끼폼 비주얼",
    meta: "2026.05.23",
    caption: "부팀장 연무지의 토끼폼. 팀 비주얼과 방송 장면에 같이 남기는 캐릭터.",
    kind: "field"
  },
  {
    id: "field-katinor",
    src: media("member-katinor.webp"),
    alt: "Katinor 아바타가 링에 서 있는 장면",
    title: "링 위의 카티노르",
    meta: "2026.05.18",
    caption: "코치진으로 훈련 피드백을 맡는 카티노르. 방송 화면에도 자주 등장한다.",
    kind: "field"
  }
];

export const gearShots: GalleryItem[] = [
  {
    id: "gear-glove",
    src: images.glove,
    alt: "ON AIR 밴드가 달린 Relay Vanguard 복싱 글러브",
    title: "ON AIR 글러브",
    meta: "3D · 인게임 적용",
    caption:
      "무광 블랙과 화이트 두 가지로 만든 팀 글러브. 손목의 ON AIR 밴드와 방패 로고가 방송 화면의 표식이 된다.",
    kind: "gear",
    span: true
  },
  {
    id: "gear-texture",
    src: images.gloveTexture,
    alt: "Relay Vanguard 글러브 텍스처 맵",
    title: "글러브 텍스처",
    meta: "2048 × 2048",
    caption: "방패 엠블럼과 파동 문양, 붉은 발광을 1:1 텍스처로 정리한 원본 맵.",
    kind: "gear"
  },
  {
    id: "gear-uniform",
    src: images.uniform,
    alt: "Relay Vanguard 팀 유니폼을 입은 아바타",
    title: "팀 유니폼",
    meta: "2026 · 적용 테스트",
    caption: "가슴의 팀 로고와 반바지의 LIVE 라벨까지 맞춘 팀 유니폼 적용 컷.",
    kind: "gear"
  }
];

export const gallery: GalleryItem[] = [...posters, ...fieldShots, ...gearShots];

/* ---------------------------------------------------------------- 영상 · 소식 */

export type Video = {
  id: string;
  title: string;
  note: string;
  thumb: string;
  kind: "Shorts" | "영상";
  date?: string;
};

/** 공식 채널(@RelayVanguard)에서 확인한 하이라이트. 썸네일은 로컬에 저장해 둔다. */
export const videos: Video[] = [
  {
    id: "zjGTy3mgLFI",
    title: "복싱 실전 원투",
    note: "잽 다음에 오는 오른손",
    thumb: media("yt-one-two.webp"),
    kind: "영상"
  },
  {
    id: "3QXPWZkjcqk",
    title: "카호님과의 첫 스파링",
    note: "정면 난타전 · DOWN 명승부",
    thumb: media("yt-first-sparring.webp"),
    kind: "Shorts",
    date: "2026.11.09"
  },
  {
    id: "NLSTLYkIpko",
    title: "녹다운? 불기둥 각성 부활 매치",
    note: "난타전 중 벌어진 한 방",
    thumb: media("yt-knockdown.webp"),
    kind: "Shorts",
    date: "2026.11.08"
  },
  {
    id: "4AB63pV9-PA",
    title: "Relay Vanguard 첫 연습회",
    note: "팀이 시작된 날의 링",
    thumb: media("yt-first-practice.webp"),
    kind: "영상"
  }
];

export const notices = [
  {
    date: "2026.11.09",
    title: "훈련 숏츠 3편 공개",
    body: "링 중앙 카운터, 코너 몰이, 불기둥 각성 장면을 Shorts로 올렸습니다. 훈련이 클립이 되는 과정을 그대로 봅니다.",
    href: links.relayYoutube
  },
  {
    date: "2026.11.07",
    title: "신규 팀원 모집",
    body: "방송·YouTube 클립 대환영. 방송 노출 동의는 필수입니다.",
    href: "https://x.com/relay_vanguard/status/2037382268763992209"
  },
  {
    date: "2026.11.05",
    title: "연습회 일정 변경",
    body: "1월 초까지 정기 연습을 토요일 21:00로 집중 운영합니다. 이후 월·토 병행으로 돌아갑니다.",
    href: links.relayX
  },
  {
    date: "상시",
    title: "방송 친화형 오픈 스튜디오",
    body: "그룹 전용 인스턴스는 상시 방송·녹화·클립 송출이 허용되는 공간입니다.",
    href: links.group
  }
];

/** 로스터 카드로 만들지 않는 스태프 — X 공지에서 확인된 이름만 적는다. */
export const staffNote = [
  { name: "옆집윤이 · YUNI", role: "코치" },
  { name: "크리이케", role: "엔지니어" }
];

export const promoChannels = [
  {
    label: "VRChat 그룹",
    value: `${site.groupCode}`,
    note: "Group+ 정기 연습 입장",
    href: links.group,
    action: "참가"
  },
  {
    label: "vrc.group",
    value: "vrc.group/RLYVG.8352",
    note: "짧은 주소로 바로 공유",
    href: links.groupShort,
    action: "열기"
  },
  {
    label: "X",
    value: "@relay_vanguard",
    note: "공지와 활동 기록",
    href: links.relayX,
    action: "팔로우"
  },
  {
    label: "YouTube",
    value: "@RelayVanguard",
    note: "훈련 영상과 Shorts",
    href: links.relayYoutube,
    action: "보기"
  },
  {
    label: "Instagram",
    value: "@vrc_yougif",
    note: "Reels와 팀 비주얼",
    href: links.instagram,
    action: "보기"
  },
  {
    label: "Discord",
    value: "yougif",
    note: "가입 문의와 최종 승인",
    href: links.discord,
    action: "문의"
  }
];
