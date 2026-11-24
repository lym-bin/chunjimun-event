// src/lib/period.test.ts
import { describe, it, expect } from "vitest";
import { getPeriod, isWithinPeriod } from "@/lib/period";

describe("isWithinPeriod: 신청 기간 [시작, 끝)", () => {
  const period = getPeriod({}); // 환경 변수 없음 → 기본 기간

  it("기본 기간은 한국 시간 12/8 0시부터 1/1 0시 전까지다", () => {
    const p = getPeriod({});
    expect(p.start.toISOString()).toBe("2026-12-07T15:00:00.000Z"); // 한국 12/8 00:00 = UTC 12/07 15:00
    expect(p.end.toISOString()).toBe("2026-12-31T15:00:00.000Z"); // 한국 1/1 00:00 = UTC 12/31 15:00
  });
  // - 시작 1ms 전이면 false
  it("시작 1ms 전이면 false", () => {
    const justBeforeStart = new Date(period.start.getTime() - 1);
    expect(isWithinPeriod(justBeforeStart, period)).toBe(false);
  });
  // - 시작 정각이면 true
  it("시작 정각이면 true", () => {
    const atStart = new Date(period.start.getTime());
    expect(isWithinPeriod(atStart, period)).toBe(true);
  });
  // - 끝 1ms 전이면 true
  it("끝 1ms 전이면 true", () => {
    const justBeforeEnd = new Date(period.end.getTime() - 1);
    expect(isWithinPeriod(justBeforeEnd, period)).toBe(true);
  });
  // - 끝 정각이면 false
  it("끝 정각이면 false", () => {
    const atEnd = new Date(period.end.getTime());
    expect(isWithinPeriod(atEnd, period)).toBe(false);
  });
});

describe("getPeriod: 환경 변수", () => {
  // - APPLY_START만 주면 시작만 바뀌고 끝은 기본값 그대로
  it("APPLY_START만 주면 시작만 바뀌고 끝은 기본값 그대로", () => {
    const defaultPeriod = getPeriod({});
    const customStart = "2026-12-01T00:00:00.000Z"; // KST 2026-12-01 09:00:00
    const overridden = getPeriod({ APPLY_START: customStart });
    expect(overridden.start).toEqual(new Date(customStart));
    expect(overridden.end).toEqual(defaultPeriod.end);
  });
});
