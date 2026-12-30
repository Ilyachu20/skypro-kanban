import { Link } from "react-router-dom";
import * as S from "./Header.styled";
import { Container } from "../../App.styled";
import { useState } from "react";
import PopUser from "../PopUser/PopUser";

function Header({ user }) {
  const [isUserOpen, setIsUserOpen] = useState(false);

  return (
    <S.Header>
      <Container>
        <S.Block>
          <S.Logo>
            <Link to="/">
              <img src="/images/logo.png" alt="logo" />
            </Link>
          </S.Logo>
          <S.Logo $dark>
            <Link to="/">
              <img src="/images/logo_dark.png" alt="logo" />
            </Link>
          </S.Logo>
          <S.Nav>
            <S.NewTask id="btnMainNew" as={Link} to="/new-card">
              Создать новую задачу
            </S.NewTask>
            <S.User
              type="button"
              aria-expanded={isUserOpen}
              onClick={() => setIsUserOpen((open) => !open)}
            >
              {user.name}
            </S.User>
            {isUserOpen && <PopUser user={user} />}
          </S.Nav>
        </S.Block>
      </Container>
    </S.Header>
  );
}

export default Header;
