import { type FC } from "react";
import styles from "./Filters.module.css";

type FiltersProps = {
  title: string;
};

export const Filters: FC<FiltersProps> = ({ title }) => {
  return <div>{title}</div>;
};
