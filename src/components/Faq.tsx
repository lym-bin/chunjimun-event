// src/components/Faq.tsx
// 자주 묻는 질문: 앱에서 확인한 사실과 이벤트 규칙만 답함 (확인 안 된 내용은 넣지 않음)
const FAQS = [
  {
    q: "누가 참여할 수 있나요?",
    a: "중학교 1학년부터 고등학교 3학년까지 참여할 수 있어요. 만 14세 미만은 보호자 동의가 필요해요.",
  },
  {
    q: "하루에 얼마나 걸리나요?",
    a: '오늘의 지문 1편이면 돼요. 앱에서는 "생각을 여는 10분"이라고 안내해요.',
  },
  {
    q: "시선은 어떻게 확인하나요?",
    a: "스마트폰 카메라로 눈을 맞추면 읽는 흐름이 보여요.",
  },
  {
    q: "하루를 빠뜨리면 어떻게 되나요?",
    a: "7일 발자국을 모두 채워야 추첨 대상이 돼요.",
  },
  {
    q: "같은 번호로 다시 신청할 수 있나요?",
    a: "휴대폰 번호 하나당 한 번만 신청할 수 있어요.",
  },
  {
    q: "당첨은 어떻게 알 수 있나요?",
    a: "2027년 1월 중순, 신청한 번호로 문자를 보내 드려요.",
  },
];

export default function Faq() {
  return (
    <section
      aria-labelledby="faq-title"
      className="px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="faq-title"
          className="text-center text-2xl font-bold tracking-tight text-balance text-ink md:text-4xl"
        >
          자주 묻는 질문
        </h2>

        {/* details/summary: JS 없이 펼치고 접힘, 키보드(Enter·Space)와 화면 읽기 프로그램이 기본 지원 */}
        <div className="mt-10 space-y-3">
          {FAQS.map(({ q, a }) => (
            <details
              key={q}
              className="group rounded-card bg-card px-5 md:px-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl py-5 text-base font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:text-lg [&::-webkit-details-marker]:hidden">
                {q}
                {/* 펼침 표시 화살표: 장식이라 화면 읽기에서 숨김, 열리면 뒤집힘 */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180 motion-reduce:transition-none"
                >
                  <path
                    d="M5 7.5 10 12.5 15 7.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </summary>
              <p className="pb-5 text-base leading-relaxed text-ink-sub">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
