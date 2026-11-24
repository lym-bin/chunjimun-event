// src/app/api/challenge/applications/route.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { POST } from "./route";
import { clearApplications } from "@/lib/store";

const URL = "http://localhost/api/challenge/applications";

/** 본문(문자열 또는 객체)으로 POST 요청을 만들어 route의 POST에 넣음 */
async function post(body: unknown) {
  const res = await POST(
    new Request(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
  return { status: res.status, json: await res.json() };
}

const valid = {
  name: "임상빈",
  grade: "고2",
  phone: "010-1234-5678",
  birthDate: "2010-03-15",
  privacyAgreed: true,
};

beforeEach(() => {
  clearApplications();
  vi.useFakeTimers({ toFake: ["Date"] }); // Date만 가짜로 (비동기 처리는 그대로)
  vi.setSystemTime(new Date("2026-12-10T03:00:00Z")); // 기본 신청 기간 안 (한국 12/10 낮)
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("POST /api/challenge/applications", () => {
  it("올바른 신청이면 201과 id를 돌려준다", async () => {
    const { status, json } = await post(valid);
    expect(status).toBe(201);
    expect(json.ok).toBe(true);
    expect(typeof json.id).toBe("string");
  });

  // - 같은 번호로 두 번 신청하면 두 번째는 409 DUPLICATE (하이픈 없는 번호로 다시 보내기)
  it("같은 번호로 두 번 신청하면 두 번째는 409 DUPLICATE를 돌려준다", async () => {
    const first = await post(valid);
    expect(first.status).toBe(201);

    const second = await post({ ...valid, phone: "010-1234-5678" });
    expect(second.status).toBe(409);
    expect(second.json.ok).toBe(false);
    expect(second.json.code).toBe("DUPLICATE");
  });
  // - 깨진 JSON이면 400 INVALID_JSON  (post('{"name":') 처럼 문자열로)
  it("깨진 JSON이면 400 INVALID_JSON을 돌려준다", async () => {
    const { status, json } = await post('{"name":');
    expect(status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.code).toBe("INVALID_JSON");
  });
  // - 입력이 틀리면 400 VALIDATION_ERROR이고 fieldErrors에 해당 항목이 있다
  it("입력이 틀리면 400 VALIDATION_ERROR이고 fieldErrors에 해당 항목이 있다", async () => {
    const { status, json } = await post({ ...valid, name: "" });
    expect(status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.code).toBe("VALIDATION_ERROR");
    expect(json.fieldErrors).toHaveProperty("name");
  });
  // - 신청 기간 전이면 403 OUT_OF_PERIOD  (setSystemTime을 시작 1ms 전으로)
  it("신청 기간 전이면 403 OUT_OF_PERIOD를 돌려준다", async () => {
    vi.setSystemTime(new Date("2026-12-01T00:00:00.000Z"));

    const { status, json } = await post(valid);
    expect(status).toBe(403);
    expect(json.ok).toBe(false);
    expect(json.code).toBe("OUT_OF_PERIOD");
  });
  // - 환경 변수가 잘못되면 500 INTERNAL_ERROR (vi.stubEnv("APPLY_START", "2026-13-01"))
  it("환경 변수가 잘못되면 500 INTERNAL_ERROR를 돌려준다", async () => {
    vi.stubEnv("APPLY_START", "2026-13-01");
    vi.spyOn(console, "error");
    const { status, json } = await post(valid);
    expect(status).toBe(500);
    expect(json.ok).toBe(false);
    expect(json.code).toBe("INTERNAL_ERROR");
  });
});
