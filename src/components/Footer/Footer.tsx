import { type FC } from "react";
import styles from "./Footer.module.css";

type FooterProps = {
  title: string;
};

export const Footer: FC<FooterProps> = ({ title }) => {
  return <footer className={styles.footer}>{title}</footer>;
};
