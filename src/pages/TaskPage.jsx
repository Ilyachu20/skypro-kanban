import { useParams, useNavigate, useOutletContext } from "react-router-dom";
import PopBrowse from "../components/PopBrowse/PopBrowse";
import NotFoundPage from "./NotFoundPage";

export default function TaskPage({ editing = false }) {
  const { cards, saveCards } = useOutletContext();
  const { id } = useParams();
  const navigate = useNavigate();
  const task = cards.find((card) => String(card.id) === id);
  if (!task) return <NotFoundPage />;

  function update(changes) {
    saveCards(
      cards.map((card) =>
        card.id === task.id ? { ...task, ...changes } : card,
      ),
    );
    navigate("/card/" + id, { replace: true });
  }

  function remove() {
    if (!window.confirm("Удалить задачу?")) return;
    saveCards(cards.filter((card) => card.id !== task.id));
    navigate("/", { replace: true });
  }

  return (
    <PopBrowse
      key={id + String(editing)}
      task={task}
      editing={editing}
      onSave={update}
      onDelete={remove}
    />
  );
}
