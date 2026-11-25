// src/lib/format.test.ts
import { describe, it, expect } from "vitest";
import { formatPhoneInput } from "@/lib/format";

describe("formatPhoneInput: 입력 중인 휴대폰 번호 정리", () => {
  it.each([
    ["010", "010"],
    ["0101234", "010-1234"], // 7자리 입력시 하이픈이 붙는지
    ["01012345678", "010-1234-5678"], // 하이픈 형태로
    ["0101010231312", "010-1010-2313"], // 총 13자리 인 숫자를 앞 11자리("01010102313")까지만 반영
    ["010-12ab34", "010-1234"], // 숫자가 아닌 문자 제거
  ])("%s → %s", (input, expected) => {
    expect(formatPhoneInput(input)).toBe(expected);
  });
});
