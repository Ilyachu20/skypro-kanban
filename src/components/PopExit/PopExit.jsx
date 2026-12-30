import { Link } from "react-router-dom";
import { Button, OutlineButton } from "../Button/Button.styled";
import * as S from "./PopExit.styled";

function PopExit({ onConfirm }) {
  return (
    <S.Overlay id="popExit">
      <S.Container>
        <S.Dialog role="dialog" aria-modal="true" aria-label="Выход">
          <S.Title>Выйти из аккаунта?</S.Title>
          <S.Actions>
            <Button id="exitYes" as="button" type="button" onClick={onConfirm}>
              Да, выйти
            </Button>
            <OutlineButton id="exitNo" as={Link} to="/" replace>
              Нет, остаться
            </OutlineButton>
          </S.Actions>
        </S.Dialog>
      </S.Container>
    </S.Overlay>
  );
}

export default PopExit;
