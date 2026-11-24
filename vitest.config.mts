import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    tsconfigPaths: true, // tsconfig.json의 "@/*" 별칭을 테스트에서도 사용
  },
  test: {
    environment: "node", // API와 검증 함수만 테스트하니까 브라우저 흉내(jsdom)는 필요 없음
  },
});
