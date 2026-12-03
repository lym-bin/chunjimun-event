//src/components/ApplyForm.tsx
"use client";

import { useState } from "react";
import { GRADES, isRealDate, type FieldErrors } from "@/lib/validate";
import { getAge, isUnder14 } from "@/lib/age";
import { formatPhoneInput } from "@/lib/format";

// 입력칸 공통 모양: 테두리는 line 토큰(3.34), 키보드 포커스 시 보라 테두리
const inputClass =
  "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-ink-sub focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary";
const labelClass = "text-sm font-semibold text-ink";

// 화면에 보이는 순서. 서버 fieldErrors의 키 순서는 검사 순서라 화면 순서와 다름
// → 첫 오류 칸을 찾을 때는 이 순서로 찾음
const FIELD_ORDER = [
  "name",
  "grade",
  "phone",
  "birthDate",
  "guardianName",
  "guardianPhone",
  "guardianAgreed",
  "privacyAgreed",
] as const;

// 신청 후 다음 행동: 챌린지는 앱에서 진행되므로 공식 스토어로 안내 (12/3 개발자 VisualCamp 확인)
const APP_STORE_URL =
  "https://apps.apple.com/kr/app/%EC%B2%9C%EC%A7%80%EB%AC%B8/id6813396026";
const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=camp.visual.cheonjimun";
const STORE_LINK_CLASS =
  "inline-flex items-center justify-center rounded-full border border-primary bg-surface px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none";

/** 입력칸 아래 오류 문구. 오류가 없으면 아무것도 그리지 않음 */
function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={`${id}-error`} className="mt-2 text-sm font-semibold text-wrong">
      {text}
    </p>
  );
}

