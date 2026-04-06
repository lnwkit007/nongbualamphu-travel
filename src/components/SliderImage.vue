<script setup lang="ts">
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from "swiper/vue";

// import required modules
import { Navigation, Pagination, Mousewheel, Keyboard } from "swiper/modules";

const modules = [Navigation, Pagination, Mousewheel, Keyboard];

const props = defineProps<{
  item: {
    name: string;
    images: string[];
  };
}>();
</script>

<template>
  <swiper
    :cssMode="true"
    :navigation="true"
    :pagination="true"
    :mousewheel="true"
    :keyboard="true"
    :modules="modules"
    class="mySwiper h-full w-full md:rounded-2xl"
  >
    <swiper-slide v-for="image in props.item.images">
      <img
        :src="image"
        :alt="props.item.name"
        class="object-cover h-117 w-full lg:w-156"
      />
    </swiper-slide>
  </swiper>
</template>

<style>
/* Import Swiper styles */
@import "swiper/css";
@import "swiper/css/navigation";
@import "swiper/css/pagination";
</style>
