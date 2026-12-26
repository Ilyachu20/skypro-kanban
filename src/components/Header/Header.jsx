import * as S from "./Header.styled";
import { Container } from "../../App.styled";
import { useState } from "react";
import PopUser from "../PopUser/PopUser";

function Header() {
  const [isUserOpen, setIsUserOpen] = useState(false);

  return (
    <S.Header>
      <Container>
        <S.Block>
          <S.Logo>
            <a href="" target="_self">
              <img src="/images/logo.png" alt="logo" />
            </a>
          </S.Logo>
          <S.Logo $dark>
            <a href="" target="_self">
              <img src="/images/logo_dark.png" alt="logo" />
            </a>
          </S.Logo>
          <S.Nav>
            <S.NewTask id="btnMainNew" href="#popNewCard">
              Создать новую задачу
            </S.NewTask>
            <S.User
              type="button"
              aria-expanded={isUserOpen}
              onClick={() => setIsUserOpen((open) => !open)}
            >
              Ivan Ivanov
            </S.User>
            {isUserOpen && <PopUser />}
          </S.Nav>
        </S.Block>
      </Container>
    </S.Header>
  );
}

export default Header;
