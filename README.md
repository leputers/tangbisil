# 탕비실 노트북 실종 사건 — Cloudflare 배포

```
tangbisil/
├─ public/            화면 (Cloudflare Pages가 그대로 올림)
│   ├─ index.html     게임 화면과 엔진
│   ├─ case-data.js   사건 데이터 (다음 사건은 이 파일만 새로 만들면 됨)
│   └─ prompt.js      용의자 프롬프트 조립 (화면과 서버가 같이 씀)
├─ functions/api/chat.js   AI 대신 불러 주는 서버 (Gemini 호출 + 사용량 보호)
└─ wrangler.toml      프로젝트 설정 (모델 이름, 사용량 한도)
```

## 1. 로그인과 프로젝트 만들기 (처음 한 번)

이 폴더(`tangbisil`)에서 터미널을 열고:

```bash
npx wrangler login
npx wrangler pages project create tangbisil --production-branch main
```

## 2. Gemini API 키 등록 (처음 한 번)

```bash
npx wrangler pages secret put GEMINI_API_KEY --project-name tangbisil
```

입력하라고 나오면 AI Studio에서 복사한 키를 붙여 넣고 엔터. 키는 Cloudflare에만 저장되고 화면 코드에는 들어가지 않아요.

## 3. (권장) 사용량 카운터용 KV 연결

```bash
npx wrangler kv namespace create RL
```

출력된 `id` 값을 `wrangler.toml` 맨 아래 주석을 풀고 붙여 넣으세요.

```toml
[[kv_namespaces]]
binding = "RL"
id = "출력된_id"
```

건너뛰어도 게임은 동작하지만, 한도 계산이 서버 인스턴스마다 따로라 느슨해요.

## 4. 배포

```bash
npx wrangler pages deploy
```

끝나면 `https://tangbisil.pages.dev` 같은 주소가 나와요. 수정할 때마다 이 명령만 다시 실행하면 돼요.

## 사용량 보호 (wrangler.toml의 [vars])

| 값 | 기본 | 뜻 |
|---|---|---|
| RL_PER_HOUR | 60 | IP 한 곳당 1시간 질문 수 |
| RL_PER_DAY | 200 | IP 한 곳당 하루 질문 수 |
| RL_GLOBAL_DAY | 2000 | 사이트 전체 하루 질문 수 |
| GEMINI_MODEL | gemini-3.5-flash-lite | 사용할 모델 |

- 한도를 넘으면 용의자가 정해진 대사로 답하고, 게임은 계속 진행돼요.
- 프롬프트는 서버가 직접 만들어요. 그래서 이 주소로 다른 질문을 Gemini에 보낼 수 없어요.
- 다른 사이트에서 이 서버를 호출하는 요청은 막아요.

## 잘 안 될 때

- 홈 화면에 "AI 연결이 안 돼서…"가 보이면 2단계 키 등록을 확인하세요. 등록 후 4단계 배포를 한 번 더 해야 반영돼요.
- 모델 이름 오류(404)가 나면 `GEMINI_MODEL`을 AI Studio에 보이는 모델 이름으로 바꾸고 다시 배포하세요.
