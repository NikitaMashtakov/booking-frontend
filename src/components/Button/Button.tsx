import { type FC } from "react";
import styles from "./Button.module.css";

type ButtonProps = {
  title: string;
};

export const Button: FC<ButtonProps> = ({ title }) => {
  return <button className={styles.button}>{title}</button>;
};
