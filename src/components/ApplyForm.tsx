//src/components/ApplyForm.tsx
"use client";

import { useState } from "react";
import { GRADES, isRealDate } from "@/lib/validate";
import { getAge, isUnder14 } from "@/lib/age";
import { formatPhoneInput } from "@/lib/format";

// 입력칸 공통 모양: 테두리는 line 토큰(3.34), 키보드 포커스 시 보라 테두리
const inputClass =
  "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-sub focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary";
const labelClass = "text-sm font-semibold text-ink";

export default function ApplyForm() {
  // 생년월일이 바뀔 때(이벤트 핸들러 안에서) 14세 미만인지 계산해 둠
  // → 렌더링 중에 new Date()를 부르지 않아 react-hooks/purity 규칙도 지킴
  const [under14, setUnder14] = useState(false);
  const [phone, setPhone] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");

  function handleBirthDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value; // input type="date"는 "YYYY-MM-DD" 형식으로 줌 (API와 같은 형식)
    const now = new Date();
    setUnder14(
      isRealDate(value) && getAge(value, now) >= 0 && isUnder14(value, now),
    );
  }

  return (
    <form
      noValidate // 브라우저 기본 말풍선 대신 우리 디자인의 에러 메시지를 쓰려고 (PR B)
      onSubmit={(e) => e.preventDefault()} // PR B에서 API 제출로 교체
      className="rounded-card bg-surface p-6 shadow-[0_12px_40px_rgb(107_85_192/0.14)] md:p-8"
    >
      <h3 className="text-lg font-bold text-ink">참여 신청</h3>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            이름
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={20}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="grade" className={labelClass}>
            학년
          </label>
          <select
            id="grade"
            name="grade"
            required
            defaultValue=""
            className={inputClass}
          >
            <option value="" disabled>
              학년을 선택해 주세요
            </option>
            {GRADES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            휴대폰 번호
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="010-1234-5678"
            required
            value={phone} // 화면에 보여줄 값
            onChange={(e) => setPhone(formatPhoneInput(e.target.value))} // 입력한 값을 정리, 저장
            aria-describedby="phone-help"
            className={inputClass}
          />
          <p id="phone-help" className="mt-2 text-sm text-ink-sub">
            숫자만 입력하면 -(하이픈)은 자동으로 들어가요.
          </p>
        </div>

        <div>
          <label htmlFor="birthDate" className={labelClass}>
            생년월일
          </label>
          <input
            id="birthDate"
            name="birthDate"
            type="date"
            min="1900-01-01"
            max="2026-12-31" // 신청 마감일. 이보다 늦게 태어난 사람은 신청할 수 없음.
            required
            onChange={handleBirthDateChange}
            aria-describedby="birthDate-help"
            className={inputClass}
          />
          {/* 보호자 칸이 나타날 때 화면 읽기 프로그램에도 알림 */}
          <p
            id="birthDate-help"
            aria-live="polite"
            className="mt-2 text-sm text-ink-sub"
          >
            {under14
              ? "만 14세 미만이라 보호자 정보가 필요해요."
              : "만 14세 미만인지 확인하는 데만 쓰고 저장하지 않아요."}
          </p>
        </div>

        {under14 && (
          <fieldset className="space-y-5 rounded-xl bg-primary-soft/60 p-4 md:p-5">
            <legend className="sr-only">보호자 정보</legend>
            <p className="text-sm font-semibold text-primary">
              보호자 정보 (만 14세 미만)
            </p>
            <div>
              <label htmlFor="guardianName" className={labelClass}>
                보호자 이름
              </label>
              <input
                id="guardianName"
                name="guardianName"
                type="text"
                maxLength={20}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="guardianPhone" className={labelClass}>
                보호자 휴대폰 번호
              </label>
              <input
                id="guardianPhone"
                name="guardianPhone"
                value={guardianPhone}
                onChange={(e) =>
                  setGuardianPhone(formatPhoneInput(e.target.value))
                }
                aria-describedby="guardianPhone-help"
                type="tel"
                inputMode="numeric"
                placeholder="010-1234-5678"
                required
                className={inputClass}
              />
              <p id="guardianPhone-help" className="mt-2 text-sm text-ink-sub">
                숫자만 입력하면 -(하이픈)은 자동으로 들어가요.
              </p>
            </div>
            <label className="flex items-start gap-3 text-sm text-ink">
              <input
                name="guardianAgreed"
                type="checkbox"
                required
                className="mt-0.5 size-5 shrink-0 accent-primary"
              />
              보호자가 자녀의 개인정보 수집·이용에 동의해요.
            </label>
          </fieldset>
        )}

        <div>
          <label className="flex items-start gap-3 text-sm text-ink">
            <input
              name="privacyAgreed"
              type="checkbox"
              required
              className="mt-0.5 size-5 shrink-0 accent-primary"
            />
            개인정보 수집·이용에 동의해요. (필수)
          </label>
          {/* 개인정보보호법 제15조 2항: 동의 받을 때 알려야 하는 4가지 */}
          <details className="mt-2 ml-8 text-sm text-ink-sub">
            <summary className="cursor-pointer font-semibold text-primary">
              자세히 보기
            </summary>
            <dl className="mt-2 space-y-1.5">
              <div>
                <dt className="inline font-semibold text-ink">목적: </dt>
                <dd className="inline">
                  이벤트 참여 확인, 당첨자 추첨과 경품 발송
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-ink">항목: </dt>
                <dd className="inline">
                  이름, 학년, 휴대폰 번호, 만 14세 미만 여부 (생년월일은
                  확인에만 쓰고 저장하지 않음), 만 14세 미만이면 보호자 이름과
                  휴대폰 번호
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold text-ink">보유 기간: </dt>
                <dd className="inline">경품 발송을 마친 뒤 지체 없이 파기</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-ink">거부 권리: </dt>
                <dd className="inline">
                  동의하지 않을 수 있으며, 이 경우 이벤트에 참여할 수 없어요
                </dd>
              </div>
            </dl>
          </details>
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 w-full rounded-full bg-primary px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
      >
        7일 챌린지 신청하기
      </button>
    </form>
  );
}
