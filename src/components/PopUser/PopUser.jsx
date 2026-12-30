import { Link } from "react-router-dom";
import * as S from "./PopUser.styled";

function PopUser({ user }) {
  return (
    <S.Panel id="user-set-target">
      <S.Name>{user.name}</S.Name>
      <S.Email>{user.email === "demo" ? "Демоаккаунт" : user.email}</S.Email>
      <S.Theme>
        Темная тема
        <S.Toggle type="checkbox" name="checkbox" />
      </S.Theme>
      <S.Exit as={Link} to="/exit">
        Выйти
      </S.Exit>
    </S.Panel>
  );
}

export default PopUser;
