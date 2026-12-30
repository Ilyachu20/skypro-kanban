import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import MainPage from "./pages/MainPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NewTaskPage from "./pages/NewTaskPage";
import TaskPage from "./pages/TaskPage";
import ExitPage from "./pages/ExitPage";
import NotFoundPage from "./pages/NotFoundPage";

function ProtectedRoute({ user }) {
  const { pathname } = useLocation();
  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: pathname }} />
  );
}

export default function AppRoutes({ user, onLogin, onLogout }) {
  const { state } = useLocation();
  const destination = state?.from ?? "/";
  const redirect = <Navigate to={destination} replace />;
  return (
    <Routes>
      <Route
        path="/login"
        element={user ? redirect : <LoginPage onLogin={onLogin} />}
      />
      <Route
        path="/register"
        element={user ? redirect : <RegisterPage onLogin={onLogin} />}
      />
      <Route element={<ProtectedRoute user={user} />}>
        <Route path="/" element={<MainPage user={user} />}>
          <Route path="new-card" element={<NewTaskPage />} />
          <Route path="card/:id" element={<TaskPage />} />
          <Route path="card/:id/edit" element={<TaskPage editing />} />
          <Route path="exit" element={<ExitPage onLogout={onLogout} />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
