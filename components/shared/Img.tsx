import { getImageProps, type ImageProps } from "next/image";

/** The same optimised image as next/image, but without its browser code. */
export default function Img(props: ImageProps) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...getImageProps(props).props} alt={props.alt} />;
}
