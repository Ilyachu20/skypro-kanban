import * as S from "./Main.styled";
import { Container } from "../../App.styled";
import { useEffect, useState } from "react";
import { statuses } from "../../tasks";
import Column from "../Column/Column";
import Card from "../Card/Card";

function Main({ cards }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <S.Main>
      <Container>
        {isLoading ? (
          <S.Loading role="status">Данные загружаются</S.Loading>
        ) : (
          <S.Block>
            <S.Content>
              {statuses.map((status) => (
                <Column key={status} title={status}>
                  {cards
                    .filter((card) => card.status === status)
                    .map((card) => (
                      <Card
                        key={card.id}
                        id={card.id}
                        topic={card.topic}
                        title={card.title}
                        date={card.date}
                      />
                    ))}
                </Column>
              ))}
            </S.Content>
          </S.Block>
        )}
      </Container>
    </S.Main>
  );
}

export default Main;
