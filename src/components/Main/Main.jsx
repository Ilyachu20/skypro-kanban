import { useEffect, useState } from "react";
import { cardList } from "../../../data";
import Column from "../Column/Column";
import Card from "../Card/Card";

const statuses = [
  "Без статуса",
  "Нужно сделать",
  "В работе",
  "Тестирование",
  "Готово",
];

function Main() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="main">
      <div className="container">
        {isLoading ? (
          <p className="main__loading" role="status">Данные загружаются</p>
        ) : (
          <div className="main__block">
            <div className="main__content">
              {statuses.map((status) => (
                <Column key={status} title={status}>
                  {cardList
                    .filter((card) => card.status === status)
                    .map((card) => (
                      <Card
                        key={card.id}
                        topic={card.topic}
                        title={card.title}
                        date={card.date}
                      />
                    ))}
                </Column>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Main;
