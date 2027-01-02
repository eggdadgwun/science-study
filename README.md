# OntaLab

바로 쓰기: https://eggdadgwun.github.io/science-study/

온타리오(OCDSB) 교육과정 순서로 만든 Grade 7~12 과학 학습 앱입니다. 설치나 서버 없이 `index.html`을 열면 됩니다. 화면은 한국어와 영어로 바꿀 수 있습니다.

| 학년 | 과목 |
|---|---|
| 7, 8 | Science and Technology (2022) |
| 9 | SNC1W (2022) |
| 10 | SNC2D (2008) |
| 11 | SBI3U 생물, SCH3U 화학, SPH3U 물리 (2008) |
| 12 | SBI4U 생물, SCH4U 화학, SPH4U 물리, SES4U 지구과학 (2008) |

과목 11개, 단원 51개입니다. College·Workplace·Applied 과목은 들어 있지 않습니다.

## 단원 구성

- **개념**: 용어와 기호의 뜻을 먼저 알려 주는 카드 + 그림과 자세한 설명 + 개념 더 깊이(물음과 답) + 식마다 한 줄씩 유도하는 수식 풀이 + 4칸 만화로 보는 유도 + 역사 이야기(무엇이 달라졌고 어떤 의미인지까지) + 그림으로 푸는 예제 3개 → 용어 카드(영어 발음) → 자주 하는 실수와 OX → 마인드맵 요약(단원 전체 1장 + 개념마다 1장: 핵심 한 줄, 가지 셋, 헷갈리기 쉬운 점, 예제 셋)
- **응용** (7~12학년): 개념을 새 상황에 써 보는 카드 3장. 그림, 계획, 까닭을 붙인 풀이, 확인, 바꿔 풀기 2문제, 흔한 실수, 음성 설명
- **심화** (7~12학년): 한 단원의 개념을 둘 넘게 함께 쓰는 카드 2장. 짜임은 응용 카드와 같음
- **유형**: 용어 · 이해 · 적용 연습과 문제은행 (그림, 그래프, 표를 보고 푸는 문제 포함)
- **서술형**: 그림과 자료를 보고 답을 쓴 뒤 앱이 채점 기준으로 1차 채점(고칠 수 있음). 단원마다 골라 쓰는 10문제와 수준 4 모범 답안
- **단원 시험**: 단원마다 고정 10회 + 랜덤. 이어진 두 회차(1·2회, 3·4회 …)는 서술형이 겹치지 않음. 학교 시험지 모양, 객관식 8(응용 1 · 심화 1 포함) · 짝짓기 4 · 서술형 4(응용 2 포함) · 계산, 45분, 인쇄 가능. 🔑 정답지 단추로 정답·채점 기준·모범 답안만 따로 인쇄
- **페이지 목차**: 개념 화면에서 개념, 만화, 역사, 예제, 용어로 바로 가기
- **자료실**: 118개 원소 주기율표와 실제 표·상수 98가지. 단원 안에서도 펼쳐 봄
- **한 계단씩**: 응용·심화 문제 앞에 차례로 답하는 작은 질문
- **실전 시험**: 과목마다 두 가지
  - 중간고사: 앞쪽 절반 단원, 고정 10회와 랜덤, 60분. 객관식 12(응용 2 · 심화 1 포함) · 짝짓기 5 · 서술형 5(기본 2 · 응용 2 · 심화 1) · 계산
  - 기말고사: 모든 단원, 고정 10회와 랜덤, 90분. 객관식 18(응용 3 · 심화 2 포함) · 짝짓기 6 · 서술형 7(기본 3 · 응용 2 · 심화 2) · 계산
  - 온타리오 성취 평가표의 네 영역(지식·탐구·의사소통·적용)을 고르게 냄. 7·8학년은 이름이 종합 평가

기록은 이 기기의 브라우저에만 저장됩니다.

## 부모님 API 키로 AI 자동 채점 (선택)

