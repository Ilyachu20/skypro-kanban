import AuthForm from "../components/AuthForm/AuthForm";

export default function LoginPage({ onLogin }) {
  return <AuthForm onLogin={onLogin} />;
}
