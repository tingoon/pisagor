import { Portal } from "@ark-ui/react";
import { InfoIcon } from "@phosphor-icons/react";
import { Button, DataList, Popover } from "@pisagor/react";

export function InfoTip() {
  const data = [
    {
      info: "Total new user signups this month",
      itemLabel: "New users",
      value: "234",
    },
    {
      info: "Revenue from product sales",
      itemLabel: "Sales",
      value: "£12,340",
    },
    {
      info: "Total revenue in the last quarter",
      itemLabel: "Revenue",
      value: "3,450",
    },
  ];

  return (
    <DataList.Root>
      {data.map((item) => (
        <DataList.Item
          classNames={{ itemLabel: "inline-flex items-center gap-1.5" }}
          key={item.itemLabel}
          value={item.value}
        >
          {item.itemLabel}
          <Popover.Root modal={false} positioning={{ placement: "top" }}>
            <Popover.Trigger
              render={
                <Button
                  aria-label={`Info about ${item.itemLabel}`}
                  size="icon-sm"
                  variant="ghost"
                >
                  <InfoIcon />
                </Button>
              }
            />
            <Portal>
              <Popover.Positioner>
                <Popover.Content className="w-max text-sm">
                  {item.info}
                </Popover.Content>
              </Popover.Positioner>
            </Portal>
          </Popover.Root>
        </DataList.Item>
      ))}
    </DataList.Root>
  );
}
