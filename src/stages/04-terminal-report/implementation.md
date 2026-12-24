계산(progress.js)과 출력(main.js)을 파일로 나누고, 명령어 한 줄로 두 팀의 수강률을 출력하게 했어요.

- progress.js는 계산 함수를 export로 내보내고, main.js는 import로 불러와 출력만 해요.
- 02번의 수강률 계산 방식을 그대로 사용해요.
- package.json의 scripts에 "report": "node src/stages/04-terminal-report/main.js"를 등록했어요.

실행 방법: 저장소 루트에서 npm install 후 npm run report
