// src/lib/validate.test.ts
import { describe, it, expect } from "vitest";
import { normalizePhone, isRealDate } from "@/lib/validate";
import { validateApplication, type ValidationResult } from "@/lib/validate";

describe("normalizePhone", () => {
  it.each([
    // [입력, 기대값]
    ["010-1234-5678", "01012345678"],
    ["010 1234 5678", "01012345678"],
    ["010-1234 5678", "01012345678"],
    ["01012345678", "01012345678"],
    ["010-123-4567", null],
    ["02-1234-5678", null],
    ["010-1234-56789", null],
    ["010-abcd-5678", null],
    ["", null],
    [null, null],
  ])("%s → %s", (input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
  });
});

describe("isRealDate", () => {
  it.each([
    ["2012-05-20", true],
    ["2024-02-29", true], // 윤년 2월 29일 -> 실제 날짜
    ["2025-02-29", false], // 평년 2월 29일 -> 존재하지 않음
    ["2026-02-30", false], // 2월 30일 -> 존재하지 않음
    ["2026-04-31", false], // 4월은 30일까지만 존재
    ["2026-13-01", false], // 잘못된 월
    ["2026-01-32", false], // 잘못된 일
    ["2026-2-5", false], // YYYY-MM-DD 형식 불일치
    ["not-a-date", false],
    [null, false],
  ])("%s → %s", (input, expected) => {
    expect(isRealDate(input)).toBe(expected);
  });
});

// 기준 시각 고정: 한국 2026-12-10 낮 12시
const NOW = new Date("2026-12-10T03:00:00Z");

// 통과해야 하는 기본 입력 (만 14세 이상)
const valid = {
  name: "임상빈",
  grade: "고2",
  phone: "010-1234-5678",
  birthDate: "2010-03-15",
  privacyAgreed: true,
};
const guardian = { name: "보호자", phone: "010-9876-5432", agreed: true };

// 결과가 성공이면 data를, 실패면 테스트를 멈추고 이유를 보여줌
function expectData(result: ValidationResult) {
  if (!result.ok)
    throw new Error(
      "통과해야 하는데 실패: " + JSON.stringify(result.fieldErrors),
    );
  return result.data;
}

// 결과가 실패면 fieldErrors를, 성공이면 테스트를 멈춤
function expectErrors(result: ValidationResult) {
  if (result.ok) throw new Error("실패해야 하는데 통과했어요");
  return result.fieldErrors;
}

describe("validateApplication: 본인 정보", () => {
  it("올바른 입력이면 번호를 정리하고, 생년월일은 결과에 남기지 않는다", () => {
    const data = expectData(validateApplication(valid, NOW));
    expect(data.phone).toBe("01012345678");
    expect(data.isUnder14).toBe(false);
    expect(data.guardian).toBeNull();
    expect(data).not.toHaveProperty("birthDate"); // 개인정보 최소 저장을 테스트로 증명
  });

  it("학년이 목록에 없으면 grade 에러가 있다", () => {
    const errors = expectErrors(
      validateApplication({ ...valid, grade: "대1" }, NOW),
    );
    expect(errors).toHaveProperty("grade");
  });

  // - 이름이 1자면 name 에러
  it("이름이 1자면 name 에러가 있다", () => {
    const errors = expectErrors(
      validateApplication({ ...valid, name: "김" }, NOW),
    );
    expect(errors).toHaveProperty("name");
  });

  // - 동의가 문자열 "true"면 privacyAgreed 에러
  it('동의가 문자열 "true"면 privacyAgreed 에러가 있다', () => {
    const errors = expectErrors(
      validateApplication({ ...valid, privacyAgreed: "true" }, NOW),
    );
    expect(errors).toHaveProperty("privacyAgreed");
  });

  // - body가 null이면 실패
  it("body가 null이면 실패한다", () => {
    const errors = expectErrors(validateApplication(null, NOW));
    expect(errors).toBeDefined();
    expect(errors).toHaveProperty("name");
  });
});

