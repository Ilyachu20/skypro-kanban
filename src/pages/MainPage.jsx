import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Wrapper, Spacer } from "../App.styled";
import Header from "../components/Header/Header";
import Main from "../components/Main/Main";
import { cardList } from "../../data";

export default function MainPage({ user }) {
  const { pathname } = useLocation();
  const storageKey = "kanban.tasks." + user.email;
  const [cards, setCards] = useState(
    () => JSON.parse(localStorage.getItem(storageKey)) ?? cardList,
  );

  function saveCards(nextCards) {
    localStorage.setItem(storageKey, JSON.stringify(nextCards));
    setCards(nextCards);
  }

  return (
    <Wrapper>
      <div inert={pathname !== "/"}>
        <Header key={pathname} user={user} />
        <Main cards={cards} />
        <Spacer />
      </div>
      <Outlet context={{ cards, saveCards }} />
    </Wrapper>
  );
}
