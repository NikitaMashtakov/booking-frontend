import { type FC } from "react";
import styles from "./Calendar.module.css";

type CalendarProps = {
  title: string;
};

export const Calendar: FC<CalendarProps> = ({ title }) => {
  return <div>{title}</div>;
};