describe("validateApplication: 생년월일과 보호자", () => {
  // - 미래 날짜면 birthDate 에러
  it("미래 날짜면 birthDate 에러가 있다", () => {
    const errors = expectErrors(
      validateApplication({ ...valid, birthDate: "2026-12-11" }, NOW),
    );
    expect(errors).toHaveProperty("birthDate");
  });

  // - 만 14세 생일 당일(2012-12-10)이면 보호자 없이 통과 (경계값)
  it("만 14세 생일 당일(2012-12-10)이면 보호자 없이 통과한다", () => {
    const data = expectData(
      validateApplication({ ...valid, birthDate: "2012-12-10" }, NOW),
    );
    expect(data.isUnder14).toBe(false);
    expect(data.guardian).toBeNull();
  });

  // - 생일 전날(2012-12-11, 만 13세)인데 보호자가 없으면 guardianName, guardianPhone, guardianAgreed 에러
  it("생일 전날(2012-12-11, 만 13세)인데 보호자가 없으면 guardian 에러가 있다", () => {
    const errors = expectErrors(
      validateApplication({ ...valid, birthDate: "2012-12-11" }, NOW),
    );
    expect(errors).toHaveProperty("guardianName");
    expect(errors).toHaveProperty("guardianPhone");
    expect(errors).toHaveProperty("guardianAgreed");
  });

  // - 만 13세 + 보호자 정보가 올바르면 통과하고, isUnder14가 true, 보호자 번호도 정리됨
  it("만 13세 + 보호자 정보가 올바르면 통과하고, isUnder14가 true, 보호자 번호도 정리된다", () => {
    const data = expectData(
      validateApplication(
        {
          ...valid,
          birthDate: "2012-12-11",
          guardian: {
            name: guardian.name,
            phone: guardian.phone,
            agreed: true,
          },
        },
        NOW,
      ),
    );
    expect(data.isUnder14).toBe(true);
    expect(data.guardian).toEqual({
      name: "보호자",
      phone: "01098765432",
    });
  });

  // - 만 14세 이상이 보호자 정보를 보내면 guardian은 null
  it("만 14세 이상이 보호자 정보를 보내면 guardian은 null이다", () => {
    const data = expectData(
      validateApplication(
        {
          ...valid,
          birthDate: "2010-03-15",
          guardian: {
            name: guardian.name,
            phone: guardian.phone,
            agreed: null,
          },
        },
        NOW,
      ),
    );
    expect(data.isUnder14).toBe(false);
    expect(data.guardian).toBeNull();
  });

  // 생년월일이 비어있으면, 생년월일을 입력해 주세요.
  it("생년월일이 비어 있으면 '생년월일을 입력해 주세요.' 에러가 있다", () => {
    const errors = expectErrors(
      validateApplication({ ...valid, birthDate: "" }, NOW),
    );
    expect(errors.birthDate).toBe("생년월일을 입력해 주세요.");
  });
});

describe("validateApplication: 나이 범위 (만 10~20세)", () => {
  it("만 9세(10살 생일 하루 전)면 birthDate 에러", () => {
    const errors = expectErrors(
      validateApplication({ ...valid, birthDate: "2016-12-11", guardian }, NOW),
    );
    expect(errors.birthDate).toBe("생년월일을 다시 확인해 주세요.");
  });

  it("만 10세(생일 당일)면 통과", () => {
    expectData(
      validateApplication({ ...valid, birthDate: "2016-12-10", guardian }, NOW),
    );
  });

  it("만 20세(21살 생일 하루 전)면 통과", () => {
    expectData(validateApplication({ ...valid, birthDate: "2005-12-11" }, NOW));
  });

  it("만 21세(생일 당일)면 birthDate 에러", () => {
    const errors = expectErrors(
      validateApplication({ ...valid, birthDate: "2005-12-10" }, NOW),
    );
    expect(errors.birthDate).toBe("생년월일을 다시 확인해 주세요.");
  });
});
