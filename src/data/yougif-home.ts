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

export const channelBase = [
  { id: "chzzk", role: "LIVE", handle: "유기프", accent: "#00ffa3", href: linkOf("CHZZK") },
  { id: "soop", role: "LIVE · VOD", handle: "yougif", accent: "#3ba3ff", href: linkOf("SOOP") },
  { id: "youtube", role: "VIDEO", handle: "@yougif_official", accent: "#ff3b30", href: linkOf("Yougif YouTube") },
  { id: "x", role: "NEWS", handle: "@vrc_yougif", accent: "#e8eef8", href: linkOf("X") },
  { id: "cime", role: "VOD", handle: "ci.me/@yougif", accent: "#a78bfa", href: linkOf("CIME") },
  { id: "discord", role: "JOIN", handle: "yougif", accent: "#5865f2", href: "https://discord.gg/ubQ7jSs9pF" }
];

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
