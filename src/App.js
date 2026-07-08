import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Recruiter from "./pages/RecruitmentForm";
import JobPosting from "./pages/JobPosting";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/recruiter" element={<Recruiter />} />
        <Route path="/job-posting" element={<JobPosting />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
