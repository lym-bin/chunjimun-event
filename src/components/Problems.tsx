//src/components/Problems.tsx
// 공감 섹션: 학생의 고민 3가지 (실제 후기가 아니므로 이름, 별점, 따옴표 없이 "고민" 형태로)
const WORRIES = [
  "쭉쭉 읽어 나가는데, 문장이 잘 이해되지 않아요.",
  "문학보다 재미가 없어서 손이 잘 안 가요.",
  "틀린 건 아는데, 어디서 막혔는지 모르겠어요.",
];

export default function Problems() {
  return (
    <section
      aria-labelledby="problems-title"
      className="bg-surface px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="problems-title"
          className="text-center text-2xl font-bold tracking-tight text-balance text-ink md:text-4xl"
        >
          비문학, 어떻게 공부할지 막막하죠?
        </h2>

        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-6">
          {WORRIES.map((text) => (
            <li
              key={text}
              className="flex items-center gap-4 rounded-card bg-card p-5 md:flex-col md:items-start md:gap-0 md:p-7"
            >
              {/* 물음표 배지: 장식 (글자에 같은 의미가 있음) */}
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-base font-bold text-primary"
              >
                ?
              </span>
              <p className="text-base leading-relaxed text-ink md:mt-4">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
