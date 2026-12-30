import { useNavigate } from "react-router-dom";
import PopExit from "../components/PopExit/PopExit";

export default function ExitPage({ onLogout }) {
  const navigate = useNavigate();
  function exit() {
    onLogout();
    navigate("/login", { replace: true });
  }
  return <PopExit onConfirm={exit} />;
}
