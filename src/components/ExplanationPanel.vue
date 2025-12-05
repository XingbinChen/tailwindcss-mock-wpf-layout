<script setup>
import { computed } from "vue"
import { useTailwindExplanation } from "../composables/useTailwindExplanation"

const props = defineProps({
  containerClasses: {
    type: String,
    default: ""
  },
  selectedItemClasses: {
    type: String,
    default: ""
  }
})

const { explain } = useTailwindExplanation()

const containerClassList = computed(() => {
  return props.containerClasses.split(" ").filter(c => c.trim() !== "").map(c => ({
    name: c,
    desc: explain(c)
  }))
})

const selectedItemClassList = computed(() => {
  if (!props.selectedItemClasses) return []
  return props.selectedItemClasses.split(" ").filter(c => c.trim() !== "").map(c => ({
    name: c,
    desc: explain(c)
  }))
})
</script>

<template>
  <div class="w-[600px] bg-white border-l border-gray-200 flex flex-row h-full overflow-hidden">
    
    <!-- Container CSS -->
    <div class="flex-1 overflow-y-auto p-4 border-r border-gray-200">
      <h3 class="font-bold text-gray-800 mb-3 flex items-center gap-2">
        <span class="w-2 h-2 bg-indigo-500 rounded-full"></span>
        Container CSS
      </h3>
      <div class="space-y-3">
        <div v-for="item in containerClassList" :key="item.name" class="group">
          <code class="text-xs font-mono bg-gray-100 text-indigo-600 px-1.5 py-0.5 rounded border border-gray-200 group-hover:border-indigo-300 transition-colors">
            {{ item.name }}
          </code>
          <p class="text-xs text-gray-600 mt-1 leading-relaxed">
            {{ item.desc }}
          </p>
        </div>
      </div>
    </div>

    <!-- Selected Item CSS -->
    <div class="flex-1 overflow-y-auto p-4 bg-gray-50">
      <h3 class="font-bold text-gray-800 mb-3 flex items-center gap-2">
        <span class="w-2 h-2 bg-pink-500 rounded-full"></span>
        Selected Item CSS
      </h3>
      
      <div v-if="selectedItemClassList.length > 0" class="space-y-3">
        <div v-for="item in selectedItemClassList" :key="item.name">
          <code class="text-xs font-mono bg-white text-pink-600 px-1.5 py-0.5 rounded border border-gray-200">
            {{ item.name }}
          </code>
          <p class="text-xs text-gray-600 mt-1 leading-relaxed">
            {{ item.desc }}
          </p>
        </div>
      </div>
      <div v-else class="text-xs text-gray-400 italic text-center mt-4">
        Click an item to see its CSS classes.
      </div>
    </div>

  </div>
</template>
