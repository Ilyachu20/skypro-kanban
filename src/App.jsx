import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { GlobalStyle } from "./App.styled";
import AppRoutes from "./AppRoutes";
import "./TaskPopups.css";

function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(sessionStorage.getItem("kanban.user")),
  );

  function login(profile) {
    sessionStorage.setItem("kanban.user", JSON.stringify(profile));
    setUser(profile);
  }

  function logout() {
    sessionStorage.removeItem("kanban.user");
    setUser(null);
  }

  return (
    <BrowserRouter>
      <GlobalStyle />
      <AppRoutes user={user} onLogin={login} onLogout={logout} />
    </BrowserRouter>
  );
}

export default App;
