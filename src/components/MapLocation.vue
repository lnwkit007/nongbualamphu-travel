<script setup lang="ts">
import { ref } from "vue";

// import CSS
import "leaflet/dist/leaflet.css";

// import components leaflet
import { LMap, LTileLayer, LMarker } from "@vue-leaflet/vue-leaflet";

// import type
import type { TravelPlace } from "../types/TravelPlace";

const props = defineProps<{
  item: TravelPlace;
}>();

const zoom = ref<number>(15);
const center = ref<[number, number]>([
  props.item.location.Latitude,
  props.item.location.Longitude,
]);
const markerLatLng = ref<[number, number]>([
  props.item.location.Latitude,
  props.item.location.Longitude,
]);
</script>

<template>
  <div class="mx-auto w-full px-4 pt-6 pb-11 md:px-8 lg:w-2xl xl:px-0">
    <div class="h-87.5 w-full">
      <l-map
        ref="map"
        v-model:zoom="zoom"
        :center="center"
        :use-global-leaflet="false"
        class="rounded-2xl"
      >
        <l-tile-layer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          layer-type="base"
          name="OpenStreetMap"
        ></l-tile-layer>

        <l-marker :lat-lng="markerLatLng"></l-marker>
      </l-map>
    </div>

    <div
      class="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-2"
    >
      <p>แชร์สถานที่ท่องเที่ยวนี้</p>

      <div class="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:gap-2">
        <div class="flex justify-center">
          <a
            href="https://www.facebook.com/kitsada.ketrai.2024/"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center rounded-full border border-gray-200 bg-white px-3 py-3 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
          >
            <i class="pi pi-facebook"></i>
          </a>
        </div>

        <hr class="mx-3 hidden h-10.5 border border-gray-200 sm:block" />

        <div class="flex">
          <a
            :href="`https://www.google.com/maps/dir/?api=1&destination=${center[0]},${center[1]}`"
            target="_blank"
            rel="noopener noreferrer"
            class="flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-2 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
          >
            <i class="pi pi-map-marker"></i>
            เปิดใน Google Maps
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
