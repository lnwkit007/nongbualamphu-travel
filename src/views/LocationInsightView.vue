<script setup lang="ts">
import { computed } from "vue";

// import data
import TravelData from "../assets/data/travel_data.json";

// import components
import SliderImage from "../components/SliderImage.vue";
import MapLocation from "../components/MapLocation.vue";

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
        <router-link to="/" class="text-sm">หน้าแรก</router-link>
        <p class="text-sm">/</p>
        <router-link to="/travel-directory" class="text-sm">
          สถานที่เที่ยวหนองบัวลำภู
        </router-link>
        <p class="text-sm text-[#798097]">/</p>
        <p class="truncate text-sm text-[#798097]">{{ item.name }}</p>
      </div>
    </div>

    <div class="bg-[#C62D61]">
      <div class="mx-auto pb-8 sm:max-w-200 md:max-w-5xl md:px-6 md:py-10">
        <div
          class="flex flex-col-reverse items-center gap-8 md:items-end lg:flex-row lg:gap-10"
        >
          <div
            :class="[
              'flex flex-col gap-6 px-4 lg:w-1/3 lg:px-0',
              item.opening_hours?.display_text ? '' : 'mb-6',
            ]"
          >
            <div>
              <div class="flex">
                <div
                  class="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm text-[#C62D61]"
                >
                  <span v-html="item.category.icon_url" />
                  <p>{{ item.category.label }}</p>
                </div>
              </div>

              <h1 class="mt-3 text-4xl font-medium text-white">
                {{ item.name }}
              </h1>
              <p class="text-[#e1e1e1]">{{ item.location.district }}</p>
            </div>

            <p class="line-clamp-5 text-[#e1e1e1]">{{ item.description }}</p>

            <div
              class="flex items-center gap-2 text-white"
              v-if="item.opening_hours?.display_text"
            >
              <i class="pi pi-clock"></i>
              <p>เปิดบริการ{{ item.opening_hours?.display_text }}</p>
            </div>

            <div class="flex border text-[#C62D61]">
              <a
                :href="item.location.google_maps_url"
                target="_blank"
                class="flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-2 lg:w-auto"
              >
                <i class="pi pi-map"></i>
                ดูแผนที่
              </a>
            </div>
          </div>

          <SliderImage :item="item" class="lg:w-2/3" />
        </div>
      </div>
    </div>

    <MapLocation :item="item" />
  </section>
</template>
