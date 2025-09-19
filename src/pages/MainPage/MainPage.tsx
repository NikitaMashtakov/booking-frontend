import { type FC } from "react";
import styles from "./MainPage.module.css";
import { SearchBar } from "../../components/SearchBar/SearchBar";

type MainPageProps = {
  title?: string;
};

export const MainPage: FC<MainPageProps> = () => {
  return (
    <div className={styles.container}>
      <SearchBar />
    </div>
  );
};
