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
    <swiper-slide v-for="image in props.item.images" class="h-screen w-full">
      <img
        :src="image"
        :alt="props.item.name"
        class="aspect-4/3 h-full w-full object-cover"
      />
    </swiper-slide>
  </swiper>
</template>

<style>
/* Import Swiper styles */
@import "swiper/css";
@import "swiper/css/navigation";
@import "swiper/css/pagination";

.swiper-button-prev {
  display: flex;
  padding-top: 8px;
  padding-right: 2px;
  padding-bottom: 8px;
  background-color: #c62d60b7;
  border-radius: 999px;

  svg {
    width: 12px;
    color: white;
  }
}

.swiper-button-next {
  display: flex;
  padding-top: 8px;
  padding-left: 2px;
  padding-bottom: 8px;
  background-color: #c62d60b7;
  border-radius: 999px;

  svg {
    width: 12px;
    color: white;
  }
}

.swiper-pagination-bullet-active {
  background-color: orange;
}
</style>
