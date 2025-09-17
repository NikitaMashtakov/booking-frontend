import { type FC } from "react";
import styles from "./PropertyCard.module.css";

type PropertyCardProps = {
  title: string;
};

export const PropertyCard: FC<PropertyCardProps> = ({ title }) => {
  return <div>{title}</div>;
};
