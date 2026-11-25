//src/components/RevealOnView.tsx
"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** 감싼 내용이 화면에 들어오면 data-reveal="shown"으로 바꿔 CSS 애니메이션을 시작시킴 */
export default function RevealOnView({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.dataset.reveal = "waiting"; // JS가 실행된 뒤에야 막대를 0으로 줄임

    const observer = new IntersectionObserver(
      (entries) => {
        // 화면에 들어왔는지
        if (entries[0].isIntersecting) {
          el.dataset.reveal = "shown";
          observer.disconnect(); // 감시를 완전히 멈춤
        }
      },
      { threshold: 0.4 }, // 카드의 40%가 보이면 시작
    );

    observer.observe(el);
    return () => observer.disconnect(); // 컴포넌트가 사라질 때 정리
  }, []);

  return <div ref={ref}>{children}</div>;
}
