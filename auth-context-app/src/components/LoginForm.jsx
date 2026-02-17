import { useState } from "react";
import { useIsLoggedIn } from "../context/IsLoggedIn";
import FormGroup from "./FormGroup";
import Button from "./Button";

function LoginForm() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [isUserNameInvalid, setIsUserNameInvalid] = useState(true);
  const [isPasswordInvalid, setIsPasswordInvalid] = useState(true);
  const { loginData, onSubmitHandler } = useIsLoggedIn();

  function handleUserNameChange(e) {
    setIsUserNameInvalid(true);
    setUserName(e.target.value);
  }

  function handlePasswordChange(e) {
    setIsPasswordInvalid(true);
    setPassword(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (userName !== loginData.userName) {
      setIsUserNameInvalid(false);
    }
    if (password !== loginData.password) {
      setIsPasswordInvalid(false);
    }
    if (userName === loginData.userName && password === loginData.password) {
      setIsUserNameInvalid(true);
      setIsPasswordInvalid(true);

      const data = {
        userName,
        email: loginData.email,
        password,
      };
      localStorage.setItem("loginData", JSON.stringify(data));
      onSubmitHandler(data);
    }
  }
  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <FormGroup
        label="Username"
        type="text"
        value={userName}
        onChange={handleUserNameChange}
        id="userName"
        placeholder="Enter your username"
        isValid={isUserNameInvalid}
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

      <Button type="submit" className="submit-btn" label="Login" />
    </form>
  );
}

export default LoginForm;
