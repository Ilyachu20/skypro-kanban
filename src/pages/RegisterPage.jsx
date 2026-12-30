import AuthForm from "../components/AuthForm/AuthForm";

export default function RegisterPage({ onLogin }) {
  return <AuthForm register onLogin={onLogin} />;
}
