# MVP 설계 3모델 리뷰 종합 (2026-12-21)

리뷰어: Claude Code, Codex(GPT), Antigravity(Gemini). 전원 판정: 조건부 진행.

## 세 모델 공통 지적

1. **YouTube 쿼터가 첫날부터 병목** — 기본 일일 쿼터 10,000 units, 업로드 1회 1,600 units로 전체 고객 합산 하루 약 6편이 상한. 쿼터 증설은 별도 감사 필요. (단가는 공식 문서 재확인 필요)
2. **영상 전달 경로 미정** — MCP에 파일 직접 탑재 불가. R2 서명 URL 발급 또는 공개 URL pull 방식으로 고정해야 함.
3. **ffmpeg 변환 파이프라인 과함** — 에이전트가 이미 9:16 완성본을 만듦. 크롭·자막 번인 빼면 VPS 없이 Cloudflare 안에서 완결. MVP는 규격 검증 후 pass-through.
4. **작업 상태 조회 도구 부재** — get_job_status, cancel_job, 중복 업로드 방지 키 필요.
5. **인증·토큰 관리 부재** — API 키 발급/폐기, OAuth 갱신 토큰 암호화 보관, 권한 철회 처리, 고객별 사용량 제한.
6. **성과 루프 차별화 근거 약함** — 조회수·좋아요만으로는 에이전트 개선 루프가 안 됨. 시청 지속률·리텐션(YouTube Analytics API, 별도 스코프) 필요.
7. **심사 일정** — 검증 통과 후 신청은 늦음. 최소 OAuth 연결 화면을 검증 기간에 만들어 선제출. TikTok은 사람 개입 요건과 충돌해 확장 불확실로 표시.
8. **약속과 MVP 범위 불일치** — 랜딩은 3개 플랫폼, MVP는 YouTube 하나. 선주문자에게 고지 필요.
9. **Paddle·CLI 후순위** — 베타는 Gumroad 유지, CLI 빼고 MCP+REST만.

## 모델별 추가 지적

- Claude: AI 생성 콘텐츠 표시 필드(YouTube 합성 미디어, TikTok AIGC), YouTube 데이터 보관 정책(30일 갱신/삭제), 입대 후 운영 주체·실패 알림·자동 중단 장치, Instagram Login API 요건 재확인.
- Antigravity: Cloudflare Queues 최대 지연 12시간이라 며칠 뒤 예약 불가(DB 스케줄링+Cron 필요), 아키텍처 분산 과다, 현역 영리활동은 Go/No-Go 조건, Meta 비즈니스 인증에 사업자등록 필요.
- Codex: 대기명단 30명은 약한 신호, 선주문·고객 인터뷰 중시. $29 무제한이면 쿼터·원가가 마진 잠식, 월 영상 수·파일 크기 제한 필요.

## 반영할 설계 수정

- 변환 파이프라인 제거, pass-through + 규격 검증
- submit_video는 서명 URL 발급 방식으로 명시
- 도구 추가: get_job_status, cancel_job, 중복 방지 키
- 쿼터를 핵심 리스크로 승격, 심사 선제출을 검증 기간 작업으로 이동
- TikTok 확장 불확실 표시, 랜딩 문구와 MVP 범위 정합성 점검
