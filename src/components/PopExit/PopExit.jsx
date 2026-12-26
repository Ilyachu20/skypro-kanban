import { Button, OutlineButton } from "../Button/Button.styled";
import * as S from "./PopExit.styled";

function PopExit() {
  return (
    <S.Overlay id="popExit">
      <S.Container>
        <S.Dialog>
          <S.Title>Выйти из аккаунта?</S.Title>
          <S.Actions>
            <Button id="exitYes" href="modal/signin.html">Да, выйти</Button>
            <OutlineButton id="exitNo" href="main.html">Нет, остаться</OutlineButton>
          </S.Actions>
        </S.Dialog>
      </S.Container>
    </S.Overlay>
  );
}

export default PopExit;
