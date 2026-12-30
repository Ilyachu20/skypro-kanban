import { Link } from "react-router-dom";
import { Screen, Panel } from "./Page.styled";
import { Button } from "../components/Button/Button.styled";

export default function NotFoundPage() {
  return (
    <Screen>
      <Panel>
        <h1>404</h1>
        <p>Страница не найдена</p>
        <Button as={Link} to="/">
          На главную
        </Button>
      </Panel>
    </Screen>
  );
}
