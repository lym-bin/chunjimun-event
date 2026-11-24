// src/lib/period.ts

// 기본 신청 기간: 2026-12-08 00:00 ~ 2026-12-31 23:59:59 (한국 시간)
// 끝은 "1월 1일 0시 전까지"로 표현 → 23:59:59.999 같은 애매한 값을 안 씀
export const DEFAULT_START = "2026-12-08T00:00:00+09:00";
export const DEFAULT_END = "2027-01-01T00:00:00+09:00";

/** 환경 변수가 있으면 그 값을, 없으면 기본값을 Date로 */
export function getPeriod(env: { APPLY_START?: string; APPLY_END?: string }) {
  return {
    start: new Date(env.APPLY_START ?? DEFAULT_START),
    end: new Date(env.APPLY_END ?? DEFAULT_END),
  };
}

/** now가 [start, end) 안에 있는지: 시작 시각은 포함, 끝 시각은 미포함 */
export function isWithinPeriod(
  now: Date,
  period: { start: Date; end: Date },
): boolean {
  return now >= period.start && now < period.end;
}
