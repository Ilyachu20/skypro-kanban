import * as S from "./PopUser.styled";

function PopUser() {
  return (
    <S.Panel id="user-set-target">
      <S.Name>Ivan Ivanov</S.Name>
      <S.Email>ivan.ivanov@gmail.com</S.Email>
      <S.Theme>
        Темная тема
        <S.Toggle type="checkbox" name="checkbox" />
      </S.Theme>
      <S.Exit href="#popExit">Выйти</S.Exit>
    </S.Panel>
  );
}

export default PopUser;
