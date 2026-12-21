# Reelvio — Claude Code 인계 문서

이 저장소에서 작업하는 AI 에이전트를 위한 맥락 문서다. 2026-12-21 구름이(Muse)가 작성했다.

## 제품

**Reelvio** (reelvio.io) — 에이전트 호출형 숏폼·영상 파이프라인 실행 서비스.
사람이 월 $29 구독하고, AI 에이전트가 MCP/CLI/API로 완성 영상을 제출하면
플랫폼별 변환·예약 업로드·성과 보고를 실행해 결과를 돌려준다.

- 헤드라인: "Your agent makes the video. Reelvio ships it."
- 차별화: "Postiz and Spoolt schedule posts. Reelvio executes the pipeline around the post."
  게시 도구가 아니라 제작 파이프라인 전체 실행이 포지션이다.
- 경쟁: Postiz(게시 스케줄링, MRR 약 $560K 보고), Spoolt(TikTok 예약+MCP, 월 $9).
  Spoolt가 가장 가까운 기존 제품이라 차별화 근거를 흐리지 말 것.

## 검증 계획 (진행 중)

- 기간: 2026-12-22 ~ 2027-01-18, 판정일 2027-01-19
- 통과 기준: 대기명단 30명 또는 선주문 5건. 미달 시 중단.
- 가격: 선주문 $29 일회성, 얼리 액세스 가격 평생 고정, 런칭 전 전액 환불.
  14.99 인하안은 검토 후 기각(2026-12-21). 2주 뒤 선주문 0건이면 가격 테스트 재검토.
- 교토 여행 2027-01-06~11 기간은 제작 없음(자동화만), 런칭 푸시는 귀국 후 1/12부터.
- 소유자 현준은 2027-04 이후 입대 예정. 저관리 구조가 전제다.
  현역 중 영리활동 제한 여부는 미확인 — 런칭 전 확인 필요.

## 현재 상태 (2026-12-21)

- 도메인 reelvio.io: Cloudflare Registrar 등록 완료($32/1년, 만료 2027-12-21, 자동 갱신 꺼짐)
- 랜딩: GitHub Pages 배포, 커스텀 도메인 reelvio.io, DNS A 레코드 4개 + www CNAME 설정됨.
  DNS 전파 후 A 레코드 Proxied 전환 + SSL Full (Strict) 필요 (아래 남은 일 참조)
- 대기명단: Tally https://tally.so/r/Eq0zzX (9문항, 유입 경로 질문 포함)
- 선주문: Gumroad https://getreelvio.gumroad.com/l/iqpaz ($29, 공개 중)
  Stripe는 한국 사업자 미지원이라 Gumroad 사용. 정식 구독은 Paddle 검토.
- GitHub: getreelvio 조직, 이 저장소. README에 도구 표 있음.
- MCP 엔드포인트: Cloudflare Worker `reelvio-mcp` 배포 완료.
  https://reelvio-mcp.dngusens.workers.dev 응답 확인. 라우트 reelvio.io/mcp* 추가됨.
  코드는 `worker/src/index.js` (스텁: 도구 3개가 대기명단 안내 응답)
- 개인정보처리방침: privacy.html (https://reelvio.io/privacy)
- 레지스트리 준비물: `registry/` (server.json, smithery.md, .claude-plugin/, SUBMISSION.md)

## 남은 일

1. DNS 전파 확인 후 Cloudflare A 레코드 4개 Proxied 전환, SSL/TLS Full (Strict).
   전환 후 https://reelvio.io 와 https://reelvio.io/mcp 둘 다 응답 확인. 깨지면 되돌릴 것.
2. MCP 공식 레지스트리·Smithery 제출 (`registry/SUBMISSION.md` 순서).
   엔드포인트가 reelvio.io/mcp에서 응답해야 제출 가능.
3. Claude 플러그인 디렉터리 제출 (아이콘 512~2048px PNG 필요).
4. 유통: MCP 레지스트리 → Smithery → Claude 플러그인 → GitHub 오픈소스 코어.
   Product Hunt/Indie Hackers/Show HN은 3주차(1/12 이후) 증폭용.
   채널 기여도는 UTM + 폼 유입 경로 질문으로 측정.
5. X 핸들 @getreelvio 확보 완료(2026-12-21), 표시 이름 Reelvio. 인스타 핸들은 미확보.

## 작업 규칙

- 디자인: 오프화이트(#faf7f1) 배경, 차콜 텍스트, 골드 포인트 하나(#c9a44a).
  미니멀 공식 페이지풍, 여백 넉넉히, 한 화면 한 메시지.
  네온 그라데이션·글로우·이모지 남발 금지 (AI 티 나는 디자인 기피).
- 숫자는 출처와 함께, 검증 안 된 수익 주장은 표시할 것.
- 게시·발송·결제·가입·삭제는 현준 승인 후 실행.
- 새 구독·API 비용을 먼저 제안하지 말 것. 기존 구독으로 해결.
- 한국 금융 정보(잔액·거래·결제 상태)는 조회·전달 금지.
- 비밀번호·API 키·토큰은 파일에 적지 말 것.

## 관련 문서 (구름이 워크스페이스, 저장소 밖)

- 사업 리서치: ~/workspace/research/million-dollar-business-2026-12-21/report.md
- 니치·유통 계획: 같은 폴더 niche-and-distribution-plan.md
- 검증 1주차 키트: 같은 폴더 validation-week1-kit.md
