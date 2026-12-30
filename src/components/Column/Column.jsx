import * as S from "./Column.styled";

function Column({ title, children }) {
  return (
    <S.Column>
      <S.Title>{title}</S.Title>
      <S.Cards>{children}</S.Cards>
    </S.Column>
  );
}

export default Column;
