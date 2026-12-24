**확인 방법**: 저장소를 받아 `npm install && npm run dev` 실행 후 `http://localhost:4321/react-quest/stage/05/` 접속 (배포 사이트의 STAGE 05 → 실행 탭에서도 확인 가능)

`Header.jsx`
```jsx
function Header({ teamName }) {
  return (
    <header>
      <h1>{teamName}</h1>
      <p>React Quest 학습 홈</p>
    </header>
  );
}

export default Header;
```

`TodayGoal.jsx`
```jsx
function TodayGoal({ goal }) {
  return (
    <section>
      <h2>오늘의 학습 목표</h2>
      <p>{goal}</p>
    </section>
  );
}

export default TodayGoal;
```

`App.jsx`
```jsx
import Header from "./Header.jsx";
import TodayGoal from "./TodayGoal.jsx";
import "./App.css";

function App() {
  return (
    <main className="learning-home">
      <Header teamName="예시 팀 A" />
      <TodayGoal goal="React 컴포넌트를 나누고 props로 데이터를 전달해 보기" />
    </main>
  );
}

export default App;
```

**설명**: 팀 이름은 `Header`, 오늘의 목표는 `TodayGoal`로 컴포넌트를 나누고, 값은 props(`teamName`, `goal`)로 App에서 내려줘서 화면 구성과 데이터를 분리했어요. Vite 기본 템플릿 화면(로고·카운터)은 지우고 학습 홈으로 교체했어요.
