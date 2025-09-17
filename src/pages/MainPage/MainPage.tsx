import { type FC } from "react";
import styles from "./MainPage.module.css";

type MainPageProps = {
  title: string;
};

export const MainPage: FC<MainPageProps> = ({ title }) => {
  return <div>{title}</div>;
};
