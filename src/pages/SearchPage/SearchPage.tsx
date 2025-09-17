import { type FC } from "react";
import styles from "./SearchPage.module.css";

type SearchPageProps = {
  title: string;
};

export const SearchPage: FC<SearchPageProps> = ({ title }) => {
  return <div>{title}</div>;
};
