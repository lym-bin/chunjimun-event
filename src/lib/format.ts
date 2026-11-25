// src/lib/format.ts
// 입력 중인 휴대폰 번호를 "010-1234-5678" 모양으로 정리 (숫자만, 최대 11자리)

export function formatPhoneInput(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11); // 숫자가 아닌 것 전부 제거, 최대 자릿수

  if (digits.length < 4) return digits; // "010"
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`; // "010-1234"
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`; // 나머지 4자리
}
