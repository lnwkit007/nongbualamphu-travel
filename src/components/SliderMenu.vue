<script setup lang="ts">
import { ref, onMounted, onUnmounted, onUpdated } from "vue";

// import composable
import { useSliderMenu } from "../composable/useSliderMenu";

const scrollContainer = ref<HTMLElement | null>(null);

const {
  categories,
  activeCategory,
  canScrollLeft,
  canScrollRight,
  checkScroll,
  scroll,
} = useSliderMenu(scrollContainer);

const emit = defineEmits<{
  (e: "categoryId", id: string): void;
}>();

onMounted(() => {
  checkScroll();
  window.addEventListener("resize", checkScroll);
});

onUnmounted(() => {
  window.removeEventListener("resize", checkScroll);
});
</script>

<template>
  <div class="relative flex w-full items-center px-2">
    <button
      v-show="canScrollLeft"
      @click="scroll('left')"
      aria-label="Scroll left"
      class="absolute left-3 z-10 mb-px flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-colors hover:bg-gray-50"
    >
      <i class="pi pi-angle-left"></i>
    </button>

    <div
      ref="scrollContainer"
      @scroll="checkScroll"
      class="no-scrollbar flex w-full gap-3 overflow-x-auto scroll-smooth"
    >
      <button
        v-for="item in categories"
        :key="item.id"
        @click="((activeCategory = item.id), emit('categoryId', item.id))"
        :class="[
          'transition-colos flex items-center gap-2 rounded-full border px-4 py-2 text-sm whitespace-nowrap',
          activeCategory === item.id
            ? 'border-slate-400 bg-slate-50 text-slate-800'
            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50',
        ]"
      >
        <span
          v-if="item.icon"
          v-html="item.icon"
          class="flex items-center justify-center text-gray-500"
        ></span>
        {{ item.label }}
      </button>
    </div>

    <button
      v-show="canScrollRight"
      @click="scroll('right')"
      aria-label="Scroll right"
      class="absolute right-3 z-10 mb-px flex h-10 w-10 translate-x-1/2 transform items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-colors hover:bg-gray-50"
    >
      <i class="pi pi-angle-right"></i>
    </button>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
