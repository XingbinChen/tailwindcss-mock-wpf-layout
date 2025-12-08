<script setup>
import { ref, computed } from "vue";
import ExplanationPanel from "../ExplanationPanel.vue";

const rows = ref(3);
const cols = ref(3);
const gap = ref(2);
const selectedItemClasses = ref("");

const rowClasses = {
  1: "grid-rows-1",
  2: "grid-rows-2",
  3: "grid-rows-3",
  4: "grid-rows-4",
  5: "grid-rows-5",
  6: "grid-rows-6",
};

const colClasses = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
};

const gapClasses = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  7: "gap-7",
  8: "gap-8",
  9: "gap-9",
  10: "gap-10",
};

const containerClasses = computed(() => {
  const rClass = rowClasses[rows.value] || "grid-rows-3";
  const cClass = colClasses[cols.value] || "grid-cols-3";
  const gClass = gapClasses[gap.value] || "gap-2";
  return `grid ${rClass} ${cClass} ${gClass} h-full w-full border border-gray-300 p-4 bg-gray-50`;
});

const items = computed(() => {
  return Array.from({ length: rows.value * cols.value }, (_, i) => ({
    id: i + 1,
    text: `Item ${i + 1}`,
    class:
      "bg-purple-500 text-white p-4 rounded shadow-sm border border-purple-600 flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-purple-300",
  }));
});

// Example of spanning
const showSpanning = ref(false);

const activeContainerClasses = computed(() => {
  if (showSpanning.value) {
    return "grid grid-cols-3 grid-rows-3 gap-4 h-full w-full border border-gray-300 p-4 bg-gray-50";
  }
  return containerClasses.value;
});
</script>

<template>
  <div class="flex h-full">
    <div class="flex-1 flex flex-col gap-6 p-6 overflow-y-auto">
      <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h2 class="text-xl font-bold mb-4 text-gray-800">Grid</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div class="flex flex-col gap-1">
            <label class="text-sm font-medium text-gray-600">Rows</label>
            <input
              type="number"
              v-model="rows"
              class="border rounded p-1"
              min="1"
              max="6"
            />
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-sm font-medium text-gray-600">Columns</label>
            <input
              type="number"
              v-model="cols"
              class="border rounded p-1"
              min="1"
              max="6"
            />
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-sm font-medium text-gray-600">Gap</label>
            <input
              type="number"
              v-model="gap"
              class="border rounded p-1"
              min="0"
              max="10"
            />
          </div>
        </div>

        <div class="mb-4">
          <label class="flex items-center gap-2">
            <input type="checkbox" v-model="showSpanning" /> Show Spanning
            Example (Overrides above)
          </label>
        </div>

        <div
          class="bg-gray-900 text-gray-100 p-3 rounded font-mono text-sm overflow-x-auto"
        >
          &lt;div class="{{ activeContainerClasses }}"&gt;
        </div>
      </div>

      <div
        class="flex-1 min-h-[300px] bg-white rounded-lg shadow-sm border border-gray-200 p-4 overflow-hidden"
        @click="selectedItemClasses = ''"
      >
        <div v-if="!showSpanning" :class="containerClasses">
          <div
            v-for="item in items"
            :key="item.id"
            :class="item.class"
            @click.stop="selectedItemClasses = item.class"
          >
            {{ item.text }}
          </div>
        </div>

        <div
          v-else
          class="grid grid-cols-3 grid-rows-3 gap-4 h-full w-full border border-gray-300 p-4 bg-gray-50"
        >
          <div
            class="bg-purple-500 text-white p-4 rounded flex items-center justify-center col-span-3 cursor-pointer hover:ring-2 hover:ring-purple-300"
            @click.stop="
              selectedItemClasses =
                'bg-purple-500 text-white p-4 rounded flex items-center justify-center col-span-3'
            "
          >
            Header (col-span-3)
          </div>
          <div
            class="bg-purple-500 text-white p-4 rounded flex items-center justify-center row-span-2 cursor-pointer hover:ring-2 hover:ring-purple-300"
            @click.stop="
              selectedItemClasses =
                'bg-purple-500 text-white p-4 rounded flex items-center justify-center row-span-2'
            "
          >
            Sidebar (row-span-2)
          </div>
          <div
            class="bg-purple-500 text-white p-4 rounded flex items-center justify-center col-span-2 row-span-2 cursor-pointer hover:ring-2 hover:ring-purple-300"
            @click.stop="
              selectedItemClasses =
                'bg-purple-500 text-white p-4 rounded flex items-center justify-center col-span-2 row-span-2'
            "
          >
            Content (col-span-2 row-span-2)
          </div>
        </div>
      </div>
    </div>

    <ExplanationPanel
      :container-classes="activeContainerClasses"
      :selected-item-classes="selectedItemClasses"
    />
  </div>
</template>
