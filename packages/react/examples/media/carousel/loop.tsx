import { Carousel } from "@pisagor/react";
import { numberedSlides } from "./helpers";

export function Loop() {
  return <Carousel autoPlay loop slides={numberedSlides(4)} />;
}
