import Addon from "./input-group-addon.svelte";
import Button from "./input-group-button.svelte";
import Input from "./input-group-input.svelte";
import Root from "./input-group-root.svelte";
import Text from "./input-group-text.svelte";
import Textarea from "./input-group-textarea.svelte";

export const InputGroup = Object.assign(Root, {
  Addon,
  Button,
  Input,
  Text,
  Textarea,
});
