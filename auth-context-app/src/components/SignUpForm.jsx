import { useState } from "react";
import { useIsLoggedIn } from "../context/IsLoggedIn";
import FormGroup from "./FormGroup";
import Button from "./Button";

function SignUpForm() {
  const [userName, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isUsernameInvalid, setIsUsernameInvalid] = useState(true);
  const [isEmailInvalid, setIsEmailInvalid] = useState(true);
  const [isPasswordInvalid, setIsPasswordInvalid] = useState(true);
  const { onSubmitHandler } = useIsLoggedIn();

  function handleUsernameChange(e) {
    setIsUsernameInvalid(true);
    setUsername(e.target.value);
  }

  function handleEmailChange(e) {
    setIsEmailInvalid(true);
    setEmail(e.target.value);
  }

  function handlePasswordChange(e) {
    setIsPasswordInvalid(true);
    setPassword(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    setIsPasswordInvalid(true);
    if (!userName) {
      setIsUsernameInvalid(false);
    }
    if (!email) {
      setIsEmailInvalid(false);
    }
    if (!password) {
      setIsPasswordInvalid(false);
    }
    if (userName && email && password) {
      setIsUsernameInvalid(true);
      setIsEmailInvalid(true);
      setIsPasswordInvalid(true);

      const data = {
        userName,
        email,
        password,
      };
      console.log(data);
      localStorage.setItem("loginData", JSON.stringify(data));
      onSubmitHandler(data);
    }
  }
  return (
    <form className="signup-form" onSubmit={handleSubmit}>
      <FormGroup
        label="Username"
        type="text"
        value={userName}
        onChange={handleUsernameChange}
        id="username"
        placeholder="Enter your username"
        isValid={isUsernameInvalid}
      />
      <FormGroup
        label="Email"
        type="email"
        value={email}
        onChange={handleEmailChange}
        id="email"
        placeholder="Enter your email"
        isValid={isEmailInvalid}
      />
      <FormGroup
        label="Password"
        type="password"
        value={password}
        onChange={handlePasswordChange}
        id="password"
        placeholder="Enter password"
        isValid={isPasswordInvalid}
      />
      <Button type="submit" className="submit-btn" label="Sign Up" />
    </form>
  );
}

export default SignUpForm;
