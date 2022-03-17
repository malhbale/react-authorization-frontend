import React, { useState } from "react";
import styles from "./css/Pages.module.css";
import { useDispatch, useSelector } from "react-redux";
import { createUser } from "../../redux/features/application";
import { Link } from "react-router-dom";

const SignupPage = () => {
  const dispatch = useDispatch();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const signinUp = useSelector((state) => state.application.signinUp);
  const error = useSelector((state) => state.application.error);

  const handleChangeLogin = (e) => {
    setLogin(e.target.value);
  };

  const handleChangePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e) => {
    dispatch(createUser(login, password));
  };

  return (
    <div className={styles.formSignUp}>
      {error}
      <div className={styles.title}>
        <h1>Регистрация</h1>
      </div>

      <div>
        <input
          type="text"
          placeholder="придумайте логин"
          value={login}
          onChange={handleChangeLogin}
        />
      </div>

      <div>
        <input
          type="password"
          placeholder="придумайте пароль"
          value={password}
          onChange={handleChangePassword}
        />
      </div>

      <button onClick={handleSubmit} disabled={signinUp}>
        Зарегистрироваться
      </button>

      <h5>Вы уже зарегистрированы?</h5>

      <button>
        <Link rel="stylesheet" to="/signin">Войти</Link>
      </button>
    </div>
  );
};

export default SignupPage;
