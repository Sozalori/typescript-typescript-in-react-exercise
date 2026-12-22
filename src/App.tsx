import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UsersList from "./pages/UserList";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Home name="Aaron" />} />

        <Route path="/users" element={<UsersList />} />
      </Routes>
    </Router>
  );
}

export default App;