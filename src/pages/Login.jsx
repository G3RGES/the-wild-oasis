import styled from "styled-components";
import LoginForm from "./../features/authentication/LoginForm";
import Logo from "./../ui/Logo";
import Heading from "./../ui/Heading";
import { Link } from "react-router-dom";

const LoginLayout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: min(48rem, 92vw);
  align-content: center;
  justify-content: center;
  gap: 3.2rem;
  background-color: var(--color-grey-50);
`;

function Login() {
  return (
    <LoginLayout>
      <Logo />
      <Heading as="h4">Log in to your account </Heading>
      <LoginForm />
      <span>
        Demo login — email: gerges@example.com · password: 12345678
      </span>
      <span>
        Don&apos;t have an account? <Link to="/signup">Sign up</Link>
      </span>
    </LoginLayout>
  );
}

export default Login;
