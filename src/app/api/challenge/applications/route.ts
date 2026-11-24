// src/app/api/challenge/applications/route.ts
// POST /api/challenge/applications : 7일 발자국 챌린지 신청
import { getPeriod, isWithinPeriod } from "@/lib/period";
import { validateApplication } from "@/lib/validate";
import { hasApplication, saveApplication } from "@/lib/store";

type ErrorCode =
  | "INVALID_JSON"
  | "VALIDATION_ERROR"
  | "OUT_OF_PERIOD"
  | "DUPLICATE"
  | "INTERNAL_ERROR";

/** 실패 응답의 모양을 한 곳에서 통일: { ok: false, code, message, ...추가 정보 } */
function fail(
  status: number,
  code: ErrorCode,
  message: string,
  extra?: object,
) {
  return Response.json({ ok: false, code, message, ...extra }, { status });
}

export async function POST(request: Request) {
  try {
    const now = new Date();

    // 1) 신청 기간: 기간이 아니면 개인정보가 담긴 본문을 읽지도 않음
    const period = getPeriod({
      APPLY_START: process.env.APPLY_START,
      APPLY_END: process.env.APPLY_END,
    });
    if (
      Number.isNaN(period.start.getTime()) ||
      Number.isNaN(period.end.getTime())
    ) {
      // 환경 변수 설정 실수 → "기간 아님(403)"으로 숨기지 않고 서버 오류(500)로 드러냄
      throw new Error("APPLY_START / APPLY_END 형식이 올바르지 않습니다.");
    }
    if (!isWithinPeriod(now, period)) {
      return fail(403, "OUT_OF_PERIOD", "지금은 신청 기간이 아니에요.");
    }

    // 2) JSON 읽기: 형식이 깨졌으면 request.json()이 에러를 던짐
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return fail(400, "INVALID_JSON", "요청 형식이 올바르지 않아요.");
    }

    // 3) 입력 검증
    const result = validateApplication(body, now);
    if (!result.ok) {
      return fail(400, "VALIDATION_ERROR", "입력한 내용을 확인해 주세요.", {
        fieldErrors: result.fieldErrors,
      });
    }

    // 4) 중복 확인
    if (hasApplication(result.data.phone)) {
      return fail(409, "DUPLICATE", "이미 이 번호로 신청했어요.");
    }

    // 5) 저장 → 새로 만들어졌다는 뜻의 상태 코드
    const saved = saveApplication(result.data, now);
    return Response.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (error) {
    console.error("[applications] 처리 실패", error);
    return fail(500, "INTERNAL_ERROR", "잠시 후 다시 시도해 주세요.");
  }
}
