<script setup>
import { ref } from "vue";
import StackPanel from "./components/layouts/StackPanel.vue";
import WrapPanel from "./components/layouts/WrapPanel.vue";
import DockPanel from "./components/layouts/DockPanel.vue";
import Grid from "./components/layouts/Grid.vue";

const currentLayout = ref("StackPanel");
const layouts = {
  StackPanel,
  WrapPanel,
  DockPanel,
  Grid,
};
</script>

<template>
  <div class="flex h-screen w-screen bg-gray-100 text-gray-900 font-sans">
    <!-- Sidebar -->
    <aside class="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div class="p-6 border-b border-gray-200">
        <h1 class="text-xl font-bold text-indigo-600">WPF Layouts</h1>
        <p class="text-xs text-gray-500 mt-1">with Tailwind CSS v4</p>
      </div>
      <nav class="flex-1 p-4 space-y-1">
        <button
          v-for="(component, name) in layouts"
          :key="name"
          @click="currentLayout = name"
          :class="[
            'w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer',
            currentLayout === name
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-gray-700 hover:bg-gray-50',
          ]"
        >
          {{ name }}
        </button>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col overflow-hidden">
      <header class="bg-white border-b border-gray-200 px-6 py-4">
        <h2 class="text-lg font-semibold text-gray-800">{{ currentLayout }}</h2>
      </header>
      <div class="flex-1 overflow-hidden">
        <component :is="layouts[currentLayout]" />
      </div>
    </main>
  </div>
</template>
