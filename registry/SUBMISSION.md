# Reelvio 레지스트리 제출 상태 (2026-12-23 갱신)

## 현재 상태 (2026-12-23)

- **MCP 공식 레지스트리 발행 완료**: `io.reelvio/reelvio` v0.1.0, active. 도메인 인증(HTTP 파일 + DNS TXT)으로 발행했다.
- **Worker 재배포 완료**: https://reelvio.io/mcp 가 새 문구(YouTube Shorts, 변환 없음)로 응답한다.
- **Smithery 제출 불가**: Smithery는 2026-10-31 프록시·계정 서비스를 종료했다. 현재는 Arcade가 운영하는 큐레이션 디렉터리만 남아 가입·서버 제출 경로가 없다 (https://www.smithery.ai/future, 2026-12-23 확인). Smithery는 배포 채널에서 제외한다. 대체 후보는 mcp.so 등 다른 디렉터리이며, 유료 등재는 신호가 나온 뒤 검토한다.
- **Claude 플러그인 디렉터리**: 실제 기능이 나온 뒤 제출한다.

## 문구 기준

`index.html`과 `MVP-DESIGN.md`를 따른다.

- 첫 버전은 YouTube Shorts만 지원한다. Instagram Reels는 앱 심사를 전제로 한 다음 계획이고, TikTok은 미확정이다.
- 변환(크롭·자막·썸네일)은 없다. 파일을 검사하고 원본 그대로 올린다.
- 선주문은 $29 일회성이며 출시 후 첫 달 이용료가 포함된다. 이후 월 $29가 평생 고정되고, 출시 전에는 전액 환불된다.
- 아직 출시 전이고 업로드 기능은 동작하지 않는다는 점을 밝힌다.

## 준비물

| 파일 | 용도 |
|---|---|
| `server.json` | MCP 공식 레지스트리 제출용. 이름은 `io.reelvio/reelvio`(발행 완료), 원격은 `https://reelvio.io/mcp` |
| `smithery.md` | Smithery 종료 기록 (제출 불가) |
| `.claude-plugin/plugin.json` | Claude 플러그인 매니페스트 |
| `.claude-plugin/marketplace.json` | 자체 마켓플레이스 매니페스트 |

저장소 루트에도 사본이 있다.

- `.claude-plugin/` 두 파일은 `registry/`와 같다.
- **루트 `server.json`은 다르다.** 설명이 이전 문구(134자)다. 네임스페이스를 정할 때 `registry/server.json`으로 맞춘다.

GitHub 저장소는 https://github.com/getreelvio/reelvio (공개, `getreelvio` 조직)다.

## 네임스페이스와 인증 방식 (미정)

| 후보 | 인증 | 비고 |
|---|---|---|
| `io.github.getreelvio/reelvio` | GitHub Actions OIDC, 또는 org 읽기 권한 PAT + 조직 Owner | 2026-12-21 기록: `mcp-publisher login github`는 개인 네임스페이스만 발급하고 조직은 지원하지 않는다. 제출 전 공식 문서로 재확인 |
| `io.reelvio/reelvio` | 도메인 인증 (DNS TXT 또는 HTTP 파일) | 서명용 개인키가 필요하다. 키는 저장소나 문서에 적지 않는다 |

결정 전에는 `mcp-publisher` 로그인과 publish를 진행하지 않는다.

## 순서 (제출 전 조건 충족 후)

1. **MCP 공식 레지스트리**
   1. 정한 이름을 `registry/server.json`에 반영하고 루트 `server.json`에 복사한다.
   2. `mcp-publisher`를 설치한다 (2026-12-21 확인 때 이 VM에 없었음).
   3. 설명이 100자 이하인지 확인한다. 현재 97자다. 상한은 공식 스키마로 재확인한다.
   4. 정한 방식으로 로그인하고 `server.json`이 있는 폴더에서 `mcp-publisher publish`를 실행한다.
2. **Smithery**: 가입 → `https://reelvio.io/mcp` 등록 → 도구 스캔 확인. 값은 `smithery.md`를 쓴다.
3. **Claude 플러그인 디렉터리**: 아이콘 추가 → `claude plugin validate --strict` 통과 확인 → 제출.

자체 마켓플레이스(`/plugin marketplace add getreelvio/reelvio`)는 심사가 필요 없고 매니페스트가 이미 공개 저장소에 있다. 엔드포인트가 404인 동안에는 설치해도 MCP 연결이 되지 않으므로 홍보하지 않는다.

## 검증 기록

- 2026-12-21: `claude plugin validate --strict` 통과. 아이콘 없음 경고(`.claude-plugin/icon.png`, 512~2048px 정사각 PNG 필요).
- 2026-12-22: 이후 매니페스트 문구가 바뀌었지만 `validate`는 다시 실행하지 못했다(실행 승인 필요). 제출 전에 다시 실행한다.
- 아이콘 후보: `brand/profile.png`, `brand/profile-cream.png` (둘 다 800×800 PNG).
- 개인정보처리방침: `privacy.html`, URL은 `https://reelvio.io/privacy`.
