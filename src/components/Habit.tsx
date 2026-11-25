//src/components/Habit.tsx
// 습관 섹션: 고민 2("재미가 없어서 손이 잘 안 가요")에 대한 답
// 카드 위 작은 그림은 앱 화면을 단순화한 장식 (같은 정보가 글로 있어서 aria-hidden)

const DAYS = ["월", "화", "수", "목", "금", "토", "일"];

/** 씨앗: 노란 몸 + 초록 잎 (토큰 색 accent, leaf) */
function SeedIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <path
        className="fill-accent"
        d="M12 9c-3.5 3-5 6-5 8.5a5 5 0 0 0 10 0C17 15 15.5 12 12 9z"
      />
      <path
        className="stroke-leaf"
        d="M12 9V6"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        className="fill-leaf"
        d="M12 6c-.5-2-2.3-3-4.5-2.8.3 2 2 3 4.5 2.8z"
      />
      <path
        className="fill-leaf"
        d="M12 6c.5-2 2.3-3 4.5-2.8-.3 2-2 3-4.5 2.8z"
      />
    </svg>
  );
}

function FootprintVisual() {
  // 7칸을 같은 폭으로 나눠서, 자리가 좁아지면 동그라미도 같이 작아짐 (최대 28px)
  return (
    <div aria-hidden="true" className="grid w-full max-w-60 grid-cols-7 gap-1">
      {DAYS.map((day, i) => (
        <div key={day} className="flex flex-col items-center gap-1">
          <span
            className={`aspect-square w-full max-w-7 rounded-full ${i < 3 ? "bg-primary" : "bg-primary-soft"}`}
          />
          <span className="text-[11px] text-ink-sub">{day}</span>
        </div>
      ))}
    </div>
  );
}

function QuestVisual() {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-52 rounded-xl bg-surface p-3"
    >
      <div className="flex items-center justify-between text-xs font-semibold text-ink">
        <span>지문 5개 읽기</span>
        <span className="inline-flex items-center gap-1">
          <SeedIcon className="size-4" />
          +5
        </span>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-primary-soft">
        <div className="h-full w-3/5 rounded-full bg-primary" />
      </div>
    </div>
  );
}

function ShopVisual() {
  // 화면 테마 견본 3개 (기본 보라, 숲, 살구) + 씨앗
  return (
    <div aria-hidden="true" className="flex items-center gap-3">
      <span className="size-10 rounded-xl bg-primary" />
      <span className="size-10 rounded-xl bg-[#2f6b45]" />
      <span className="size-10 rounded-xl border border-primary-soft bg-peach" />
      <SeedIcon className="size-8" />
    </div>
  );
}

const CARDS = [
  {
    title: "이번 주의 발자국",
    desc: "지문을 읽은 날마다 발자국이 하나씩 찍혀요.",
    visual: <FootprintVisual />,
  },
  {
    title: "이번 주 퀘스트",
    desc: "퀘스트를 완료하면 씨앗을 모을 수 있어요.",
    visual: <QuestVisual />,
  },
  {
    title: "상점",
    desc: "모은 씨앗으로 화면 테마 같은 꾸미기 아이템을 골라요.",
    visual: <ShopVisual />,
  },
];

export default function Habit() {
  return (
    <section
      aria-labelledby="habit-title"
      className="bg-surface px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="habit-title"
          className="text-center text-2xl font-bold tracking-tight text-balance text-ink md:text-4xl"
        >
          재미없던 비문학, 매일 한 칸씩 쌓아요.
        </h2>
        <p className="mt-4 text-center text-base leading-relaxed text-ink-sub md:text-lg">
          발자국을 쌓고, 퀘스트로 모은 씨앗으로 나만의 공간을 꾸며요.
        </p>

        <ul className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3 lg:gap-6">
          {CARDS.map((card) => (
            <li
              key={card.title}
              className="rounded-card bg-card p-5 md:flex md:items-center md:gap-6 md:p-6 lg:block"
            >
              <div className="flex h-28 items-center justify-center rounded-xl bg-primary-soft/60 px-4 md:w-72 md:shrink-0 lg:w-auto">
                {card.visual}
              </div>
              <div className="mt-5 md:mt-0 lg:mt-5">
                <h3 className="text-lg font-bold text-ink">{card.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-sub">
                  {card.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
