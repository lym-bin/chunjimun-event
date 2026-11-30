// src/lib/validate.ts
// 입력 검증 함수

import { getAge, isUnder14 } from "./age";
// 이벤트 참여 나이: 만 10~20세 (중1~고3 학생 + 빠른 생일, 재수 여유)
const MIN_AGE = 10;
const MAX_AGE = 20;

// 학년은 이 6개 중 하나만 허용 (앱 가입 기준과 같음)
export const GRADES = ["중1", "중2", "중3", "고1", "고2", "고3"] as const;
export type Grade = (typeof GRADES)[number]; // "중1" | "중2" | ... | "고3"

/** "010-1234-5678", "010 1234 5678" → "01012345678". 형식이 틀리면 null */
export function normalizePhone(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const digits = value.replace(/[-\s]/g, "");
  return /^010\d{8}$/.test(digits) ? digits : null;
}

/** "YYYY-MM-DD" 모양이고, 달력에 실제로 있는 날짜인지 (2월 30일은 거절) */
export function isRealDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  ); // 만든 날짜의 연, 월, 일이 입력과 모두 같으면 실제 날짜
}

// ── 신청서 전체 검증 ──

/** 검증을 통과한 신청 데이터 (생년월일은 저장하지 않고 isUnder14만 남김) */
export interface Application {
  name: string;
  grade: Grade;
  phone: string;
  isUnder14: boolean;
  guardian: { name: string; phone: string } | null;
}

/** 항목별 에러 메시지. 화면이 입력칸 아래에 그대로 보여줌 */
export type FieldErrors = Partial<
  Record<
    | "name"
    | "grade"
    | "phone"
    | "birthDate"
    | "privacyAgreed"
    | "guardianName"
    | "guardianPhone"
    | "guardianAgreed",
    string
  >
>;

export type ValidationResult =
  | { ok: true; data: Application }
  | { ok: false; fieldErrors: FieldErrors };

function isGrade(value: unknown): value is Grade {
  return (
    typeof value === "string" && (GRADES as readonly string[]).includes(value)
  );
}

export function validateApplication(
  body: unknown,
  now: Date,
): ValidationResult {
  // JSON이 객체가 아니면(숫자, 배열, null) 모든 항목이 빈 것으로 보고 검사
  const input =
    typeof body === "object" && body !== null && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : {};
  const errors: FieldErrors = {};

  // 이름: 앞뒤 공백을 지우고 2~20자
  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (name.length < 2 || name.length > 20)
    errors.name = "이름은 2~20자로 입력해 주세요.";

  // 학년: 6개 중 하나
  if (!isGrade(input.grade)) errors.grade = "학년을 선택해 주세요.";

  // 휴대폰: 정리한 뒤 형식 검사
  const phone = normalizePhone(input.phone);
  if (!phone)
    errors.phone = "휴대폰 번호를 010으로 시작하는 11자리로 입력해 주세요.";

  // 개인정보 동의: 정확히 true여야 함 ("true" 문자열이나 1은 거절)
  if (input.privacyAgreed !== true)
    errors.privacyAgreed = "개인정보 수집·이용에 동의해 주세요.";

  // 생년월일: 실제 날짜이고, 미래가 아니어야 함
  let under14 = false;
  if (!input.birthDate) {
    errors.birthDate = "생년월일을 입력해 주세요.";
  } else if (!isRealDate(input.birthDate)) {
    errors.birthDate = "생년월일을 YYYY-MM-DD 형식으로 입력해 주세요.";
  } else if (getAge(input.birthDate, now) < 0) {
    errors.birthDate = "생년월일이 오늘보다 늦을 수 없어요.";
  } else if (
    getAge(input.birthDate, now) < MIN_AGE ||
    getAge(input.birthDate, now) > MAX_AGE
  ) {
    errors.birthDate = "생년월일을 다시 확인해 주세요.";
  } else {
    under14 = isUnder14(input.birthDate, now);
  }

  // 보호자: 만 14세 미만일 때만 검사
  let guardian: Application["guardian"] = null;
  if (under14) {
    const g =
      typeof input.guardian === "object" && input.guardian !== null
        ? (input.guardian as Record<string, unknown>)
        : {};
    const guardianName = typeof g.name === "string" ? g.name.trim() : "";
    const guardianPhone = normalizePhone(g.phone);

    if (guardianName.length < 2 || guardianName.length > 20)
      errors.guardianName = "보호자 이름은 2~20자로 입력해 주세요.";
    if (!guardianPhone)
      errors.guardianPhone = "보호자 휴대폰 번호를 확인해 주세요.";
    if (g.agreed !== true)
      errors.guardianAgreed = "만 14세 미만은 보호자 동의가 필요해요.";

    if (guardianPhone) guardian = { name: guardianName, phone: guardianPhone };
  }

  if (Object.keys(errors).length > 0 || !isGrade(input.grade) || !phone) {
    return { ok: false, fieldErrors: errors };
  }
  return {
    ok: true,
    data: { name, grade: input.grade, phone, isUnder14: under14, guardian },
  };
}
