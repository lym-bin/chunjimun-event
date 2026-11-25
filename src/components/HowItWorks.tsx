//src/components/HowItWorks.tsx
// 작동 3단계: 앱의 실제 흐름(고르기 → 읽기 → 확인)과 앱 단어만 사용
const STEPS = [
  {
    title: "내게 맞는 글 고르기",
    desc: "분야와 학년으로 학평·평가원 기출 지문을 골라 봐요.",
  },
  {
    title: "시선으로 읽기",
    desc: "아이컨택을 켜고 편하게 읽으면, 시선이 나의 읽기 기록으로 남아요.",
  },
  {
    title: "놓친 곳 확인하기",
    desc: "오래 머문 문단과 건너뛴 근거 문단을 한눈에 보여 줘요.",
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-title"
      className="bg-primary-soft/50 px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="how-title"
          className="text-center text-2xl font-bold tracking-tight text-balance text-ink md:text-4xl"
        >
          이렇게 읽으면 보이기 시작해요.
        </h2>

        {/* 순서가 의미 있는 목록이라 ol: 화면 읽기 프로그램이 "3개 중 1번째"처럼 읽음 */}
        <ol className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3 lg:gap-6">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="flex items-start gap-4 rounded-card bg-surface p-6 md:p-7 lg:block"
            >
              {/* 숫자는 ol이 이미 순서를 알려줘서 장식 처리 (흰 글자 / 보라 5.70) */}
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-bold text-white"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold text-ink lg:mt-4">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink-sub">
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
