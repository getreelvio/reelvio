# Reelvio 배포 상태와 남은 단계 (2026-12-21)

## 완료

- 랜딩 `index.html`, 개인정보처리방침 `privacy.html`(/privacy), `CNAME`(reelvio.io), `.nojekyll`을 저장소 루트에 커밋·푸시
- GitHub Pages 활성화 (main 브랜치 루트) — `https://dngusensclau.github.io/reelvio/`에서 서빙, 커스텀 도메인 reelvio.io 지정됨
- MCP 스텁 Worker 코드 `worker/` (로컬 테스트 통과: initialize/tools/list/tools/call)

## 부모가 브라우저로 해야 할 것 (Cloudflare 계정 접근 필요)

### 1. DNS 레코드 추가 (Cloudflare 대시보드 → reelvio.io → DNS → Records)

| Type | Name | Content | Proxy |
|---|---|---|---|
| A | @ | 185.199.108.153 | DNS only (회색) — 인증서 발급 후 아래 3번에서 프록시 전환 |
| A | @ | 185.199.109.153 | DNS only |
| A | @ | 185.199.110.153 | DNS only |
| A | @ | 185.199.111.153 | DNS only |
| CNAME | www | dngusensclau.github.io | DNS only |

기존에 같은 이름의 기본 레코드가 있으면 교체한다.
추가 후 GitHub 저장소 Settings → Pages에서 DNS check 통과와 HTTPS 인증서 발급을 기다리고, "Enforce HTTPS"를 켠다.

### 2. MCP Worker 배포 (택 1)

- 대시보드: Workers & Pages → Create → Worker `reelvio-mcp` 생성 → `worker/src/index.js` 내용 붙여넣기 → Deploy
- 또는 로컬: `cd worker && npx wrangler login && npx wrangler deploy` (Cloudflare 계정 OAuth 필요)

### 3. Worker 라우트 연결

- Workers & Pages → `reelvio-mcp` → Settings → Domains & Routes → Add route: `reelvio.io/mcp*`, Zone `reelvio.io`
- 라우트가 동작하려면 apex A 레코드가 프록시(주황 구름)여야 한다. GitHub Pages 인증서 발급이 끝난 뒤 A 레코드 4개를 Proxied로 전환하고, SSL/TLS 모드는 Full (Strict)로 둔다.
- 확인: `curl https://reelvio.io/mcp` 와 `curl -X POST https://reelvio.io/mcp -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`

### 4. 엔드포인트가 살아나면

`registry/SUBMISSION.md` 순서대로 MCP 공식 레지스트리 → Smithery → Claude 플러그인 디렉터리 제출.
