<script setup lang="ts">
import { computed } from "vue";

// import data
import TravelData from "../assets/data/travel_data.json";

// import components
import SliderImage from "../components/SliderImage.vue";

const props = defineProps<{
  id: string;
}>();

const travelDetail = computed(() => {
  return TravelData.filter((item) => item.id === props.id);
});
</script>

<template>
  <section v-for="item in travelDetail">
    <div class="bg-[#e5e7eb]">
      <div
        class="mx-auto flex w-full items-center gap-2 px-4 py-2.5 whitespace-nowrap sm:px-8 lg:w-5xl xl:px-0"
      >
        <p class="text-sm">หน้าแรก</p>
        <p class="text-sm">/</p>
        <p class="text-sm">สถานที่เที่ยวหนองบัวลำภู</p>
        <p class="text-sm text-[#798097]">/</p>
        <p class="truncate text-sm text-[#798097]">{{ item.name }}</p>
      </div>
    </div>

    <div class="flex">
      <div>
        <div class="flex items-center">
          <span v-html="item.category.icon_url" />
          <p>{{ item.category.label }}</p>
        </div>
        <h1>{{ item.name }}</h1>
        <p>{{ item.location.district }}</p>

        <p>{{ item.description }}</p>
        <div class="flex items-center">
          <i class="pi pi-clock"></i>
          <p>{{ item.opening_hours?.display_text }}</p>
        </div>

        <div>
          <a :href="item.location.google_maps_url">
            <i class="pi pi-map"></i>
            ดูแผนที่
          </a>
        </div>
      </div>

      <SliderImage :item="item" />
    </div>
  </section>
</template>
