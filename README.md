# 탕비실 노트북 실종 사건 — Cloudflare Workers 배포 (Git 연동)

```
tangbisil/
├─ public/            화면 파일 (index.html, case-data.js, prompt.js)
├─ functions/api/chat.js   AI 서버 (Gemini 호출 + 사용량 보호)
├─ src/worker.js      진입점: /api/chat 은 서버로, 나머지는 화면 파일로
└─ wrangler.toml      설정 (Worker 이름, 모델, 사용량 한도)
```

## 배포 (GitHub 연동)

1. 이 폴더를 GitHub 저장소에 push 해요 (비공개 저장소 권장).
2. Cloudflare 대시보드 → Workers & Pages → 만들기 → Worker → Git 저장소 연결.
   - 배포 명령: `npx wrangler deploy` (기본값 그대로)
   - 빌드 명령: 비워 두기
3. `wrangler.toml`의 `name`이 대시보드의 Worker 이름과 같은지 확인해요.
4. 이후에는 `git push`만 하면 자동으로 다시 배포돼요.

## Gemini API 키 등록

대시보드 → Workers & Pages → `tangbisil` → 설정(Settings) → 변수 및 비밀(Variables and Secrets) → 추가

- 유형: **Secret**
- 이름: `GEMINI_API_KEY`
- 값: AI Studio에서 복사한 키

저장 후 한 번 다시 배포(재시도 또는 git push)해야 반영돼요. 키는 저장소에 절대 넣지 마세요.

## (권장) 사용량 카운터용 KV

대시보드 → 저장소 및 데이터베이스 → KV → 네임스페이스 만들기(이름 예: `tangbisil-rl`) → 생성된 ID를 `wrangler.toml` 맨 아래 주석을 풀고 붙여 넣은 뒤 push.

```toml
[[kv_namespaces]]
binding = "RL"
id = "생성된_ID"
```

건너뛰어도 동작하지만 한도 계산이 서버 인스턴스마다 따로라 느슨해요.

## 사용량 보호 (wrangler.toml의 [vars])

| 값 | 기본 | 뜻 |
|---|---|---|
| RL_PER_HOUR | 60 | IP 한 곳당 1시간 질문 수 |
| RL_PER_DAY | 200 | IP 한 곳당 하루 질문 수 |
| RL_GLOBAL_DAY | 2000 | 사이트 전체 하루 질문 수 |
| GEMINI_MODEL | gemini-3.5-flash-lite | 사용할 모델 |

## 잘 안 될 때

- 홈 화면에 "AI 연결이 안 돼서…"가 보이면 API 키 등록과 재배포를 확인하세요.
- 질문하면 정해진 대사만 나오고 로그에 Gemini 404가 보이면 `GEMINI_MODEL`을 AI Studio에 있는 모델 이름으로 바꾸고 push 하세요.
