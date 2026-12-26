import * as S from "./App.styled";
import "./TaskPopups.css";
import PopExit from "./components/PopExit/PopExit";
import PopNewCard from "./components/PopNewCard/PopNewCard";
import PopBrowse from "./components/PopBrowse/PopBrowse";
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";

function App() {
  return (
    <S.Wrapper>
      <S.GlobalStyle />
      {/* pop-up start */}

      <PopExit />

      <PopNewCard />

      <PopBrowse />

      {/* pop-up end */}

      <Header />

      <Main />

      <S.Spacer />
    </S.Wrapper>
  );
}

export default App;
