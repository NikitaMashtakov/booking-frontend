import { type FC } from "react";
import styles from "./GuestsCounter.module.css";

type GuestsCounterProps = {
  title: string;
};

export const GuestsCounter: FC<GuestsCounterProps> = ({ title }) => {
  return <div>{title}</div>;
};
