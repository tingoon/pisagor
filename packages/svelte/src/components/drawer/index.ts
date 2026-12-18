import DrawerShorthand from "./drawer.svelte";
import Backdrop from "./drawer-backdrop.svelte";
import Body from "./drawer-body.svelte";
import CloseTrigger from "./drawer-close-trigger.svelte";
import Content from "./drawer-content.svelte";
import ContentInner from "./drawer-content-inner.svelte";
import Description from "./drawer-description.svelte";
import Footer from "./drawer-footer.svelte";
import Grabber from "./drawer-grabber.svelte";
import GrabberIndicator from "./drawer-grabber-indicator.svelte";
import Header from "./drawer-header.svelte";
import Positioner from "./drawer-positioner.svelte";
import Root from "./drawer-root.svelte";
import Title from "./drawer-title.svelte";
import Trigger from "./drawer-trigger.svelte";

export type {
  DrawerBackdropProps,
  DrawerCloseTriggerProps,
  DrawerContentProps,
  DrawerDescriptionProps,
  DrawerGrabberIndicatorProps,
  DrawerGrabberProps,
  DrawerPositionerProps,
  DrawerTitleProps,
  DrawerTriggerProps,
} from "@ark-ui/svelte";

export const Drawer = Object.assign(DrawerShorthand, {
  Backdrop,
  Body,
  CloseTrigger,
  Content,
  ContentInner,
  Description,
  Footer,
  Grabber,
  GrabberIndicator,
  Header,
  Positioner,
  Root,
  Title,
  Trigger,
});
