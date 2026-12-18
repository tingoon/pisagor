<script lang="ts" setup>
import { PhInfo } from "@phosphor-icons/vue";
import { Button, DataList, Popover } from "@pisagor/vue";

const data = [
  {
    info: "Total new user signups this month",
    label: "New users",
    value: "234",
  },
  { info: "Revenue from product sales", label: "Sales", value: "£12,340" },
  {
    info: "Total revenue in the last quarter",
    label: "Revenue",
    value: "3,450",
  },
];
</script>

<template>
  <div class="bg-card w-96 rounded-xl border p-4">
    <DataList.Root>
      <DataList.Item
        v-for="item in data"
        :key="item.label"
        :class-names="{ itemLabel: 'inline-flex items-center gap-1.5' }"
        :value="item.value"
      >
        {{ item.label }}
        <Popover.Root :modal="false" :positioning="{ placement: 'top' }">
          <Popover.Trigger as-child>
            <Button
              size="icon-sm"
              variant="ghost"
              :aria-label="`Info about ${item.label}`"
            >
              <PhInfo />
            </Button>
          </Popover.Trigger>
          <Teleport to="body">
            <Popover.Positioner>
              <Popover.Content class="w-max text-sm">
                {{ item.info }}
              </Popover.Content>
            </Popover.Positioner>
          </Teleport>
        </Popover.Root>
      </DataList.Item>
    </DataList.Root>
  </div>
</template>
