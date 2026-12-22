import "./App.css";
import Greeting from "./Greeting"; // 1. นำ Greeting เข้ามา

function App() {
  return <Greeting name="Nam" age={20} />; // 2. สั่งให้แสดงผล
}

export default App;
