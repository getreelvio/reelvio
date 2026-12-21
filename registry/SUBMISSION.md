# Reelvio 레지스트리 제출 준비 상태 (2026-12-21)

## 현재 상태

- GitHub 저장소: https://github.com/getreelvio/reelvio (공개)
  - `getreelvio` 조직은 GitHub REST API로 생성 불가(POST /organizations → 404, github.com에서는 웹 UI로만 생성 가능). 그래서 개인 계정 `dngusensclau` 아래 만들었다.
  - 조직을 웹에서 만들면 저장소를 `getreelvio/reelvio`로 이전(Transfer)하면 URL 리다이렉트가 유지된다.
- `mcp-publisher` CLI: 이 VM에 설치 안 됨 (PATH, ~/.local/bin, ~/go/bin 모두 없음). 설치는 엔드포인트 준비 후 진행.

## 준비물

| 파일 | 용도 |
|---|---|
| `server.json` | MCP 공식 레지스트리 제출용. 이름 `io.github.getreelvio/reelvio` (개인 계정 네임스페이스), 원격 `https://reelvio.io/mcp` |
| `smithery.md` | Smithery 제출 값·설명·절차 |
| `.claude-plugin/plugin.json` | Claude 플러그인 매니페스트 초안 |
| `.claude-plugin/marketplace.json` | 자체 마켓플레이스 배포용 초안 |

같은 파일이 저장소 루트에도 들어 있다 (`server.json`, `.claude-plugin/`).

## 막힌 항목 (제출 직전 단계에서 멈춤)

1. **MCP 공식 레지스트리**: `mcp-publisher` 미설치 + 원격 URL `https://reelvio.io/mcp`가 아직 공개 응답하지 않음. 레지스트리는 원격이 공개 접근 가능해야 한다.
   - 참고: `mcp-publisher login github`는 개인 네임스페이스만 발급하고 조직 네임스페이스(`io.github.getreelvio/*`)는 현재 지원하지 않는다. 조직명으로 가려면 GitHub Actions OIDC나 org 읽기 권한 PAT + 조직 Owner가 필요하다. 도메인 확보 후에는 DNS/HTTP 인증으로 `io.reelvio/reelvio`도 가능.
2. **Smithery**: 계정 가입 필요 + 엔드포인트 스캔 통과 필요.
3. **Claude 플러그인 디렉터리**: 제출은 GitHub 저장소로 하며 유료 claude.ai 플랜(Claude Max 보유)으로 가능. 다만 플러그인이 가리키는 MCP 엔드포인트가 살아 있어야 심사에서 의미가 있다. 자체 마켓플레이스(`marketplace.json`)는 심사 없이 즉시 배포 가능 상태.

## 엔드포인트가 살아나면 할 순서

1. `mcp-publisher` 설치 → `mcp-publisher login github` → 저장소 루트에서 `mcp-publisher publish`
2. Smithery 가입 → `https://reelvio.io/mcp` 제출 → 도구 스캔 확인
3. `claude plugin validate --strict` 통과 확인 → Claude 플러그인 디렉터리 제출
4. README의 대기명단 링크 자리(TODO 2곳)를 실제 폼 링크로 교체

## 검증 기록

- `claude plugin validate --strict` 통과 (2026-12-21). 남은 경고: 아이콘 없음(`.claude-plugin/icon.png`, 512~2048px 정사각 PNG 필요), 개인정보처리방침 URL은 `https://reelvio.io/privacy` 자리만 넣어둠 — 실제 페이지 필요.
