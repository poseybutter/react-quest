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
