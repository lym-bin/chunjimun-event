//src/components/EventSection.tsx

import ApplyForm from "./ApplyForm";

// 기획에서 정한 이벤트 정보 (Hero 문구와 같은 값)
const INFO = [
  { term: "신청 기간", desc: "12월 8일 ~ 12월 31일" },
  {
    term: "참여 방법",
    desc: "신청 다음 날부터 7일 동안 매일 오늘의 지문 1편 읽기",
  },
  { term: "경품", desc: "치킨 기프티콘 (추첨 20명)" },
  { term: "당첨 발표", desc: "2027년 1월 중순, 문자로 개별 안내" },
];

export default function EventSection() {
  return (
    // id="event": Hero의 "7일 챌린지 시작하기" 링크(#event)가 도착하는 곳
    <section
      id="event"
      aria-labelledby="event-title"
      className="bg-linear-to-b from-primary-soft to-peach px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 lg:items-start lg:gap-12">
        <div>
          <h2
            id="event-title"
            className="text-2xl font-bold tracking-tight text-balance text-ink md:text-4xl"
          >
            7일 발자국 챌린지에 도전해요
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-sub md:text-lg">
            7일 동안 발자국을 모두 채우면, 추첨으로 20명에게 치킨 기프티콘을
            드려요.
          </p>

          {/* 항목: 설명 쌍이라 dl/dt/dd (화면 읽기 프로그램이 "신청 기간, 12월 8일…"로 묶어 읽음) */}
          <dl className="mt-8 divide-y divide-primary-soft rounded-card bg-surface/80 px-5 md:px-6">
            {INFO.map(({ term, desc }) => (
              <div
                key={term}
                className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6"
              >
                <dt className="shrink-0 text-sm font-semibold text-primary sm:w-24">
                  {term}
                </dt>
                <dd className="text-base text-ink">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ApplyForm />
      </div>
    </section>
  );
}
