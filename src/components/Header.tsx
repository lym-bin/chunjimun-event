// src/components/Header.tsx
// 첫 화면에서 "무슨 서비스의 이벤트인지" 바로 보이게 하는 브랜드 줄
// 배경을 히어로 그라데이션 시작색(primary-soft)과 맞춰 한 덩어리로 보이게 함
export default function Header() {
  return (
    <header className="bg-primary-soft px-5 pt-5 md:px-8 md:pt-6">
      <div className="mx-auto flex max-w-5xl items-center gap-2">
        {/* 새싹 아이콘 (app/icon.svg와 같은 그림): 옆 글자가 이름을 알려 주므로 장식 처리 */}
        <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7 shrink-0">
          <rect width="32" height="32" rx="8" fill="#6b55c0" />
          <path
            d="M16 26V15.5"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M16 16.5C15.2 12 11.8 9.4 6.8 9.8c.4 4.8 4 7.2 9.2 6.7z"
            fill="#57ca4e"
          />
          <path
            d="M16 14.5c.8-4.5 4.2-7.1 9.2-6.7-.4 4.8-4 7.2-9.2 6.7z"
            fill="#57ca4e"
          />
        </svg>
        <span className="text-lg font-extrabold tracking-tight text-ink">
          천지문
        </span>
      </div>
    </header>
  );
}
