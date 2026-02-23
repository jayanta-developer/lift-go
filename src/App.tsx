import { Routes, Route } from "react-router-dom";
import "./App.css";

//pages
import MainPage from "./Page/MainPage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainPage />} />
      </Routes>
    </>
  );
}
  
export default App;