'내 기록' → '채점 방법 설정'에서 키를 넣으면, 제출한 뒤 답을 쓴 서술형과 계산 문제를 AI가 채점합니다. 요금은 키 주인에게 나옵니다. 키는 그 브라우저의 localStorage(`sciencestudy.ai`)에만 저장되며, 저장소나 코드에 넣지 않습니다. 기기를 쓰는 사람은 키를 찾아낼 수 있으므로, 이 앱만의 키를 만들고 월 한도를 정하는 것이 좋습니다.

18세 미만이 쓰는 앱이라 회사마다 조건을 확인했습니다 (2027-01-02).

| 회사 | 결과 | 근거 |
|---|---|---|
| Anthropic (Claude) | 조건부 허용 | [이용 정책](https://www.anthropic.com/legal/aup), [미성년자 대상 지침](https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors): 안전장치, AI임을 밝히기, 법 지키기. [상업용 약관](https://www.anthropic.com/legal/commercial-terms)에는 "소비자용이 아니다"라는 말이 있음 |
| OpenAI (ChatGPT) | 조건부 허용, 만 13세 이상만 | [18세 미만 API 지침](https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance): 만 13세 미만의 개인정보는 데이터 무보관 설정이 먼저 있어야 함 |
| Google (Gemini API) | 넣지 않음 | [추가 약관](https://ai.info/policies/google/gemini-api-additional-terms/2026-12-19): 18세 미만이 쓸 만한 앱에 쓰지 못함 |
| Mistral | 넣지 않음 | 부모 동의가 있으면 되지만, 브라우저에서 바로 부를 수 없다고 [알려져 있음](https://apistatuscheck.com/blog/mistral-api-cors-error) |

## 앱으로 설치

- 안드로이드 Chrome, 컴퓨터 Chrome·Edge: 홈 화면의 "📲 앱으로 설치하기" 단추, 또는 브라우저 메뉴의 설치
- 아이폰: Safari의 공유 단추 → 홈 화면에 추가 (기록은 Safari와 따로 저장됨)

한 번 열면 모든 파일이 기기에 저장되어 인터넷 없이도 열립니다.

## 파일

- `js/content/*.js` 단원 글과 문제. 쓰는 형식은 `js/parse.js` 맨 위에 있습니다.
- `js/gens.js` 숫자가 바뀌는 계산 문제
- `js/gens-why.js` 계산 문제 해설에 붙이는 까닭
- `js/content/first*.js` 주제마다 먼저 알아 둘 말과 기호, `js/first.js` 그 풀이를 읽고 예제에 붙이는 코드
- `js/content/prove*.js` 주제마다 '개념 더 깊이'와 '수식 풀이', `js/prove.js` 읽는 코드와 쓰는 형식, 유도 그림
- `js/content/mind*.js` 개념과 예제의 마인드맵 요약 글, `js/mind.js` 읽는 코드와 쓰는 형식, 가지 그리기
- `js/content/step*.js` 작은 질문 글, `js/steps.js` 읽는 코드와 쓰는 형식
- `js/content/ref-*.js` 자료실 글, `js/content/ptable.js` 원소 118개, `js/ref.js` 읽는 코드와 쓰는 형식
- `js/content/talk*.js` 선생님 음성 설명 대본, `js/talk.js` 칠판과 재생기
- `js/content/apply*.js` 응용 카드와 그 음성 대본, `js/content/essay*.js` 단원마다 새 서술형 10문제, `js/apply.js` 읽는 코드와 쓰는 형식
- `js/content/deep*.js` 심화 카드와 그 음성 대본, 중간·기말고사에만 나오는 심화 문제 (단원마다 3~6문제)
- `js/content/hard*.js` 단원 시험과 중간·기말고사에 나오는 응용·심화 객관식 (단원마다 6문제)
- `js/content/story7-8.js`부터 `story12p.js`까지 주제마다 역사 이야기 (이야기 · 달라진 점 · 의미), `js/story.js` 읽는 코드와 쓰는 형식
- `js/content/storypic.js` 역사 이야기에 넣는 그림의 설명과 출처, `img/story/` 그 그림. 퍼블릭 도메인이나 CC 그림만 넣고 만든 사람 · 라이선스 · 원본 주소를 꼭 적습니다. 그림은 한 번 본 뒤부터 인터넷 없이도 보입니다.
- `js/content/pic*.js` 만화, 예제 그림
- `js/content/test*.js` 그림 시험 문제와 채점 기준, `js/paper.js` 시험지 만들기
- `js/content/write*.js` 성취 평가표에 맞춘 서술형 (탐구 설계·의사소통·적용)
- `js/content/model*.js` 그 서술형의 수준 4 모범 답안
- `js/content/write2-*.js` 중간고사 단원에 더 쓴 서술형 (채점 기준과 모범 답안을 함께 적음)
- `js/content/formula.js` 시험지 공식표 (계산 문제를 넣으면 필요한 공식도 여기에)
- `js/pics3.js` 시험 그림(그래프, 표, 번호 붙은 그림), `js/pics.js` 개념 그림, `js/pics2.js` 풀이 그림, `js/people.js` 장면 속 사람(이모지 자리), 학생 동물과 너구리 선생님은 `js/art.js`, `js/places.js` 웹툰 배경, `js/comic.js` 4칸 만화의 인물·소품 배치와 명암(따로 그린 장면은 `SETS`), `js/draw.js` 장면을 글로 적어 그리는 도구와 풀이 그림의 작은 장면, `js/content/draw*.js` 주제마다 4칸 만화 장면, `js/content/ask*.js` 예제마다 문제 그림, `js/scene.js` 예제와 역사 장면
- `js/grade.js` 서술형·계산 답안의 1차 채점. 기준마다 낱말, 숫자, 단위, 방향을 찾아 찾음·확인 필요·못 찾음으로 판정. 비슷한말은 이 파일 앞쪽 표에 보탬
- `js/askai.js` 서술형·계산 문제를 AI(Gemini)에게 물을 때 복사하는 글과 그림. 앱이 직접 보내지 않고 학생이 붙여넣음
- `js/aimark.js` 부모의 API 키로 앱 안에서 채점 받기 (Claude, OpenAI). 회사를 더하면 `index.html`의 `connect-src`도 고칩니다
- `js/app.js` 화면
- `manifest.webmanifest` 앱 이름과 아이콘, `sw.js` 오프라인 저장, `js/install.js` 설치 단추, `js/update.js` 새 버전으로 바꾸기
- `tests/test.mjs` 검사: `node tests/test.mjs`

새 버전을 낼 때는 `js/version.js`와 `CHANGELOG.md`의 숫자를 함께 올립니다. 숫자를 올리지 않으면 이미 연 기기에는 바뀐 내용이 가지 않습니다.

## 교육과정 근거

단원 이름과 범위는 온타리오 교육부 문서를 따랐습니다. 설명과 문제는 새로 쓴 것이며, 교육부나 OCDSB의 공식 자료가 아닙니다.

- Grade 7·8, SNC1W: https://www.dcp.edu.gov.on.ca
- Grade 10: https://www.edu.gov.on.ca/eng/curriculum/secondary/science910_2008.pdf
- Grade 11·12: https://www.edu.gov.on.ca/eng/curriculum/secondary/2009science11_12.pdf

AI에게 채점을 부탁하는 글(`js/askai.js`)의 영역과 수준은 아래 자료를 따랐습니다.

- 온타리오 과학 성취 평가표: 위의 Grade 11·12 문서
- OCDSB 수준별 점수 구간 (9~12학년 학부모 안내서, 2014): https://lisgarci.ocdsb.ca/download/461268
- OCDSB 평가 절차 PR.584.CUR (2016): https://southcarletonhs.ocdsb.ca/download/461988
