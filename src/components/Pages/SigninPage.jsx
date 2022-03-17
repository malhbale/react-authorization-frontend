import React, { useState } from "react";
import styles from "./css/Pages.module.css";
import { useDispatch, useSelector } from "react-redux";
import { doAuthorization } from "../../redux/features/application";
import { Link } from "react-router-dom";

const SigninPage = () => {
  const dispatch = useDispatch();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const signinIn = useSelector((state) => state.application.signinIn);
  const error = useSelector((state) => state.application.error);

  const handleChangeLogin = (e) => {
    setLogin(e.target.value);
  };

  const handleChangePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e) => {
    dispatch(doAuthorization(login, password));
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
          placeholder=" логин"
          value={login}
          onChange={handleChangeLogin}
        />
      </div>

      <div>
        <input
          type="password"
          placeholder=" пароль"
          value={password}
          onChange={handleChangePassword}
        />
      </div>

      <button onClick={handleSubmit} disabled={signinIn}>
        Войти
      </button>

      <h5>Вы еще не зарегистрированы?</h5>

      <button>
        <Link rel="stylesheet" to="/signup">
          Зарегистрироваться
        </Link>
      </button>
    </div>
  );
};

export default SigninPage;
