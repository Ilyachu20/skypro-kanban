import { useNavigate, useOutletContext } from "react-router-dom";
import PopNewCard from "../components/PopNewCard/PopNewCard";

export default function NewTaskPage() {
  const { cards, saveCards } = useOutletContext();
  const navigate = useNavigate();
  function create(task) {
    const id = Math.max(0, ...cards.map((card) => card.id)) + 1;
    saveCards([...cards, { ...task, id, status: "Без статуса" }]);
    navigate("/", { replace: true });
  }
  return <PopNewCard onCreate={create} />;
}
