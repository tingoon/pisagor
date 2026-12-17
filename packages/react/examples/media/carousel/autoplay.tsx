import { Carousel } from "@pisagor/react";
import { numberedSlides } from "./helpers";

export function Autoplay() {
  return <Carousel autoPlay loop slides={numberedSlides(8)} />;
}
