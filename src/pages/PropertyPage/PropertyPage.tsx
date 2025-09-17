import { type FC } from "react";
import styles from "./PropertyPage.module.css";

type PropertyPageProps = {
  title: string;
};

export const PropertyPage: FC<PropertyPageProps> = ({ title }) => {
  return <div>{title}</div>;
};
