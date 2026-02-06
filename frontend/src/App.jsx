import { Route, Routes } from "react-router-dom";
import Clients from "./layouts/Clients";
import SignIn from "./admin/pages/Auth/SignIn";
import AdminLayout from "./layouts/AdminLayout";
import SignUp from "./admin/pages/Auth/SignUp";
import Dashboard from "./admin/pages/dashboard/Dashboard";
import About from "./admin/pages/About/About";
import HeroManagement from "./admin/pages/Hero/HeroManagement";
import AddProject from "./admin/pages/Projects/AddProject";
import AboutManagement from "./admin/pages/About/About";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/auth/signin" element={<SignIn />} />
        <Route path="/auth/signup" element={<SignUp />} />
        <Route path="/" element={<Clients />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="about" element={<AboutManagement />} />
          <Route path="hero-management" element={<HeroManagement />} />
          <Route path="works/add-project" element={<AddProject />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
