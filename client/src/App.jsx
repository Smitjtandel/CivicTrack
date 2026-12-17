
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ReportComplaint from "./pages/ReportComplaint";
import TrackComplaint from "./pages/TrackComplaint";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<MainLayout><Home /></MainLayout>}
        />

        <Route
          path="/login"
          element={<MainLayout><Login /></MainLayout>}
        />

        <Route
          path="/register"
          element={<MainLayout><Register /></MainLayout>}
        />

        <Route
          path="/report-complaint"
          element={<MainLayout><ReportComplaint /></MainLayout>}
        />

        <Route
          path="/track-complaint"
          element={<MainLayout><TrackComplaint /></MainLayout>}
        />

        {/* Citizen routes */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/dashboard"
            element={<MainLayout><UserDashboard /></MainLayout>}
          />
        </Route>

        {/* Admin-only route */}
        <Route element={<ProtectedRoute allowedRole="admin" />}>
          <Route
            path="/admin-dashboard"
            element={<MainLayout><AdminDashboard /></MainLayout>}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

