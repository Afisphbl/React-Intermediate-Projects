import LoginForm from "../components/LoginForm";
import SignUpForm from "../components/SignUpForm";
import { useIsLoggedIn } from "../context/IsLoggedIn";

function Content() {
  const { isLoggedIn, isSignUp, loginData } = useIsLoggedIn();

  const user =
    loginData.userName.charAt(0).toUpperCase() + loginData.userName.slice(1);

  return (
    <main className="content">
      <section className="login-container">
        {!isSignUp && <Form label="Sign Up" form={<SignUpForm />} />}
        {!isLoggedIn && <Form label="Login" form={<LoginForm />} />}
        {isLoggedIn && isSignUp && <Dashboard user={user} />}
      </section>
    </main>
  );
}

function Form({ label, form }) {
  return (
    <>
      <h2>{label}</h2>
      {form}
    </>
  );
}

function Dashboard({ user }) {
  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <div className="user-info">
        <p>Welcome, {user}!</p>
        <p>
          This is a protected route. You can only see this if you are logged in.
        </p>
      </div>
    </div>
  );
}

export default Content;
