//src/components/ResultPreview.tsx

// 천지문 결과 화면의 핵심 장면("근거 문단을 건너뜀")을 HTML로 다시 그린 예시 카드
// 이미지가 아니라 실제 텍스트 → 화면 읽기 프로그램이 읽을 수 있음
type Paragraph = {
  label: string;
  time?: string; // 머문 시간 (예시 값)
  ratio: number; // 막대 길이 비율 (0~1)
  longest?: boolean;
  skipped?: boolean;
};

const PARAGRAPHS: Paragraph[] = [
  { label: "1문단", time: "38초", ratio: 0.5 },
  { label: "2문단", time: "1분 12초", ratio: 1, longest: true },
  { label: "3문단", ratio: 0, skipped: true },
  { label: "4문단", time: "41초", ratio: 0.55 },
];

/** 눈에 빗금: 앱의 "건너뜀" 아이콘과 같은 의미. 글자와 함께 쓰므로 장식(aria-hidden) */
function EyeOffIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M4 4l16 16" />
    </svg>
  );
}

export default function ResultPreview() {
  return (
    <figure className="mx-auto w-full max-w-md rounded-card bg-surface p-5 shadow-[0_12px_40px_rgb(107_85_192/0.14)] md:p-7 md:mx-0">
      <figcaption className="text-xs font-semibold text-ink-sub">
        학습 결과 예시
      </figcaption>
      <p className="mt-1 text-lg font-bold text-ink">
        어느 문단을 오래 읽었을까요?
      </p>

      <ul className="mt-4 space-y-2.5">
        {PARAGRAPHS.map((p, i) => (
          <li
            key={p.label}
            className={`rounded-xl px-3.5 py-3 ${p.skipped ? "skip-row bg-wrong-soft" : "bg-card"}`}
          >
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold text-ink">{p.label}</span>
              {p.skipped ? (
                <span className="inline-flex items-center gap-1 font-semibold text-wrong">
                  <EyeOffIcon />
                  건너뜀
                </span>
              ) : (
                <span className="text-ink-sub">
                  {p.time}
                  {p.longest && (
                    <span className="ml-1.5 font-semibold text-primary">
                      오래 머묾
                    </span>
                  )}
                </span>
              )}
            </div>

            {/* 머문 시간 막대: 같은 정보가 글자(시간)로 있으므로 장식 처리 */}
            {!p.skipped && (
              <div
                aria-hidden="true"
                className="mt-2 h-1.5 rounded-full bg-primary-soft"
              >
                <div
                  className="gaze-bar h-full origin-left rounded-full bg-primary"
                  style={
                    {
                      width: `${p.ratio * 100}%`,
                      "--delay": `${i * 120}ms`,
                    } as React.CSSProperties
                  }
                />
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-5 rounded-xl border border-wrong/25 bg-wrong-soft p-4">
        <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-wrong">
          <span className="rounded-full bg-surface px-2.5 py-1">오답: 5번</span>
          <span className="rounded-full bg-surface px-2.5 py-1">
            근거: 3문단
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1">
            <EyeOffIcon />
            건너뜀
          </span>
        </p>
        <p className="mt-2 text-sm text-ink">
          정답의 근거가 있는 3문단을 읽지 않고 넘어갔어요.
        </p>
      </div>
    </figure>
  );
}
