import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Announcement, Badge } from "@pisagor/react";

export function WithLink() {
  return (
    <a className="block" href="/">
      <Announcement.Root>
        <Badge>Latest update</Badge>
        <Announcement.Title>
          New feature added
          <ArrowUpRightIcon aria-hidden />
        </Announcement.Title>
      </Announcement.Root>
    </a>
  );
}
