/**
 * Relay Vanguard 동적 상태.
 *
 * 정적 빌드는 빌드 시각 기준 일정을 미리 계산해 두고, 이 엔드포인트는
 * Cloudflare Pages Functions 런타임에서 현재 시각 기준 일정을 다시 돌려준다.
 * (GitHub Pages 정적 배포처럼 함수가 없는 환경에서는 페이지가 빌드 값으로 조용히 대체한다.)
 */

type Session = {
  startIso: string;
  endIso: string;
  dateKey: string;
  label: string;
  weekday: string;
};

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const SESSION_HOURS = 21;
const SESSION_MINUTES = 120;
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

// 2026-11-05 공지: 1월 초까지 토요일 21:00만 운영, 이후 월·토 병행
const SATURDAY_ONLY_CUTOVER_MS = Date.parse("2027-01-04T00:00:00+09:00");

function isPracticeDay(weekday: number, dayMs: number): boolean {
  return dayMs < SATURDAY_ONLY_CUTOVER_MS ? weekday === 6 : weekday === 1 || weekday === 6;
}

function toSession(startMs: number): Session {
  const kstStart = new Date(startMs + KST_OFFSET_MS);
  const kstEnd = new Date(startMs + SESSION_MINUTES * 60 * 1000 + KST_OFFSET_MS);
  const month = String(kstStart.getUTCMonth() + 1).padStart(2, "0");
  const day = String(kstStart.getUTCDate()).padStart(2, "0");
  return {
    startIso: new Date(startMs).toISOString(),
    endIso: new Date(startMs + SESSION_MINUTES * 60 * 1000).toISOString(),
    dateKey: `${kstStart.getUTCFullYear()}-${month}-${day}`,
    label: `${kstStart.getUTCMonth() + 1}월 ${kstStart.getUTCDate()}일 (${WEEKDAYS[kstStart.getUTCDay()]})`,
    weekday: WEEKDAYS[kstStart.getUTCDay()]
  };
}

function upcomingSessions(now: Date, count = 3): Session[] {
  const sessions: Session[] = [];
  const dayStart = new Date(now.getTime() + KST_OFFSET_MS);
  dayStart.setUTCHours(0, 0, 0, 0);

  for (let i = 0; i < 28 && sessions.length < count; i += 1) {
    const cursor = dayStart.getTime() + i * 24 * 60 * 60 * 1000;
    const weekday = new Date(cursor).getUTCDay();
    if (!isPracticeDay(weekday, cursor)) continue;
    // KST 21:00 == UTC 12:00 (같은 날짜)
    const startMs = cursor + (SESSION_HOURS - 9) * 60 * 60 * 1000;
    if (startMs + SESSION_MINUTES * 60 * 1000 <= now.getTime()) continue;
    sessions.push(toSession(startMs));
  }

  return sessions;
}

export const onRequestGet: PagesFunction = async () => {
  const now = new Date();
  const sessions = upcomingSessions(now, 3);

  return Response.json(
    {
      ok: true,
      team: "Relay Vanguard",
      groupCode: "RLYVG.8352",
      timezone: "Asia/Seoul",
      schedule: {
        weekdays: now.getTime() < SATURDAY_ONLY_CUTOVER_MS ? ["토"] : ["월", "토"],
        time: "21:00",
        durationMinutes: SESSION_MINUTES,
        instance: "VRChat Group+"
      },
      nextSession: sessions[0] ?? null,
      sessions,
      languages: ["ko", "en", "ja"],
      generatedAt: now.toISOString()
    },
    {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=60",
        "access-control-allow-origin": "*"
      }
    }
  );
};
