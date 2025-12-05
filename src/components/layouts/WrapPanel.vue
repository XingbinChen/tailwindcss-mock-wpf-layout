<script setup>
import { ref, computed } from "vue";
import ExplanationPanel from "../ExplanationPanel.vue";

const orientation = ref("horizontal");
const gap = ref(2);
const selectedItemClasses = ref("");

const itemClasses =
  "bg-green-500 text-white p-4 rounded shadow-sm border border-green-600 w-20 h-20 flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-green-300";

const containerClasses = computed(() => {
  const classes = [
    "flex",
    "flex-wrap",
    "h-full",
    "w-full",
    "border",
    "border-gray-300",
    "p-4",
    "bg-gray-50",
    "content-start",
  ];

  // Orientation
  if (orientation.value === "vertical") {
    classes.push("flex-col");
  } else {
    classes.push("flex-row");
  }

  // Gap
  classes.push(`gap-${gap.value}`);

  return classes.join(" ");
});

const items = ref(Array.from({ length: 15 }, (_, i) => i + 1));
</script>

<template>
  <div class="flex h-full">
    <div class="flex-1 flex flex-col gap-6 p-6 overflow-y-auto">
      <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h2 class="text-xl font-bold mb-4 text-gray-800">WrapPanel</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div class="flex flex-col gap-1">
            <label class="text-sm font-medium text-gray-600">Orientation</label>
            <select v-model="orientation" class="border rounded p-1">
              <option value="horizontal">Horizontal</option>
              <option value="vertical">Vertical</option>
            </select>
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

        <div
          class="bg-gray-900 text-gray-100 p-3 rounded font-mono text-sm overflow-x-auto"
        >
          &lt;div class="{{ containerClasses }}"&gt;
        </div>
      </div>

      <div
        class="flex-1 min-h-[300px] bg-white rounded-lg shadow-sm border border-gray-200 p-4 overflow-hidden"
        @click="selectedItemClasses = ''"
      >
        <div :class="containerClasses">
          <div
            v-for="item in items"
            :key="item"
            :class="itemClasses"
            @click.stop="selectedItemClasses = itemClasses"
          >
            {{ item }}
          </div>
        </div>
      </div>
    </div>

    <ExplanationPanel
      :container-classes="containerClasses"
      :selected-item-classes="selectedItemClasses"
    />
  </div>
</template>
