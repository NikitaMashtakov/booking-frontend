import { type FC } from "react";
import styles from "./SearchBar.module.css";

type SearchBarProps = {
  title: string;
};

export const SearchBar: FC<SearchBarProps> = ({ title }) => {
  return <div>{title}</div>;
};
