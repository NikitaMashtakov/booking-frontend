import { type FC } from "react";
import styles from "./NightsCounter.module.css";

type NightsCounterProps = {
  title: string;
};

export const NightsCounter: FC<NightsCounterProps> = ({ title }) => {
  return <div>{title}</div>;
};
