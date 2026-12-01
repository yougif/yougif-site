/**
 * 유기프 홈(두 트랙) 베이스 데이터.
 *
 * 이미지·링크처럼 언어와 무관한 값만 둔다. 문구는 `yougif-i18n.ts`에 있다.
 * 채널 링크는 `yougif.ts`의 `channels`(다른 페이지와 공유)에서 가져와
 * 주소가 두 곳에서 갈라지지 않게 한다.
 */
import { channels } from "./yougif";

const base = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
const still = (path: string) => `${base}assets/media/yg/${path}`;
const logo = (name: string, width: number, height: number): ChannelLogo => ({
  src: `${base}assets/media/logos/${name}.webp`,
  width,
  height
});

function linkOf(label: string): string {
  const channel = channels.find((item) => item.label === label);
  if (!channel) throw new Error(`Missing channel link: ${label}`);
  return channel.href;
}

export const heroBase = {
  image: still("pubg-hero.webp"),
  portrait: still("avatar-head.webp")
};

export const trackBase = [
  {
    id: "pubg",
    no: "01",
    accent: "ember",
    image: still("pubg-hero.webp"),
    href: `${base}projects/broadcast/`,
    primaryHref: linkOf("CHZZK"),
    secondaryHrefs: [linkOf("SOOP"), "https://www.youtube.com/@yougif_official/shorts"]
  },
  {
    id: "vrc",
    no: "02",
    accent: "ice",
    image: still("ring-hero.webp"),
    href: `${base}projects/relay-vanguard/`,
    primaryHref: "https://relay-vanguard.pages.dev/",
    secondaryHrefs: [linkOf("Relay Vanguard YouTube"), linkOf("Relay Vanguard X")]
  }
];

export const clipBase = [
  { tag: "PUBG", image: still("clip-pubg-survive.webp"), href: "https://www.youtube.com/shorts/klyqenXQRd8" },
  { tag: "PUBG", image: still("clip-pubg-knife.webp"), href: "https://www.youtube.com/shorts/h4UdgCXQRLY" },
  { tag: "VRC BOXING", image: still("clip-boxing-one-two.webp"), href: "https://www.youtube.com/shorts/4ZHtmbQDv18" },
  { tag: "VRC BOXING", image: still("clip-boxing-upper.webp"), href: "https://www.youtube.com/shorts/Xa2SRWkYxVA" }
];

/**
 * 채널 목록. 순서가 `yougif-i18n.ts`의 `channels.items` 순서와 같아야 한다.
 * `live: true`인 네 곳은 같은 방송을 동시에 내보내는 플랫폼이고,
 * 히어로의 동시 송출 바는 이 값으로 만들어진다.
 */
export type ChannelLogo = { src: string; width: number; height: number };

export type ChannelBase = {
  id: string;
  role: string;
  handle: string;
  accent: string;
  /** 동시 송출 플랫폼이면 true. */
  live?: boolean;
  /** 플랫폼 로고 이미지 (public/assets/media/logos). */
  logo?: ChannelLogo;
  /** 이미지 대신 쓸 인라인 SVG 아이콘. */
  icon?: "x" | "discord";
  /** 로고에 플랫폼 이름이 함께 들어 있어 글자 이름을 따로 쓰지 않는다. */
  wordmark?: boolean;
  href: string;
};

export const channelBase: ChannelBase[] = [
  { id: "chzzk", role: "LIVE", handle: "유기프", accent: "#00ffa3", live: true, logo: logo("chzzk", 93, 96), href: linkOf("CHZZK") },
  { id: "soop", role: "LIVE · VOD", handle: "yougif", accent: "#3ba3ff", live: true, wordmark: true, logo: logo("soop", 244, 72), href: linkOf("SOOP") },
  {
    id: "cime",
    role: "LIVE",
    handle: "ci.me/@yougif",
    accent: "#a78bfa",
    live: true,
    logo: logo("cime", 138, 96),
    href: linkOf("CIME")
  },
  { id: "twitch", role: "LIVE", handle: "yougifu", accent: "#9146ff", live: true, logo: logo("twitch", 92, 96), href: linkOf("Twitch") },
  {
    id: "youtube",
    role: "VIDEO · SHORTS",
    handle: "@yougif_official",
    accent: "#ff3b30",
    logo: logo("youtube", 136, 96),
    href: linkOf("Yougif YouTube")
  },
  { id: "x", role: "NEWS", handle: "@vrc_yougif", accent: "#e8eef8", icon: "x", href: linkOf("X") },
  { id: "discord", role: "JOIN", handle: "yougif", accent: "#5865f2", icon: "discord", href: "https://discord.gg/ubQ7jSs9pF" }
];

/** 동시 송출 4개 플랫폼만 (히어로 동시 송출 바에서 사용). */
export const simulcastBase = channelBase.filter((channel) => channel.live);

export const galleryBase = [
  { src: still("pubg-hero.webp") },
  { src: still("ring-hero.webp") },
  { src: still("avatar.webp") },
  { src: still("practice.webp") },
  { src: still("poster.webp"), fit: "contain" },
  { src: still("relay-thumb.webp") }
];

export const relayTeam = {
  site: "https://relay-vanguard.pages.dev/",
  discord: "https://discord.gg/VewCWv3zs5",
  youtube: linkOf("Relay Vanguard YouTube"),
  x: linkOf("Relay Vanguard X")
};
