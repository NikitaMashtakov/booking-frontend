import { type FC } from "react";
import styles from "./BookingPage.module.css";

type BookingPageProps = {
  title: string;
};

export const BookingPage: FC<BookingPageProps> = ({ title }) => {
  return <div>{title}</div>;
};
