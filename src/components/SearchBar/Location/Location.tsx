import { type FC } from "react";
import styles from "./Location.module.css";

type LocationProps = {
  title: string;
};

export const Location: FC<LocationProps> = ({ title }) => {
  return <div>{title}</div>;
};