export default function ApplyForm() {
  // 생년월일이 바뀔 때(이벤트 핸들러 안에서) 14세 미만인지 계산해 둠
  // → 렌더링 중에 new Date()를 부르지 않아 react-hooks/purity 규칙도 지킴
  const [under14, setUnder14] = useState(false);
  const [phone, setPhone] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  // 제출 상태: 대기 → 보내는 중 → 성공 / 실패
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({}); // 입력칸별 오류 (서버가 준 것)
  const [message, setMessage] = useState(""); // 폼 전체 오류 문구 (403, 409, 500 등)

  function handleBirthDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value; // input type="date"는 "YYYY-MM-DD" 형식으로 줌 (API와 같은 형식)
    const now = new Date();
    setUnder14(
      isRealDate(value) && getAge(value, now) >= 0 && isUnder14(value, now),
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return; // 중복 제출 방지

    const form = new FormData(e.currentTarget); // name 속성으로 값을 꺼냄
    const body = {
      name: form.get("name"),
      grade: form.get("grade"),
      phone: phone,
      birthDate: form.get("birthDate"),
      privacyAgreed: form.get("privacyAgreed") === "on",
      guardian: under14
        ? {
            name: form.get("guardianName"),
            phone: guardianPhone,
            agreed: form.get("guardianAgreed") === "on",
          }
        : undefined,
    };

    setStatus("submitting");
    setFieldErrors({});
    setMessage("");

    try {
      const res = await fetch("/api/challenge/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        return;
      }
      if (data.code === "VALIDATION_ERROR") {
        setFieldErrors(data.fieldErrors);
        // 화면 순서로 첫 번째 오류 칸을 찾아 포커스 (키보드·화면 읽기 사용자가 바로 고칠 수 있게)
        const first = FIELD_ORDER.find((key) => Boolean(data.fieldErrors[key]));
        if (first) document.getElementById(first)?.focus();
      }
      setMessage(data.message); // 서버가 준 문구 그대로 ("이미 이 번호로 신청했어요." 등)
      setStatus("error");
    } catch {
      // 서버까지 못 간 경우 (인터넷 끊김 등)
      setMessage("네트워크 연결을 확인한 뒤 다시 시도해 주세요.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-card bg-surface p-6 text-center shadow-[0_12px_40px_rgb(107_85_192/0.14)] md:p-8"
      >
        <p className="text-lg font-bold text-primary">
          신청 완료! 내일부터 7일, 화이팅!
        </p>
        <p className="mt-2 text-sm text-ink-sub">
          챌린지는 천지문 앱에서 진행돼요. 앱을 설치하고 내일부터 오늘의 지문을
          읽어 주세요.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a href={APP_STORE_URL} className={STORE_LINK_CLASS}>
            App Store에서 받기
          </a>
          <a href={GOOGLE_PLAY_URL} className={STORE_LINK_CLASS}>
            Google Play에서 받기
          </a>
        </div>
      </div>
    );
  }
  return (
    <form
      noValidate // 브라우저 기본 말풍선 대신 디자인의 에러 메시지를 쓰려고
      onSubmit={handleSubmit}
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
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            className={inputClass}
          />
          <FieldError id="name" text={fieldErrors.name} />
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
            aria-invalid={fieldErrors.grade ? true : undefined}
            aria-describedby={fieldErrors.grade ? "grade-error" : undefined}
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
          <FieldError id="grade" text={fieldErrors.grade} />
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
            aria-invalid={fieldErrors.phone ? true : undefined}
            aria-describedby={
              fieldErrors.phone ? "phone-help phone-error" : "phone-help"
            }
            className={inputClass}
          />
          <FieldError id="phone" text={fieldErrors.phone} />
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
            aria-invalid={fieldErrors.birthDate ? true : undefined}
            aria-describedby={
              fieldErrors.birthDate
                ? "birthDate-help birthDate-error"
                : "birthDate-help"
            }
            className={inputClass}
          />
          <FieldError id="birthDate" text={fieldErrors.birthDate} />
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
                aria-invalid={fieldErrors.guardianName ? true : undefined}
                aria-describedby={
                  fieldErrors.guardianName ? "guardianName-error" : undefined
                }
                className={inputClass}
              />
              <FieldError id="guardianName" text={fieldErrors.guardianName} />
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
                type="tel"
                inputMode="numeric"
                placeholder="010-1234-5678"
                required
                aria-invalid={fieldErrors.guardianPhone ? true : undefined}
                aria-describedby={
                  fieldErrors.guardianPhone
                    ? "guardianPhone-help guardianPhone-error"
                    : "guardianPhone-help"
                }
                className={inputClass}
              />
              <FieldError id="guardianPhone" text={fieldErrors.guardianPhone} />
              <p id="guardianPhone-help" className="mt-2 text-sm text-ink-sub">
                숫자만 입력하면 -(하이픈)은 자동으로 들어가요.
              </p>
            </div>
            <label className="flex items-start gap-3 text-sm text-ink">
              <input
                id="guardianAgreed"
                name="guardianAgreed"
                type="checkbox"
                required
                aria-invalid={fieldErrors.guardianAgreed ? true : undefined}
                aria-describedby={
                  fieldErrors.guardianAgreed
                    ? "guardianAgreed-error"
                    : undefined
                }
                className="mt-0.5 size-5 shrink-0 accent-primary"
              />
              보호자가 자녀의 개인정보 수집·이용에 동의해요.
            </label>
            <FieldError id="guardianAgreed" text={fieldErrors.guardianAgreed} />
          </fieldset>
        )}

        <div>
          <label className="flex items-start gap-3 text-sm text-ink">
            <input
              id="privacyAgreed"
              name="privacyAgreed"
              type="checkbox"
              required
              aria-invalid={fieldErrors.privacyAgreed ? true : undefined}
              aria-describedby={
                fieldErrors.privacyAgreed ? "privacyAgreed-error" : undefined
              }
              className="mt-0.5 size-5 shrink-0 accent-primary"
            />
            개인정보 수집·이용에 동의해요. (필수)
          </label>
          <FieldError id="privacyAgreed" text={fieldErrors.privacyAgreed} />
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

      {status === "error" && message && (
        <p role="alert" className="mt-6 text-sm font-semibold text-wrong">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="disabled:cursor-not-allowed disabled:opacity-60 mt-8 w-full rounded-full bg-primary px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
      >
        {status === "submitting" ? "신청하는 중…" : "7일 챌린지 신청하기"}
      </button>
    </form>
  );
}
