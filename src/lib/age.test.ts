// src/lib/age.test.ts
// 만 나이 계산 함수 검증
import { describe, it, expect } from "vitest";
import { getAge, isUnder14 } from "@/lib/age";

describe("getAge: 한국 시간(KST) 기준 만 나이", () => {
  it("생일 전날이면 아직 나이가 오르지 않는다", () => {
    // UTC 14:59:59 = 한국 5/19 23:59:59
    expect(getAge("2012-05-20", new Date("2026-05-19T14:59:59Z"))).toBe(13);
  });

  it("생일 당일 0시(한국)부터 나이가 오른다", () => {
    // 한국 5/20 00:00 = UTC 전날 5/19 15:00
    expect(getAge("2012-05-20", new Date("2026-05-19T15:00:00Z"))).toBe(14);
  });

  it("UTC로는 12/31이어도 한국이 1/1이면 한국 날짜로 계산한다", () => {
    // UTC 12/31 15:00 = 한국 01/01 00:00
    expect(getAge("2013-01-01", new Date("2026-12-31T15:00:00Z"))).toBe(14);
  });
});

describe("isUnder14: 보호자 동의가 필요한지", () => {
  it("만 13세면 true", () => {
    // 한국 05/19 23:59:59 = UTC 14:59:59
    expect(isUnder14("2012-05-20", new Date("2026-05-19T14:59:59Z"))).toBe(
      true,
    );
  });

  it("만 14세 생일 당일이면 false (경계값)", () => {
    // 한국 05/20 00:00 = UTC 05/19 15:00
    expect(isUnder14("2012-05-20", new Date("2026-05-19T15:00:00Z"))).toBe(
      false,
    );
  });
});
