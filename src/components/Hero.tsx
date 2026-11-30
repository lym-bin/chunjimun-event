//src/components/Hero.tsx
import ResultPreview from "./ResultPreview";
import RevealOnView from "./RevealOnView";
export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      // 앱과 같은 연보라 → 살구 그라데이션
      className="bg-linear-to-b from-primary-soft to-peach px-5 pt-10 pb-20 md:px-8 md:pt-16 md:pb-28"
    >
      {/* 데스크톱 2열: 왼쪽 글, 오른쪽 결과 카드 */}
      <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2">
        <div className="md:text-center lg:text-left">
          <p className="text-sm font-semibold text-primary md:text-base">
            분명히 다 읽었는데, 왜 틀렸을까?
          </p>

          <h1
            id="hero-title"
            className="mt-3 text-[2rem] leading-tight font-extrabold tracking-tight text-ink md:text-5xl md:leading-[1.15]"
          >
            어디서 놓쳤는지,
            <br />
            눈이 기억하고 있어요.
          </h1>

          <p className="mt-5 text-base leading-relaxed text-ink-sub md:text-lg">
            스마트폰 카메라로 시선을 따라가, 놓친 문단을 알려줘요.
          </p>

          <a
            href="#event"
            className="mt-8 inline-flex items-center rounded-full bg-primary px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-primary-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
          >
            7일 챌린지 시작하기
          </a>

          <p className="mt-3 text-sm text-ink-sub">
            12월 8일 ~ 31일 · 치킨 기프티콘 20명 추첨
          </p>
        </div>
        <RevealOnView>
          <ResultPreview />
        </RevealOnView>
      </div>
    </section>
  );
}
