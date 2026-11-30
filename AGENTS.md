<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 이 프로젝트의 작업 규칙

### 역할

- 로직(검증, 날짜 계산, API, 상태 처리)은 AI가 빈칸이 있는 뼈대와 힌트를 주고, 사용자가 빈칸을 채운다. AI가 완성된 로직을 먼저 주지 않는다.
- 화면 마크업과 스타일은 AI가 근거와 함께 코드를 제안할 수 있다. 사용자가 직접 넣고 화면에서 확인한다.
- 기획, 문구, 디자인 결정은 사용자가 한다. AI는 선택지와 장단점, 근거를 제시한다.
- git 명령(브랜치, 커밋, push, 머지)은 사용자가 직접 입력한다.

### 검증

- 동작에 대한 설명은 테스트, 빌드, 실행으로 확인한 뒤에 말한다. 확인하지 못한 것은 "확인 못 함"이라고 밝힌다.
- AI는 측정(화면 폭별 넘침, 키보드 순서, 접근성 트리 등)을 실행할 수 있다. 결과와 측정의 한계를 그대로 보고하고, 판단은 사용자가 한다.
- 새 테스트는 구현을 일부러 틀리게 바꿨을 때 실패하는지 확인한다. 날짜가 들어간 테스트는 시계를 고정한다.
- 답변에서 사실(코드·문서·측정으로 확인한 것)과 의견을 구분한다. 의견에는 이유와 대안을 함께 쓴다.

### 내용과 보안

- 천지문 앱에 대한 문구는 앱 화면에서 확인한 사실만 쓴다. 확인하지 못한 내용은 넣지 않는다.
- `.env*` 파일과 비밀 값은 커밋하지 않는다. AI는 키 값을 요청하지 않는다.
- PR 본문은 무엇을 / 왜 / 확인 순서로 쓰고, 확인 칸에는 실제로 확인한 것만 체크한다.
