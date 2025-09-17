import { type FC } from "react";
import styles from "./Header.module.css";
import { Button } from "../Button/Button";
import { Link } from "react-router";
import logo from "../../assets/logo.svg";
// type HeaderProps = {
//   title: string;
// };

export const Header: FC = () => {
  return (
    <header className={styles.header}>
      <Link to="/">
        <img src={logo} alt="logo" />
      </Link>
      <div className={styles.header__buttons}>
        <Button title="Станьте хозяином" />
        <Button title="Войти" />
        <Button title="Зарегистрироваться" />
      </div>
    </header>
  );
};
