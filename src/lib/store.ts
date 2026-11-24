// src/lib/store.ts
import type { Application } from "@/lib/validate";

export interface StoredApplication extends Application {
  id: string;
  createdAt: string; // ISO 문자열 (UTC)
}

// DB 대신 서버 메모리에 저장. 키는 정리된 휴대폰 번호 → 중복 확인이 바로 됨
// 한계: Vercel 서버리스는 인스턴스마다 메모리가 따로이고, 인스턴스가 꺼지면 사라짐 (README에 기록)
const applications = new Map<string, StoredApplication>();

/** 같은 번호로 이미 신청했는지 */
export function hasApplication(phone: string): boolean {
  return applications.has(phone);
}

/** 신청 저장 후 저장된 내용을 돌려줌 */
export function saveApplication(
  data: Application,
  now: Date,
): StoredApplication {
  const saved: StoredApplication = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: now.toISOString(),
  };
  applications.set(data.phone, saved); // Map에 저장
  return saved;
}

/** 테스트 전용: 테스트끼리 서로 영향을 주지 않게 저장소를 비움 */
export function clearApplications(): void {
  applications.clear();
}
