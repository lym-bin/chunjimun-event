//src/lib/age.ts

// 한국은 서머타임이 없어서 KST는 항상 UTC + 9시간
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** 기준 시각(now)을 한국 날짜의 연, 월, 일로 바꾼다 */
function toKstDate(now: Date) {
  const kst = new Date(now.getTime() + KST_OFFSET_MS);
  return {
    year: kst.getUTCFullYear(),
    month: kst.getUTCMonth() + 1, // getUTCMonth는 0부터 시작
    day: kst.getUTCDate(),
  };
}

/** 생년월일("YYYY-MM-DD")과 기준 시각으로 만 나이를 구한다. */
export function getAge(birthDate: string, now: Date): number {
  const [birthYear, birthMonth, birthDay] = birthDate.split("-").map(Number);
  const today = toKstDate(now);

  let age = today.year - birthYear; // 올해 - 태어난 해
  const beforeBirthday =
    today.month < birthMonth ||
    (today.month === birthMonth && today.day < birthDay); // 올해 생일이 아직 안 지났으면 true
  if (beforeBirthday) age -= 1;
  return age;
}

/** 만 14세 미만인지 (보호자 동의가 필요한지) */
export function isUnder14(birthDate: string, now: Date): boolean {
  return getAge(birthDate, now) < 14;
}
