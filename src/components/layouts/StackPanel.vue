<script setup>
import { ref, computed } from "vue";
import ExplanationPanel from "../ExplanationPanel.vue";

const orientation = ref("vertical");
const horizontalAlignment = ref("stretch");
const verticalAlignment = ref("stretch");
const gap = ref(2);
const selectedItemClasses = ref("");

const itemClasses =
  "bg-blue-500 text-white p-4 rounded shadow-sm border border-blue-600 min-w-[60px] min-h-[60px] flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-blue-300";

const containerClasses = computed(() => {
  const classes = [
    "flex",
    "h-full",
    "w-full",
    "border",
    "border-gray-300",
    "p-4",
    "bg-gray-50",
  ];

  // Orientation
  if (orientation.value === "vertical") {
    classes.push("flex-col");
  } else {
    classes.push("flex-row");
  }

  // Gap
  classes.push(`gap-${gap.value}`);

  // Alignment
  if (orientation.value === "vertical") {
    // Main Axis: Vertical
    switch (verticalAlignment.value) {
      case "top":
        classes.push("justify-start");
        break;
      case "center":
        classes.push("justify-center");
        break;
      case "bottom":
        classes.push("justify-end");
        break;
      case "stretch":
        classes.push("justify-stretch");
        break;
    }

    // Cross Axis: Horizontal
    switch (horizontalAlignment.value) {
      case "left":
        classes.push("items-start");
        break;
      case "center":
        classes.push("items-center");
        break;
      case "right":
        classes.push("items-end");
        break;
      case "stretch":
        classes.push("items-stretch");
        break;
    }
  } else {
    // Main Axis: Horizontal
    switch (horizontalAlignment.value) {
      case "left":
        classes.push("justify-start");
        break;
      case "center":
        classes.push("justify-center");
        break;
      case "right":
        classes.push("justify-end");
        break;
      case "stretch":
        classes.push("justify-stretch");
        break;
    }

    // Cross Axis: Vertical
    switch (verticalAlignment.value) {
      case "top":
        classes.push("items-start");
        break;
      case "center":
        classes.push("items-center");
        break;
      case "bottom":
        classes.push("items-end");
        break;
      case "stretch":
        classes.push("items-stretch");
        break;
    }
  }

  return classes.join(" ");
});

const items = ref([1, 2, 3]);
</script>

<template>
  <div class="flex h-full">
    <div class="flex-1 flex flex-col gap-6 p-6 overflow-y-auto">
      <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h2 class="text-xl font-bold mb-4 text-gray-800">StackPanel</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div class="flex flex-col gap-1">
            <label class="text-sm font-medium text-gray-600">Orientation</label>
            <select v-model="orientation" class="border rounded p-1">
              <option value="vertical">Vertical</option>
              <option value="horizontal">Horizontal</option>
            </select>
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-sm font-medium text-gray-600"
              >HorizontalAlignment</label
            >
            <select v-model="horizontalAlignment" class="border rounded p-1">
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
              <option value="stretch">Stretch</option>
            </select>
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-sm font-medium text-gray-600"
              >VerticalAlignment</label
            >
            <select v-model="verticalAlignment" class="border rounded p-1">
              <option value="top">Top</option>
              <option value="center">Center</option>
              <option value="bottom">Bottom</option>
              <option value="stretch">Stretch</option>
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
            Item {{ item }}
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
