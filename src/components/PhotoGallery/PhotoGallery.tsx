import { type FC } from "react";
import styles from "./PhotoGallery.module.css";

type PhotoGalleryProps = {
  title: string;
};

export const PhotoGallery: FC<PhotoGalleryProps> = ({ title }) => {
  return <div>{title}</div>;
};
