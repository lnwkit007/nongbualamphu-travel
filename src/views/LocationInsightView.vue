<script setup lang="ts">
import { computed } from "vue";
import TravelData from "../assets/data/travel_data.json";

interface Props {
  id: string;
}
const props = defineProps<Props>();

const selectId = props.id;

const selectData = computed(() => {
  return TravelData.filter((item) => item.id === selectId);
});
</script>

<template>
  <div v-for="item in selectData" class="bg-[#e5e7eb]">
    <div
      class="mx-auto flex w-full items-center gap-2 px-4 py-2.5 whitespace-nowrap sm:px-8 lg:w-5xl xl:px-0"
    >
      <p class="text-sm">หน้าแรก</p>
      <p class="text-sm">/</p>
      <p class="text-sm">สถานที่เที่ยวหนองบัวลำภู</p>
      <p class="text-sm text-[#798097]">/</p>
      <p class="truncate text-sm text-[#798097]">{{ item.name }}</p>
    </div>

    <div v-for="image in item.images">
      <img :src="image" :alt="item.name" class="" />
    </div>
  </div>
</template>
