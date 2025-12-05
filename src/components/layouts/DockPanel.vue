<script setup>
import { ref, computed } from "vue";
import ExplanationPanel from "../ExplanationPanel.vue";

const showTop = ref(true);
const showBottom = ref(true);
const showLeft = ref(true);
const showRight = ref(true);
const selectedItemClasses = ref("");

const rootClasses =
  "flex flex-col h-full w-full border border-dashed border-gray-400";

const codeSnippet = computed(() => {
  let code = `<div class="flex flex-col h-full">\n`;

  if (showTop.value) {
    code += `  <!-- Dock.Top -->\n  <div class="h-16 bg-red-500">Top</div>\n`;
  }

  code += `  <div class="flex flex-1 overflow-hidden">\n`;

  if (showLeft.value) {
    code += `    <!-- Dock.Left -->\n    <div class="w-16 bg-blue-500">Left</div>\n`;
  }

  code += `    <!-- LastChildFill -->\n    <div class="flex-1 bg-gray-200 overflow-auto">Content</div>\n`;

  if (showRight.value) {
    code += `    <!-- Dock.Right -->\n    <div class="w-16 bg-green-500">Right</div>\n`;
  }

  code += `  </div>\n`;

  if (showBottom.value) {
    code += `  <!-- Dock.Bottom -->\n  <div class="h-16 bg-yellow-500">Bottom</div>\n`;
  }

  code += `</div>`;
  return code;
});
</script>

<template>
  <div class="flex h-full">
    <div class="flex-1 flex flex-col gap-6 p-6 overflow-y-auto">
      <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <h2 class="text-xl font-bold mb-4 text-gray-800">
          DockPanel (Common Pattern)
        </h2>
        <p class="text-sm text-gray-600 mb-4">
          While WPF DockPanel is dynamic, in Web/Tailwind, the standard "Holy
          Grail Layout" is achieved using nested Flex containers.
        </p>

        <div class="flex flex-wrap gap-4 mb-4">
          <label class="flex items-center gap-2">
            <input type="checkbox" v-model="showTop" /> Show Top
          </label>
          <label class="flex items-center gap-2">
            <input type="checkbox" v-model="showBottom" /> Show Bottom
          </label>
          <label class="flex items-center gap-2">
            <input type="checkbox" v-model="showLeft" /> Show Left
          </label>
          <label class="flex items-center gap-2">
            <input type="checkbox" v-model="showRight" /> Show Right
          </label>
        </div>

        <div
          class="bg-gray-900 text-gray-100 p-3 rounded font-mono text-sm whitespace-pre overflow-x-auto"
        >
          {{ codeSnippet }}
        </div>
      </div>

      <div
        class="flex-1 min-h-[300px] bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col"
        @click="selectedItemClasses = ''"
      >
        <!-- Preview -->
        <div
          :class="rootClasses"
          @click.stop="selectedItemClasses = rootClasses"
        >
          <!-- Top -->
          <div
            v-if="showTop"
            class="h-16 bg-red-500 flex items-center justify-center text-white font-bold cursor-pointer hover:ring-2 hover:ring-red-300"
            @click.stop="
              selectedItemClasses =
                'h-16 bg-red-500 flex items-center justify-center'
            "
          >
            Dock.Top
          </div>

          <!-- Middle Area -->
          <div class="flex flex-1 overflow-hidden">
            <!-- Left -->
            <div
              v-if="showLeft"
              class="w-16 bg-blue-500 flex items-center justify-center text-white font-bold writing-vertical cursor-pointer hover:ring-2 hover:ring-blue-300"
              @click.stop="
                selectedItemClasses =
                  'w-16 bg-blue-500 flex items-center justify-center writing-vertical'
              "
            >
              Dock.Left
            </div>

            <!-- Content -->
            <div
              class="flex-1 bg-gray-100 flex items-center justify-center text-gray-500 font-bold cursor-pointer hover:ring-2 hover:ring-gray-300"
              @click.stop="
                selectedItemClasses =
                  'flex-1 bg-gray-100 flex items-center justify-center'
              "
            >
              Last Child Fill
            </div>

            <!-- Right -->
            <div
              v-if="showRight"
              class="w-16 bg-green-500 flex items-center justify-center text-white font-bold writing-vertical cursor-pointer hover:ring-2 hover:ring-green-300"
              @click.stop="
                selectedItemClasses =
                  'w-16 bg-green-500 flex items-center justify-center writing-vertical'
              "
            >
              Dock.Right
            </div>
          </div>

          <!-- Bottom -->
          <div
            v-if="showBottom"
            class="h-16 bg-yellow-500 flex items-center justify-center text-white font-bold cursor-pointer hover:ring-2 hover:ring-yellow-300"
            @click.stop="
              selectedItemClasses =
                'h-16 bg-yellow-500 flex items-center justify-center'
            "
          >
            Dock.Bottom
          </div>
        </div>
      </div>
    </div>

    <ExplanationPanel
      :container-classes="rootClasses"
      :selected-item-classes="selectedItemClasses"
    />
  </div>
</template>

<style scoped>
.writing-vertical {
  writing-mode: vertical-rl;
}
</style>
