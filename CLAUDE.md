# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

## 5. Logisight Hard Constraints (작업 지시문 v1.0)

These override any default behavior. Violations are deployment blockers.

**Data safety**
- `shipment_legs` 원본 노출 금지 — 화면·API·로그 전부. 집계(delay_index_weekly) 표시만 허용.
- 더미·임의 수치로 실데이터 행세 금지 — 데이터 없으면 "데이터 수집 중" 표시.

**Unit & display rules**
- 항공 운임 USD 단독 표기 금지 — 표기 4요소 필수: `USD/kg값 + JPY환산 + 적용환율 + 환율기준일`.
- `kita_air_rates`의 `kg100/300/500`은 USD/kg 원본 (KITA 발표 원본, 변환값 아님). 정렬·백분위·MoM은 USD 기준.
- `chg100/300/500`, `teu_chg/feu_chg`는 MoM 변동률(%). `±X%` 형식으로 표시.
- Ocean(해상)과 Air(항공)는 절대 단일 정렬 테이블에 혼합 금지 — mode-group 분리 필수.

**Methodology constraints**
- SCFI 선행·후행 표시 금지 (방법론 미확정). 상관/정합/추정 표현만 허용.
- 인과 단정 문구 금지 (`~때문에` 불가 → `~와 정합`, `~추정`, `~상관` 표현 사용).

**Infrastructure**
- `data.go.kr` 계열 API 키: Encoding 키 그대로 사용, `encodeURIComponent` 추가 금지.
- GitHub Actions 워크플로 파일 병합 금지 — 책임별 1파일 유지.

**Personalization (개인화 제거 — v1.1)**
- 사용자별 상태 없음. Watchlist·저장된 화면·`WatchlistStore`·필터 `localStorage` 전부 금지. 화면 상태는 URL 쿼리만으로 결정.
- `/dashboard` 는 전체 방문자 공통. 범위 토글 없음. (`KEY_LANES` 는 logisight-core 전용 상수 — 이 저장소엔 없다.)
- 모든 방문자가 동일 화면 → 대시보드 라우트는 사용자 무관 SSR 캐싱 가능(캐시 전략에 반영).

**Phase 6 — 인텔리전스 레이어 (forecasts)** · 상세: `docs/superpowers/specs/2026-06-06-phase6-intelligence-layer-design.md`
- 전망은 `forecasts` 테이블에 적재. AI 생성 산출물은 전부 `status='draft'` — **에디터 검수 후에만 published**.
- **발행 후 본문 수정·삭제 불가**(사전 명시 무효 조건만 예외). 화면에 "AI 초안 · 에디터 검수" 표기 필수.
- 적중률은 **published 전망 전수 기준** — 표본에서 빼기 금지. 공개 화면은 published/resolved만 노출.
- 전망 본문엔 독자 단위 3단 변환 필수: **지수 변화 → FEU/kg 비용·리드타임 영향 → 권장 행동 1개**. 단정 금지·확률 표현 강제.
- 생성 파이프라인(주간 스크립트·Claude API)은 `logisight` 저장소 — 프론트는 산출물 표시·검수만.

**Scope**
- 이 작업 지시문 범위 밖 리팩터링·라이브러리 교체·페이지 삭제 금지.
- 기존 `/news`, `/article` 기능 회귀 금지. (`/industries` 는 logisight-core 에만 있다.)

**Commands**
```bash
npx vite build                    # 빌드 (~45초)
npx tsc --noEmit -p tsconfig.json # 타입 체크
node scripts/publish-jp-posts.mjs --check   # 편집 기사 검증
```

**이 머신의 함정**
- `core.autocrlf` 로 체크아웃이 CRLF 로 떨어지고 prettier 가 모든 줄을 `Delete ␍` 로 잡는다.
  `git stash pop` 뒤 lint 오류가 0 → 415건으로 뛴다. 내 수정 탓이 아니다.
  lint 로 판정하려면 변경한 줄 번호만 보거나 LF 로 정규화한 뒤 본다.
- `tsc` 는 사전 존재 오류를 낸다(`ws` 타입 누락, climate·eurasia 직렬화). 건드린 파일만 걸러 본다.

**콘텐츠**
- 편집 기사는 `content/jp-posts/<slug>.json` → main 머지 → `publish-jp-posts.yml` →
  `maritime_news(lang=ja)` → `/news`·`/article/<slug>`. **머지가 편집자의 검수다.**
  본문에서 참조한 `/news-images/…` 이미지가 `public/` 에 없으면 검증이 막힌다.
- 데이터 페이지의 `実務アクション` 한 줄은 `ActionNote`(`components/jp/JpPage.tsx`) 하나로만 정의한다.
  **월별로 바뀌는 수치를 문구에 넣지 않는다** — 다음 달에 거짓이 된다. 조건부 어법으로 고정한다.
- 기사 하단 `/benchmark` CTA 는 전 기사 공통(`JpArticle.tsx`). 기사별로 가르지 않는다.
