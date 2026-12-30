import { Link } from "react-router-dom";
import { useState } from "react";
import { categories } from "../../tasks";
import Calendar from "../Calendar/Calendar";
import { Modal } from "../Task.styled";

function PopNewCard({ onCreate }) {
  const [date, setDate] = useState("");
  const [topic, setTopic] = useState("Web Design");
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onCreate({
      title: data.get("name").trim(),
      description: data.get("text"),
      topic,
      date: date || "Без срока",
    });
  }

  return (
    <Modal
      role="dialog"
      aria-modal="true"
      aria-label="Создание задачи"
      className="pop-new-card"
      id="popNewCard"
    >
      <div className="pop-new-card__container">
        <div className="pop-new-card__block">
          <div className="pop-new-card__content">
            <h3 className="pop-new-card__ttl">Создание задачи</h3>
            <Link to="/" aria-label="Закрыть" className="pop-new-card__close">
              &#10006;
            </Link>
            <div className="pop-new-card__wrap">
              <form
                className="pop-new-card__form form-new"
                id="formNewCard"
                onSubmit={submit}
              >
                <div className="form-new__block">
                  <label htmlFor="formTitle" className="subttl">
                    Название задачи
                  </label>
                  <input
                    className="form-new__input"
                    type="text"
                    name="name"
                    id="formTitle"
                    placeholder="Введите название задачи..."
                    autoFocus
                    required
                    pattern={".*\\S.*"}
                    maxLength={70}
                  />
                </div>
                <div className="form-new__block">
                  <label htmlFor="textArea" className="subttl">
                    Описание задачи
                  </label>
                  <textarea
                    className="form-new__area"
                    name="text"
                    id="textArea"
                    placeholder="Введите описание задачи..."
                  ></textarea>
                </div>
              </form>
              <Calendar date={date} onChange={setDate} />
            </div>
            <div className="pop-new-card__categories categories">
              <p className="categories__p subttl">Категория</p>
              <div className="categories__themes">
                {Object.entries(categories).map(([name, color]) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={name === topic}
                    onClick={() => setTopic(name)}
                    className={`categories__theme ${color} ${name === topic ? "_active-category" : ""}`}
                  >
                    <span>{name}</span>
                  </button>
                ))}
              </div>
            </div>
            <button
              className="form-new__create _hover01"
              id="btnCreate"
              type="submit"
              form="formNewCard"
            >
              Создать задачу
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default PopNewCard;
