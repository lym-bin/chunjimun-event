// src/components/Footer.tsx
// 과제용 안내: 실제 이벤트로 오해하지 않게 + 저장 방식(DB 없음)을 화면에도 밝힘
export default function Footer() {
  return (
    <footer className="bg-card px-5 py-10 md:px-8">
      <div className="mx-auto max-w-5xl space-y-1.5 text-sm leading-relaxed text-ink-sub">
        <p>
          이 페이지는 비주얼캠프 채용 과제로 만든 예시이며, 실제로 진행하는
          이벤트가 아니에요.
        </p>
        <p>
          신청 정보는 데이터베이스 없이 서버 메모리에만 잠시 저장되고, 서버가
          다시 시작되면 사라져요.
        </p>
        <p>천지문은 비주얼캠프의 서비스예요.</p>
      </div>
    </footer>
  );
}
