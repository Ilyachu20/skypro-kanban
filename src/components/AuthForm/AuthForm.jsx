import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { authenticate } from "../../auth";
import { Screen, Panel } from "../../pages/Page.styled";
import * as S from "./AuthForm.styled";

export default function AuthForm({ register = false, onLogin }) {
  const { state } = useLocation();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    setError("");
    try {
      onLogin(await authenticate(fields, register));
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <Screen>
      <Panel>
        <h1>{register ? "Регистрация" : "Вход"}</h1>
        <S.Form onSubmit={submit}>
          {register && (
            <input
              name="name"
              placeholder="Имя"
              aria-label="Имя"
              autoComplete="name"
              maxLength={40}
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Эл. почта"
            aria-label="Эл. почта"
            autoComplete="username"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Пароль"
            aria-label="Пароль"
            autoComplete={register ? "new-password" : "current-password"}
            required
          />
          {error && <p role="alert">{error}</p>}
          <S.Submit as="button" disabled={pending}>
            {register ? "Зарегистрироваться" : "Войти"}
          </S.Submit>
          {!register && (
            <S.Demo
              type="button"
              disabled={pending}
              onClick={() => onLogin({ name: "Ivan Ivanov", email: "demo" })}
            >
              Демовход
            </S.Demo>
          )}
        </S.Form>
        <p>
          {register ? "Уже есть аккаунт?" : "Нужно зарегистрироваться?"}
          <br />
          <Link to={register ? "/login" : "/register"} state={state}>
            {register ? "Войдите здесь" : "Регистрируйтесь здесь"}
          </Link>
        </p>
      </Panel>
    </Screen>
  );
}
