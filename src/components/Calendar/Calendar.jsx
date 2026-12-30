import { useState } from "react";
import * as S from "./Calendar.styled";

function parseDate(date) {
  if (!date || date === "Без срока") return new Date();
  const [day, month, year] = date.split(".").map(Number);
  return new Date(year < 100 ? 2000 + year : year, month - 1, day);
}

export default function Calendar({ date, onChange }) {
  const [month, setMonth] = useState(() => parseDate(date));
  const year = month.getFullYear();
  const index = month.getMonth();
  const offset = (new Date(year, index, 1).getDay() + 6) % 7;
  const days = new Date(year, index + 1, 0).getDate();
  const selected =
    date && date !== "Без срока" ? parseDate(date).getTime() : null;
  function shift(step) {
    setMonth(new Date(year, index + step, 1));
  }
  return (
    <S.Calendar className="calendar">
      <p className="calendar__ttl subttl">Даты</p>
      <div className="calendar__nav">
        <span className="calendar__month">
          {month.toLocaleDateString("ru-RU", {
            month: "long",
            year: "numeric",
          })}
        </span>
        {onChange && (
          <div className="nav__actions">
            <button
              type="button"
              onClick={() => shift(-1)}
              aria-label="Предыдущий месяц"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => shift(1)}
              aria-label="Следующий месяц"
            >
              ›
            </button>
          </div>
        )}
      </div>
      <S.Grid>
        {["пн", "вт", "ср", "чт", "пт", "сб", "вс"].map((day) => (
          <span key={day}>{day}</span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={"empty" + i} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const value = new Date(year, index, i + 1);
          const active = selected === value.getTime();
          return (
            <button
              key={i}
              type="button"
              disabled={!onChange}
              aria-pressed={active}
              onClick={() =>
                onChange(active ? "" : value.toLocaleDateString("ru-RU"))
              }
            >
              {i + 1}
            </button>
          );
        })}
      </S.Grid>
      <p className="calendar__p">
        {date ? (
          <>
            Срок исполнения: <span>{date}</span>
          </>
        ) : (
          "Выберите срок исполнения"
        )}
      </p>
    </S.Calendar>
  );
}
