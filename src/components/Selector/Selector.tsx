import { type FC } from "react";
import styles from "./Selector.module.css";

type SelectorProps = {
  title: string;
};

export const Selector: FC<SelectorProps> = ({ title }) => {
  return <div>{title}</div>;
};
