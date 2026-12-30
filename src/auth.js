import { hash, compare, truncates } from "bcryptjs";

// Учебные аккаунты существуют только в этом браузере.
export async function authenticate({ name, email, password }, register) {
  email = email.trim().toLowerCase();
  const key = "kanban.account." + email;
  const account = JSON.parse(localStorage.getItem(key));
  if (!password.trim() || (register && !name.trim())) {
    throw new Error("Заполните все поля");
  }
  if (truncates(password)) throw new Error("Слишком длинный пароль");
  if (register) {
    if (account) throw new Error("Этот адрес уже зарегистрирован");
    const profile = { name: name.trim(), email };
    localStorage.setItem(
      key,
      JSON.stringify({ profile, hash: await hash(password, 10) }),
    );
    return profile;
  }
  if (!account || !(await compare(password, account.hash))) {
    throw new Error("Неверная почта или пароль");
  }
  return account.profile;
}
