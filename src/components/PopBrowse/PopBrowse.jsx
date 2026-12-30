import { useState } from "react";
import { Link } from "react-router-dom";
import { categories, statuses } from "../../tasks";
import Calendar from "../Calendar/Calendar";
import { Button, OutlineButton } from "../Button/Button.styled";
import { Modal, Actions } from "../Task.styled";

export default function PopBrowse({ task, editing, onSave, onDelete }) {
  const [status, setStatus] = useState(task.status);
  const [date, setDate] = useState(task.date === "Без срока" ? "" : task.date);
  const path = "/card/" + task.id;
  function submit(event) {
    event.preventDefault();
    if (!editing) return;
    const data = new FormData(event.currentTarget);
    onSave({
      title: data.get("title").trim(),
      description: data.get("description"),
      status,
      date: date || "Без срока",
    });
  }
  return (
    <Modal
      role="dialog"
      aria-modal="true"
      aria-label={editing ? "Редактирование задачи" : "Просмотр задачи"}
      className="pop-browse"
    >
      <div className="pop-browse__container">
        <div className="pop-browse__block">
          <form className="pop-browse__content" onSubmit={submit}>
            <div className="pop-browse__top-block">
              {editing ? (
                <input
                  className="form-new__input"
                  name="title"
                  aria-label="Название задачи"
                  required
                  pattern={".*\\S.*"}
                  maxLength={70}
                  defaultValue={task.title}
                />
              ) : (
                <h3 className="pop-browse__ttl">{task.title}</h3>
              )}
              <span className={`categories__theme ${categories[task.topic]}`}>
                {task.topic}
              </span>
            </div>
            <div className="status">
              <p className="status__p subttl">Статус</p>
              <div className="status__themes">
                {editing ? (
                  statuses.map((item) => (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={item === status}
                      onClick={() => setStatus(item)}
                      className={`status__theme ${item === status ? "_gray" : ""}`}
                    >
                      {item}
                    </button>
                  ))
                ) : (
                  <span className="status__theme _gray">{task.status}</span>
                )}
              </div>
            </div>
            <div className="pop-browse__wrap">
              <label className="pop-browse__form subttl">
                Описание задачи
                <textarea
                  name="description"
                  className="form-browse__area"
                  readOnly={!editing}
                  defaultValue={task.description}
                  placeholder="Введите описание задачи..."
                />
              </label>
              <Calendar
                date={editing ? date : task.date}
                onChange={editing ? setDate : undefined}
              />
            </div>
            <Actions>
              {editing ? (
                <>
                  <Button as="button" type="submit">
                    Сохранить
                  </Button>
                  <OutlineButton as={Link} to={path} replace>
                    Отменить
                  </OutlineButton>
                </>
              ) : (
                <OutlineButton as={Link} to={path + "/edit"}>
                  Редактировать задачу
                </OutlineButton>
              )}
              <OutlineButton as="button" type="button" onClick={onDelete}>
                Удалить задачу
              </OutlineButton>
              <Button as={Link} to="/" replace>
                Закрыть
              </Button>
            </Actions>
          </form>
        </div>
      </div>
    </Modal>
  );
}
